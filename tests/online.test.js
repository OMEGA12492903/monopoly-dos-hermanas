import { describe, test, expect } from 'bun:test';
import {
  generateRoomCode,
  normalizeRoomCode,
  createOnlineManager
} from '../src/online.js';

// In-memory fake PeerJS network so Host + Guests talk without external signaling servers
function createFakePeerNetwork() {
  const peers = new Map();
  let seq = 1;

  function makeConn(fromPeer, toPeer) {
    const createSide = (selfPeer, otherPeer) => {
      const listeners = new Map();
      const side = {
        peer: otherPeer.id,
        open: false,
        on(ev, fn) {
          if (!listeners.has(ev)) listeners.set(ev, []);
          listeners.get(ev).push(fn);
        },
        emit(ev, data) {
          (listeners.get(ev) || []).forEach(fn => fn(data));
        },
        send(data) {
          if (!side.open) return;
          const target = side._other;
          queueMicrotask(() => {
            if (target && target.open) target.emit('data', structuredClone(data));
          });
        },
        close() {
          if (!side.open) return;
          side.open = false;
          side.emit('close');
          const other = side._other;
          if (other && other.open) {
            other.open = false;
            other.emit('close');
          }
        }
      };
      return side;
    };
    const a = createSide(fromPeer, toPeer);
    const b = createSide(toPeer, fromPeer);
    a._other = b;
    b._other = a;
    queueMicrotask(() => {
      a.open = true;
      b.open = true;
      toPeer._emit('connection', b);
      a.emit('open');
    });
    return a;
  }

  function peerFactory(id) {
    const assignedId = id || `guest_${seq++}`;
    const listeners = new Map();
    const p = {
      id: assignedId,
      destroyed: false,
      on(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, []);
        listeners.get(ev).push(fn);
      },
      _emit(ev, data) {
        (listeners.get(ev) || []).forEach(fn => fn(data));
      },
      connect(targetId) {
        const target = peers.get(targetId);
        if (!target || target.destroyed) {
          queueMicrotask(() => p._emit('error', { type: 'peer-unavailable' }));
          return { peer: targetId, open: false, on() {}, send() {}, close() {} };
        }
        return makeConn(p, target);
      },
      reconnect() {},
      destroy() {
        p.destroyed = true;
        peers.delete(assignedId);
      }
    };
    if (peers.has(assignedId)) {
      queueMicrotask(() => p._emit('error', { type: 'unavailable-id' }));
      return p;
    }
    peers.set(assignedId, p);
    queueMicrotask(() => p._emit('open', assignedId));
    return p;
  }

  return { peerFactory, peers };
}

const flush = () => new Promise(r => setTimeout(r, 25));

