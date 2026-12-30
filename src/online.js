import { Peer } from 'peerjs';

// Namespaced PeerJS prefix so rooms never collide with other apps on 0.peerjs.com
const ROOM_PREFIX = 'dh-mono-dh2026-';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CLIENT_ID_KEY = 'monopoly_dh_online_cid_v1';

const DEFAULT_PEER_OPTS = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' }
    ]
  }
};

export function generateRoomCode() {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeRoomCode(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  const salaMatch = str.match(/[?&]sala=([A-Za-z0-9-]+)/i);
  if (salaMatch && salaMatch[1]) {
    return salaMatch[1].toUpperCase().replace(/^DH-/, '').replace(/[^A-Z0-9]/g, '').slice(0, 6);
  }
  const dhMatch = str.match(/\bDH-([A-Za-z0-9]{3,6})\b/i);
  if (dhMatch && dhMatch[1]) {
    return dhMatch[1].toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  }
  return str
    .toUpperCase()
    .replace(/^DH-/, '')
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

export function getOrCreateClientId() {
  try {
    let cid = sessionStorage.getItem(CLIENT_ID_KEY);
    if (!cid) {
      cid = 'c_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      sessionStorage.setItem(CLIENT_ID_KEY, cid);
    }
    return cid;
  } catch (e) {
    return 'c_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }
}

export function buildInviteUrl(code) {
  const clean = normalizeRoomCode(code);
  try {
    const u = new URL(window.location.href);
    u.searchParams.set('sala', clean);
    return u.toString();
  } catch (e) {
    return `?sala=${clean}`;
  }
}

export function createOnlineManager(callbacks, peerFactory = null) {
  const makePeer = peerFactory || ((id, opts) => new Peer(id, opts));

  let role = 'offline'; // 'offline' | 'host' | 'guest'
  let status = 'idle';  // 'idle' | 'connecting' | 'open' | 'error' | 'closed'
  let statusMsg = '';
  let roomCode = '';
  let peer = null;
  let clientId = getOrCreateClientId();

  // Host state: Map<peerId, { conn, clientId, slotIdx, lastSeen }>
  const guestConns = new Map();
  // Guest state: DataConnection to host
  let hostConn = null;
  let heartbeatTimer = null;
  let mySlotIdx = 0;

  function emitStatus(newStatus, msg = '') {
    status = newStatus;
    statusMsg = msg;
    if (callbacks.onStatus) callbacks.onStatus({ role, status, statusMsg, roomCode, mySlotIdx });
  }

  function startHeartbeat() {
    stopHeartbeat();
    heartbeatTimer = setInterval(() => {
      if (role === 'host') {
        const now = Date.now();
        guestConns.forEach((info, pid) => {
          if (info.conn && info.conn.open) {
            try { info.conn.send({ type: 'PING', t: now }); } catch (e) {}
          }
          // Mark stale silently if no pong/message in 18s
          if (now - info.lastSeen > 18000 && info.connected !== false) {
            info.connected = false;
            if (callbacks.onGuestDisconnect) callbacks.onGuestDisconnect(info.clientId, pid);
          }
        });
      } else if (role === 'guest' && hostConn && hostConn.open) {
        try { hostConn.send({ type: 'PING', t: Date.now() }); } catch (e) {}
      }
    }, 5000);
  }

  function stopHeartbeat() {
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
  }

  function cleanup() {
    stopHeartbeat();
    guestConns.forEach((info) => {
      try { info.conn && info.conn.close(); } catch (e) {}
    });
    guestConns.clear();
    if (hostConn) {
      try { hostConn.close(); } catch (e) {}
      hostConn = null;
    }
    if (peer) {
      try { peer.destroy(); } catch (e) {}
      peer = null;
    }
    role = 'offline';
    roomCode = '';
    mySlotIdx = 0;
    emitStatus('idle', '');
  }

  function hostRoom(preferredCode = null) {
    cleanup();
    role = 'host';
    mySlotIdx = 0;
    roomCode = normalizeRoomCode(preferredCode) || generateRoomCode();
    emitStatus('connecting', 'Creando sala online…');

    const fullId = ROOM_PREFIX + roomCode;
    let p;
    try {
      p = makePeer(fullId, DEFAULT_PEER_OPTS);
    } catch (err) {
      role = 'offline';
      emitStatus('error', 'No se pudo iniciar la conexión P2P.');
      return null;
    }
    peer = p;

    p.on('open', () => {
      if (peer !== p) return;
      emitStatus('open', `Sala DH-${roomCode} lista`);
      startHeartbeat();
    });

    p.on('connection', (conn) => {
      if (peer !== p) return;
      const pid = conn.peer;
      const info = { conn, clientId: null, slotIdx: -1, lastSeen: Date.now(), connected: true };
      guestConns.set(pid, info);

      conn.on('data', (msg) => {
        if (peer !== p || !msg || typeof msg !== 'object') return;
        info.lastSeen = Date.now();
        info.connected = true;
        if (msg.type === 'PING') {
          try { conn.send({ type: 'PONG', t: msg.t }); } catch (e) {}
          return;
        }
        if (msg.type === 'PONG') return;
        if (msg.type === 'HELLO') {
          info.clientId = String(msg.clientId || pid).slice(0, 40);
          if (callbacks.onGuestHello) {
            const res = callbacks.onGuestHello(info.clientId, pid, msg.profile || {});
            if (res && res.ok) {
              info.slotIdx = res.slotIdx;
              try { conn.send({ type: 'WELCOME', ok: true, slotIdx: res.slotIdx, roomCode }); } catch (e) {}
            } else {
              try { conn.send({ type: 'WELCOME', ok: false, error: (res && res.error) || 'Sala llena' }); } catch (e) {}
              setTimeout(() => { try { conn.close(); } catch (e) {} }, 250);
            }
          }
          return;
        }
        if (msg.type === 'PROFILE' && info.clientId) {
          if (callbacks.onGuestProfile) callbacks.onGuestProfile(info.clientId, msg.profile || {});
          return;
        }
        if (msg.type === 'ACTION' && info.clientId) {
          if (callbacks.onGuestAction) callbacks.onGuestAction(info.clientId, msg.action, msg.payload || {});
          return;
        }
      });

      const handleDrop = () => {
        if (guestConns.get(pid) !== info) return;
        info.connected = false;
        guestConns.delete(pid);
        if (info.clientId && callbacks.onGuestDisconnect) {
          callbacks.onGuestDisconnect(info.clientId, pid);
        }
      };
      conn.on('close', handleDrop);
      conn.on('error', handleDrop);
    });

    p.on('error', (err) => {
      if (peer !== p) return;
      const t = err && err.type ? err.type : '';
      if (t === 'unavailable-id' && !preferredCode) {
        // Rare 4-char collision: retry once with fresh code
        hostRoom(generateRoomCode());
        return;
      }
      emitStatus('error', t === 'unavailable-id'
        ? 'Ese código de sala ya está en uso.'
        : 'Error de conexión. Reintenta con WiFi o recarga.');
    });

    p.on('disconnected', () => {
      if (peer !== p) return;
      try { p.reconnect(); } catch (e) {}
    });

    return roomCode;
  }

  function joinRoom(code, profile = {}) {
    const clean = normalizeRoomCode(code);
    if (!clean || clean.length < 3) {
      emitStatus('error', 'Introduce un código de sala válido.');
      return false;
    }
    cleanup();
    role = 'guest';
    roomCode = clean;
    emitStatus('connecting', `Conectando a DH-${clean}…`);

    let p;
    try {
      p = makePeer(undefined, DEFAULT_PEER_OPTS);
    } catch (err) {
      role = 'offline';
      emitStatus('error', 'No se pudo iniciar la conexión P2P.');
      return false;
    }
    peer = p;

    let welcomeTimer = setTimeout(() => {
      if (peer === p && status === 'connecting') {
        emitStatus('error', 'No se encuentra la sala. Comprueba el código o pide al anfitrión que no cierre la pestaña.');
      }
    }, 12000);

    const clearWelcomeTimer = () => {
      if (welcomeTimer) { clearTimeout(welcomeTimer); welcomeTimer = null; }
    };

    p.on('open', () => {
      if (peer !== p) return;
      const conn = p.connect(ROOM_PREFIX + clean, { reliable: true });
      hostConn = conn;

      conn.on('open', () => {
        if (hostConn !== conn) return;
        try { conn.send({ type: 'HELLO', clientId, profile }); } catch (e) {}
        startHeartbeat();
      });

      conn.on('data', (msg) => {
        if (hostConn !== conn || !msg || typeof msg !== 'object') return;
        if (msg.type === 'PING') {
          try { conn.send({ type: 'PONG', t: msg.t }); } catch (e) {}
          return;
        }
        if (msg.type === 'PONG') return;
        if (msg.type === 'WELCOME') {
          clearWelcomeTimer();
          if (!msg.ok) {
            emitStatus('error', msg.error || 'No se pudo entrar a la sala.');
            return;
          }
          mySlotIdx = msg.slotIdx;
          emitStatus('open', `Conectado a DH-${clean}`);
          if (callbacks.onGuestWelcome) callbacks.onGuestWelcome(msg.slotIdx, clean);
          return;
        }
        if (msg.type === 'LOBBY') {
          if (callbacks.onLobbySync) callbacks.onLobbySync(msg.lobby);
          return;
        }
        if (msg.type === 'SYNC') {
          if (callbacks.onGameSync) callbacks.onGameSync(msg.snapshot);
          return;
        }
        if (msg.type === 'AUCTION_TICK') {
          if (callbacks.onAuctionTick) callbacks.onAuctionTick(msg.timeLeft);
          return;
        }
        if (msg.type === 'EVENT') {
          if (callbacks.onGameEvent) callbacks.onGameEvent(msg.event);
          return;
        }
        if (msg.type === 'TOAST') {
          if (callbacks.onToast) callbacks.onToast(msg.text);
          return;
        }
      });

      const handleHostDrop = () => {
        clearWelcomeTimer();
        if (hostConn !== conn) return;
        stopHeartbeat();
        emitStatus('closed', 'El anfitrión cerró la sala o se perdió la conexión.');
        if (callbacks.onHostDisconnect) callbacks.onHostDisconnect();
      };
      conn.on('close', handleHostDrop);
      conn.on('error', handleHostDrop);
    });

    p.on('error', (err) => {
      clearWelcomeTimer();
      if (peer !== p) return;
      const t = err && err.type ? err.type : '';
      emitStatus('error', t === 'peer-unavailable'
        ? `Sala DH-${clean} no encontrada.`
        : 'No se pudo conectar (prueba con WiFi o revisa el código).');
    });

    return true;
  }

  function broadcast(payload) {
    if (role !== 'host') return;
    guestConns.forEach((info) => {
      if (info.conn && info.conn.open) {
        try { info.conn.send(payload); } catch (e) {}
      }
    });
  }

  function sendToClient(targetClientId, payload) {
    if (role !== 'host') return;
    guestConns.forEach((info) => {
      if (info.clientId === targetClientId && info.conn && info.conn.open) {
        try { info.conn.send(payload); } catch (e) {}
      }
    });
  }

  function sendToHost(payload) {
    if (role !== 'guest' || !hostConn || !hostConn.open) return false;
    try {
      hostConn.send(payload);
      return true;
    } catch (e) {
      return false;
    }
  }

  function sendAction(action, payload = {}) {
    return sendToHost({ type: 'ACTION', action, payload });
  }

  function sendProfile(profile) {
    return sendToHost({ type: 'PROFILE', profile });
  }

  function isClientConnected(cid) {
    if (role !== 'host') return true;
    for (const info of guestConns.values()) {
      if (info.clientId === cid && info.conn && info.conn.open && info.connected !== false) {
        return true;
      }
    }
    return false;
  }

  return {
    hostRoom,
    joinRoom,
    leave: cleanup,
    broadcast,
    sendToClient,
    sendAction,
    sendProfile,
    isClientConnected,
    getRole: () => role,
    getStatus: () => status,
    getStatusMsg: () => statusMsg,
    getRoomCode: () => roomCode,
    getClientId: () => clientId,
    getMySlotIdx: () => mySlotIdx,
    isHost: () => role === 'host',
    isGuest: () => role === 'guest',
    isOnline: () => role === 'host' || role === 'guest',
    getConnectedCount: () => {
      let n = 0;
      guestConns.forEach((info) => {
        if (info.clientId && info.conn && info.conn.open && info.connected !== false) n++;
      });
      return n;
    }
  };
}
