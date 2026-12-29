import * as THREE from 'three';
import {
  GROUP_COLORS,
  TILES,
  STATION_RENTS,
  CHANCE_CARDS,
  CHEST_CARDS,
  TOKEN_CATALOG
} from './data.js';
import { Monopoly3DScene } from './scene3d.js';

// =========================================================
// WEB AUDIO SYNTH (Realistic Dice Clack, School Bell, Club Bass, Cash)
// =========================================================
let soundEnabled = true;
let audioCtx = null;

function getAudio() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(freq, dur = 0.08, type = 'sine', vol = 0.07, delay = 0) {
  const ctx = getAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur);
  } catch (e) {}
}

function playDiceSound() {
  [0, 0.14, 0.28, 0.45, 0.62].forEach((d, i) => {
    playTone(220 + i * 45 + Math.random() * 60, 0.055, 'triangle', 0.09, d);
  });
}
function playStepSound() { playTone(520, 0.045, 'triangle', 0.055); }
function playCashSound() {
  playTone(660, 0.09, 'sine', 0.08, 0);
  playTone(990, 0.14, 'sine', 0.08, 0.08);
}
function playPaySound() {
  playTone(280, 0.1, 'sawtooth', 0.05, 0);
  playTone(210, 0.15, 'sawtooth', 0.05, 0.09);
}
function playClubSound() {
  playTone(95, 0.18, 'sine', 0.14, 0);
  playTone(110, 0.16, 'sine', 0.12, 0.18);
  playTone(440, 0.12, 'triangle', 0.06, 0.18);
}
function playSchoolBellSound() {
  // IES Gonzalo Nazareno detention bell!
  for (let i = 0; i < 6; i++) {
    playTone(i % 2 === 0 ? 1180 : 1040, 0.07, 'square', 0.045, i * 0.07);
  }
}

// =========================================================
// GAME STATE & SETUP
// =========================================================
let scene3d = null;
let state = null;
let drawerOpen = false;

const setupConfig = {
  count: 3,
  players: [
    { name: 'Tú', isBot: false, tokenIdx: 0 },
    { name: 'Carmen (Bot)', isBot: true, tokenIdx: 1 },
    { name: 'Manolo (Bot)', isBot: true, tokenIdx: 2 },
    { name: 'Lucía (Bot)', isBot: true, tokenIdx: 3 }
  ]
};

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function createInitialState(playersCfg, startMoney, freeParkingPot) {
  const props = {};
  TILES.forEach(t => {
    if (t.type === 'property' || t.type === 'station' || t.type === 'utility') {
      props[t.id] = { owner: null, houses: 0, mortgaged: false };
    }
  });

  const players = playersCfg.map((p, idx) => {
    const tk = TOKEN_CATALOG[p.tokenIdx] || TOKEN_CATALOG[idx % TOKEN_CATALOG.length];
    return {
      id: idx,
      name: p.name.trim() || `Jugador ${idx + 1}`,
      isBot: p.isBot,
      tokenIdx: p.tokenIdx,
      emoji: tk.emoji,
      color: tk.color,
      hex: tk.hex,
      money: startMoney,
      pos: 0,
      inJail: false,
      jailTurns: 0,
      jailCards: 0,
      bankrupt: false
    };
  });

  return {
    players,
    props,
    turnIndex: 0,
    turnNumber: 1,
    phase: 'PRE_ROLL',
    dice: [5, 2],
    doublesCount: 0,
    freeParkingPot,
    pot: 0,
    chanceDeck: shuffle([...CHANCE_CARDS]),
    chestDeck: shuffle([...CHEST_CARDS]),
    pendingDebt: null,
    log: []
  };
}

function currentPlayer() { return state.players[state.turnIndex]; }
function getOwnedTileIds(pid) { return Object.keys(state.props).map(Number).filter(id => state.props[id].owner === pid); }
function getGroupTiles(group) { return TILES.filter(t => t.group === group); }
function ownsFullGroup(pid, group) { const ts = getGroupTiles(group); return ts.length > 0 && ts.every(t => state.props[t.id].owner === pid); }
function groupHasAnyMortgage(group) { return getGroupTiles(group).some(t => state.props[t.id].mortgaged); }
function countOwnedStations(pid) { return TILES.filter(t => t.type === 'station' && state.props[t.id].owner === pid && !state.props[t.id].mortgaged).length; }
function countOwnedUtilities(pid) { return TILES.filter(t => t.type === 'utility' && state.props[t.id].owner === pid && !state.props[t.id].mortgaged).length; }

function calculateRent(tile, diceTotal) {
  const info = state.props[tile.id];
  if (!info || info.owner === null || info.mortgaged) return 0;
  if (tile.type === 'station') return STATION_RENTS[countOwnedStations(info.owner)] || 50;
  if (tile.type === 'utility') return diceTotal * (countOwnedUtilities(info.owner) >= 2 ? 10 : 4);
  if (tile.type === 'property') {
    if (info.houses > 0) return tile.rents[info.houses];
    const base = tile.rents[0];
    return ownsFullGroup(info.owner, tile.group) && !groupHasAnyMortgage(tile.group) ? base * 2 : base;
  }
  return 0;
}

function canBuildOn(pid, tileId) {
  const tile = TILES[tileId];
  if (tile.type !== 'property') return false;
  const info = state.props[tileId];
  if (info.owner !== pid || info.mortgaged || info.houses >= 5) return false;
  if (!ownsFullGroup(pid, tile.group) || groupHasAnyMortgage(tile.group)) return false;
  if (state.players[pid].money < tile.houseCost) return false;
  const minH = Math.min(...getGroupTiles(tile.group).map(t => state.props[t.id].houses));
  return info.houses === minH;
}

function canSellHouseOn(pid, tileId) {
  const tile = TILES[tileId];
  if (tile.type !== 'property') return false;
  const info = state.props[tileId];
  if (info.owner !== pid || info.houses <= 0) return false;
  const maxH = Math.max(...getGroupTiles(tile.group).map(t => state.props[t.id].houses));
  return info.houses === maxH;
}

function canMortgage(pid, tileId) {
  const tile = TILES[tileId];
  const info = state.props[tileId];
  if (!info || info.owner !== pid || info.mortgaged) return false;
  if (tile.type === 'property' && getGroupTiles(tile.group).some(t => state.props[t.id].houses > 0)) return false;
  return true;
}

function addLog(icon, html) {
  state.log.unshift({ icon, html });
  if (state.log.length > 70) state.log.pop();
}

function setBanner(html) {
  document.getElementById('hud-banner').innerHTML = html;
}