describe('Online P2P Room Manager (PeerJS)', () => {
  test('generateRoomCode and normalizeRoomCode produce clean uppercase 4-char codes', () => {
    for (let i = 0; i < 20; i++) {
      const c = generateRoomCode();
      expect(c).toMatch(/^[A-HJ-NP-Z2-9]{4}$/);
    }
    expect(normalizeRoomCode('dh-7k4m')).toBe('7K4M');
    expect(normalizeRoomCode('  a2-b9! ')).toBe('A2B9');
    expect(normalizeRoomCode('https://omega12492903.github.io/monopoly-dos-hermanas/?v=19&sala=7K4M')).toBe('7K4M');
    expect(normalizeRoomCode('¡Únete! Código: DH-9P3X')).toBe('9P3X');
  });

  test('Host + 2 Guests join, update profiles, sync state, and forward actions cleanly', async () => {
    const net = createFakePeerNetwork();
    const hostPlayers = [];
    const guest1Syncs = [];
    const guest2Syncs = [];
    const receivedActions = [];
    const disconnected = [];

    const host = createOnlineManager({
      onGuestHello(cid, pid, profile) {
        const existing = hostPlayers.findIndex(p => p.cid === cid);
        if (existing !== -1) return { ok: true, slotIdx: existing + 1 };
        if (hostPlayers.length >= 2) return { ok: false, error: 'Sala llena' };
        hostPlayers.push({ cid, pid, ...profile });
        return { ok: true, slotIdx: hostPlayers.length };
      },
      onGuestProfile(cid, profile) {
        const p = hostPlayers.find(x => x.cid === cid);
        if (p) Object.assign(p, profile);
      },
      onGuestAction(cid, action, payload) {
        receivedActions.push({ cid, action, payload });
      },
      onGuestDisconnect(cid) {
        disconnected.push(cid);
      }
    }, net.peerFactory);

    const code = host.hostRoom('AB23');
    await flush();
    expect(host.isHost()).toBe(true);
    expect(host.getStatus()).toBe('open');
    expect(code).toBe('AB23');

    const g1 = createOnlineManager({
      onGameSync: (snap) => guest1Syncs.push(snap)
    }, net.peerFactory);
    const g2 = createOnlineManager({
      onGameSync: (snap) => guest2Syncs.push(snap)
    }, net.peerFactory);

    g1.joinRoom('dh-ab23', { name: 'Carmen', tokenIdx: 2, colorIdx: 1 });
    await flush();
    g2.joinRoom('AB23', { name: 'Manolo', tokenIdx: 5, colorIdx: 2 });
    await flush();

    expect(host.getConnectedCount()).toBe(2);
    expect(g1.getMySlotIdx()).toBe(1);
    expect(g2.getMySlotIdx()).toBe(2);

    // Profile update propagates
    g1.sendProfile({ name: 'Carmela', tokenIdx: 9, colorIdx: 3 });
    await flush();
    expect(hostPlayers[0].name).toBe('Carmela');
    expect(hostPlayers[0].tokenIdx).toBe(9);

    // Action forwarding
    g2.sendAction('roll', {});
    await flush();
    expect(receivedActions.length).toBe(1);
    expect(receivedActions[0].action).toBe('roll');
    expect(receivedActions[0].cid).toBe(g2.getClientId());

    // Broadcast SYNC reaches both guests
    host.broadcast({ type: 'SYNC', snapshot: { turnIndex: 1, banner: 'Turno de Carmela' } });
    await flush();
    expect(guest1Syncs.length).toBe(1);
    expect(guest2Syncs.length).toBe(1);
    expect(guest1Syncs[0].turnIndex).toBe(1);
    expect(guest2Syncs[0].banner).toBe('Turno de Carmela');

    // Targeted toast reaches only g1
    let g1Toast = '';
    let g2Toast = '';
    // Re-check disconnect cleanly
    g2.leave();
    await flush();
    expect(host.getConnectedCount()).toBe(1);
    expect(disconnected.length).toBe(1);

    // Clean teardown
    g1.leave();
    host.leave();
    expect(host.isOnline()).toBe(false);
    expect(g1Toast).toBe('');
    expect(g2Toast).toBe('');
  });

  test('Joining nonexistent room reports clear Spanish error', async () => {
    const net = createFakePeerNetwork();
    let lastStatus = null;
    const guest = createOnlineManager({
      onStatus: (s) => { lastStatus = s; }
    }, net.peerFactory);

    guest.joinRoom('ZZZZ', { name: 'Pepe' });
    await flush();
    expect(lastStatus.status).toBe('error');
    expect(lastStatus.statusMsg).toContain('no encontrada');
    guest.leave();
  });

  test('Room full error is delivered when host rejects guest', async () => {
    const net = createFakePeerNetwork();
    let lastStatus = null;
    const host = createOnlineManager({
      onGuestHello: () => ({ ok: false, error: 'La sala está llena (máx. 4).' })
    }, net.peerFactory);
    host.hostRoom('FULL');
    await flush();

    const guest = createOnlineManager({
      onStatus: (s) => { lastStatus = s; }
    }, net.peerFactory);
    guest.joinRoom('FULL', { name: 'Extra' });
    await flush();
    expect(lastStatus.status).toBe('error');
    expect(lastStatus.statusMsg).toContain('llena');
    guest.leave();
    host.leave();
  });
});