// =========================================================
// RENDER HUD + SYNC 3D
// =========================================================
function renderAll() {
  if (!state) return;
  const cur = currentPlayer();

  // Sync 3D Board
  if (scene3d) {
    scene3d.syncPlayers(state.players, cur.id);
    scene3d.syncProperties(state.props, state.players);
  }

  // Pot pill
  const potEl = document.getElementById('hud-pot');
  if (state.freeParkingPot) {
    potEl.classList.remove('hidden');
    potEl.textContent = `🌳 Bote Alquería: ${state.pot}€`;
  } else {
    potEl.classList.add('hidden');
  }

  // Dice readout pill
  document.getElementById('hud-dice').textContent = `🎲 ${state.dice[0]} + ${state.dice[1]}`;

  // Players strip & drawer list
  const playersHtml = state.players.map(p => {
    const active = p.id === state.turnIndex && !p.bankrupt;
    const owned = getOwnedTileIds(p.id);
    const st = owned.filter(id => TILES[id].type === 'station').length;
    return `
      <div class="p-2.5 rounded-xl border transition ${active ? 'border-amber-400 bg-white/15 shadow-lg' : 'border-white/10 bg-black/35'} ${p.bankrupt ? 'opacity-40' : ''}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-sm shadow shrink-0" style="background:${p.color}">${p.emoji}</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-white truncate flex items-center gap-1">
                <span>${escapeHtml(p.name)}</span>
                ${p.inJail ? '<span class="px-1.5 rounded bg-orange-500/80 text-[10px]">🏫 IES</span>' : ''}
                ${p.bankrupt ? '<span class="px-1.5 rounded bg-red-600 text-[10px]">KO</span>' : ''}
              </div>
              <div class="text-[11px] text-slate-300 truncate">
                📍 ${TILES[p.pos].name} · ${owned.length} prop. ${st ? `· 🪩${st}/3` : ''}
              </div>
            </div>
          </div>
          <div class="text-sm font-black text-amber-300 tabular-nums shrink-0">${p.money}€</div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('players-list-desktop').innerHTML = playersHtml;
  document.getElementById('players-list-mobile').innerHTML = playersHtml;

  // Compact active player pill in bottom bar
  document.getElementById('active-player-chip').innerHTML = `
    <span class="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs" style="background:${cur.color}">${cur.emoji}</span>
    <span class="font-extrabold text-white truncate max-w-[115px] sm:max-w-[160px]">${escapeHtml(cur.name)}</span>
    <span class="font-black text-amber-300 tabular-nums">${cur.money}€</span>
  `;

  // Action buttons
  const isHumanTurn = !cur.isBot && !cur.bankrupt && state.phase !== 'GAME_OVER';
  const btnRoll = document.getElementById('btn-roll');
  const btnEnd = document.getElementById('btn-end-turn');
  btnRoll.classList.toggle('hidden', !(isHumanTurn && state.phase === 'PRE_ROLL'));
  btnRoll.textContent = cur.inJail ? '🎲 Dobles (Salir)' : '🎲 Tirar dados';
  btnEnd.classList.toggle('hidden', !(isHumanTurn && state.phase === 'POST_ROLL'));

  // Jail quick controls
  const jailBar = document.getElementById('jail-bar');
  const showJail = isHumanTurn && state.phase === 'PRE_ROLL' && cur.inJail;
  jailBar.classList.toggle('hidden', !showJail);
  if (showJail) {
    document.getElementById('jail-status-txt').textContent = `🏫 IES Gonzalo Nazareno (Intento ${cur.jailTurns + 1}/3)`;
    const btnPay = document.getElementById('btn-jail-pay');
    btnPay.disabled = cur.money < 50;
    btnPay.classList.toggle('opacity-45', cur.money < 50);
    document.getElementById('btn-jail-card').classList.toggle('hidden', cur.jailCards <= 0);
  }

  // Debt quick controls
  const debtBar = document.getElementById('debt-bar');
  const showDebt = isHumanTurn && state.phase === 'DEBT' && state.pendingDebt;
  debtBar.classList.toggle('hidden', !showDebt);
  if (showDebt) {
    document.getElementById('debt-txt').textContent = `⚠️ Debes ${state.pendingDebt.amount}€ (${state.pendingDebt.reason})`;
    const btnPayDebt = document.getElementById('btn-pay-debt');
    btnPayDebt.disabled = cur.money < state.pendingDebt.amount;
    btnPayDebt.classList.toggle('opacity-45', cur.money < state.pendingDebt.amount);
  }

  // Logs
  const logHtml = state.log.slice(0, 40).map(e => `
    <div class="px-2.5 py-1.5 rounded-lg bg-black/35 border border-white/10 text-slate-200 text-xs">
      <span class="mr-1">${e.icon}</span><span>${e.html}</span>
    </div>
  `).join('');
  document.getElementById('event-log-desktop').innerHTML = logHtml;
  document.getElementById('event-log-mobile').innerHTML = logHtml;
}

// =========================================================
// TURN, 3D DICE & HOP MOVEMENT
// =========================================================
function humanRoll() {
  if (!state || state.phase !== 'PRE_ROLL') return;
  const p = currentPlayer();
  if (p.isBot || p.bankrupt) return;
  performRoll();
}

function performRoll() {
  const p = currentPlayer();
  state.phase = 'MOVING';
  const d1 = 1 + Math.floor(Math.random() * 6);
  const d2 = 1 + Math.floor(Math.random() * 6);
  state.dice = [d1, d2];
  renderAll();
  setBanner(`${p.emoji} <b>${escapeHtml(p.name)}</b> lanza los dados 3D...`);
  playDiceSound();

  scene3d.rollDice3D(d1, d2, () => {
    resolveDiceRoll(d1, d2);
  });
}

function resolveDiceRoll(d1, d2) {
  const p = currentPlayer();
  const total = d1 + d2;
  const isDoubles = d1 === d2;

  if (p.inJail) {
    if (isDoubles) {
      p.inJail = false;
      p.jailTurns = 0;
      state.doublesCount = 0;
      addLog('🎓', `<b>${escapeHtml(p.name)}</b> saca dobles (${d1}+${d2}) y sale libre del <b>IES Gonzalo Nazareno</b>.`);
      setBanner(`🎓 ¡Dobles (${d1}+${d2})! Sales libre del Gonzalo Nazareno.`);
      animateSteps3D(p, total, false);
      return;
    } else {
      p.jailTurns++;
      if (p.jailTurns >= 3) {
        p.inJail = false;
        p.jailTurns = 0;
        addLog('🏫', `<b>${escapeHtml(p.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga 50€ y sale (${d1}+${d2}).`);
        chargePlayer(p, 50, null, 'Fianza del Gonzalo Nazareno', () => {
          if (!p.bankrupt) animateSteps3D(p, total, false);
        });
        return;
      } else {
        addLog('🏫', `<b>${escapeHtml(p.name)}</b> saca ${d1}+${d2} y sigue castigado en el <b>Gonzalo Nazareno</b> (${p.jailTurns}/3).`);
        setBanner(`🏫 ${d1}+${d2}: sigues en el Gonzalo Nazareno.`);
        state.phase = 'POST_ROLL';
        renderAll();
        scheduleBotContinue();
        return;
      }
    }
  }

  if (isDoubles) {
    state.doublesCount++;
    if (state.doublesCount >= 3) {
      addLog('🚨', `<b>${escapeHtml(p.name)}</b> saca 3 dobles seguidos. ¡Directo al <b>IES Gonzalo Nazareno</b>!`);
      sendToJail(p);
      state.phase = 'POST_ROLL';
      renderAll();
      scheduleBotContinue();
      return;
    }
  } else {
    state.doublesCount = 0;
  }

  addLog('🎲', `<b>${escapeHtml(p.name)}</b> saca <b>${d1} + ${d2} = ${total}</b>${isDoubles ? ' (¡Dobles!)' : ''}.`);
  setBanner(`${p.emoji} <b>${escapeHtml(p.name)}</b> avanza ${total} casillas...`);
  animateSteps3D(p, total, isDoubles);
}

function animateSteps3D(player, steps, grantExtraRoll) {
  let rem = steps;
  const doNext = () => {
    if (rem <= 0) {
      handleLanding(player, grantExtraRoll);
      return;
    }
    rem--;
    player.pos = (player.pos + 1) % 40;
    playStepSound();
    if (player.pos === 0) {
      player.money += 200;
      playCashSound();
      const tr = scene3d.getTileTransform(0);
      scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.7, tr.z), 0xfacc15, 22);
      addLog('🏛️', `<b>${escapeHtml(player.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+200€</b>.`);
    }
    const slotIdx = state.players.filter(o => !o.bankrupt && o.id !== player.id && o.pos === player.pos && !o.inJail).length;
    scene3d.animateTokenStep(player.id, player.pos, false, slotIdx, () => {
      renderAll();
      doNext();
    });
  };
  doNext();
}

function moveDirectlyTo(player, targetId, passGoBonus = true, grantExtraRoll = false) {
  if (passGoBonus && targetId < player.pos) {
    player.money += 200;
    playCashSound();
    addLog('🏛️', `<b>${escapeHtml(player.name)}</b> pasa por la Salida y cobra <b>+200€</b>.`);
  }
  player.pos = targetId;
  scene3d.animateTokenStep(player.id, targetId, false, 0, () => {
    renderAll();
    handleLanding(player, grantExtraRoll);
  });
}

function sendToJail(player) {
  playSchoolBellSound();
  player.pos = 10;
  player.inJail = true;
  player.jailTurns = 0;
  state.doublesCount = 0;
  setBanner(`🏫 ¡Suena el timbre! <b>${escapeHtml(player.name)}</b> va directo al IES Gonzalo Nazareno.`);
  scene3d.animateTokenStep(player.id, 10, true, 0, () => {
    const tr = scene3d.getTileTransform(10);
    scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.9, tr.z), 0xf97316, 18);
    renderAll();
  });
}

function finishActionPhase(grantExtraRoll) {
  const p = currentPlayer();
  if (state.phase === 'GAME_OVER') return;
  if (p.bankrupt) { endTurn(); return; }
  if (grantExtraRoll && !p.inJail) {
    state.phase = 'PRE_ROLL';
    setBanner(`🎲 ¡Dobles! <b>${escapeHtml(p.name)}</b> vuelve a tirar.`);
    renderAll();
    if (p.isBot) setTimeout(() => runBotTurn(), 700);
  } else {
    state.phase = 'POST_ROLL';
    renderAll();
    scheduleBotContinue();
  }
}

function handleLanding(player, grantExtraRoll) {
  const tile = TILES[player.pos];
  const diceTotal = state.dice[0] + state.dice[1];
  state.phase = 'ACTION';
  setBanner(`${player.emoji} <b>${escapeHtml(player.name)}</b> llega a <b>${tile.name}</b>.`);
  if (scene3d.cameraMode === 'auto') scene3d.focusCameraOnTile(tile.id);
  renderAll();

  if (tile.type === 'station') playClubSound();

  if (tile.type === 'go') { finishActionPhase(grantExtraRoll); return; }
  if (tile.type === 'jail') {
    addLog('🏫', `<b>${escapeHtml(player.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`);
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'gojail') {
    addLog('🚨', `<b>${escapeHtml(player.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`);
    sendToJail(player);
    finishActionPhase(false);
    return;
  }
  if (tile.type === 'parking') {
    if (state.freeParkingPot && state.pot > 0) {
      const won = state.pot;
      state.pot = 0;
      player.money += won;
      playCashSound();
      const tr = scene3d.getTileTransform(20);
      scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.9, tr.z), 0x84cc16, 26);
      addLog('🌳', `<b>${escapeHtml(player.name)}</b> se lleva el bote del Parque de la Alquería: <b>+${won}€</b>.`);
      setBanner(`🌳 ¡Bote del Parque de la Alquería! +${won}€`);
    } else {
      addLog('🌳', `<b>${escapeHtml(player.name)}</b> pasea por el Parque de la Alquería.`);
    }
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'festivity') {
    player.money += tile.bonus;
    playCashSound();
    const tr = scene3d.getTileTransform(35);
    scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.9, tr.z), 0xf43f5e, 24);
    addLog('🌸', `<b>${escapeHtml(player.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${tile.bonus}€</b>.`);
    setBanner(`🌸 ¡Viva la Romería de Valme! +${tile.bonus}€`);
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'tax') {
    addLog('💸', `<b>${escapeHtml(player.name)}</b> paga <b>${tile.amount}€</b> por ${tile.name}.`);
    chargePlayer(player, tile.amount, null, tile.name, () => finishActionPhase(grantExtraRoll));
    return;
  }
  if (tile.type === 'chance' || tile.type === 'chest') {
    drawCard(player, tile.type, grantExtraRoll);
    return;
  }

  const info = state.props[tile.id];
  if (info.owner === null) {
    if (player.isBot) botDecidePurchase(player, tile, grantExtraRoll);
    else showBuyModal(player, tile, grantExtraRoll);
  } else if (info.owner === player.id) {
    addLog('🏠', `<b>${escapeHtml(player.name)}</b> pasa por su propiedad (${tile.name}).`);
    finishActionPhase(grantExtraRoll);
  } else if (info.mortgaged) {
    addLog('📄', `${tile.name} está hipotecada. <b>${escapeHtml(player.name)}</b> no paga.`);
    finishActionPhase(grantExtraRoll);
  } else {
    const owner = state.players[info.owner];
    const rent = calculateRent(tile, diceTotal);
    const note = tile.type === 'station' ? ` (${countOwnedStations(owner.id)}/3 estaciones)` : '';
    addLog('💶', `<b>${escapeHtml(player.name)}</b> paga <b>${rent}€</b> a <b>${escapeHtml(owner.name)}</b> por ${tile.name}${note}.`);
    setBanner(`💶 Alquiler en ${tile.name}: <b>${rent}€</b> para ${escapeHtml(owner.name)}`);
    chargePlayer(player, rent, owner.id, `Alquiler de ${tile.name}`, () => finishActionPhase(grantExtraRoll));
  }
}

// =========================================================
// CHARGE, DEBT, BANKRUPTCY & VICTORY
// =========================================================
function chargePlayer(player, amount, creditorId, reason, onResolved) {
  if (player.money >= amount) {
    player.money -= amount;
    playPaySound();
    if (creditorId !== null) state.players[creditorId].money += amount;
    else if (state.freeParkingPot) state.pot += amount;
    renderAll();
    if (onResolved) onResolved();
    return;
  }
  if (player.isBot) {
    botRaiseFunds(player, amount);
    if (player.money >= amount) {
      player.money -= amount;
      if (creditorId !== null) state.players[creditorId].money += amount;
      else if (state.freeParkingPot) state.pot += amount;
      renderAll();
      if (onResolved) onResolved();
    } else {
      executeBankruptcy(player, creditorId);
      renderAll();
      checkVictory();
      if (state.phase !== 'GAME_OVER' && onResolved) onResolved();
    }
  } else {
    state.phase = 'DEBT';
    state.pendingDebt = { amount, creditorId, reason, onResolved };
    setBanner(`⚠️ Te faltan ${amount - player.money}€ para pagar <b>${reason}</b>.`);
    renderAll();
  }
}

function retryPayDebt() {
  if (!state || state.phase !== 'DEBT' || !state.pendingDebt) return;
  const p = currentPlayer();
  const debt = state.pendingDebt;
  if (p.money < debt.amount) return;
  p.money -= debt.amount;
  playPaySound();
  if (debt.creditorId !== null) state.players[debt.creditorId].money += debt.amount;
  else if (state.freeParkingPot) state.pot += debt.amount;
  const cb = debt.onResolved;
  state.pendingDebt = null;
  addLog('✅', `<b>${escapeHtml(p.name)}</b> salda su deuda de ${debt.amount}€.`);
  renderAll();
  if (cb) cb();
}

function declareBankruptcy() {
  if (!state || state.phase !== 'DEBT' || !state.pendingDebt) return;
  const p = currentPlayer();
  const credId = state.pendingDebt.creditorId;
  state.pendingDebt = null;
  executeBankruptcy(p, credId);
  renderAll();
  if (!checkVictory()) endTurn();
}

function executeBankruptcy(player, creditorId) {
  player.bankrupt = true;
  const cash = Math.max(0, player.money);
  player.money = 0;
  if (creditorId !== null && !state.players[creditorId].bankrupt) {
    const cred = state.players[creditorId];
    cred.money += cash;
    cred.jailCards += player.jailCards;
    getOwnedTileIds(player.id).forEach(id => { state.props[id].owner = creditorId; state.props[id].houses = 0; });
    addLog('💀', `<b>${escapeHtml(player.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${escapeHtml(cred.name)}</b>.`);
  } else {
    getOwnedTileIds(player.id).forEach(id => { state.props[id] = { owner: null, houses: 0, mortgaged: false }; });
    addLog('💀', `<b>${escapeHtml(player.name)}</b> cae en <b>bancarrota</b>.`);
  }
  player.jailCards = 0;
}

function checkVictory() {
  const alive = state.players.filter(p => !p.bankrupt);
  if (alive.length === 1) {
    state.phase = 'GAME_OVER';
    const w = alive[0];
    playCashSound();
    scene3d.celebrateVictory();
    document.getElementById('victory-content').innerHTML = `
      <div class="text-5xl">${w.emoji}</div>
      <div class="text-xs font-black uppercase tracking-widest text-amber-400">¡Victoria Nazarena!</div>
      <h2 class="text-2xl font-black text-white">${escapeHtml(w.name)} domina Dos Hermanas</h2>
      <p class="text-xs text-slate-300">Termina con <b>${w.money}€</b> y <b>${getOwnedTileIds(w.id).length} propiedades</b> en ${state.turnNumber} rondas.</p>
      <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm cursor-pointer">
        Jugar otra partida 3D
      </button>
    `;
    document.getElementById('victory-modal').classList.remove('hidden');
    return true;
  }
  return false;
}

// =========================================================
// JAIL, CARDS & BUY MODAL
// =========================================================
function payJailFine() {
  const p = currentPlayer();
  if (!p.inJail || p.money < 50 || state.phase !== 'PRE_ROLL') return;
  p.money -= 50;
  if (state.freeParkingPot) state.pot += 50;
  p.inJail = false;
  p.jailTurns = 0;
  playPaySound();
  addLog('🏫', `<b>${escapeHtml(p.name)}</b> paga 50€ y sale del <b>IES Gonzalo Nazareno</b>.`);
  setBanner('🏫 Saliste del Gonzalo Nazareno. ¡Tira los dados!');
  renderAll();
}

function useJailCard() {
  const p = currentPlayer();
  if (!p.inJail || p.jailCards <= 0 || state.phase !== 'PRE_ROLL') return;
  p.jailCards--;
  p.inJail = false;
  p.jailTurns = 0;
  playCashSound();
  addLog('📄', `<b>${escapeHtml(p.name)}</b> usa su justificante para salir del <b>IES Gonzalo Nazareno</b>.`);
  setBanner('📄 Justificante aceptado. ¡Tira los dados!');
  renderAll();
}

function drawCard(player, deckType, grantExtraRoll) {
  const isChance = deckType === 'chance';
  const deck = isChance ? state.chanceDeck : state.chestDeck;
  if (deck.length === 0) {
    if (isChance) state.chanceDeck = shuffle([...CHANCE_CARDS]);
    else state.chestDeck = shuffle([...CHEST_CARDS]);
  }
  const card = (isChance ? state.chanceDeck : state.chestDeck).shift();

  const applyEffect = () => {
    document.getElementById('card-modal').classList.add('hidden');
    addLog(isChance ? '🍀' : '🏛️', `<b>${escapeHtml(player.name)}</b>: ${card.text}`);
    switch (card.action) {
      case 'gain': player.money += card.amount; playCashSound(); renderAll(); finishActionPhase(grantExtraRoll); break;
      case 'pay': chargePlayer(player, card.amount, null, isChance ? 'Suerte' : 'Caja Nazarena', () => finishActionPhase(grantExtraRoll)); break;
      case 'jail': sendToJail(player); finishActionPhase(false); break;
      case 'jailCard': player.jailCards++; playCashSound(); renderAll(); finishActionPhase(grantExtraRoll); break;
      case 'moveTo': moveDirectlyTo(player, card.target, true, grantExtraRoll); break;
      case 'moveBack':
        player.pos = (player.pos - card.steps + 40) % 40;
        scene3d.animateTokenStep(player.id, player.pos, false, 0, () => { renderAll(); handleLanding(player, grantExtraRoll); });
        break;
      case 'repairs': {
        let total = 0;
        getOwnedTileIds(player.id).forEach(id => {
          const h = state.props[id].houses;
          if (h === 5) total += card.hotel;
          else if (h > 0) total += h * card.house;
        });
        if (total > 0) chargePlayer(player, total, null, 'Reformas', () => finishActionPhase(grantExtraRoll));
        else finishActionPhase(grantExtraRoll);
        break;
      }
      case 'payEach': {
        const others = state.players.filter(o => !o.bankrupt && o.id !== player.id);
        const total = others.length * card.amount;
        chargePlayer(player, total, null, 'Ronda de tapas', () => {
          if (!player.bankrupt) {
            if (state.freeParkingPot) state.pot = Math.max(0, state.pot - total);
            others.forEach(o => o.money += card.amount);
            renderAll();
          }
          finishActionPhase(grantExtraRoll);
        });
        break;
      }
      case 'collectEach': {
        const others = state.players.filter(o => !o.bankrupt && o.id !== player.id);
        let col = 0;
        others.forEach(o => { const paid = Math.min(o.money, card.amount); o.money -= paid; col += paid; });
        player.money += col;
        playCashSound();
        renderAll();
        finishActionPhase(grantExtraRoll);
        break;
      }
    }
  };

  if (player.isBot) {
    setBanner(`${isChance ? '🍀' : '🏛️'} ${card.text}`);
    setTimeout(applyEffect, 950);
  } else {
    document.getElementById('card-content').innerHTML = `
      <div class="${isChance ? 'bg-emerald-700' : 'bg-amber-600'} text-white px-5 py-3.5 flex items-center justify-between">
        <span class="font-black text-sm uppercase tracking-wider">${isChance ? '🍀 Suerte' : '🏛️ Caja Nazarena'}</span>
        <span class="text-lg">${isChance ? '🎲' : '📜'}</span>
      </div>
      <div class="p-5 space-y-4 text-center">
        <p class="text-sm font-semibold text-white leading-relaxed">${card.text}</p>
        <button id="card-ok-btn" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Aceptar</button>
      </div>
    `;
    document.getElementById('card-modal').classList.remove('hidden');
    document.getElementById('card-ok-btn').onclick = applyEffect;
  }
}

function showBuyModal(player, tile, grantExtraRoll) {
  const grp = GROUP_COLORS[tile.group];
  const canAfford = player.money >= tile.price;

  let table = '';
  if (tile.type === 'station') {
    table = `
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="font-extrabold text-amber-300">🪩 Red Nocturna (Solo 3 Estaciones)</div>
        <div class="flex justify-between"><span>1 estación:</span><b>50€</b></div>
        <div class="flex justify-between"><span>2 estaciones:</span><b>100€</b></div>
        <div class="flex justify-between"><span>Las 3 (Privé + La B3 + Club Kristal):</span><b>200€</b></div>
      </div>`;
  } else if (tile.type === 'utility') {
    table = `
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="flex justify-between"><span>1 servicio:</span><b>4 × tirada</b></div>
        <div class="flex justify-between"><span>Luz + Agua:</span><b>10 × tirada</b></div>
      </div>`;
  } else {
    table = `
      <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
        <div class="flex justify-between"><span>Alquiler base:</span><b>${tile.rents[0]}€</b></div>
        <div class="flex justify-between"><span>Grupo completo:</span><b>${tile.rents[0] * 2}€</b></div>
        <div class="flex justify-between"><span>1 casa / 4 casas:</span><b>${tile.rents[1]}€ / ${tile.rents[4]}€</b></div>
        <div class="flex justify-between"><span>🏨 Hotel:</span><b>${tile.rents[5]}€</b></div>
        <div class="flex justify-between pt-1 border-t border-white/10"><span>Precio casa:</span><b>${tile.houseCost}€</b></div>
      </div>`;
  }

  document.getElementById('decision-content').innerHTML = `
    <div style="background:${grp.bg};color:${grp.text};" class="px-5 py-4 text-center">
      <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${grp.name}</div>
      <div class="text-lg font-black mt-0.5">${tile.icon ? tile.icon + ' ' : ''}${tile.name}</div>
    </div>
    <div class="p-5 space-y-4">
      <div class="flex items-center justify-between text-sm text-white">
        <span class="text-slate-300 font-semibold">Precio</span>
        <span class="text-2xl font-black text-amber-300">${tile.price}€</span>
      </div>
      ${table}
      <div class="flex justify-between text-xs text-slate-300">
        <span>Tu saldo:</span>
        <b class="${canAfford ? 'text-emerald-400' : 'text-red-400'}">${player.money}€</b>
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <button id="btn-decline-buy" class="py-2.5 rounded-xl border border-white/20 bg-white/5 text-white font-bold text-xs cursor-pointer">Pasar</button>
        <button id="btn-confirm-buy" ${canAfford ? '' : 'disabled'} class="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer ${canAfford ? '' : 'opacity-40 cursor-not-allowed'}">Comprar (${tile.price}€)</button>
      </div>
    </div>
  `;

  const modal = document.getElementById('decision-modal');
  modal.classList.remove('hidden');

  document.getElementById('btn-confirm-buy').onclick = () => {
    player.money -= tile.price;
    state.props[tile.id].owner = player.id;
    playCashSound();
    const tr = scene3d.getTileTransform(tile.id);
    scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.5, tr.z), player.hex, 16);
    addLog('🏷️', `<b>${escapeHtml(player.name)}</b> compra <b>${tile.name}</b> por <b>${tile.price}€</b>.`);
    modal.classList.add('hidden');
    renderAll();
    finishActionPhase(grantExtraRoll);
  };
  document.getElementById('btn-decline-buy').onclick = () => {
    addLog('⏭️', `<b>${escapeHtml(player.name)}</b> pasa de comprar ${tile.name}.`);
    modal.classList.add('hidden');
    finishActionPhase(grantExtraRoll);
  };
}

// =========================================================
// END TURN & BOTS
// =========================================================
function endTurn() {
  if (!state || state.phase === 'GAME_OVER') return;
  let next = (state.turnIndex + 1) % state.players.length;
  let loops = 0;
  while (state.players[next].bankrupt && loops < state.players.length) {
    next = (next + 1) % state.players.length;
    loops++;
  }
  if (next <= state.turnIndex) state.turnNumber++;
  state.turnIndex = next;
  state.doublesCount = 0;
  state.phase = 'PRE_ROLL';
  const p = currentPlayer();
  setBanner(`Turno de ${p.emoji} <b>${escapeHtml(p.name)}</b>`);
  if (scene3d.cameraMode === 'auto') scene3d.focusCameraOnTile(p.pos);
  renderAll();
  if (p.isBot && !p.bankrupt) setTimeout(() => runBotTurn(), 650);
}

function scheduleBotContinue() {
  const p = currentPlayer();
  if (!p.isBot || p.bankrupt || state.phase === 'GAME_OVER') return;
  setTimeout(() => {
    botBuildHouses(p);
    renderAll();
    setTimeout(() => endTurn(), 600);
  }, 600);
}

function runBotTurn() {
  if (!state || state.phase !== 'PRE_ROLL') return;
  const p = currentPlayer();
  if (!p.isBot || p.bankrupt) return;
  if (p.inJail) {
    if (p.jailCards > 0) {
      p.jailCards--; p.inJail = false; p.jailTurns = 0;
      addLog('📄', `<b>${escapeHtml(p.name)}</b> usa justificante en el Gonzalo Nazareno.`);
    } else if (p.money >= 320 && p.jailTurns >= 1) {
      p.money -= 50; if (state.freeParkingPot) state.pot += 50;
      p.inJail = false; p.jailTurns = 0;
      addLog('🏫', `<b>${escapeHtml(p.name)}</b> paga 50€ y sale del Gonzalo Nazareno.`);
    }
  }
  botUnmortgage(p);
  botBuildHouses(p);
  performRoll();
}

function botDecidePurchase(bot, tile, grantExtraRoll) {
  const wants = bot.money >= tile.price + (tile.type === 'station' ? 40 : 120);
  setTimeout(() => {
    if (wants) {
      bot.money -= tile.price;
      state.props[tile.id].owner = bot.id;
      playCashSound();
      const tr = scene3d.getTileTransform(tile.id);
      scene3d.spawnBurst(new THREE.Vector3(tr.x, 0.5, tr.z), bot.hex, 12);
      addLog('🏷️', `<b>${escapeHtml(bot.name)}</b> compra <b>${tile.name}</b> por <b>${tile.price}€</b>.`);
    } else {
      addLog('⏭️', `<b>${escapeHtml(bot.name)}</b> pasa de comprar ${tile.name}.`);
    }
    renderAll();
    finishActionPhase(grantExtraRoll);
  }, 550);
}

function botBuildHouses(bot) {
  let built = true;
  while (built) {
    built = false;
    for (const tile of TILES) {
      if (tile.type === 'property' && canBuildOn(bot.id, tile.id) && bot.money - tile.houseCost >= 220) {
        bot.money -= tile.houseCost;
        state.props[tile.id].houses++;
        addLog('🏗️', `<b>${escapeHtml(bot.name)}</b> construye en <b>${tile.name}</b>.`);
        built = true;
        break;
      }
    }
  }
}

function botUnmortgage(bot) {
  for (const id of getOwnedTileIds(bot.id)) {
    const info = state.props[id];
    const cost = Math.ceil((TILES[id].price / 2) * 1.1);
    if (info.mortgaged && bot.money - cost >= 260) {
      bot.money -= cost; info.mortgaged = false;
      addLog('🔓', `<b>${escapeHtml(bot.name)}</b> deshipoteca <b>${TILES[id].name}</b>.`);
    }
  }
}

function botRaiseFunds(bot, needed) {
  let changed = true;
  while (bot.money < needed && changed) {
    changed = false;
    for (const id of getOwnedTileIds(bot.id)) {
      if (canSellHouseOn(bot.id, id)) {
        state.props[id].houses--;
        bot.money += Math.floor(TILES[id].houseCost / 2);
        changed = true;
        if (bot.money >= needed) break;
      }
    }
  }
  for (const id of getOwnedTileIds(bot.id)) {
    if (bot.money >= needed) break;
    if (canMortgage(bot.id, id)) {
      state.props[id].mortgaged = true;
      bot.money += Math.floor(TILES[id].price / 2);
    }
  }
}

// =========================================================
// TILE INSPECTOR, PROPERTIES & TRADE MODALS
// =========================================================
function buildHouse(tileId) {
  const cur = currentPlayer();
  if (!canBuildOn(cur.id, tileId)) return;
  const tile = TILES[tileId];
  cur.money -= tile.houseCost;
  state.props[tileId].houses++;
  playCashSound();
  addLog('🏗️', `<b>${escapeHtml(cur.name)}</b> construye en <b>${tile.name}</b> (-${tile.houseCost}€).`);
  renderAll();
}

function sellHouse(tileId) {
  const cur = currentPlayer();
  if (!canSellHouseOn(cur.id, tileId)) return;
  const tile = TILES[tileId];
  state.props[tileId].houses--;
  cur.money += Math.floor(tile.houseCost / 2);
  playCashSound();
  renderAll();
}

function mortgageProp(tileId) {
  const cur = currentPlayer();
  if (!canMortgage(cur.id, tileId)) return;
  state.props[tileId].mortgaged = true;
  cur.money += Math.floor(TILES[tileId].price / 2);
  playCashSound();
  renderAll();
}

function unmortgageProp(tileId) {
  const cur = currentPlayer();
  const info = state.props[tileId];
  const cost = Math.ceil((TILES[tileId].price / 2) * 1.1);
  if (!info || info.owner !== cur.id || !info.mortgaged || cur.money < cost) return;
  cur.money -= cost;
  info.mortgaged = false;
  playPaySound();
  renderAll();
}

function openTileInspector(tileId) {
  if (!state) return;
  const tile = TILES[tileId];
  const content = document.getElementById('tile-modal-content');

  if (tile.type === 'property' || tile.type === 'station' || tile.type === 'utility') {
    const grp = GROUP_COLORS[tile.group];
    const info = state.props[tile.id];
    const owner = info.owner !== null ? state.players[info.owner] : null;
    const cur = currentPlayer();
    const isOwnerTurn = owner && owner.id === cur.id && !cur.isBot;

    let body = '';
    if (tile.type === 'property') {
      body = `
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>Base / Monopolio</span><b>${tile.rents[0]}€ / ${tile.rents[0] * 2}€</b></div>
          <div class="flex justify-between"><span>1 / 2 / 3 / 4 Casas</span><b>${tile.rents[1]} / ${tile.rents[2]} / ${tile.rents[3]} / ${tile.rents[4]}€</b></div>
          <div class="flex justify-between"><span>🏨 Hotel</span><b>${tile.rents[5]}€</b></div>
          <div class="flex justify-between pt-1 border-t border-white/10"><span>Casa: ${tile.houseCost}€</span><b>Hipoteca: ${tile.price / 2}€</b></div>
        </div>`;
    } else if (tile.type === 'station') {
      body = `
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="font-bold text-amber-300">🪩 Privé · La B3 · Club Kristal (3 Estaciones)</div>
          <div class="flex justify-between"><span>1 estación:</span><b>50€</b></div>
          <div class="flex justify-between"><span>2 estaciones:</span><b>100€</b></div>
          <div class="flex justify-between"><span>Las 3 estaciones:</span><b>200€</b></div>
        </div>`;
    } else {
      body = `
        <div class="text-xs space-y-1 bg-black/35 p-3 rounded-xl border border-white/10 text-slate-200">
          <div class="flex justify-between"><span>1 servicio:</span><b>4 × tirada</b></div>
          <div class="flex justify-between"><span>Luz + Agua:</span><b>10 × tirada</b></div>
        </div>`;
    }

    let actions = '';
    if (isOwnerTurn) {
      const canB = canBuildOn(cur.id, tile.id);
      const canS = canSellHouseOn(cur.id, tile.id);
      const canM = canMortgage(cur.id, tile.id);
      const uCost = Math.ceil((tile.price / 2) * 1.1);
      const canU = info.mortgaged && cur.money >= uCost;
      actions = `
        <div class="flex flex-wrap gap-2">
          ${tile.type === 'property' ? `
            <button onclick="window.app.buildHouse(${tile.id}); window.app.inspect(${tile.id});" ${canB ? '' : 'disabled'} class="flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs cursor-pointer ${canB ? '' : 'opacity-35'}">+ Casa (${tile.houseCost}€)</button>
            <button onclick="window.app.sellHouse(${tile.id}); window.app.inspect(${tile.id});" ${canS ? '' : 'disabled'} class="flex-1 py-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs cursor-pointer ${canS ? '' : 'opacity-35'}">- Casa</button>
          ` : ''}
          ${!info.mortgaged ? `
            <button onclick="window.app.mortgage(${tile.id}); window.app.inspect(${tile.id});" ${canM ? '' : 'disabled'} class="w-full py-2 rounded-lg border border-white/20 text-white font-bold text-xs cursor-pointer ${canM ? '' : 'opacity-35'}">🏦 Hipotecar (+${tile.price / 2}€)</button>
          ` : `
            <button onclick="window.app.unmortgage(${tile.id}); window.app.inspect(${tile.id});" ${canU ? '' : 'disabled'} class="w-full py-2 rounded-lg bg-sky-500 text-slate-950 font-black text-xs cursor-pointer ${canU ? '' : 'opacity-35'}">🔓 Deshipotecar (-${uCost}€)</button>
          `}
        </div>`;
    }

    content.innerHTML = `
      <div style="background:${grp.bg};color:${grp.text};" class="px-5 py-4 text-center">
        <div class="text-[11px] uppercase tracking-widest opacity-85 font-bold">${grp.name} · ${tile.price}€</div>
        <div class="text-lg font-black">${tile.icon ? tile.icon + ' ' : ''}${tile.name}</div>
      </div>
      <div class="p-5 space-y-3 text-white">
        <div class="flex justify-between text-xs"><span class="text-slate-300">Propietario</span><b>${owner ? `${owner.emoji} ${escapeHtml(owner.name)}` : 'Libre'}</b></div>
        ${body}
        ${actions}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2 rounded-xl border border-white/20 text-xs font-bold cursor-pointer">Cerrar</button>
      </div>
    `;
  } else {
    const desc = {
      go: 'Plaza de la Constitución (Ayuntamiento). Cobra 200€ al pasar.',
      jail: 'IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura (sal con dobles, 50€ o justificante).',
      parking: 'Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos.',
      gojail: '¡Directo al IES Gonzalo Nazareno sin cobrar la Salida!',
      chance: 'Casilla de Suerte nazarena.',
      chest: 'Casilla de Caja Nazarena.',
      tax: `Impuesto municipal: ${tile.amount}€.`,
      festivity: `¡Romería de Valme! Cobras +${tile.bonus}€ de celebración.`
    };
    content.innerHTML = `
      <div class="p-5 space-y-3 text-center text-white">
        <div class="text-4xl">${tile.icon || '📍'}</div>
        <h3 class="text-lg font-black">${tile.name}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${desc[tile.type] || ''}</p>
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Cerrar</button>
      </div>
    `;
  }
  document.getElementById('tile-modal').classList.remove('hidden');
}

function openPropertiesModal() {
  if (!state) return;
  const cur = currentPlayer();
  if (cur.isBot) return;
  renderPropertiesModal();
  document.getElementById('props-modal').classList.remove('hidden');
}

function renderPropertiesModal() {
  const cur = currentPlayer();
  const owned = getOwnedTileIds(cur.id);
  const body = document.getElementById('props-modal-body');
  if (owned.length === 0) {
    body.innerHTML = `<div class="text-center py-8 text-xs text-slate-300">Todavía no tienes propiedades. ¡Compra calles o estaciones (Privé, La B3, Club Kristal)!</div>`;
    return;
  }
  body.innerHTML = `
    <div class="flex justify-between text-xs text-white pb-2 border-b border-white/15">
      <span>${cur.emoji} <b>${escapeHtml(cur.name)}</b></span>
      <span class="font-black text-amber-300">Saldo: ${cur.money}€</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      ${owned.map(id => {
        const tile = TILES[id];
        const info = state.props[id];
        const grp = GROUP_COLORS[tile.group];
        const canB = canBuildOn(cur.id, id);
        const canS = canSellHouseOn(cur.id, id);
        const canM = canMortgage(cur.id, id);
        const uCost = Math.ceil((tile.price / 2) * 1.1);
        const canU = info.mortgaged && cur.money >= uCost;
        return `
          <div class="rounded-xl border border-white/15 bg-black/35 overflow-hidden">
            <div style="background:${grp.bg};color:${grp.text};" class="px-3 py-2 flex justify-between text-xs font-black">
              <span>${tile.icon ? tile.icon + ' ' : ''}${tile.name}</span>
              <span>${info.houses === 5 ? '🏨' : info.houses > 0 ? '🏠×' + info.houses : ''}</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="flex flex-wrap gap-1.5">
                ${tile.type === 'property' ? `
                  <button onclick="window.app.buildHouse(${id}); window.app.renderProps();" ${canB ? '' : 'disabled'} class="flex-1 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black cursor-pointer ${canB ? '' : 'opacity-30'}">+Casa (${tile.houseCost}€)</button>
                  <button onclick="window.app.sellHouse(${id}); window.app.renderProps();" ${canS ? '' : 'disabled'} class="flex-1 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-black cursor-pointer ${canS ? '' : 'opacity-30'}">-Casa</button>
                ` : ''}
                ${!info.mortgaged ? `
                  <button onclick="window.app.mortgage(${id}); window.app.renderProps();" ${canM ? '' : 'disabled'} class="w-full py-1.5 rounded-lg border border-white/20 text-white font-bold cursor-pointer ${canM ? '' : 'opacity-30'}">Hipotecar (+${tile.price / 2}€)</button>
                ` : `
                  <button onclick="window.app.unmortgage(${id}); window.app.renderProps();" ${canU ? '' : 'disabled'} class="w-full py-1.5 rounded-lg bg-sky-500 text-slate-950 font-black cursor-pointer ${canU ? '' : 'opacity-30'}">Deshipotecar (-${uCost}€)</button>
                `}
              </div>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

function getTradableIds(pid) {
  return getOwnedTileIds(pid).filter(id => {
    const t = TILES[id];
    return t.type !== 'property' || !getGroupTiles(t.group).some(g => state.props[g.id].houses > 0);
  });
}

function openTradeModal() {
  if (!state) return;
  const cur = currentPlayer();
  if (cur.isBot || state.phase === 'MOVING' || state.phase === 'GAME_OVER') return;
  const targets = state.players.filter(p => !p.bankrupt && p.id !== cur.id);
  if (!targets.length) return;
  renderTradeModal(targets[0].id);
  document.getElementById('trade-modal').classList.remove('hidden');
}

function renderTradeModal(targetId) {
  const cur = currentPlayer();
  const targets = state.players.filter(p => !p.bankrupt && p.id !== cur.id);
  const partner = state.players[targetId];
  const myP = getTradableIds(cur.id);
  const thP = getTradableIds(partner.id);
  document.getElementById('trade-modal-body').innerHTML = `
    <div class="flex items-center justify-between gap-2 text-xs text-white">
      <span class="font-bold">Negociar con:</span>
      <select onchange="window.app.renderTrade(Number(this.value))" class="px-3 py-1.5 rounded-lg bg-slate-800 border border-white/20 text-white font-bold">
        ${targets.map(t => `<option value="${t.id}" ${t.id === partner.id ? 'selected' : ''}>${t.emoji} ${escapeHtml(t.name)} (${t.money}€)</option>`).join('')}
      </select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white">
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Ofreces (${cur.emoji} ${escapeHtml(cur.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-off-m" type="number" min="0" max="${cur.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${myP.length ? myP.map(id => `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-off-p" value="${id}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${GROUP_COLORS[TILES[id].group].bg}"></span><span>${TILES[id].name}</span></label>`).join('') : '<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
      <div class="p-3 rounded-xl bg-black/35 border border-white/10 space-y-2">
        <div class="font-extrabold">Pides (${partner.emoji} ${escapeHtml(partner.name)})</div>
        <label class="flex justify-between items-center"><span>Dinero €</span><input id="t-req-m" type="number" min="0" max="${partner.money}" value="0" class="w-20 px-2 py-1 rounded bg-slate-800 border border-white/20 text-right font-bold" /></label>
        <div class="space-y-1 max-h-36 overflow-y-auto">${thP.length ? thP.map(id => `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="t-req-p" value="${id}" /><span class="w-2.5 h-2.5 rounded-sm" style="background:${GROUP_COLORS[TILES[id].group].bg}"></span><span>${TILES[id].name}</span></label>`).join('') : '<span class="text-slate-400">Sin propiedades</span>'}</div>
      </div>
    </div>
    <div id="t-fb" class="text-xs font-bold text-center text-red-400 hidden"></div>
    <button onclick="window.app.execTrade(${partner.id})" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer">Proponer trato</button>
  `;
}

function executeTrade(partnerId) {
  const cur = currentPlayer();
  const partner = state.players[partnerId];
  const offM = Math.max(0, Math.min(cur.money, parseInt(document.getElementById('t-off-m').value, 10) || 0));
  const reqM = Math.max(0, Math.min(partner.money, parseInt(document.getElementById('t-req-m').value, 10) || 0));
  const offP = [...document.querySelectorAll('.t-off-p:checked')].map(el => Number(el.value));
  const reqP = [...document.querySelectorAll('.t-req-p:checked')].map(el => Number(el.value));
  const fb = document.getElementById('t-fb');
  if (!offM && !reqM && !offP.length && !reqP.length) {
    fb.textContent = 'Selecciona dinero o alguna propiedad.'; fb.classList.remove('hidden'); return;
  }
  if (partner.isBot) {
    const val = ids => ids.reduce((s, id) => s + (state.props[id].mortgaged ? TILES[id].price * 0.6 : TILES[id].price * 1.15), 0);
    if (offM + val(offP) < (reqM + val(reqP)) * 0.95) {
      fb.textContent = `${partner.name} rechaza el trato: considera que pierde valor.`; fb.classList.remove('hidden'); return;
    }
  }
  cur.money = cur.money - offM + reqM;
  partner.money = partner.money + offM - reqM;
  offP.forEach(id => state.props[id].owner = partner.id);
  reqP.forEach(id => state.props[id].owner = cur.id);
  playCashSound();
  addLog('🤝', `Trato cerrado entre <b>${escapeHtml(cur.name)}</b> y <b>${escapeHtml(partner.name)}</b>.`);
  document.getElementById('trade-modal').classList.add('hidden');
  renderAll();
}

// =========================================================
// SETUP, CAMERA & THEME CONTROLS
// =========================================================
function renderSetupPlayers() {
  [2, 3, 4].forEach(n => {
    const btn = document.getElementById(`cnt-${n}`);
    btn.className = `px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer border ${setupConfig.count === n ? 'bg-red-600 text-white border-red-500' : 'bg-white/5 text-slate-200 border-white/15'}`;
  });
  const container = document.getElementById('setup-players');
  container.innerHTML = '';
  for (let i = 0; i < setupConfig.count; i++) {
    const p = setupConfig.players[i];
    const row = document.createElement('div');
    row.className = 'p-2.5 rounded-xl bg-black/35 border border-white/10 flex flex-wrap items-center gap-2';
    row.innerHTML = `
      <select onchange="window.app.setToken(${i}, Number(this.value))" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        ${TOKEN_CATALOG.map((t, idx) => `<option value="${idx}" ${p.tokenIdx === idx ? 'selected' : ''}>${t.emoji} ${t.label}</option>`).join('')}
      </select>
      <input type="text" value="${escapeHtml(p.name)}" oninput="window.app.setName(${i}, this.value)" class="flex-1 min-w-[100px] px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold" />
      <select onchange="window.app.setBot(${i}, this.value === 'bot')" class="px-2 py-1.5 rounded-lg bg-slate-800 border border-white/15 text-white text-xs font-bold">
        <option value="human" ${!p.isBot ? 'selected' : ''}>👤 Humano</option>
        <option value="bot" ${p.isBot ? 'selected' : ''}>🤖 Bot IA</option>
      </select>
    `;
    container.appendChild(row);
  }
}

function startNewGame() {
  const startMoney = parseInt(document.getElementById('opt-start-money').value, 10) || 1500;
  const freeParkingPot = document.getElementById('opt-free-parking').checked;
  state = createInitialState(setupConfig.players.slice(0, setupConfig.count), startMoney, freeParkingPot);
  addLog('🎉', '¡Arranca <b>Monopoly Dos Hermanas 3D</b>! 3 estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>.');
  document.getElementById('setup-modal').classList.add('hidden');
  document.getElementById('victory-modal').classList.add('hidden');

  const first = currentPlayer();
  setBanner(`Turno de ${first.emoji} <b>${escapeHtml(first.name)}</b> — Arrastra para rotar el tablero 3D`);
  renderAll();
  scene3d.setCameraPreset('overview', 0);
  if (first.isBot) setTimeout(() => runBotTurn(), 800);
}

const THEME_LABELS = {
  day: '☀️ Tarde',
  sunset: '🌅 Atardecer',
  night: '🌙 Noche',
  galaxy: '🌌 Galaxia'
};

function setTheme(themeId) {
  scene3d.setTheme(themeId);
  const label = document.getElementById('theme-btn-label');
  if (label) label.textContent = THEME_LABELS[themeId] || '☀️ Fondo';
  ['day', 'sunset', 'night', 'galaxy'].forEach((id) => {
    const active = id === themeId;
    const popBtn = document.getElementById(`th-${id}`);
    if (popBtn) {
      popBtn.className = `w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/15 cursor-pointer ${active ? 'bg-amber-500 text-slate-950' : 'text-white'}`;
    }
    const setupBtn = document.getElementById(`setup-th-${id}`);
    if (setupBtn) {
      setupBtn.className = `py-1.5 px-2 rounded-lg text-xs font-bold border cursor-pointer ${active ? 'border-amber-400 bg-amber-500 text-slate-950' : 'border-white/15 bg-white/5 text-white'}`;
    }
  });
  const pop = document.getElementById('theme-popover');
  if (pop) pop.classList.add('hidden');
}

function toggleThemeMenu() {
  const pop = document.getElementById('theme-popover');
  if (pop) pop.classList.toggle('hidden');
}

function setCam(mode) {
  const pos = state ? currentPlayer().pos : 0;
  scene3d.setCameraPreset(mode, pos);
  ['auto', 'overview', 'street'].forEach(m => {
    const b = document.getElementById(`cam-${m}`);
    if (b) b.classList.toggle('bg-amber-500', m === mode);
    if (b) b.classList.toggle('text-slate-950', m === mode);
  });
}

function toggleDrawer() {
  drawerOpen = !drawerOpen;
  document.getElementById('mobile-drawer').classList.toggle('hidden', !drawerOpen);
}

// Expose global controls for inline handlers
window.app = {
  roll: humanRoll,
  endTurn,
  payJailFine,
  useJailCard,
  retryPayDebt,
  bankruptcy: declareBankruptcy,
  openProps: openPropertiesModal,
  renderProps: renderPropertiesModal,
  openTrade: openTradeModal,
  renderTrade: renderTradeModal,
  execTrade: executeTrade,
  inspect: openTileInspector,
  buildHouse,
  sellHouse,
  mortgage: mortgageProp,
  unmortgage: unmortgageProp,
  openSetup: () => { renderSetupPlayers(); document.getElementById('setup-modal').classList.remove('hidden'); },
  setCount: (n) => { setupConfig.count = n; renderSetupPlayers(); },
  setToken: (i, idx) => { setupConfig.players[i].tokenIdx = idx; },
  setName: (i, val) => { setupConfig.players[i].name = val; },
  setBot: (i, b) => { setupConfig.players[i].isBot = b; },
  startNewGame,
  setTheme,
  toggleThemeMenu,
  setCam,
  toggleDrawer,
  toggleSound: () => {
    soundEnabled = !soundEnabled;
    document.getElementById('btn-sound').textContent = soundEnabled ? '🔊' : '🔇';
  }
};

// Bootstrap 3D World immediately behind setup modal!
scene3d = new Monopoly3DScene(document.getElementById('canvas-root'), (tileId) => openTileInspector(tileId));
renderSetupPlayers();
