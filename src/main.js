import * as THREE from 'three';
import {
  GROUP_COLORS,
  TILES,
  STATION_RENTS,
  CHANCE_CARDS,
  CHEST_CARDS,
  TOKEN_CATALOG,
  PLAYER_COLORS
} from './data.js';
import { Monopoly3DScene } from './scene3d.js';
import { ICONS, renderTokenIcon, renderDieSvg } from './icons.js';
import { createOnlineManager, buildInviteUrl, normalizeRoomCode } from './online.js';

// =========================================================
// WEB AUDIO SYNTH + OPTIONAL AMBIENT MONOPOLY LOUNGE MUSIC
// =========================================================
let soundEnabled = true;
let musicEnabled = false;
let audioCtx = null;
let musicTimer = null;
let musicStep = 0;

function getAudio(forceForMusic = false) {
  if (!soundEnabled && !forceForMusic) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(freq, dur = 0.08, type = 'sine', vol = 0.07, delay = 0, forceForMusic = false) {
  const ctx = getAudio(forceForMusic);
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

// Gentle procedural Monopoly lounge chord + marimba pulse (OFF by default!)
const MUSIC_PROGRESSION = [
  [261.63, 329.63, 392.00, 493.88], // Cmaj7
  [220.00, 261.63, 329.63, 392.00], // Am7
  [293.66, 349.23, 440.00, 523.25], // Dm7
  [196.00, 246.94, 293.66, 349.23]  // G7
];
const MUSIC_MELODY = [523.25, 659.25, 587.33, 493.88, 440.00, 523.25, 587.33, 659.25];

function startAmbientMusic() {
  stopAmbientMusic();
  if (!musicEnabled) return;
  const tick = () => {
    if (!musicEnabled) return;
    const ctx = getAudio(true);
    if (ctx) {
      const chord = MUSIC_PROGRESSION[Math.floor(musicStep / 4) % MUSIC_PROGRESSION.length];
      if (musicStep % 4 === 0) {
        chord.forEach((f, idx) => playTone(f * 0.5, 1.65, 'sine', 0.015, idx * 0.03, true));
      }
      const mel = MUSIC_MELODY[musicStep % MUSIC_MELODY.length];
      playTone(mel, 0.34, 'triangle', 0.018, 0.04, true);
    }
    musicStep++;
  };
  tick();
  musicTimer = setInterval(tick, 680);
}

function stopAmbientMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

function playDiceSound() {
  [0.14, 0.42, 0.80, 1.12, 1.34].forEach((d, i) => {
    playTone(210 + i * 42 + Math.random() * 50, 0.06, 'triangle', 0.085 - i * 0.01, d);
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
  for (let i = 0; i < 6; i++) {
    playTone(i % 2 === 0 ? 1180 : 1040, 0.07, 'square', 0.045, i * 0.07);
  }
}
function playJailSlamSound() {
  playSchoolBellSound();
  playTone(95, 0.28, 'sawtooth', 0.14, 0.36);
  playTone(145, 0.22, 'square', 0.08, 0.38);
  playTone(68, 0.34, 'triangle', 0.16, 0.40);
}
function playJailRattleSound() {
  [0, 0.08, 0.17, 0.26, 0.36].forEach((d, i) => {
    playTone(320 + (i % 2) * 90, 0.055, 'square', 0.05, d);
  });
}
function playFreedomSound() {
  [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.14, 'triangle', 0.085, i * 0.08));
}
function playMonopolySound() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => playTone(f, 0.18, 'triangle', 0.09, i * 0.075));
}
function playCardFlipSound() {
  playTone(420, 0.07, 'sine', 0.05, 0);
  playTone(680, 0.11, 'triangle', 0.06, 0.06);
}
function playBuildSound() {
  playTone(340, 0.07, 'triangle', 0.09, 0);
  playTone(510, 0.12, 'triangle', 0.09, 0.09);
}
function playStampSound() {
  playTone(150, 0.11, 'triangle', 0.12, 0);
  playTone(110, 0.14, 'sine', 0.1, 0.05);
}
function playDemolishSound() {
  playTone(210, 0.09, 'sawtooth', 0.07, 0);
  playTone(140, 0.14, 'sawtooth', 0.07, 0.07);
}
function playGavelSound() {
  playTone(240, 0.07, 'triangle', 0.12, 0);
  playTone(220, 0.08, 'triangle', 0.12, 0.14);
}
function playBankruptSound() {
  [330, 311, 293, 246].forEach((f, i) => playTone(f, 0.24, 'sawtooth', 0.07, i * 0.18));
}

// =========================================================
// MONOPOLY PLUS CINEMATIC FX HELPERS (SPLASHES & FLOATING CASH)
// =========================================================
let prevMoneyMap = {};
let displayedMoneyMap = {};
let cashAnimFrames = {};

function showSplash(kicker, title, sub = '', color = null, isJail = false) {
  const layer = document.getElementById('mp-fx-layer');
  if (!layer) return;
  const old = layer.querySelector('.mp-splash-banner');
  if (old) old.remove();

  const el = document.createElement('div');
  el.className = `mp-splash-banner ${isJail ? 'jail' : ''}`;
  if (color) el.style.setProperty('--splash-col', color);
  el.innerHTML = `
    <div class="mp-splash-inner">
      ${isJail ? '<div class="mp-splash-bars"></div>' : ''}
      <div class="mp-splash-kicker">${escapeHtml(kicker)}</div>
      <div class="mp-splash-title">${escapeHtml(title)}</div>
      ${sub ? `<div class="mp-splash-sub">${escapeHtml(sub)}</div>` : ''}
    </div>
  `;
  layer.appendChild(el);
  setTimeout(() => el.remove(), isJail ? 2550 : 2250);
}

function floatAtTile(tileId, text, kind = 'info') {
  const layer = document.getElementById('mp-fx-layer');
  if (!layer || !scene3d) return;
  const pos = scene3d.projectToScreen(scene3d.getTileWorldPos(tileId));
  const el = document.createElement('div');
  el.className = `mp-float-pop ${kind}`;
  el.textContent = text;
  el.style.left = `${Math.max(80, Math.min(window.innerWidth - 80, pos.x))}px`;
  el.style.top = `${Math.max(90, Math.min(window.innerHeight - 160, pos.y))}px`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

function spawnCardDelta(playerId, delta) {
  if (!delta) return;
  const layer = document.getElementById('mp-fx-layer');
  const card = document.querySelector(`.mp-plus-card[data-pid="${playerId}"]`);
  if (!layer || !card) return;
  const rect = card.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = `mp-card-delta ${delta > 0 ? 'gain' : 'loss'}`;
  el.textContent = `${delta > 0 ? '+' : '-'}ℳ ${Math.abs(Math.round(delta))}`;
  const cx = rect.left + rect.width / 2;
  const cy = Math.max(40, rect.top - 14);
  el.style.left = `${Math.max(48, Math.min(window.innerWidth - 48, cx))}px`;
  el.style.top = `${cy}px`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

function checkAndCelebrateMonopoly(player, tile) {
  if (tile.type !== 'property') return;
  if (ownsFullGroup(player.id, tile.group)) {
    const grp = GROUP_COLORS[tile.group];
    const ids = getGroupTiles(tile.group).map(t => t.id);
    playMonopolySound();
    scene3d.celebrateMonopoly(ids, grp.hex);
    showSplash('¡Monopolio completo!', grp.name, `${player.name} ya puede construir casas 3D`, grp.bg);
  }
}

// =========================================================
// GAME STATE, SETUP CONFIG & SAVE SYSTEM
// =========================================================
const SAVE_KEY = 'monopoly_dh_save_v1';
const MAX_BANK_HOUSES = 32;
const MAX_BANK_HOTELS = 12;
let scene3d = null;
let state = null;
let gameSessionId = 0;
let drawerOpen = false;
let historyOpen = false;
let tradeDraft = null;
let auctionState = null;
let pendingBotOffer = null;
let pendingOnlineTrade = null;
let activeDecisionMeta = null;
let activeCardMeta = null;
let lobbyMode = 'local';
let onlineManager = null;
let onlineToastTimer = null;
let onlineEventsQueue = [];
let lastBannerHtml = '';
let lastSyncedAuctionSec = -1;
let guestLobby = null;
let guestProfile = { name: 'Amigo', tokenIdx: 4, colorIdx: 4 };
let remoteBypassAuth = false;
let currentCamMode = 'auto';
let currentThemeId = 'day';

const ALL_MODAL_AND_DRAWER_IDS = [
  'setup-modal',
  'decision-modal',
  'auction-modal',
  'bot-offer-modal',
  'card-modal',
  'tile-modal',
  'props-modal',
  'trade-modal',
  'rules-modal',
  'victory-modal',
  'mobile-drawer',
  'history-drawer'
];

function scheduleSessionTimeout(fn, delay) {
  const sid = gameSessionId;
  return setTimeout(() => {
    if (sid !== gameSessionId || !state) return;
    fn();
  }, delay);
}

function resetTransientUIState() {
  gameSessionId++;

  if (auctionState) {
    if (auctionState.intervalId) clearInterval(auctionState.intervalId);
    if (auctionState.botTimer) clearTimeout(auctionState.botTimer);
    auctionState = null;
  }
  pendingBotOffer = null;
  pendingOnlineTrade = null;
  activeDecisionMeta = null;
  activeCardMeta = null;
  onlineEventsQueue = [];
  lastSyncedAuctionSec = -1;
  tradeDraft = null;
  if (state) state.pendingDebt = null;

  Object.values(cashAnimFrames).forEach(id => cancelAnimationFrame(id));
  cashAnimFrames = {};
  prevMoneyMap = {};
  displayedMoneyMap = {};

  drawerOpen = false;
  historyOpen = false;
  closeMenus();

  const fxLayer = document.getElementById('mp-fx-layer');
  if (fxLayer) fxLayer.innerHTML = '';

  ALL_MODAL_AND_DRAWER_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  const jailBar = document.getElementById('jail-bar');
  if (jailBar) jailBar.classList.add('hidden');
  const debtBar = document.getElementById('debt-bar');
  if (debtBar) debtBar.classList.add('hidden');

  if (scene3d) {
    if (typeof scene3d.resetMatch === 'function') {
      scene3d.resetMatch();
    } else {
      Object.values(scene3d.tokenMeshes || {}).forEach(m => scene3d.scene?.remove(m));
      scene3d.tokenMeshes = {};
      if (scene3d.jailCage) scene3d.jailCage.visible = false;
      scene3d.jailAnim = null;
      scene3d.jailSirenTimer = 0;
    }
  }
}

const GROUP_ORDER = ['brown', 'skyblue', 'pink', 'orange', 'red', 'yellow', 'green', 'darkblue', 'station', 'utility'];

const setupConfig = {
  count: 3,
  startMoney: 1500,
  players: [
    { name: 'Tú', isBot: false, tokenIdx: 0, colorIdx: 0 },
    { name: 'Carmen', isBot: true, tokenIdx: 1, colorIdx: 1 },
    { name: 'Manolo', isBot: true, tokenIdx: 2, colorIdx: 2 },
    { name: 'Lucía', isBot: true, tokenIdx: 3, colorIdx: 3 }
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

function fmtMoney(n) {
  return `ℳ ${Math.round(n).toLocaleString('es-ES')}`;
}

function getSpeedMult(p) {
  return (p && p.isBot && state && state.options && state.options.fastBots) ? 2 : 1;
}

function botDelay(ms) {
  return (state && state.options && state.options.fastBots) ? Math.max(160, Math.round(ms * 0.48)) : ms;
}

function getMortgageValue(tile) {
  return Math.floor(tile.price / 2);
}

function getMortgageFee(tile) {
  return Math.ceil(getMortgageValue(tile) / 10);
}

function getUnmortgageCost(tile) {
  const half = getMortgageValue(tile);
  return half + Math.ceil(half / 10);
}

function syncPlayerJailDecks(p) {
  if (!p) return;
  if (!Array.isArray(p.jailCardDecks)) p.jailCardDecks = [];
  const target = Math.max(0, Math.floor(p.jailCards || 0));
  p.jailCards = target;
  while (p.jailCardDecks.length < target) {
    const chanceUsed = state && state.players
      ? state.players.some(pl => !pl.bankrupt && Array.isArray(pl.jailCardDecks) && pl.jailCardDecks.includes('chance'))
      : false;
    p.jailCardDecks.push(chanceUsed ? 'chest' : 'chance');
  }
  if (p.jailCardDecks.length > target) {
    p.jailCardDecks.length = target;
  }
}

function isJailCardHeld(deckType) {
  if (!state) return false;
  for (const p of state.players) {
    if (p.bankrupt) continue;
    syncPlayerJailDecks(p);
    if (p.jailCardDecks.includes(deckType)) return true;
  }
  return false;
}

function returnJailCardToDeck(deckType) {
  if (!state) return;
  const isChance = deckType === 'chance';
  const deck = isChance ? state.chanceDeck : state.chestDeck;
  const source = isChance ? CHANCE_CARDS : CHEST_CARDS;
  if (!Array.isArray(deck)) return;
  if (!deck.some(c => c.action === 'jailCard')) {
    const tpl = source.find(c => c.action === 'jailCard');
    if (tpl) deck.push({ ...tpl });
  }
}

function consumeJailCard(p) {
  syncPlayerJailDecks(p);
  if (p.jailCards <= 0) return;
  p.jailCards--;
  const origin = p.jailCardDecks.pop() || 'chance';
  returnJailCardToDeck(origin);
}

function createInitialState(playersCfg, startMoney, options) {
  const props = {};
  TILES.forEach(t => {
    if (t.type === 'property' || t.type === 'station' || t.type === 'utility') {
      props[t.id] = { owner: null, houses: 0, mortgaged: false };
    }
  });

  const players = playersCfg.map((p, idx) => {
    const tk = TOKEN_CATALOG[p.tokenIdx] || TOKEN_CATALOG[idx % TOKEN_CATALOG.length];
    const col = PLAYER_COLORS[p.colorIdx !== undefined ? p.colorIdx : idx % PLAYER_COLORS.length] || PLAYER_COLORS[0];
    return {
      id: idx,
      name: p.name.trim() || `Jugador ${idx + 1}`,
      isBot: p.isBot,
      tokenIdx: p.tokenIdx,
      tokenId: tk.id,
      tokenLabel: tk.label,
      colorIdx: p.colorIdx !== undefined ? p.colorIdx : idx % PLAYER_COLORS.length,
      color: col.color,
      hex: col.hex,
      money: startMoney,
      pos: 0,
      inJail: false,
      jailTurns: 0,
      jailCards: 0,
      jailCardDecks: [],
      bankrupt: false,
      ...(p.onlineClientId ? { onlineClientId: p.onlineClientId, onlineConnected: p.onlineConnected !== false } : {})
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
    freeParkingPot: !!options.freeParkingPot,
    options: {
      freeParkingPot: !!options.freeParkingPot,
      auctions: !!options.auctions,
      botTrades: !!options.botTrades,
      autosave: !!options.autosave,
      fastBots: !!options.fastBots,
      music: !!options.music
    },
    lastBotTradeTurn: {},
    pot: 0,
    chanceDeck: shuffle([...CHANCE_CARDS]),
    chestDeck: shuffle([...CHEST_CARDS]),
    pendingDebt: null,
    log: []
  };
}

function currentPlayer() { return state.players[state.turnIndex]; }
function getOwnedTileIds(pid) {
  return Object.keys(state.props)
    .map(Number)
    .filter(id => state.props[id].owner === pid)
    .sort((a, b) => a - b);
}
function getGroupTiles(group) { return TILES.filter(t => t.group === group); }
function ownsFullGroup(pid, group) { const ts = getGroupTiles(group); return ts.length > 0 && ts.every(t => state.props[t.id].owner === pid); }
function groupHasAnyMortgage(group) { return getGroupTiles(group).some(t => state.props[t.id].mortgaged); }
function countOwnedStations(pid) { return TILES.filter(t => t.type === 'station' && state.props[t.id].owner === pid).length; }
function countOwnedUtilities(pid) { return TILES.filter(t => t.type === 'utility' && state.props[t.id].owner === pid).length; }

function getBankBuildingSupply() {
  let usedHouses = 0;
  let usedHotels = 0;
  for (const id of Object.keys(state.props)) {
    const h = state.props[id].houses;
    if (h === 5) usedHotels++;
    else if (h > 0) usedHouses += h;
  }
  return {
    housesLeft: Math.max(0, MAX_BANK_HOUSES - usedHouses),
    hotelsLeft: Math.max(0, MAX_BANK_HOTELS - usedHotels)
  };
}

function calculateRent(tile, diceTotal) {
  const info = state.props[tile.id];
  if (!info || info.owner === null || info.mortgaged) return 0;
  if (tile.type === 'station') return STATION_RENTS[countOwnedStations(info.owner)] || 50;
  if (tile.type === 'utility') return diceTotal * (countOwnedUtilities(info.owner) >= 2 ? 10 : 4);
  if (tile.type === 'property') {
    if (info.houses > 0) return tile.rents[info.houses];
    const base = tile.rents[0];
    return ownsFullGroup(info.owner, tile.group) ? base * 2 : base;
  }
  return 0;
}

function canBuildOn(pid, tileId) {
  const tile = TILES[tileId];
  if (!tile || tile.type !== 'property') return false;
  const info = state.props[tileId];
  if (!info || info.owner !== pid || info.mortgaged || info.houses >= 5) return false;
  if (!ownsFullGroup(pid, tile.group) || groupHasAnyMortgage(tile.group)) return false;
  if (state.players[pid].money < tile.houseCost) return false;
  const minH = Math.min(...getGroupTiles(tile.group).map(t => state.props[t.id].houses));
  if (info.houses !== minH) return false;
  const { housesLeft, hotelsLeft } = getBankBuildingSupply();
  if (info.houses === 4) return hotelsLeft > 0;
  return housesLeft > 0;
}

function isHotelShortageLiquidation(tileId) {
  const info = state && state.props && state.props[tileId];
  return !!(info && info.houses === 5 && getBankBuildingSupply().housesLeft < 4);
}

function canSellHouseOn(pid, tileId) {
  const tile = TILES[tileId];
  if (!tile || tile.type !== 'property') return false;
  const info = state.props[tileId];
  if (!info || info.owner !== pid || info.houses <= 0) return false;
  const maxH = Math.max(...getGroupTiles(tile.group).map(t => state.props[t.id].houses));
  return info.houses === maxH;
}

function canMortgage(pid, tileId) {
  const tile = TILES[tileId];
  const info = state.props[tileId];
  if (!tile || !info || info.owner !== pid || info.mortgaged) return false;
  if (tile.type === 'property' && getGroupTiles(tile.group).some(t => state.props[t.id].houses > 0)) return false;
  return true;
}

function maxLiquidatableCash(pid, includeMortgages = true) {
  const p = state.players[pid];
  if (!p || p.bankrupt) return 0;
  let total = Math.max(0, p.money);
  for (const id of getOwnedTileIds(pid)) {
    const t = TILES[id];
    const info = state.props[id];
    if (t.type === 'property' && info.houses > 0) {
      total += info.houses * Math.floor(t.houseCost / 2);
    }
    if (includeMortgages && !info.mortgaged) {
      total += getMortgageValue(t);
    }
  }
  return total;
}

function getPropertyActor() {
  if (!state || state.phase === 'GAME_OVER' || state.phase === 'MOVING' || auctionState || pendingBotOffer || pendingOnlineTrade) return null;
  if (state.phase === 'DEBT' && state.pendingDebt) {
    const d = state.players[state.pendingDebt.debtorId ?? state.turnIndex];
    if (!d || d.isBot || d.bankrupt) return null;
    if (!remoteBypassAuth && !isLocalControl(d)) return null;
    return d;
  }
  const cur = currentPlayer();
  if (!cur || cur.isBot || cur.bankrupt) return null;
  if (!remoteBypassAuth && !isLocalControl(cur)) return null;
  return cur;
}

function canPerformBuildOrUnmortgage() {
  const actor = getPropertyActor();
  return !!(actor && (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL'));
}

function canPerformSellOrMortgage() {
  const actor = getPropertyActor();
  return !!(actor && (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL' || state.phase === 'DEBT'));
}

function addLog(tag, html) {
  state.log.unshift({ tag, html });
  if (state.log.length > 70) state.log.pop();
}

function setBanner(html) {
  lastBannerHtml = html;
  const el = document.getElementById('hud-banner');
  if (el) el.innerHTML = html;
}

// =========================================================
// RENDER MONOPOLY PLUS HUD + SYNC 3D
// =========================================================
function buildPlayerColumnsHtml(p) {
  return GROUP_ORDER.map(groupKey => {
    const grp = GROUP_COLORS[groupKey];
    const capColor = groupKey === 'station' ? '#111827' : groupKey === 'utility' ? '#475569' : grp.bg;
    const tilesInGroup = getGroupTiles(groupKey);
    const deedsHtml = tilesInGroup.map(t => {
      const info = state.props[t.id];
      const isMine = info.owner === p.id;
      const cls = [
        'mp-plus-deed',
        isMine ? 'owned' : '',
        isMine && info.mortgaged ? 'mortgaged' : '',
        isMine && info.houses === 5 ? 'has-hotel' : isMine && info.houses > 0 ? 'has-houses' : ''
      ].filter(Boolean).join(' ');
      const buildAttr = isMine && info.houses > 0
        ? ` data-build="${info.houses === 5 ? 'H' : info.houses}"`
        : '';
      if (isMine) {
        return `<button type="button" class="${cls}"${buildAttr} style="--g-color:${capColor}" title="${escapeHtml(t.name)} (${fmtMoney(t.price)})" onclick="event.stopPropagation(); window.app.inspect(${t.id});"></button>`;
      }
      return `<span class="${cls}" title="${escapeHtml(t.name)}"></span>`;
    }).join('');
    return `<div class="mp-plus-col">${deedsHtml}</div>`;
  }).join('');
}

function animateCashCounter(pid, el, targetVal) {
  const from = displayedMoneyMap[pid] !== undefined ? displayedMoneyMap[pid] : targetVal;
  if (cashAnimFrames[pid]) {
    cancelAnimationFrame(cashAnimFrames[pid]);
    delete cashAnimFrames[pid];
  }
  if (Math.round(from) === Math.round(targetVal)) {
    displayedMoneyMap[pid] = targetVal;
    el.textContent = String(Math.round(targetVal));
    return;
  }
  const start = performance.now();
  const duration = 420;
  const step = (now) => {
    const u = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - u, 3);
    const val = from + (targetVal - from) * eased;
    displayedMoneyMap[pid] = val;
    el.textContent = String(Math.round(val));
    if (u < 1) {
      cashAnimFrames[pid] = requestAnimationFrame(step);
    } else {
      displayedMoneyMap[pid] = targetVal;
      el.textContent = String(Math.round(targetVal));
      delete cashAnimFrames[pid];
    }
  };
  cashAnimFrames[pid] = requestAnimationFrame(step);
}

function initBottomPlayerCards() {
  const row = document.getElementById('players-list-desktop');
  if (!row || !state) return;
  displayedMoneyMap = {};
  Object.values(cashAnimFrames).forEach(id => cancelAnimationFrame(id));
  cashAnimFrames = {};

  row.innerHTML = state.players.map(p => `
    <div class="mp-plus-card" data-pid="${p.id}" style="--p-color:${p.color}">
      <div class="mp-plus-turn-bar"></div>
      <div class="mp-plus-name-bar">
        <span class="mp-plus-token">${renderTokenIcon(p.tokenId)}</span>
        <span class="mp-plus-name">${escapeHtml(p.name)}</span>
        <span class="mp-plus-mini-tag jail hidden" data-role="jail-tag">IES</span>
        <span class="mp-plus-mini-tag hidden" data-role="ko-tag">KO</span>
      </div>
      <div class="mp-plus-cash-bar">
        <span class="mp-plus-money">${ICONS.monopolyM}<span data-role="cash-num">${Math.round(p.money)}</span></span>
        <span class="mp-plus-jail-slots" data-role="jail-slots"></span>
      </div>
      <div class="mp-plus-grid" data-role="prop-grid"></div>
    </div>
  `).join('');

  state.players.forEach(p => {
    displayedMoneyMap[p.id] = p.money;
    const card = row.querySelector(`.mp-plus-card[data-pid="${p.id}"]`);
    if (!card) return;
    card.addEventListener('click', () => {
      if (!state) return;
      const cur = currentPlayer();
      const me = state.players[p.id];
      const propActor = getPropertyActor();
      const canOpenOwnProps = propActor && me.id === propActor.id && canPerformSellOrMortgage();
      const canQuickTrade = isLocalControl(cur) && !me.bankrupt && me.id !== cur.id &&
        (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL') && !auctionState && !pendingBotOffer && !pendingOnlineTrade;
      if (canOpenOwnProps) openPropertiesModal();
      else if (canQuickTrade) openTradeModal(me.id);
      else toggleDrawer(true);
    });
    const turnBar = card.querySelector('.mp-plus-turn-bar');
    if (turnBar) {
      turnBar.addEventListener('click', (e) => {
        if (!state) return;
        const cur = currentPlayer();
        if (cur.id === p.id && isLocalControl(cur) && state.phase === 'PRE_ROLL' && !auctionState && !pendingBotOffer && !pendingOnlineTrade) {
          e.stopPropagation();
          humanRoll();
        }
      });
    }
  });
}

function syncBottomPlayerCards() {
  const row = document.getElementById('players-list-desktop');
  if (!row || !state) return;
  if (row.children.length !== state.players.length) {
    initBottomPlayerCards();
  }
  const cur = currentPlayer();
  const propActor = getPropertyActor();
  const canOpenPropsNow = canPerformSellOrMortgage();
  state.players.forEach(p => {
    const card = row.querySelector(`.mp-plus-card[data-pid="${p.id}"]`);
    if (!card) return;
    const active = p.id === state.turnIndex && !p.bankrupt;
    const canHumanRollHere = active && isLocalControl(p) && state.phase === 'PRE_ROLL' && !auctionState && !pendingBotOffer && !pendingOnlineTrade;
    const canQuickTrade = isLocalControl(cur) && !p.bankrupt && p.id !== cur.id &&
      (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL') && !auctionState && !pendingBotOffer && !pendingOnlineTrade;

    card.classList.toggle('is-active', active);
    card.classList.toggle('is-bankrupt', !!p.bankrupt);
    card.style.setProperty('--p-color', p.color);
    const nameEl = card.querySelector('.mp-plus-name');
    if (nameEl) {
      const showOff = !!(p.onlineClientId && p.onlineConnected === false && !p.bankrupt);
      nameEl.innerHTML = `${escapeHtml(p.name)}${showOff ? '<span class="mp-plus-offline-tag">OFF</span>' : ''}`;
    }
    card.title = propActor && p.id === propActor.id && canOpenPropsNow
      ? 'Abrir tus propiedades'
      : canQuickTrade
        ? `Negociar con ${p.name}`
        : `Ver estado de ${p.name}`;

    const turnBar = card.querySelector('.mp-plus-turn-bar');
    if (turnBar) {
      const wantMode = p.inJail ? 'jail' : 'dice';
      if (turnBar.dataset.mode !== wantMode) {
        turnBar.dataset.mode = wantMode;
        turnBar.innerHTML = p.inJail
          ? `<span class="mp-plus-turn-jail">${ICONS.jail}<span>IES</span></span>`
          : ICONS.dualDice;
      }
      turnBar.title = canHumanRollHere ? 'Tirar dados' : '';
    }

    const jailTag = card.querySelector('[data-role="jail-tag"]');
    if (jailTag) jailTag.classList.toggle('hidden', !(p.inJail && !active));
    const koTag = card.querySelector('[data-role="ko-tag"]');
    if (koTag) koTag.classList.toggle('hidden', !p.bankrupt);

    const cashEl = card.querySelector('[data-role="cash-num"]');
    if (cashEl) animateCashCounter(p.id, cashEl, p.money);

    const jailSlots = card.querySelector('[data-role="jail-slots"]');
    if (jailSlots && jailSlots.dataset.cards !== String(p.jailCards)) {
      jailSlots.dataset.cards = String(p.jailCards);
      jailSlots.title = `Justificantes IES Gonzalo Nazareno: ${p.jailCards}`;
      const jailSlot1 = ICONS.miniJailCard.replace('mp-jail-slot-svg', `mp-jail-slot-svg ${p.jailCards >= 1 ? 'owned' : ''}`);
      const jailSlot2 = ICONS.miniJailCard.replace('mp-jail-slot-svg', `mp-jail-slot-svg ${p.jailCards >= 2 ? 'owned' : ''}`);
      jailSlots.innerHTML = jailSlot1 + jailSlot2;
    }

    const grid = card.querySelector('[data-role="prop-grid"]');
    if (grid) {
      const nextHtml = buildPlayerColumnsHtml(p);
      if (grid.dataset.hash !== nextHtml) {
        grid.dataset.hash = nextHtml;
        grid.innerHTML = nextHtml;
      }
    }
  });
}

const GROUP_SHORT = {
  brown: 'Marrón',
  skyblue: 'Celeste',
  pink: 'Rosa',
  orange: 'Naranja',
  red: 'Rojo',
  yellow: 'Amarillo',
  green: 'Verde',
  darkblue: 'Azul',
  station: 'VIP (3)',
  utility: 'Serv.'
};

const TAG_COLORS = {
  COMPRA: '#169847',
  ALQUILER: '#d97706',
  DADOS: '#334155',
  SUERTE: '#ea580c',
  CAJA: '#1d4ed8',
  IES: '#dc2626',
  TRATO: '#7c3aed',
  SALIDA: '#ca8a04',
  BOTE: '#15803d',
  VALME: '#db2777',
  OBRA: '#0f766e',
  TASA: '#b91c1c',
  BANCA: '#0369a1',
  KO: '#991b1b',
  INICIO: '#dc1f26'
};

function calculateNetWorth(pid) {
  const p = state.players[pid];
  if (!p || p.bankrupt) return 0;
  let total = p.money;
  getOwnedTileIds(pid).forEach(id => {
    const t = TILES[id];
    const info = state.props[id];
    total += info.mortgaged ? Math.floor(t.price / 2) : t.price;
    if (t.type === 'property' && info.houses > 0) {
      total += info.houses * t.houseCost;
    }
  });
  return total;
}

function renderOverviewPlayerCard(p, rank) {
  const active = p.id === state.turnIndex && !p.bankrupt;
  const cur = currentPlayer();
  const owned = getOwnedTileIds(p.id);
  const netWorth = calculateNetWorth(p.id);
  const stations = owned.filter(id => TILES[id].type === 'station').length;
  const propActor = getPropertyActor();
  const canOpenProps = !!(propActor && p.id === propActor.id && canPerformSellOrMortgage());
  const canTradeHere = !cur.isBot && !cur.bankrupt && !p.bankrupt && p.id !== cur.id &&
    (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL') && !auctionState && !pendingBotOffer;

  // Complete 10-Group Monopoly Plus Visual Property Matrix
  const matrixHtml = GROUP_ORDER.map(groupKey => {
    const grp = GROUP_COLORS[groupKey];
    const tilesInGroup = getGroupTiles(groupKey);
    const ownedCount = tilesInGroup.filter(t => state.props[t.id].owner === p.id).length;
    const isComplete = ownedCount === tilesInGroup.length && groupKey !== 'utility';
    const slotsHtml = tilesInGroup.map(t => {
      const info = state.props[t.id];
      const isMine = info.owner === p.id;
      const cls = [
        'mp-matrix-slot',
        isMine ? 'owned' : '',
        isMine && info.mortgaged ? 'mortgaged' : '',
        isMine && info.houses === 5 ? 'has-hotel' : isMine && info.houses > 0 ? 'has-houses' : ''
      ].filter(Boolean).join(' ');
      if (isMine) {
        return `<button type="button" class="${cls}" style="background:${grp.bg}" title="${escapeHtml(t.name)} (${fmtMoney(t.price)})" onclick="event.stopPropagation(); window.app.inspect(${t.id});"></button>`;
      }
      return `<span class="${cls}" title="${escapeHtml(t.name)}"></span>`;
    }).join('');

    return `
      <div class="mp-matrix-group ${isComplete ? 'complete' : ''}" style="border-top:3px solid ${grp.bg};">
        <div class="mp-matrix-slots">${slotsHtml}</div>
        <div class="mp-matrix-lbl">${GROUP_SHORT[groupKey]}</div>
      </div>
    `;
  }).join('');

  let footerActionHtml = '';
  if (!p.bankrupt) {
    if ((propActor && p.id === propActor.id) || (p.id === cur.id && !cur.isBot)) {
      footerActionHtml = `
        <button type="button" ${canOpenProps ? '' : 'disabled'} onclick="window.app.toggleDrawer(false); window.app.openProps();" class="mp-btn mp-btn-green mp-btn-sm">
          ${ICONS.deeds} <span>Mis propiedades (${owned.length})</span>
        </button>
      `;
    } else if (canTradeHere) {
      footerActionHtml = `
        <button type="button" onclick="window.app.toggleDrawer(false); window.app.openTrade(${p.id});" class="mp-btn mp-btn-ivory mp-btn-sm">
          ${ICONS.trade} <span>Negociar con ${escapeHtml(p.name)}</span>
        </button>
      `;
    } else {
      footerActionHtml = `
        <div style="font-size:11px;font-weight:700;color:#64748b;text-align:center;width:100%;padding:4px 0;">
          ${p.isBot ? 'Controlado por la CPU' : 'Esperando su turno'}
        </div>
      `;
    }
  } else {
    footerActionHtml = `<div style="font-size:11px;font-weight:900;color:#dc2626;text-align:center;width:100%;padding:4px 0;text-transform:uppercase;">En bancarrota</div>`;
  }

  return `
    <div class="mp-hero-card ${active ? 'is-active' : ''} ${p.bankrupt ? 'is-bankrupt' : ''}">
      <div class="mp-hero-banner" style="background:${p.color}">
        <div class="mp-hero-coin">${renderTokenIcon(p.tokenId)}</div>
        <div class="mp-hero-id">
          <div class="mp-hero-name">${escapeHtml(p.name)}</div>
          <div class="mp-hero-tags">
            ${active ? '<span class="mp-hero-tag turn">Turno</span>' : ''}
            <span class="mp-hero-tag">${p.isBot ? 'CPU' : 'Humano'}</span>
            ${p.inJail ? '<span class="mp-hero-tag jail">IES</span>' : ''}
            ${p.jailCards > 0 ? `<span class="mp-hero-tag">Justif. ×${p.jailCards}</span>` : ''}
          </div>
        </div>
        <div class="mp-hero-rank" title="Posición por patrimonio">#${rank}</div>
      </div>

      <div class="mp-hero-finances">
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Efectivo</span>
          <span class="mp-fin-val cash">${fmtMoney(p.money)}</span>
        </div>
        <div class="mp-fin-cell">
          <span class="mp-fin-label">Patrimonio</span>
          <span class="mp-fin-val worth">${fmtMoney(netWorth)}</span>
        </div>
      </div>

      <div class="mp-hero-status">
        <span class="mp-hero-status-loc">Casilla: <b>${escapeHtml(TILES[p.pos].name)}</b></span>
        <span style="white-space:nowrap;">${stations > 0 ? `VIP ${stations}/3 · ` : ''}${owned.length} prop.</span>
      </div>

      <div class="mp-matrix-wrap">
        <div class="mp-matrix-head">
          <span>Mapa de Escrituras</span>
          <span>Toca para ver</span>
        </div>
        <div class="mp-matrix-grid">${matrixHtml}</div>
      </div>

      <div class="mp-hero-actions">${footerActionHtml}</div>
    </div>
  `;
}

function renderAll() {
  if (!state) return;
  const cur = currentPlayer();

  // Dynamic Ubisoft Monopoly Plus UI color: bottom ribbon, modals & highlights match active player!
  document.documentElement.style.setProperty('--turn-color', cur.color);

  // Sync 3D Board
  if (scene3d) {
    scene3d.syncPlayers(state.players, cur.id);
    scene3d.syncProperties(state.props, state.players);
  }

  // Pot pill
  const potEl = document.getElementById('hud-pot');
  if (state.freeParkingPot) {
    potEl.classList.remove('hidden');
    potEl.innerHTML = `${ICONS.park} <span>Alquería · ${fmtMoney(state.pot)}</span>`;
  } else {
    potEl.classList.add('hidden');
  }

  // Crisp SVG Dice pill
  document.getElementById('hud-dice').innerHTML = `
    ${renderDieSvg(state.dice[0])}
    ${renderDieSvg(state.dice[1])}
    <span style="margin-left:2px;">= ${state.dice[0] + state.dice[1]}</span>
  `;

  // Persistent Monopoly Plus bottom cards (smooth height/glow transitions & rolling cash)
  syncBottomPlayerCards();

  // Automatic Monopoly Plus cash delta floating tags on bottom player cards
  state.players.forEach(p => {
    const prev = prevMoneyMap[p.id];
    if (prev !== undefined && prev !== p.money) {
      spawnCardDelta(p.id, p.money - prev);
    }
    prevMoneyMap[p.id] = p.money;
  });

  // Full Monopoly Plus Console Overview Player Cards (ranked by Net Worth)
  const rankedOrder = [...state.players]
    .sort((a, b) => calculateNetWorth(b.id) - calculateNetWorth(a.id));
  const rankMap = {};
  rankedOrder.forEach((pl, idx) => { rankMap[pl.id] = idx + 1; });
  document.getElementById('players-list-mobile').innerHTML = state.players
    .map(p => renderOverviewPlayerCard(p, rankMap[p.id]))
    .join('');

  // Optional compact chip if present
  const activeChipEl = document.getElementById('active-player-chip');
  if (activeChipEl) {
    activeChipEl.innerHTML = `
      <div class="mp-token-medallion" style="background:${cur.color}">
        ${renderTokenIcon(cur.tokenId)}
      </div>
      <span class="mp-active-chip-name">${escapeHtml(cur.name)}</span>
      <span class="mp-active-chip-cash">${fmtMoney(cur.money)}</span>
    `;
  }

  // Owned count badge on Properties button
  const propActor = getPropertyActor();
  const displayActor = propActor || cur;
  const curOwned = getOwnedTileIds(displayActor.id).length;
  const propsCountEl = document.getElementById('btn-props-count');
  if (propsCountEl) propsCountEl.textContent = String(curOwned);

  // Action buttons
  const isHumanTurn = isLocalControl(cur) && state.phase !== 'GAME_OVER';
  const btnRoll = document.getElementById('btn-roll');
  const btnRollLabel = document.getElementById('btn-roll-label');
  const btnEnd = document.getElementById('btn-end-turn');
  btnRoll.classList.toggle('hidden', !(isHumanTurn && state.phase === 'PRE_ROLL' && !auctionState && !pendingBotOffer && !pendingOnlineTrade));
  btnRollLabel.textContent = cur.inJail ? 'Tirar dobles' : 'Tirar dados';
  btnEnd.classList.toggle('hidden', !(isHumanTurn && state.phase === 'POST_ROLL' && !auctionState && !pendingBotOffer && !pendingOnlineTrade));

  const canManageProps = canPerformSellOrMortgage();
  const canOpenTrade = isHumanTurn && (state.phase === 'PRE_ROLL' || state.phase === 'POST_ROLL') && !auctionState && !pendingBotOffer && !pendingOnlineTrade;
  document.getElementById('btn-props').disabled = !canManageProps;
  document.getElementById('btn-trade').disabled = !canOpenTrade;

  // Jail contextual bar
  const jailBar = document.getElementById('jail-bar');
  const showJail = isHumanTurn && state.phase === 'PRE_ROLL' && cur.inJail && !auctionState && !pendingBotOffer && !pendingOnlineTrade;
  jailBar.classList.toggle('hidden', !showJail);
  if (showJail) {
    document.getElementById('jail-status-txt').innerHTML = `${ICONS.jail} <span>IES Gonzalo Nazareno · Intento ${cur.jailTurns + 1} de 3</span>`;
    document.getElementById('btn-jail-pay').disabled = cur.money < 50;
    document.getElementById('btn-jail-card').classList.toggle('hidden', cur.jailCards <= 0);
  }

  // Debt contextual bar (supports active and non-active human debtors, e.g., collectEach)
  const debtBar = document.getElementById('debt-bar');
  const debtor = (state.phase === 'DEBT' && state.pendingDebt)
    ? state.players[state.pendingDebt.debtorId ?? state.turnIndex]
    : null;
  const showDebt = !!(debtor && isLocalControl(debtor) && state.phase === 'DEBT' && state.pendingDebt);
  debtBar.classList.toggle('hidden', !showDebt);
  if (showDebt) {
    const debtorPrefix = debtor.id !== cur.id ? `${escapeHtml(debtor.name)} — ` : '';
    document.getElementById('debt-txt').innerHTML = `${ICONS.warning} <span>${debtorPrefix}Deuda pendiente: ${fmtMoney(state.pendingDebt.amount)} (${escapeHtml(state.pendingDebt.reason)})</span>`;
    document.getElementById('btn-pay-debt').disabled = debtor.money < state.pendingDebt.amount;
    const btnBankrupt = debtBar.querySelector('.mp-btn-danger');
    if (btnBankrupt) {
      const stillSolvent = maxLiquidatableCash(debtor.id, true) >= state.pendingDebt.amount;
      btnBankrupt.disabled = stillSolvent;
      btnBankrupt.title = stillSolvent ? 'Aún puedes pagar vendiendo casas o hipotecando propiedades' : '';
    }
  }

  // Color-coded Console Chronicle
  const logCountEl = document.getElementById('ov-log-count');
  if (logCountEl) logCountEl.textContent = String(state.log.length);

  const chronHtml = state.log.slice(0, 50).map(e => {
    const bg = TAG_COLORS[e.tag] || '#334155';
    return `
      <div class="mp-chron-item">
        <span class="mp-chron-badge" style="background:${bg}">${escapeHtml(e.tag)}</span>
        <span class="mp-chron-text">${e.html}</span>
      </div>
    `;
  }).join('');
  document.getElementById('event-log-desktop').innerHTML = chronHtml;
  document.getElementById('event-log-mobile').innerHTML = chronHtml;

  // Broadcast live snapshot to guests when hosting an online room
  if (onlineManager && onlineManager.isHost()) {
    broadcastOnlineSync();
  }
}

// =========================================================
// TURN, 3D DICE & HOP MOVEMENT
// =========================================================
function humanRoll() {
  if (!state || state.phase !== 'PRE_ROLL' || auctionState || pendingBotOffer || pendingOnlineTrade) return;
  const p = currentPlayer();
  if (!p || p.isBot || p.bankrupt) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('roll');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(p)) return;
  performRoll();
}

function performRoll() {
  const p = currentPlayer();
  const sid = gameSessionId;
  state.phase = 'MOVING';
  const d1 = 1 + Math.floor(Math.random() * 6);
  const d2 = 1 + Math.floor(Math.random() * 6);
  const spd = getSpeedMult(p);
  emitOnlineEvent({ type: 'dice', d1, d2, side: Math.floor(p.pos / 10), spd });
  renderAll();
  setBanner(`<b>${escapeHtml(p.name)}</b> lanza los dados...`);
  playDiceSound();

  scene3d.rollDice3D(d1, d2, () => {
    if (sid !== gameSessionId || !state) return;
    state.dice = [d1, d2];
    renderAll();
    setBanner(`<b>${escapeHtml(p.name)}</b> saca <b>${d1} + ${d2} = ${d1 + d2}</b>${d1 === d2 ? ' (¡Dobles!)' : ''}`);
    scheduleSessionTimeout(() => resolveDiceRoll(d1, d2), p.isBot ? botDelay(450) : 450);
  }, Math.floor(p.pos / 10), spd);
}

function resolveDiceRoll(d1, d2) {
  if (!state || state.phase === 'GAME_OVER') return;
  const p = currentPlayer();
  const total = d1 + d2;
  const isDoubles = d1 === d2;

  if (p.inJail) {
    if (isDoubles) {
      p.inJail = false;
      p.jailTurns = 0;
      state.doublesCount = 0;
      const othersInJail = state.players.some(o => !o.bankrupt && o.inJail);
      playFreedomSound();
      scene3d.triggerJailEscape(othersInJail);
      showSplash('IES Gonzalo Nazareno', '¡LIBRE CON DOBLES!', `${p.name} saca ${d1}+${d2} y sale de Jefatura`, p.color);
      floatAtTile(10, '¡LIBRE!', 'gain');
      addLog('IES', `<b>${escapeHtml(p.name)}</b> saca dobles (${d1}+${d2}) y sale libre del <b>IES Gonzalo Nazareno</b>.`);
      setBanner(`¡Dobles (${d1}+${d2})! <b>${escapeHtml(p.name)}</b> sale del Gonzalo Nazareno.`);
      animateSteps3D(p, total, false);
      return;
    } else {
      p.jailTurns++;
      if (p.jailTurns >= 3) {
        chargePlayer(p, 50, null, 'Fianza del Gonzalo Nazareno', () => {
          if (!state || state.phase === 'GAME_OVER') return;
          if (!p.bankrupt) {
            p.inJail = false;
            p.jailTurns = 0;
            const othersInJail = state.players.some(o => !o.bankrupt && o.inJail);
            playFreedomSound();
            scene3d.triggerJailEscape(othersInJail);
            showSplash('IES Gonzalo Nazareno', 'FIANZA PAGADA', `${p.name} paga ℳ 50 y sale libre`, p.color);
            addLog('IES', `<b>${escapeHtml(p.name)}</b> cumple 3 turnos en el Gonzalo Nazareno, paga ℳ 50 y sale (${d1}+${d2}).`);
            animateSteps3D(p, total, false);
          } else {
            endTurnInternal();
          }
        });
        return;
      } else {
        playJailRattleSound();
        scene3d.triggerJailShake();
        floatAtTile(10, `¡CASTIGADO! (${p.jailTurns}/3)`, 'loss');
        addLog('IES', `<b>${escapeHtml(p.name)}</b> saca ${d1}+${d2} y continúa en el <b>Gonzalo Nazareno</b> (${p.jailTurns}/3).`);
        setBanner(`${d1}+${d2}: <b>${escapeHtml(p.name)}</b> sigue en Jefatura.`);
        state.phase = 'POST_ROLL';
        renderAll();
        autoSaveGame();
        scheduleBotContinue();
        return;
      }
    }
  }

  if (isDoubles) {
    state.doublesCount++;
    if (state.doublesCount >= 3) {
      addLog('IES', `<b>${escapeHtml(p.name)}</b> saca 3 dobles seguidos. Directo al <b>IES Gonzalo Nazareno</b>.`);
      sendToJail(p, () => finishActionPhase(false));
      return;
    }
    showSplash('¡DOBLES!', `${d1} + ${d2} = ${total}`, `${p.name} tira otra vez al terminar`, p.color);
    floatAtTile(p.pos, '¡DOBLES!', 'info');
  } else {
    state.doublesCount = 0;
  }

  addLog('DADOS', `<b>${escapeHtml(p.name)}</b> saca <b>${d1} + ${d2} = ${total}</b>${isDoubles ? ' (Dobles)' : ''}.`);
  setBanner(`<b>${escapeHtml(p.name)}</b> avanza ${total} casillas...`);
  animateSteps3D(p, total, isDoubles);
}

function animateSteps3D(player, steps, grantExtraRoll) {
  const sid = gameSessionId;
  state.phase = 'MOVING';
  let rem = steps;
  const spd = getSpeedMult(player);
  const doNext = () => {
    if (sid !== gameSessionId || !state) return;
    if (rem <= 0) {
      scheduleSessionTimeout(() => handleLanding(player, grantExtraRoll), player.isBot ? botDelay(260) : 260);
      return;
    }
    rem--;
    player.pos = (player.pos + 1) % 40;
    playStepSound();
    if (player.pos === 0) {
      player.money += 200;
      playCashSound();
      scene3d.spawnCoinFountain(0, 16);
      scene3d.spawnMoneyTransfer(new THREE.Vector3(0, 0.5, 0), scene3d.getTileWorldPos(0), 6, 0x22c55e);
      floatAtTile(0, '+ℳ 200', 'gain');
      addLog('SALIDA', `<b>${escapeHtml(player.name)}</b> pasa por la Plaza de la Constitución y cobra <b>+ℳ 200</b>.`);
    }
    const slotIdx = state.players.filter(o => !o.bankrupt && o.id !== player.id && o.pos === player.pos && !o.inJail).length;
    scene3d.animateTokenStep(player.id, player.pos, false, slotIdx, () => {
      if (sid !== gameSessionId || !state) return;
      renderAll();
      if (rem > 0) scheduleSessionTimeout(doNext, Math.round(75 / spd));
      else doNext();
    }, false, spd);
  };
  doNext();
}

function moveDirectlyTo(player, targetId, passGoBonus = true, grantExtraRoll = false) {
  const sid = gameSessionId;
  state.phase = 'MOVING';
  const spd = getSpeedMult(player);
  if (passGoBonus && targetId < player.pos) {
    player.money += 200;
    playCashSound();
    scene3d.spawnCoinFountain(0, 14);
    floatAtTile(0, '+ℳ 200', 'gain');
    addLog('SALIDA', `<b>${escapeHtml(player.name)}</b> pasa por la Salida y cobra <b>+ℳ 200</b>.`);
  }
  player.pos = targetId;
  renderAll();
  scene3d.animateTokenStep(player.id, targetId, false, 0, () => {
    if (sid !== gameSessionId || !state) return;
    renderAll();
    scheduleSessionTimeout(() => handleLanding(player, grantExtraRoll), player.isBot ? botDelay(260) : 260);
  }, true, spd);
}

function sendToJail(player, onDone = null) {
  const sid = gameSessionId;
  state.phase = 'MOVING';
  playJailSlamSound();
  player.pos = 10;
  player.inJail = true;
  player.jailTurns = 0;
  state.doublesCount = 0;
  showSplash('IES Gonzalo Nazareno', '¡A JEFATURA!', `${player.name} va directo a la cárcel`, '#dc2626', true);
  setBanner(`Suena el timbre: <b>${escapeHtml(player.name)}</b> va directo al IES Gonzalo Nazareno.`);
  renderAll();
  scene3d.animateTokenStep(player.id, 10, true, 0, () => {
    if (sid !== gameSessionId || !state) return;
    scene3d.triggerJailSlam();
    floatAtTile(10, '¡A JEFATURA!', 'loss');
    renderAll();
    if (onDone) onDone();
  }, true, getSpeedMult(player));
}

function finishActionPhase(grantExtraRoll) {
  if (!state || state.phase === 'GAME_OVER') return;
  const p = currentPlayer();
  if (p.bankrupt) { endTurnInternal(); return; }
  if (grantExtraRoll && !p.inJail) {
    state.phase = 'PRE_ROLL';
    setBanner(`¡Dobles! <b>${escapeHtml(p.name)}</b> tira de nuevo.`);
    renderAll();
    autoSaveGame();
    if (p.isBot) scheduleSessionTimeout(() => runBotTurn(), botDelay(750));
  } else {
    state.phase = 'POST_ROLL';
    renderAll();
    autoSaveGame();
    scheduleBotContinue();
  }
}

function handleLanding(player, grantExtraRoll) {
  if (!state || state.phase === 'GAME_OVER') return;
  const tile = TILES[player.pos];
  const diceTotal = state.dice[0] + state.dice[1];
  state.phase = 'ACTION';
  setBanner(`<b>${escapeHtml(player.name)}</b> cae en <b>${escapeHtml(tile.name)}</b>`);
  if (scene3d.cameraMode === 'auto') scene3d.focusCameraOnTile(tile.id);
  renderAll();

  if (tile.type === 'station') {
    playClubSound();
    scene3d.triggerClubParty(tile.id);
    const clubCol = tile.id === 5 ? '#d97706' : tile.id === 15 ? '#db2777' : '#7c3aed';
    showSplash('Estación Nocturna VIP', tile.name, 'Noche de fiesta en Dos Hermanas', clubCol);
  }

  if (tile.type === 'go') { finishActionPhase(grantExtraRoll); return; }
  if (tile.type === 'jail') {
    floatAtTile(10, 'De visita', 'info');
    addLog('VISITA', `<b>${escapeHtml(player.name)}</b> está solo de visita en el IES Gonzalo Nazareno.`);
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'gojail') {
    addLog('IES', `<b>${escapeHtml(player.name)}</b> cae en ¡Al Gonzalo Nazareno! Directo a Jefatura.`);
    sendToJail(player, () => finishActionPhase(false));
    return;
  }
  if (tile.type === 'parking') {
    if (state.freeParkingPot && state.pot > 0) {
      const won = state.pot;
      state.pot = 0;
      player.money += won;
      playMonopolySound();
      scene3d.spawnCoinFountain(20, 22);
      scene3d.spawnMoneyTransfer(new THREE.Vector3(0, 0.6, 0), scene3d.getTileWorldPos(20), 10, 0x22c55e);
      showSplash('Parque de la Alquería', `¡BOTE +${fmtMoney(won)}!`, `${player.name} recoge el bote acumulado`, '#16a34a');
      floatAtTile(20, `+ℳ ${won}`, 'gain');
      addLog('BOTE', `<b>${escapeHtml(player.name)}</b> recoge el bote del Parque de la Alquería: <b>+${fmtMoney(won)}</b>.`);
      setBanner(`Bote del Parque de la Alquería: <b>+${fmtMoney(won)}</b> para ${escapeHtml(player.name)}`);
    } else {
      addLog('PARQUE', `<b>${escapeHtml(player.name)}</b> descansa en el Parque de la Alquería.`);
    }
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'festivity') {
    player.money += tile.bonus;
    playCashSound();
    scene3d.spawnCoinFountain(35, 16);
    scene3d.spawnMoneyTransfer(new THREE.Vector3(0, 0.5, 0), scene3d.getTileWorldPos(35), 6, 0xf43f5e);
    showSplash('Romería de Valme', `+${fmtMoney(tile.bonus)}`, `¡Fiesta nazarena para ${player.name}!`, '#db2777');
    floatAtTile(35, `+ℳ ${tile.bonus}`, 'gain');
    addLog('VALME', `<b>${escapeHtml(player.name)}</b> celebra la <b>Romería de Valme</b> y cobra <b>+${fmtMoney(tile.bonus)}</b>.`);
    setBanner(`Romería de Valme: <b>+${fmtMoney(tile.bonus)}</b> para ${escapeHtml(player.name)}`);
    finishActionPhase(grantExtraRoll);
    return;
  }
  if (tile.type === 'tax') {
    addLog('TASA', `<b>${escapeHtml(player.name)}</b> paga <b>${fmtMoney(tile.amount)}</b> por ${tile.name}.`);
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
    addLog('PROPIA', `<b>${escapeHtml(player.name)}</b> pasa por su propiedad (${tile.name}).`);
    finishActionPhase(grantExtraRoll);
  } else if (info.mortgaged) {
    addLog('HIPOT.', `${tile.name} está hipotecada. <b>${escapeHtml(player.name)}</b> no paga alquiler.`);
    finishActionPhase(grantExtraRoll);
  } else {
    const owner = state.players[info.owner];
    const rent = calculateRent(tile, diceTotal);
    const note = tile.type === 'station' ? ` (${countOwnedStations(owner.id)}/3 estaciones)` : '';
    addLog('ALQUILER', `<b>${escapeHtml(player.name)}</b> paga <b>${fmtMoney(rent)}</b> a <b>${escapeHtml(owner.name)}</b> por ${tile.name}${note}.`);
    setBanner(`Alquiler en ${tile.name}: <b>${fmtMoney(rent)}</b> para ${escapeHtml(owner.name)}`);
    chargePlayer(player, rent, owner.id, `Alquiler de ${tile.name}`, () => finishActionPhase(grantExtraRoll));
  }
}

// =========================================================
// CHARGE, DEBT, BANKRUPTCY & VICTORY
// =========================================================
function triggerPaymentFX(payer, amount, creditorId, toPot = true) {
  const fromPos = scene3d.getPlayerWorldPos(payer.id);
  const toPos = creditorId !== null
    ? scene3d.getPlayerWorldPos(creditorId)
    : (toPot && state.freeParkingPot)
      ? scene3d.getTileWorldPos(20)
      : new THREE.Vector3(0, 0.5, 0);
  scene3d.spawnMoneyTransfer(fromPos, toPos, Math.min(10, Math.max(4, Math.ceil(amount / 45))), 0x22c55e);
  floatAtTile(payer.pos, `-ℳ ${amount}`, 'loss');
  if (creditorId !== null) {
    floatAtTile(state.players[creditorId].pos, `+ℳ ${amount}`, 'gain');
  }
}

function chargePlayer(player, amount, creditorId, reason, onResolved, opts = {}) {
  if (!state || state.phase === 'GAME_OVER') return;
  const toPot = opts.toPot !== undefined ? !!opts.toPot : (creditorId === null);
  if (amount <= 0) {
    if (onResolved) onResolved();
    return;
  }
  if (player.money >= amount) {
    player.money -= amount;
    playPaySound();
    triggerPaymentFX(player, amount, creditorId, toPot);
    if (creditorId !== null) state.players[creditorId].money += amount;
    else if (toPot && state.freeParkingPot) state.pot += amount;
    renderAll();
    if (onResolved) onResolved();
    return;
  }
  if (player.isBot) {
    botRaiseFunds(player, amount, creditorId);
    if (player.money >= amount) {
      player.money -= amount;
      triggerPaymentFX(player, amount, creditorId, toPot);
      if (creditorId !== null) state.players[creditorId].money += amount;
      else if (toPot && state.freeParkingPot) state.pot += amount;
      renderAll();
      if (onResolved) onResolved();
    } else {
      executeBankruptcy(player, creditorId, () => {
        if (!state || state.phase === 'GAME_OVER') return;
        renderAll();
        if (onResolved) onResolved();
      });
    }
  } else {
    state.phase = 'DEBT';
    state.pendingDebt = { debtorId: player.id, amount, creditorId, reason, onResolved, toPot };
    setBanner(`${escapeHtml(player.name)}: faltan ${fmtMoney(amount - player.money)} para pagar <b>${escapeHtml(reason)}</b>.`);
    renderAll();
  }
}

function retryPayDebt() {
  if (!state || state.phase !== 'DEBT' || !state.pendingDebt) return;
  const debt = state.pendingDebt;
  const p = state.players[debt.debtorId ?? state.turnIndex];
  if (!p || p.isBot || p.bankrupt || p.money < debt.amount) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('retryPayDebt');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(p)) return;
  p.money -= debt.amount;
  playPaySound();
  triggerPaymentFX(p, debt.amount, debt.creditorId, debt.toPot);
  if (debt.creditorId !== null) state.players[debt.creditorId].money += debt.amount;
  else if (debt.toPot && state.freeParkingPot) state.pot += debt.amount;
  const cb = debt.onResolved;
  state.pendingDebt = null;
  state.phase = 'ACTION';
  addLog('PAGO', `<b>${escapeHtml(p.name)}</b> salda su deuda de ${fmtMoney(debt.amount)}.`);
  renderAll();
  if (cb) cb();
}

function declareBankruptcy() {
  if (!state || state.phase !== 'DEBT' || !state.pendingDebt) return;
  const debt = state.pendingDebt;
  const p = state.players[debt.debtorId ?? state.turnIndex];
  if (!p || p.isBot || p.bankrupt) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('bankruptcy');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(p)) return;
  if (maxLiquidatableCash(p.id, true) >= debt.amount) return;
  const credId = debt.creditorId;
  const cb = debt.onResolved;
  state.pendingDebt = null;
  state.phase = 'ACTION';
  executeBankruptcy(p, credId, () => {
    if (!state || state.phase === 'GAME_OVER') return;
    renderAll();
    if (cb) cb();
    else if (p.id === currentPlayer().id) endTurnInternal();
  });
}

function executeBankruptcy(player, creditorId, onDone = null) {
  const wasInJail = player.inJail;
  player.bankrupt = true;
  player.inJail = false;
  player.jailTurns = 0;
  playBankruptSound();
  if (scene3d) {
    scene3d.triggerBankruptcy(player.id);
    if (wasInJail && !state.players.some(o => !o.bankrupt && o.inJail)) {
      scene3d.triggerJailEscape(false);
    }
  }
  showSplash('BANCARROTA', player.name, 'Queda eliminado de Dos Hermanas', '#dc2626');
  const cash = Math.max(0, player.money);
  player.money = 0;
  syncPlayerJailDecks(player);

  if (creditorId !== null && !state.players[creditorId].bankrupt) {
    const cred = state.players[creditorId];
    syncPlayerJailDecks(cred);
    let houseProceeds = 0;
    const mortgagedTransferred = [];
    getOwnedTileIds(player.id).forEach(id => {
      const tile = TILES[id];
      const info = state.props[id];
      if (tile.type === 'property' && info.houses > 0) {
        houseProceeds += info.houses * Math.floor(tile.houseCost / 2);
        info.houses = 0;
      }
      info.owner = creditorId;
      if (info.mortgaged) mortgagedTransferred.push(id);
    });
    cred.money += cash + houseProceeds;
    cred.jailCards += player.jailCards;
    cred.jailCardDecks.push(...player.jailCardDecks);
    player.jailCards = 0;
    player.jailCardDecks = [];

    const houseNote = houseProceeds > 0 ? ` (incl. ${fmtMoney(houseProceeds)} por liquidación de edificios)` : '';
    addLog('KO', `<b>${escapeHtml(player.name)}</b> cae en <b>bancarrota</b>. Sus bienes pasan a <b>${escapeHtml(cred.name)}</b>${houseNote}.`);
    renderAll();
    if (checkVictory()) return;

    if (mortgagedTransferred.length > 0) {
      const transferFee = mortgagedTransferred.reduce((s, id) => s + getMortgageFee(TILES[id]), 0);
      addLog('BANCA', `<b>${escapeHtml(cred.name)}</b> paga tasa del 10% (${fmtMoney(transferFee)}) por hipotecas heredadas.`);
      chargePlayer(cred, transferFee, null, 'Tasa 10% hipotecas heredadas', onDone, { toPot: false });
      return;
    }
    if (onDone) onDone();
  } else {
    player.jailCardDecks.forEach(origin => returnJailCardToDeck(origin));
    player.jailCards = 0;
    player.jailCardDecks = [];
    const returnedIds = getOwnedTileIds(player.id);
    returnedIds.forEach(id => { state.props[id] = { owner: null, houses: 0, mortgaged: false }; });
    addLog('KO', `<b>${escapeHtml(player.name)}</b> cae en <b>bancarrota</b>.`);
    renderAll();
    if (checkVictory()) return;

    const aliveCount = state.players.filter(o => !o.bankrupt).length;
    if (state.options && state.options.auctions && returnedIds.length > 0 && aliveCount >= 2) {
      let idx = 0;
      const nextBankAuction = () => {
        if (!state || state.phase === 'GAME_OVER') return;
        const stillAlive = state.players.filter(o => !o.bankrupt).length;
        if (idx >= returnedIds.length || stillAlive < 2) {
          if (onDone) onDone();
          return;
        }
        const tile = TILES[returnedIds[idx++]];
        startAuction(tile, false, nextBankAuction);
      };
      nextBankAuction();
      return;
    }
    if (onDone) onDone();
  }
}

function checkVictory() {
  const alive = state.players.filter(p => !p.bankrupt);
  if (alive.length === 1) {
    state.phase = 'GAME_OVER';
    state.pendingDebt = null;
    clearSavedGame();
    const w = alive[0];
    playCashSound();
    scene3d.celebrateVictory();
    document.getElementById('victory-content').innerHTML = `
      <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
        <h2 class="mp-modal-title">${ICONS.trophy} <span>¡Victoria Nazarena!</span></h2>
      </div>
      <div class="mp-victory-box">
        <div class="mp-victory-crown" style="background:${w.color}">
          ${renderTokenIcon(w.tokenId)}
        </div>
        <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">
          ${escapeHtml(w.name)} domina Dos Hermanas
        </div>
        <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">
          Termina con <b style="color:#fde047;">${fmtMoney(w.money)}</b> y <b style="color:#ffffff;">${getOwnedTileIds(w.id).length} propiedades</b> en ${state.turnNumber} rondas.
        </div>
        <button onclick="document.getElementById('victory-modal').classList.add('hidden'); window.app.openSetup();" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">
          Jugar otra partida
        </button>
      </div>
    `;
    document.getElementById('victory-modal').classList.remove('hidden');
    return true;
  }
  return false;
}

// =========================================================
// JAIL, CARDS & AUTHENTIC MONOPOLY TITLE DEED
// =========================================================
function payJailFine() {
  if (!state || state.phase !== 'PRE_ROLL' || auctionState || pendingBotOffer || pendingOnlineTrade) return;
  const p = currentPlayer();
  if (!p || p.isBot || p.bankrupt || !p.inJail || p.money < 50) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('payJailFine');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(p)) return;
  p.money -= 50;
  if (state.freeParkingPot) state.pot += 50;
  p.inJail = false;
  p.jailTurns = 0;
  const othersInJail = state.players.some(o => !o.bankrupt && o.inJail);
  playFreedomSound();
  scene3d.triggerJailEscape(othersInJail);
  scene3d.spawnMoneyTransfer(scene3d.getTileWorldPos(10), state.freeParkingPot ? scene3d.getTileWorldPos(20) : new THREE.Vector3(0, 0.5, 0), 5, 0x22c55e);
  emitOnlineEvent({ type: 'jailEscape', othersInJail });
  showSplash('IES Gonzalo Nazareno', '¡LIBRE!', `${p.name} paga ℳ 50 de fianza`, p.color);
  floatAtTile(10, '¡LIBRE!', 'gain');
  addLog('IES', `<b>${escapeHtml(p.name)}</b> paga ℳ 50 y sale del <b>IES Gonzalo Nazareno</b>.`);
  setBanner('Saliste del Gonzalo Nazareno. ¡Tira los dados!');
  renderAll();
  autoSaveGame();
}

function useJailCard() {
  if (!state || state.phase !== 'PRE_ROLL' || auctionState || pendingBotOffer || pendingOnlineTrade) return;
  const p = currentPlayer();
  if (!p || p.isBot || p.bankrupt || !p.inJail || p.jailCards <= 0) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('useJailCard');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(p)) return;
  consumeJailCard(p);
  p.inJail = false;
  p.jailTurns = 0;
  const othersInJail = state.players.some(o => !o.bankrupt && o.inJail);
  playFreedomSound();
  scene3d.triggerJailEscape(othersInJail);
  emitOnlineEvent({ type: 'jailEscape', othersInJail });
  showSplash('IES Gonzalo Nazareno', '¡JUSTIFICANTE ACEPTADO!', `${p.name} sale gratis de Jefatura`, p.color);
  floatAtTile(10, '¡LIBRE!', 'gain');
  addLog('IES', `<b>${escapeHtml(p.name)}</b> presenta su justificante y sale del <b>IES Gonzalo Nazareno</b>.`);
  setBanner('Justificante aceptado. ¡Tira los dados!');
  renderAll();
  autoSaveGame();
}

function drawCard(player, deckType, grantExtraRoll) {
  const sid = gameSessionId;
  const isChance = deckType === 'chance';
  const deck = isChance ? state.chanceDeck : state.chestDeck;
  if (deck.length === 0) {
    const source = isChance ? CHANCE_CARDS : CHEST_CARDS;
    const held = isJailCardHeld(deckType);
    const pool = held ? source.filter(c => c.action !== 'jailCard') : source;
    if (isChance) state.chanceDeck = shuffle(pool.map(c => ({ ...c })));
    else state.chestDeck = shuffle(pool.map(c => ({ ...c })));
  }
  const card = (isChance ? state.chanceDeck : state.chestDeck).shift();

  let cardHandled = false;
  const applyEffect = () => {
    if (cardHandled || sid !== gameSessionId || !state) return;
    cardHandled = true;
    activeCardMeta = null;
    document.getElementById('card-modal').classList.add('hidden');
    addLog(isChance ? 'SUERTE' : 'CAJA', `<b>${escapeHtml(player.name)}</b>: ${card.text}`);
    switch (card.action) {
      case 'gain':
        player.money += card.amount;
        playCashSound();
        scene3d.spawnMoneyTransfer(new THREE.Vector3(0, 0.5, 0), scene3d.getPlayerWorldPos(player.id), 6, 0x22c55e);
        floatAtTile(player.pos, `+ℳ ${card.amount}`, 'gain');
        renderAll();
        finishActionPhase(grantExtraRoll);
        break;
      case 'pay': chargePlayer(player, card.amount, null, isChance ? 'Suerte' : 'Caja Nazarena', () => finishActionPhase(grantExtraRoll)); break;
      case 'jail': sendToJail(player, () => finishActionPhase(false)); break;
      case 'jailCard':
        syncPlayerJailDecks(player);
        player.jailCards++;
        player.jailCardDecks.push(deckType);
        playFreedomSound();
        floatAtTile(player.pos, '+Justificante', 'gain');
        renderAll();
        finishActionPhase(grantExtraRoll);
        break;
      case 'moveTo': moveDirectlyTo(player, card.target, true, grantExtraRoll); break;
      case 'moveBack':
        state.phase = 'MOVING';
        player.pos = (player.pos - card.steps + 40) % 40;
        renderAll();
        scene3d.animateTokenStep(player.id, player.pos, false, 0, () => {
          if (sid !== gameSessionId || !state) return;
          renderAll();
          handleLanding(player, grantExtraRoll);
        }, false, getSpeedMult(player));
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
        const ordered = [];
        for (let offset = 1; offset < state.players.length; offset++) {
          const o = state.players[(player.id + offset) % state.players.length];
          if (!o.bankrupt) ordered.push(o);
        }
        let idx = 0;
        const payNext = () => {
          if (!state || state.phase === 'GAME_OVER') return;
          if (player.bankrupt) {
            finishActionPhase(grantExtraRoll);
            return;
          }
          while (idx < ordered.length && ordered[idx].bankrupt) idx++;
          if (idx >= ordered.length) {
            finishActionPhase(grantExtraRoll);
            return;
          }
          const recipient = ordered[idx++];
          chargePlayer(player, card.amount, recipient.id, `Ronda de tapas (${recipient.name})`, payNext, { toPot: false });
        };
        payNext();
        break;
      }
      case 'collectEach': {
        const others = [];
        for (let offset = 1; offset < state.players.length; offset++) {
          const o = state.players[(player.id + offset) % state.players.length];
          if (!o.bankrupt) others.push(o);
        }
        let idx = 0;
        const collectNext = () => {
          if (!state || state.phase === 'GAME_OVER') return;
          if (player.bankrupt) {
            finishActionPhase(grantExtraRoll);
            return;
          }
          while (idx < others.length && others[idx].bankrupt) idx++;
          if (idx >= others.length) {
            playCashSound();
            renderAll();
            finishActionPhase(grantExtraRoll);
            return;
          }
          const payer = others[idx++];
          chargePlayer(payer, card.amount, player.id, `Cumpleaños de ${player.name}`, collectNext, { toPot: false });
        };
        collectNext();
        break;
      }
    }
  };

  playCardFlipSound();
  emitOnlineEvent({ type: 'cardDraw', isChance });
  scene3d.triggerCardDraw3D(isChance, () => {
    if (sid !== gameSessionId || !state) return;
    if (player.isBot) {
      setBanner(`${isChance ? 'Suerte' : 'Caja Nazarena'}: ${card.text}`);
      showSplash(isChance ? 'Suerte' : 'Caja Nazarena', player.name, card.text, isChance ? '#ea580c' : '#ca8a04');
      scheduleSessionTimeout(applyEffect, botDelay(1100));
    } else {
      activeCardMeta = { deckType, card, playerId: player.id, applyFn: applyEffect };
      if (isLocalControl(player)) {
        document.getElementById('card-content').innerHTML = `
          <div class="mp-event-card ${isChance ? 'chance' : 'chest'}">
            <div class="mp-event-card-inner">
              <div class="mp-event-emblem">${isChance ? ICONS.question : ICONS.chest}</div>
              <div class="mp-event-kicker">${isChance ? 'Suerte' : 'Caja Nazarena'}</div>
              <div class="mp-event-text">${escapeHtml(card.text)}</div>
              <button id="card-ok-btn" class="mp-btn ${isChance ? 'mp-btn-ivory' : 'mp-btn-green'}" style="width:100%;">Continuar</button>
            </div>
          </div>
        `;
        document.getElementById('card-modal').classList.remove('hidden');
        document.getElementById('card-ok-btn').onclick = applyEffect;
      } else {
        setBanner(`<b>${escapeHtml(player.name)}</b> saca carta de <b>${isChance ? 'Suerte' : 'Caja Nazarena'}</b>...`);
        renderAll();
      }
    }
  });
}

function buildTitleDeedHtml(tile, info, owner) {
  const grp = GROUP_COLORS[tile.group];
  const houses = info ? info.houses : 0;
  const mortgaged = info ? info.mortgaged : false;
  const hasMonopoly = owner && tile.type === 'property' && ownsFullGroup(owner.id, tile.group);
  const ownedSt = owner && tile.type === 'station' ? countOwnedStations(owner.id) : 0;
  const ownedUt = owner && tile.type === 'utility' ? countOwnedUtilities(owner.id) : 0;

  let rowsHtml = '';
  let footHtml = '';

  if (tile.type === 'station') {
    rowsHtml = `
      <div style="font-size:11px;font-weight:800;text-align:center;color:#312e81;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.04em;">
        Red Nocturna · Privé · La B3 · Club Kristal
      </div>
      <div class="mp-deed-row ${!mortgaged && ownedSt === 1 ? 'highlight' : ''}"><span>Alquiler (1 estación)</span><b>ℳ 50</b></div>
      <div class="mp-deed-row ${!mortgaged && ownedSt === 2 ? 'highlight' : ''}"><span>Con 2 estaciones</span><b>ℳ 100</b></div>
      <div class="mp-deed-row ${!mortgaged && ownedSt === 3 ? 'highlight' : ''}"><span>Con las 3 estaciones</span><b>ℳ 200</b></div>
    `;
    footHtml = `<span>Valor escritura: ${fmtMoney(tile.price)}</span><span>Hipoteca: ${fmtMoney(getMortgageValue(tile))}</span>`;
  } else if (tile.type === 'utility') {
    rowsHtml = `
      <div class="mp-deed-row ${!mortgaged && ownedUt === 1 ? 'highlight' : ''}"><span>Si posees 1 servicio</span><b>4 × dados</b></div>
      <div class="mp-deed-row ${!mortgaged && ownedUt === 2 ? 'highlight' : ''}"><span>Si posees Luz y Agua</span><b>10 × dados</b></div>
    `;
    footHtml = `<span>Valor escritura: ${fmtMoney(tile.price)}</span><span>Hipoteca: ${fmtMoney(getMortgageValue(tile))}</span>`;
  } else {
    rowsHtml = `
      <div class="mp-deed-row ${!mortgaged && owner && houses === 0 && !hasMonopoly ? 'highlight' : ''}"><span>Alquiler base</span><b>ℳ ${tile.rents[0]}</b></div>
      <div class="mp-deed-row ${!mortgaged && owner && houses === 0 && hasMonopoly ? 'highlight' : ''}"><span>Con grupo completo</span><b>ℳ ${tile.rents[0] * 2}</b></div>
      <div class="mp-deed-row ${!mortgaged && houses === 1 ? 'highlight' : ''}"><span>Con 1 casa</span><b>ℳ ${tile.rents[1]}</b></div>
      <div class="mp-deed-row ${!mortgaged && houses === 2 ? 'highlight' : ''}"><span>Con 2 casas</span><b>ℳ ${tile.rents[2]}</b></div>
      <div class="mp-deed-row ${!mortgaged && houses === 3 ? 'highlight' : ''}"><span>Con 3 casas</span><b>ℳ ${tile.rents[3]}</b></div>
      <div class="mp-deed-row ${!mortgaged && houses === 4 ? 'highlight' : ''}"><span>Con 4 casas</span><b>ℳ ${tile.rents[4]}</b></div>
      <div class="mp-deed-row ${!mortgaged && houses === 5 ? 'highlight' : ''}"><span>Con HOTEL</span><b>ℳ ${tile.rents[5]}</b></div>
    `;
    footHtml = `<span>Casa / Hotel: ${fmtMoney(tile.houseCost)}</span><span>Hipoteca: ${fmtMoney(getMortgageValue(tile))}</span>`;
  }

  const ownerRow = owner !== undefined ? `
    <div class="mp-deed-owner-row">
      <span style="color:#5a6878;">Propietario</span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        ${owner
          ? `<span style="width:10px;height:10px;border-radius:99px;background:${owner.color};display:inline-block;"></span><b>${escapeHtml(owner.name)}</b>`
          : '<b style="color:#169847;">Disponible en Banca</b>'}
        ${mortgaged ? '<span class="mp-mort-stamp">Hipotecada</span>' : ''}
      </span>
    </div>
  ` : '';

  return `
    <div class="mp-title-deed">
      <div class="mp-deed-frame">
        <div class="mp-deed-header" style="background:${grp.bg};color:${grp.text};">
          <div class="mp-deed-kicker">Escritura de Propiedad · ${grp.name}</div>
          <div class="mp-deed-name">${escapeHtml(tile.name)}</div>
        </div>
        <div class="mp-deed-body">
          ${ownerRow}
          <div class="mp-deed-table">${rowsHtml}</div>
          <hr class="mp-deed-divider" />
          <div class="mp-deed-foot-meta">${footHtml}</div>
        </div>
      </div>
    </div>
  `;
}

function showBuyModal(player, tile, grantExtraRoll) {
  const sid = gameSessionId;
  const canAfford = player.money >= tile.price;
  const afterMoney = player.money - tile.price;
  const auctionsOn = !!(state.options && state.options.auctions);

  document.getElementById('decision-content').innerHTML = `
    ${buildTitleDeedHtml(tile, null, null)}
    <div class="mp-buy-tray">
      <div class="mp-buy-price-row">
        <div>
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
          <div class="mp-buy-price-big">${fmtMoney(tile.price)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
          <div style="font-size:13px;font-weight:800;color:${canAfford ? '#4ade80' : '#f87171'};">
            ${fmtMoney(player.money)} ${canAfford ? `→ ${fmtMoney(afterMoney)}` : '(Insuficiente)'}
          </div>
        </div>
      </div>
      <div class="mp-buy-actions">
        <button id="btn-decline-buy" class="mp-btn mp-btn-ivory">${auctionsOn ? 'Subastar' : 'Pasar'}</button>
        <button id="btn-confirm-buy" ${canAfford ? '' : 'disabled'} class="mp-btn mp-btn-green">Comprar</button>
      </div>
    </div>
  `;

  const modal = document.getElementById('decision-modal');
  let handled = false;
  const confirmBuy = () => {
    if (handled || sid !== gameSessionId || !state || state.phase !== 'ACTION') return;
    if (player.money < tile.price || state.props[tile.id].owner !== null) return;
    handled = true;
    activeDecisionMeta = null;
    player.money -= tile.price;
    state.props[tile.id].owner = player.id;
    playCashSound();
    scene3d.celebratePurchase(tile.id, player.hex);
    scene3d.spawnMoneyTransfer(scene3d.getTileWorldPos(tile.id), new THREE.Vector3(0, 0.5, 0), 5, 0x22c55e);
    emitOnlineEvent({ type: 'purchase', tileId: tile.id, colorHex: player.hex });
    floatAtTile(tile.id, `-ℳ ${tile.price}`, 'loss');
    addLog('COMPRA', `<b>${escapeHtml(player.name)}</b> compra <b>${tile.name}</b> por <b>${fmtMoney(tile.price)}</b>.`);
    modal.classList.add('hidden');
    renderAll();
    checkAndCelebrateMonopoly(player, tile);
    finishActionPhase(grantExtraRoll);
  };
  const declineBuy = () => {
    if (handled || sid !== gameSessionId || !state || state.phase !== 'ACTION') return;
    handled = true;
    activeDecisionMeta = null;
    addLog('PASAR', `<b>${escapeHtml(player.name)}</b> decide no comprar ${tile.name}.`);
    modal.classList.add('hidden');
    if (auctionsOn) {
      startAuction(tile, grantExtraRoll);
    } else {
      finishActionPhase(grantExtraRoll);
    }
  };

  activeDecisionMeta = { tileId: tile.id, playerId: player.id, grantExtraRoll, confirmFn: confirmBuy, declineFn: declineBuy };

  if (isLocalControl(player)) {
    modal.classList.remove('hidden');
    document.getElementById('btn-confirm-buy').onclick = confirmBuy;
    document.getElementById('btn-decline-buy').onclick = declineBuy;
  } else {
    modal.classList.add('hidden');
    setBanner(`<b>${escapeHtml(player.name)}</b> decide si comprar <b>${escapeHtml(tile.name)}</b>...`);
    renderAll();
  }
}

// =========================================================
// OPTIONAL MECHANIC 1: LIVE AUCTIONS (OFF BY DEFAULT)
// =========================================================
function getBotAuctionCap(bot, tile) {
  let mult = 0.92;
  if (tile.type === 'property') {
    const grp = getGroupTiles(tile.group);
    const mine = grp.filter(t => state.props[t.id].owner === bot.id).length;
    if (mine === grp.length - 1) mult = 1.3;
    else if (mine > 0) mult = 1.1;
  } else if (tile.type === 'station') {
    const st = countOwnedStations(bot.id);
    mult = st >= 2 ? 1.35 : st === 1 ? 1.12 : 0.95;
  }
  const maxAffordable = bot.money - 60;
  if (maxAffordable < 10) return 0;
  const desired = Math.round((tile.price * mult) / 10) * 10;
  return Math.max(10, Math.min(desired, maxAffordable));
}

function startAuction(tile, grantExtraRoll, onFinished = null) {
  if (!state || state.phase === 'GAME_OVER') return;
  if (auctionState) {
    if (auctionState.intervalId) clearInterval(auctionState.intervalId);
    if (auctionState.botTimer) clearTimeout(auctionState.botTimer);
    auctionState = null;
  }
  const activeIds = state.players.filter(p => !p.bankrupt).map(p => p.id);
  if (activeIds.length < 2) {
    if (onFinished) onFinished();
    else finishActionPhase(grantExtraRoll);
    return;
  }
  const sid = gameSessionId;
  const a = {
    sessionId: sid,
    tile,
    grantExtraRoll,
    onFinished,
    currentBid: 0,
    highestBidder: null,
    folded: new Set(),
    timeLeft: 8,
    maxTime: 8,
    intervalId: null,
    botTimer: null,
    selectedHumanId: activeIds.find(id => !state.players[id].isBot) ?? null
  };
  auctionState = a;
  playGavelSound();
  setBanner(`¡Subasta en vivo por <b>${escapeHtml(tile.name)}</b>!`);
  renderAuctionModal();
  document.getElementById('auction-modal').classList.remove('hidden');

  a.intervalId = setInterval(() => {
    if (sid !== gameSessionId || !state || auctionState !== a) {
      clearInterval(a.intervalId);
      return;
    }
    a.timeLeft = Math.max(0, +(a.timeLeft - 0.25).toFixed(2));
    updateAuctionClock();
    if (a.timeLeft <= 0) {
      finishAuction();
    }
  }, 250);

  scheduleBotAuctionCheck();
}

function updateAuctionClock() {
  if (!auctionState) return;
  const sec = Math.ceil(auctionState.timeLeft);
  const clk = document.getElementById('auction-timer-txt');
  if (clk) clk.textContent = `${sec}s`;
  const fill = document.getElementById('auction-timer-fill');
  if (fill) fill.style.width = `${Math.max(0, (auctionState.timeLeft / auctionState.maxTime) * 100)}%`;
  if (onlineManager && onlineManager.isHost() && sec !== lastSyncedAuctionSec) {
    lastSyncedAuctionSec = sec;
    onlineManager.broadcast({ type: 'AUCTION_TICK', timeLeft: sec });
  }
}

function renderAuctionModal() {
  if (!auctionState) return;
  const a = auctionState;
  const grp = GROUP_COLORS[a.tile.group];
  const leader = a.highestBidder !== null ? state.players[a.highestBidder] : null;
  const aliveHumans = state.players.filter(p => !p.bankrupt && isLocalControl(p) && !a.folded.has(p.id));
  if (a.selectedHumanId === null || a.folded.has(a.selectedHumanId) || !aliveHumans.some(h => h.id === a.selectedHumanId)) {
    a.selectedHumanId = aliveHumans.length ? aliveHumans[0].id : null;
  }
  const activeHuman = a.selectedHumanId !== null ? state.players[a.selectedHumanId] : null;
  const minNext = a.currentBid === 0 ? 10 : a.currentBid + 10;

  const biddersHtml = state.players.filter(p => !p.bankrupt).map(p => {
    const isFolded = a.folded.has(p.id);
    const isLead = a.highestBidder === p.id;
    const pickable = isLocalControl(p) && !isFolded && aliveHumans.length > 1;
    return `
      <div class="mp-auction-bidder ${isLead ? 'leading' : ''} ${isFolded ? 'folded' : ''}"
        ${pickable ? `style="cursor:pointer;${a.selectedHumanId === p.id ? 'border-color:#ffffff;' : ''}" onclick="window.app.auctionSelectHuman(${p.id})"` : ''}>
        <div class="mp-token-medallion" style="background:${p.color};width:24px;height:24px;">${renderTokenIcon(p.tokenId)}</div>
        <div style="min-width:0;flex:1;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name)}</div>
          <div style="font-size:10px;color:${isLead ? '#fde047' : 'rgba(226,236,245,0.72)'};">
            ${isFolded ? 'Retirado' : isLead ? 'En cabeza' : fmtMoney(p.money)}
          </div>
        </div>
      </div>
    `;
  }).join('');

  let controlsHtml = '';
  if (activeHuman) {
    const isLeading = a.highestBidder === activeHuman.id;
    const can10 = activeHuman.money >= minNext && !isLeading;
    const can50 = activeHuman.money >= (a.currentBid + 50) && !isLeading;
    const can100 = activeHuman.money >= (a.currentBid + 100) && !isLeading;
    controlsHtml = `
      ${aliveHumans.length > 1 ? `<div style="font-size:11px;font-weight:800;text-align:center;color:#fde047;">Pujando como: ${escapeHtml(activeHuman.name)} (toca otra tarjeta para cambiar)</div>` : ''}
      <div class="mp-auction-controls">
        <button type="button" ${can10 ? '' : 'disabled'} onclick="window.app.auctionBid(${activeHuman.id}, ${minNext})" class="mp-btn mp-btn-green">+ℳ ${a.currentBid === 0 ? 10 : 10} (${fmtMoney(minNext)})</button>
        <button type="button" ${can50 ? '' : 'disabled'} onclick="window.app.auctionBid(${activeHuman.id}, ${a.currentBid + 50})" class="mp-btn mp-btn-gold">+ℳ 50</button>
        <button type="button" ${can100 ? '' : 'disabled'} onclick="window.app.auctionBid(${activeHuman.id}, ${a.currentBid + 100})" class="mp-btn mp-btn-gold">+ℳ 100</button>
        <button type="button" ${isLeading ? 'disabled' : ''} onclick="window.app.auctionFold(${activeHuman.id})" class="mp-btn mp-btn-danger">Retirarse</button>
      </div>
    `;
  } else {
    controlsHtml = `<div style="text-align:center;font-size:12px;font-weight:700;color:rgba(226,236,245,0.8);">${onlineManager && onlineManager.isOnline() ? 'Esperando pujas de la sala…' : 'Resolviendo pujas de la CPU...'}</div>`;
  }

  document.getElementById('auction-body').innerHTML = `
    <div class="mp-auction-prop">
      <div style="display:flex;align-items:center;gap:11px;">
        <div class="mp-auction-swatch" style="background:${grp.bg}"></div>
        <div>
          <div style="font-size:10px;font-weight:900;text-transform:uppercase;color:rgba(226,236,245,0.75);">${grp.name}</div>
          <div style="font-family:var(--font-cond);font-size:21px;font-weight:700;text-transform:uppercase;">${escapeHtml(a.tile.name)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:10px;font-weight:800;color:rgba(226,236,245,0.72);">Valor oficial</div>
        <div style="font-family:var(--font-cond);font-size:18px;font-weight:700;">${fmtMoney(a.tile.price)}</div>
      </div>
    </div>

    <div class="mp-auction-bid-box">
      <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:rgba(226,236,245,0.78);">Puja más alta</div>
      <div class="mp-auction-bid-big">${a.currentBid > 0 ? fmtMoney(a.currentBid) : 'Sin pujas'}</div>
      <div style="font-size:12px;font-weight:800;color:#ffffff;">
        ${leader ? `Lidera: <span style="color:${leader.color};">${escapeHtml(leader.name)}</span>` : 'Salida desde ℳ 10'}
      </div>
      <div class="mp-auction-timer-track"><div id="auction-timer-fill" class="mp-auction-timer-fill" style="width:${(a.timeLeft / a.maxTime) * 100}%"></div></div>
    </div>

    <div class="mp-auction-bidders">${biddersHtml}</div>
    ${controlsHtml}
  `;
  updateAuctionClock();
}

function placeAuctionBid(pid, amount) {
  if (!auctionState || !state) return;
  if (!Number.isFinite(amount) || amount <= 0) return;
  const cleanAmt = Math.floor(amount);
  const p = state.players[pid];
  if (!p || p.bankrupt || auctionState.folded.has(pid)) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('auctionBid', { pid, amount: cleanAmt });
    return;
  }
  if (!p.isBot && !remoteBypassAuth && !isLocalControl(p)) return;
  if (auctionState.highestBidder === pid) return;
  if (cleanAmt < 10 || cleanAmt <= auctionState.currentBid || p.money < cleanAmt) return;
  auctionState.currentBid = cleanAmt;
  auctionState.highestBidder = pid;
  auctionState.timeLeft = 5;
  auctionState.maxTime = 5;
  lastSyncedAuctionSec = -1;
  playTone(620, 0.08, 'triangle', 0.08);
  renderAuctionModal();
  if (onlineManager && onlineManager.isHost()) broadcastOnlineSync();
  if (!checkAuctionEarlyEnd()) scheduleBotAuctionCheck();
}

function foldAuction(pid) {
  if (!auctionState || !state) return;
  if (auctionState.highestBidder === pid) return;
  const p = state.players[pid];
  if (!p || p.bankrupt) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(p)) onlineManager.sendAction('auctionFold', { pid });
    return;
  }
  if (!p.isBot && !remoteBypassAuth && !isLocalControl(p)) return;
  auctionState.folded.add(pid);
  renderAuctionModal();
  if (onlineManager && onlineManager.isHost()) broadcastOnlineSync();
  if (!checkAuctionEarlyEnd()) scheduleBotAuctionCheck();
}

function checkAuctionEarlyEnd() {
  if (!auctionState || !state) return false;
  const remaining = state.players.filter(p => !p.bankrupt && !auctionState.folded.has(p.id));
  if (remaining.length === 0 || (remaining.length === 1 && auctionState.highestBidder === remaining[0].id)) {
    finishAuction();
    return true;
  }
  return false;
}

function scheduleBotAuctionCheck() {
  if (!auctionState || !state) return;
  const a = auctionState;
  const sid = a.sessionId;
  if (a.botTimer) clearTimeout(a.botTimer);
  const hasActiveHuman = state.players.some(p => !p.bankrupt && !p.isBot && !a.folded.has(p.id));
  const delay = hasActiveHuman ? botDelay(850) : botDelay(220);
  a.botTimer = setTimeout(() => {
    if (sid !== gameSessionId || !state || auctionState !== a) return;
    const bots = state.players.filter(p => !p.bankrupt && p.isBot && !a.folded.has(p.id) && a.highestBidder !== p.id);
    if (!bots.length) {
      checkAuctionEarlyEnd();
      return;
    }
    const nextMin = a.currentBid === 0 ? 10 : a.currentBid + 10;
    const willing = bots.filter(b => getBotAuctionCap(b, a.tile) >= nextMin && b.money >= nextMin);
    if (willing.length > 0) {
      const bidder = willing[Math.floor(Math.random() * willing.length)];
      const cap = getBotAuctionCap(bidder, a.tile);
      let bump = 10;
      if (!hasActiveHuman && cap - a.currentBid >= 100) bump = 50;
      else if (cap - a.currentBid >= 60 && (Math.random() < 0.35 || !hasActiveHuman)) bump = 20;
      placeAuctionBid(bidder.id, Math.min(cap, a.currentBid === 0 ? 10 : a.currentBid + bump));
    } else {
      bots.forEach(b => a.folded.add(b.id));
      renderAuctionModal();
      checkAuctionEarlyEnd();
    }
  }, delay);
}

function finishAuction() {
  if (!auctionState || !state) return;
  const a = auctionState;
  if (a.intervalId) clearInterval(a.intervalId);
  if (a.botTimer) clearTimeout(a.botTimer);
  auctionState = null;
  document.getElementById('auction-modal').classList.add('hidden');
  playGavelSound();

  if (a.highestBidder !== null && a.currentBid > 0) {
    const winner = state.players[a.highestBidder];
    if (winner && !winner.bankrupt && winner.money >= a.currentBid && state.props[a.tile.id].owner === null) {
      winner.money -= a.currentBid;
      state.props[a.tile.id].owner = winner.id;
      playCashSound();
      scene3d.celebratePurchase(a.tile.id, winner.hex);
      scene3d.spawnMoneyTransfer(scene3d.getPlayerWorldPos(winner.id), scene3d.getTileWorldPos(a.tile.id), 5, 0x22c55e);
      floatAtTile(a.tile.id, `¡SUBASTA ${fmtMoney(a.currentBid)}!`, 'gain');
      showSplash('¡Adjudicado!', a.tile.name, `${winner.name} gana la subasta por ${fmtMoney(a.currentBid)}`, winner.color);
      addLog('SUBASTA', `<b>${escapeHtml(winner.name)}</b> gana la subasta de <b>${a.tile.name}</b> por <b>${fmtMoney(a.currentBid)}</b>.`);
      renderAll();
      checkAndCelebrateMonopoly(winner, a.tile);
    } else {
      addLog('SUBASTA', `Subasta anulada por <b>${a.tile.name}</b>; vuelve a la Banca.`);
      renderAll();
    }
  } else {
    addLog('SUBASTA', `Nadie pujó por <b>${a.tile.name}</b>; vuelve a la Banca.`);
    renderAll();
  }
  if (a.onFinished) a.onFinished();
  else finishActionPhase(a.grantExtraRoll);
}

// =========================================================
// OPTIONAL MECHANIC 2: INCOMING BOT TRADE OFFERS (OFF BY DEFAULT)
// =========================================================
function maybeProposeBotTrade(bot, onDone) {
  if (!state.options || !state.options.botTrades) { onDone(); return; }
  if (state.turnNumber < 2) { onDone(); return; }
  const lastT = state.lastBotTradeTurn[bot.id] || 0;
  if (state.turnNumber - lastT < 3) { onDone(); return; }

  const humans = state.players.filter(p => !p.bankrupt && !p.isBot);
  if (!humans.length) { onDone(); return; }

  // Find a tradable property owned by a human that helps the bot build a set or station network
  let best = null;
  for (const h of humans) {
    const hTradable = getTradableIds(h.id);
    for (const tid of hTradable) {
      const tile = TILES[tid];
      if (tile.type === 'property') {
        const grp = getGroupTiles(tile.group);
        const botOwns = grp.filter(t => state.props[t.id].owner === bot.id).length;
        if (botOwns >= 1 && !ownsFullGroup(h.id, tile.group)) {
          const priority = botOwns === grp.length - 1 ? 3 : 2;
          if (!best || priority > best.priority) best = { human: h, tile, priority };
        }
      } else if (tile.type === 'station' && countOwnedStations(bot.id) >= 1) {
        if (!best || 2 > best.priority) best = { human: h, tile, priority: 2 };
      }
    }
  }
  if (!best) { onDone(); return; }

  // Build fair offer: account for mortgaged status so bot never overpays 115-130% for mortgaged deeds
  const reqMortgaged = !!state.props[best.tile.id].mortgaged;
  const mult = reqMortgaged
    ? (best.priority >= 3 ? 0.65 : 0.45)
    : (best.priority >= 3 ? 1.3 : 1.15);
  const targetVal = Math.max(10, Math.round((best.tile.price * mult) / 10) * 10);
  const botMortFee = reqMortgaged ? getMortgageFee(best.tile) : 0;

  let offerPropId = null;
  let offerCash = targetVal;
  if (bot.money - offerCash - botMortFee < 180) {
    const spare = getTradableIds(bot.id).find(id => {
      const t = TILES[id];
      return t.type === 'property' && getGroupTiles(t.group).filter(g => state.props[g.id].owner === bot.id).length === 1;
    });
    if (spare !== undefined) {
      const spareVal = state.props[spare].mortgaged ? Math.round(TILES[spare].price * 0.45) : TILES[spare].price;
      offerPropId = spare;
      offerCash = Math.max(0, Math.round((targetVal - spareVal) / 10) * 10);
    }
  }
  const humanMortFee = (offerPropId !== null && state.props[offerPropId].mortgaged) ? getMortgageFee(TILES[offerPropId]) : 0;
  if (bot.money - offerCash - botMortFee < 150) { onDone(); return; }
  if (best.human.money + offerCash < humanMortFee) { onDone(); return; }

  state.lastBotTradeTurn[bot.id] = state.turnNumber;
  pendingBotOffer = {
    botId: bot.id,
    humanId: best.human.id,
    reqPropId: best.tile.id,
    offPropId: offerPropId,
    offCash: offerCash,
    onDone
  };

  const reqGrp = GROUP_COLORS[best.tile.group];
  const offTile = offerPropId !== null ? TILES[offerPropId] : null;
  const offGrp = offTile ? GROUP_COLORS[offTile.group] : null;

  document.getElementById('bot-offer-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${bot.color};width:36px;height:36px;">${renderTokenIcon(bot.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${escapeHtml(bot.name)} quiere negociar con ${escapeHtml(best.human.name)}</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${escapeHtml(bot.name)} te ofrece</div>
        ${offerCash > 0 ? `<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${fmtMoney(offerCash)}</div>` : ''}
        ${offTile ? `<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${offGrp.bg};"></span>${escapeHtml(offTile.name)}</span>` : ''}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">A cambio de</div>
        <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${reqGrp.bg};"></span>${escapeHtml(best.tile.name)} (${fmtMoney(best.tile.price)})</span>
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.counterBotOffer()" class="mp-btn mp-btn-ivory">Contraofertar</button>
      <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${ICONS.check} Aceptar</button>
    </div>
  `;
  playCardFlipSound();
  if (isLocalControl(best.human)) {
    document.getElementById('bot-offer-modal').classList.remove('hidden');
  } else {
    document.getElementById('bot-offer-modal').classList.add('hidden');
    setBanner(`<b>${escapeHtml(bot.name)}</b> envía una oferta de trato a <b>${escapeHtml(best.human.name)}</b>...`);
  }
  renderAll();
}

function acceptBotOffer() {
  if (!pendingBotOffer || !state) return;
  const o = pendingBotOffer;
  const human = state.players[o.humanId];
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(human)) onlineManager.sendAction('botOfferAccept');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(human)) return;
  pendingBotOffer = null;
  document.getElementById('bot-offer-modal').classList.add('hidden');

  const check = validateTrade({
    initiatorId: o.botId,
    partnerId: o.humanId,
    offMoney: o.offCash,
    reqMoney: 0,
    offProps: o.offPropId !== null ? new Set([o.offPropId]) : new Set(),
    reqProps: new Set([o.reqPropId]),
    offJail: 0,
    reqJail: 0
  });
  if (!check.ok) {
    addLog('TRATO', `Oferta de trato cancelada (${escapeHtml(check.error)}).`);
    renderAll();
    if (o.onDone) o.onDone();
    return;
  }

  const bot = state.players[o.botId];
  bot.money -= (o.offCash + check.feeForInitiator);
  human.money += (o.offCash - check.feeForPartner);
  state.props[o.reqPropId].owner = bot.id;
  if (o.offPropId !== null) state.props[o.offPropId].owner = human.id;

  playFreedomSound();
  if (o.offCash > 0) scene3d.spawnMoneyTransfer(scene3d.getPlayerWorldPos(bot.id), scene3d.getPlayerWorldPos(human.id), 6, 0x22c55e);
  scene3d.bounceTile(o.reqPropId, 0);
  if (o.offPropId !== null) scene3d.bounceTile(o.offPropId, 0.12);
  showSplash('Negociación', '¡TRATO ACEPTADO!', `${bot.name} y ${human.name} cierran el acuerdo`, bot.color);
  addLog('TRATO', `<b>${escapeHtml(human.name)}</b> acepta el trato de <b>${escapeHtml(bot.name)}</b> por <b>${TILES[o.reqPropId].name}</b>.`);
  if (check.feeForInitiator > 0) addLog('BANCA', `<b>${escapeHtml(bot.name)}</b> paga tasa del 10% (${fmtMoney(check.feeForInitiator)}) por hipoteca recibida.`);
  if (check.feeForPartner > 0) addLog('BANCA', `<b>${escapeHtml(human.name)}</b> paga tasa del 10% (${fmtMoney(check.feeForPartner)}) por hipoteca recibida.`);
  renderAll();
  checkAndCelebrateMonopoly(bot, TILES[o.reqPropId]);
  if (o.offPropId !== null) checkAndCelebrateMonopoly(human, TILES[o.offPropId]);
  autoSaveGame();
  if (o.onDone) o.onDone();
}

function declineBotOffer() {
  if (!pendingBotOffer || !state) return;
  const o = pendingBotOffer;
  const human = state.players[o.humanId];
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(human)) onlineManager.sendAction('botOfferDecline');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(human)) return;
  pendingBotOffer = null;
  document.getElementById('bot-offer-modal').classList.add('hidden');
  addLog('TRATO', `<b>${escapeHtml(human.name)}</b> rechaza la oferta de <b>${escapeHtml(state.players[o.botId].name)}</b>.`);
  renderAll();
  if (o.onDone) o.onDone();
}

function counterBotOffer() {
  if (!pendingBotOffer || !state) return;
  const o = pendingBotOffer;
  pendingBotOffer = null;
  document.getElementById('bot-offer-modal').classList.add('hidden');
  // Open trade modal from human perspective targeting the bot, locking partner & resuming bot turn after close
  tradeDraft = {
    partnerId: o.botId,
    initiatorId: o.humanId,
    lockedPartner: true,
    offMoney: 0,
    reqMoney: o.offCash,
    offProps: new Set([o.reqPropId]),
    reqProps: o.offPropId !== null ? new Set([o.offPropId]) : new Set(),
    offJail: 0,
    reqJail: 0,
    confirmMode: false,
    error: '',
    onCloseCallback: o.onDone
  };
  renderTradeModal();
  document.getElementById('trade-modal').classList.remove('hidden');
}

// =========================================================
// END TURN & BOTS
// =========================================================
function endTurnInternal() {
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
  setBanner(`Turno de <b>${escapeHtml(p.name)}</b>`);
  if (scene3d.cameraMode === 'auto') scene3d.focusCameraOnTile(p.pos);
  renderAll();
  autoSaveGame();
  if (p.isBot && !p.bankrupt) scheduleSessionTimeout(() => runBotTurn(), botDelay(750));
}

function endTurn() {
  if (!state || state.phase !== 'POST_ROLL') return;
  if (auctionState || pendingBotOffer || pendingOnlineTrade || state.pendingDebt) return;
  const cur = currentPlayer();
  if (!cur || cur.isBot || cur.bankrupt) return;
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(cur)) onlineManager.sendAction('endTurn');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(cur)) return;
  endTurnInternal();
}

function scheduleBotContinue() {
  if (!state || state.phase === 'GAME_OVER') return;
  const p = currentPlayer();
  if (!p || !p.isBot || p.bankrupt) return;
  const botId = p.id;
  scheduleSessionTimeout(() => {
    if (!state || state.phase !== 'POST_ROLL' || currentPlayer().id !== botId || p.bankrupt) return;
    botBuildHouses(p);
    renderAll();
    scheduleSessionTimeout(() => {
      if (!state || state.phase !== 'POST_ROLL' || currentPlayer().id !== botId || p.bankrupt) return;
      endTurnInternal();
    }, botDelay(650));
  }, botDelay(650));
}

function runBotTurn() {
  if (!state || state.phase !== 'PRE_ROLL' || auctionState || pendingBotOffer) return;
  const p = currentPlayer();
  if (!p || !p.isBot || p.bankrupt) return;
  const sid = gameSessionId;
  if (p.inJail) {
    if (p.jailCards > 0) {
      consumeJailCard(p);
      p.inJail = false; p.jailTurns = 0;
      const others = state.players.some(o => !o.bankrupt && o.inJail);
      playFreedomSound();
      scene3d.triggerJailEscape(others);
      showSplash('IES Gonzalo Nazareno', '¡JUSTIFICANTE!', `${p.name} sale gratis de Jefatura`, p.color);
      addLog('IES', `<b>${escapeHtml(p.name)}</b> usa justificante en el Gonzalo Nazareno.`);
    } else if (p.money >= 320 && p.jailTurns >= 1) {
      p.money -= 50; if (state.freeParkingPot) state.pot += 50;
      p.inJail = false; p.jailTurns = 0;
      const others = state.players.some(o => !o.bankrupt && o.inJail);
      playFreedomSound();
      scene3d.triggerJailEscape(others);
      showSplash('IES Gonzalo Nazareno', 'FIANZA PAGADA', `${p.name} paga ℳ 50 y sale`, p.color);
      addLog('IES', `<b>${escapeHtml(p.name)}</b> paga ℳ 50 y sale del Gonzalo Nazareno.`);
    }
  }
  botUnmortgage(p);
  botBuildHouses(p);
  maybeProposeBotTrade(p, () => {
    if (sid !== gameSessionId || !state || state.phase !== 'PRE_ROLL' || currentPlayer().id !== p.id || p.bankrupt) return;
    performRoll();
  });
}

function botDecidePurchase(bot, tile, grantExtraRoll) {
  const wants = bot.money >= tile.price + (tile.type === 'station' ? 40 : 120);
  scheduleSessionTimeout(() => {
    if (!state || state.phase !== 'ACTION' || state.props[tile.id].owner !== null) return;
    if (wants && bot.money >= tile.price) {
      bot.money -= tile.price;
      state.props[tile.id].owner = bot.id;
      playCashSound();
      scene3d.celebratePurchase(tile.id, bot.hex);
      scene3d.spawnMoneyTransfer(scene3d.getTileWorldPos(tile.id), new THREE.Vector3(0, 0.5, 0), 5, 0x22c55e);
      floatAtTile(tile.id, `-ℳ ${tile.price}`, 'loss');
      addLog('COMPRA', `<b>${escapeHtml(bot.name)}</b> compra <b>${tile.name}</b> por <b>${fmtMoney(tile.price)}</b>.`);
      checkAndCelebrateMonopoly(bot, tile);
      renderAll();
      finishActionPhase(grantExtraRoll);
    } else {
      addLog('PASAR', `<b>${escapeHtml(bot.name)}</b> pasa de comprar ${tile.name}.`);
      renderAll();
      if (state.options && state.options.auctions) {
        startAuction(tile, grantExtraRoll);
      } else {
        finishActionPhase(grantExtraRoll);
      }
    }
  }, botDelay(550));
}

function botBuildHouses(bot) {
  let built = true;
  while (built) {
    built = false;
    for (const tile of TILES) {
      if (tile.type === 'property' && canBuildOn(bot.id, tile.id) && bot.money - tile.houseCost >= 220) {
        bot.money -= tile.houseCost;
        state.props[tile.id].houses++;
        playBuildSound();
        scene3d.spawnShockwave(scene3d.getTileWorldPos(tile.id), state.props[tile.id].houses === 5 ? 0xdc2626 : 0x22c55e, 2.2);
        floatAtTile(tile.id, state.props[tile.id].houses === 5 ? '¡HOTEL!' : '+CASA', 'info');
        addLog('OBRA', `<b>${escapeHtml(bot.name)}</b> construye en <b>${tile.name}</b>.`);
        built = true;
        break;
      }
    }
  }
}

function botUnmortgage(bot) {
  for (const id of getOwnedTileIds(bot.id)) {
    const info = state.props[id];
    const cost = getUnmortgageCost(TILES[id]);
    if (info.mortgaged && bot.money - cost >= 260) {
      bot.money -= cost; info.mortgaged = false;
      if (scene3d) scene3d.triggerMortgageFlip(id, false);
      addLog('BANCA', `<b>${escapeHtml(bot.name)}</b> deshipoteca <b>${TILES[id].name}</b>.`);
    }
  }
}

function botRaiseFunds(bot, needed, creditorId = null) {
  const maxAll = maxLiquidatableCash(bot.id, true);
  let changed = true;
  while (bot.money < needed && changed) {
    changed = false;
    for (const id of getOwnedTileIds(bot.id)) {
      if (canSellHouseOn(bot.id, id)) {
        const tile = TILES[id];
        if (isHotelShortageLiquidation(id)) {
          let totalLevels = 0;
          getGroupTiles(tile.group).forEach(gt => {
            const h = state.props[gt.id].houses;
            if (h > 0) {
              totalLevels += h;
              state.props[gt.id].houses = 0;
              if (scene3d) scene3d.triggerHouseDemolish(gt.id);
            }
          });
          bot.money += totalLevels * Math.floor(tile.houseCost / 2);
        } else {
          state.props[id].houses--;
          bot.money += Math.floor(tile.houseCost / 2);
        }
        changed = true;
        if (bot.money >= needed) break;
      }
    }
  }
  // If bankruptcy to another player is unavoidable, do not mortgage unmortgaged deeds (avoid saddling creditor with 10% fee)
  if (maxAll < needed && creditorId !== null) return;
  for (const id of getOwnedTileIds(bot.id)) {
    if (bot.money >= needed) break;
    if (canMortgage(bot.id, id)) {
      state.props[id].mortgaged = true;
      bot.money += getMortgageValue(TILES[id]);
    }
  }
}

// =========================================================
// PROPERTY ACTIONS & TILE INSPECTOR
// =========================================================
function buildHouse(tileId) {
  if (onlineManager && onlineManager.isGuest()) {
    if (canPerformBuildOrUnmortgage()) onlineManager.sendAction('buildHouse', { tileId });
    return;
  }
  if (!canPerformBuildOrUnmortgage()) return;
  const cur = getPropertyActor();
  if (!cur || !canBuildOn(cur.id, tileId)) return;
  const tile = TILES[tileId];
  cur.money -= tile.houseCost;
  state.props[tileId].houses++;
  playBuildSound();
  scene3d.spawnShockwave(scene3d.getTileWorldPos(tileId), state.props[tileId].houses === 5 ? 0xdc2626 : 0x22c55e, 2.3);
  floatAtTile(tileId, state.props[tileId].houses === 5 ? '¡HOTEL!' : '+CASA', 'info');
  addLog('OBRA', `<b>${escapeHtml(cur.name)}</b> construye en <b>${tile.name}</b> (-${fmtMoney(tile.houseCost)}).`);
  renderAll();
  autoSaveGame();
}

function sellHouse(tileId) {
  if (onlineManager && onlineManager.isGuest()) {
    if (canPerformSellOrMortgage()) onlineManager.sendAction('sellHouse', { tileId });
    return;
  }
  if (!canPerformSellOrMortgage()) return;
  const cur = getPropertyActor();
  if (!cur || !canSellHouseOn(cur.id, tileId)) return;
  const tile = TILES[tileId];
  let refund = 0;
  if (isHotelShortageLiquidation(tileId)) {
    // Bank has <4 houses available to downgrade a hotel 5->4; liquidate all buildings in the group to 0 at 50%
    let totalLevels = 0;
    getGroupTiles(tile.group).forEach(gt => {
      const h = state.props[gt.id].houses;
      if (h > 0) {
        totalLevels += h;
        state.props[gt.id].houses = 0;
        if (scene3d) scene3d.triggerHouseDemolish(gt.id);
      }
    });
    refund = totalLevels * Math.floor(tile.houseCost / 2);
    cur.money += refund;
    playDemolishSound();
    floatAtTile(tileId, `+ℳ ${refund}`, 'gain');
    addLog('OBRA', `<b>${escapeHtml(cur.name)}</b> liquida los edificios del grupo ${GROUP_COLORS[tile.group].name} por falta de casas en Banca (+${fmtMoney(refund)}).`);
  } else {
    state.props[tileId].houses--;
    refund = Math.floor(tile.houseCost / 2);
    cur.money += refund;
    playDemolishSound();
    if (scene3d) scene3d.triggerHouseDemolish(tileId);
    floatAtTile(tileId, `+ℳ ${refund}`, 'gain');
    addLog('OBRA', `<b>${escapeHtml(cur.name)}</b> vende una casa en <b>${tile.name}</b> (+${fmtMoney(refund)}).`);
  }
  renderAll();
  autoSaveGame();
}

function mortgageProp(tileId) {
  if (onlineManager && onlineManager.isGuest()) {
    if (canPerformSellOrMortgage()) onlineManager.sendAction('mortgage', { tileId });
    return;
  }
  if (!canPerformSellOrMortgage()) return;
  const cur = getPropertyActor();
  if (!cur || !canMortgage(cur.id, tileId)) return;
  state.props[tileId].mortgaged = true;
  const gain = getMortgageValue(TILES[tileId]);
  cur.money += gain;
  playStampSound();
  if (scene3d) scene3d.triggerMortgageFlip(tileId, true);
  floatAtTile(tileId, `HIPOTECADA +ℳ ${gain}`, 'info');
  addLog('BANCA', `<b>${escapeHtml(cur.name)}</b> hipoteca <b>${TILES[tileId].name}</b> (+${fmtMoney(gain)}).`);
  renderAll();
  autoSaveGame();
}

function unmortgageProp(tileId) {
  if (onlineManager && onlineManager.isGuest()) {
    if (canPerformBuildOrUnmortgage()) onlineManager.sendAction('unmortgage', { tileId });
    return;
  }
  if (!canPerformBuildOrUnmortgage()) return;
  const cur = getPropertyActor();
  if (!cur) return;
  const info = state.props[tileId];
  const tile = TILES[tileId];
  if (!tile || !info) return;
  const cost = getUnmortgageCost(tile);
  if (info.owner !== cur.id || !info.mortgaged || cur.money < cost) return;
  cur.money -= cost;
  info.mortgaged = false;
  playStampSound();
  if (scene3d) scene3d.triggerMortgageFlip(tileId, false);
  floatAtTile(tileId, `LIBRE -ℳ ${cost}`, 'loss');
  addLog('BANCA', `<b>${escapeHtml(cur.name)}</b> deshipoteca <b>${tile.name}</b> (-${fmtMoney(cost)}).`);
  renderAll();
  autoSaveGame();
}

function openTileInspector(tileId) {
  if (!state) return;
  const tile = TILES[tileId];
  if (!tile) return;
  const content = document.getElementById('tile-modal-content');

  if (tile.type === 'property' || tile.type === 'station' || tile.type === 'utility') {
    const info = state.props[tile.id];
    const owner = info.owner !== null ? state.players[info.owner] : null;
    const actor = getPropertyActor();
    const canActOnOwner = !!(actor && owner && owner.id === actor.id && canPerformSellOrMortgage());

    let actionsHtml = '';
    if (canActOnOwner) {
      const allowBuild = canPerformBuildOrUnmortgage();
      const canB = allowBuild && canBuildOn(actor.id, tile.id);
      const canS = canSellHouseOn(actor.id, tile.id);
      const canM = canMortgage(actor.id, tile.id);
      const uCost = getUnmortgageCost(tile);
      const canU = allowBuild && info.mortgaged && actor.money >= uCost;
      const buildLbl = info.houses === 4 ? 'Hotel' : 'Casa';
      actionsHtml = `
        <div class="mp-prop-actions">
          ${tile.type === 'property' ? `
            <button onclick="window.app.buildHouse(${tile.id}); window.app.inspect(${tile.id});" ${canB ? '' : 'disabled'} class="mp-btn mp-btn-green mp-btn-sm">${ICONS.plus} ${buildLbl} (ℳ ${tile.houseCost})</button>
            <button onclick="window.app.sellHouse(${tile.id}); window.app.inspect(${tile.id});" ${canS ? '' : 'disabled'} class="mp-btn mp-btn-gold mp-btn-sm">${ICONS.minus} Vender</button>
          ` : ''}
          ${!info.mortgaged ? `
            <button onclick="window.app.mortgage(${tile.id}); window.app.inspect(${tile.id});" ${canM ? '' : 'disabled'} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${getMortgageValue(tile)})</button>
          ` : `
            <button onclick="window.app.unmortgage(${tile.id}); window.app.inspect(${tile.id});" ${canU ? '' : 'disabled'} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${uCost})</button>
          `}
        </div>
      `;
    }

    content.innerHTML = `
      ${buildTitleDeedHtml(tile, info, owner)}
      <div class="mp-buy-tray">
        ${actionsHtml}
        <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
      </div>
    `;
  } else {
    const desc = {
      go: 'Plaza de la Constitución (Ayuntamiento). Cobra ℳ 200 cada vez que pases o caigas aquí.',
      jail: 'IES Gonzalo Nazareno (C/ Las Botijas). De visita o castigado en Jefatura: sal sacando dobles, pagando ℳ 50 o con un justificante.',
      parking: 'Parque de la Alquería. Descanso tranquilo y bote acumulado de impuestos y multas.',
      gojail: 'Te mandan directo a Jefatura del IES Gonzalo Nazareno sin cobrar la Salida.',
      chance: 'Roba una carta de Suerte nazarena.',
      chest: 'Roba una carta de Caja Nazarena.',
      tax: `Impuesto municipal de Dos Hermanas: ${fmtMoney(tile.amount)}.`,
      festivity: `¡Romería de Valme! Cobras +${fmtMoney(tile.bonus)} de celebración.`
    };
    const specialIcon = {
      go: ICONS.bank,
      jail: ICONS.jail,
      parking: ICONS.park,
      gojail: ICONS.warning,
      chance: ICONS.question,
      chest: ICONS.chest,
      tax: ICONS.bank,
      festivity: ICONS.star
    }[tile.type] || ICONS.star;

    content.innerHTML = `
      <div class="mp-modal-shell">
        <div class="mp-modal-head">
          <h3 class="mp-modal-title">${specialIcon} <span>${escapeHtml(tile.name)}</span></h3>
        </div>
        <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
          <p style="margin:0;font-size:13px;font-weight:600;line-height:1.5;color:#f1f5f9;">${desc[tile.type] || ''}</p>
          <button onclick="document.getElementById('tile-modal').classList.add('hidden')" class="mp-btn mp-btn-ivory" style="width:100%;">Cerrar</button>
        </div>
      </div>
    `;
  }
  document.getElementById('tile-modal').classList.remove('hidden');
}

// =========================================================
// MONOPOLY PLUS PROPERTIES PORTFOLIO MANAGER
// =========================================================
function openPropertiesModal() {
  if (!canPerformSellOrMortgage()) return;
  renderPropertiesModal();
  document.getElementById('props-modal').classList.remove('hidden');
}

function renderPropertiesModal() {
  if (!state) return;
  const cur = getPropertyActor() || currentPlayer();
  if (!cur) return;
  const owned = getOwnedTileIds(cur.id);
  const body = document.getElementById('props-modal-body');
  const allowBuild = canPerformBuildOrUnmortgage();
  const allowSell = canPerformSellOrMortgage();

  const topBar = `
    <div class="mp-props-bar">
      <div style="display:flex;align-items:center;gap:9px;">
        <div class="mp-token-medallion" style="background:${cur.color};width:30px;height:30px;">${renderTokenIcon(cur.tokenId)}</div>
        <div>
          <div style="font-size:13px;font-weight:900;color:#ffffff;">${escapeHtml(cur.name)}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(226,236,245,0.74);">${owned.length} escrituras en cartera</div>
        </div>
      </div>
      <div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${fmtMoney(cur.money)}</div>
    </div>
  `;

  if (owned.length === 0) {
    body.innerHTML = `
      ${topBar}
      <div style="padding:36px 20px;text-align:center;color:rgba(226,236,245,0.78);font-size:13px;font-weight:700;">
        Todavía no tienes escrituras. Compra calles de Dos Hermanas o estaciones nocturnas (Privé, La B3, Club Kristal) al caer en ellas.
      </div>
    `;
    return;
  }

  const sections = GROUP_ORDER.map(groupKey => {
    const groupOwned = owned.filter(id => TILES[id].group === groupKey);
    if (!groupOwned.length) return '';
    const allInGroup = getGroupTiles(groupKey);
    const grp = GROUP_COLORS[groupKey];
    const fullSet = groupOwned.length === allInGroup.length && groupKey !== 'utility' && groupKey !== 'station';

    const cardsHtml = groupOwned.map(id => {
      const tile = TILES[id];
      const info = state.props[id];
      const canB = allowBuild && canBuildOn(cur.id, id);
      const canS = allowSell && canSellHouseOn(cur.id, id);
      const canM = allowSell && canMortgage(cur.id, id);
      const uCost = getUnmortgageCost(tile);
      const canU = allowBuild && info.mortgaged && cur.money >= uCost;
      const buildLbl = info.houses === 4 ? 'Hotel' : 'Casa';
      const curRent = tile.type === 'utility'
        ? `${countOwnedUtilities(cur.id) >= 2 ? 10 : 4} × dados`
        : fmtMoney(calculateRent(tile, 7));

      const buildIcons = info.houses === 5
        ? `<span class="mp-hotel-chip" title="Hotel">${ICONS.hotel}</span>`
        : info.houses > 0
          ? Array(info.houses).fill(`<span class="mp-house-chip" title="Casa">${ICONS.house}</span>`).join('')
          : '';

      return `
        <div class="mp-prop-card ${info.mortgaged ? 'is-mortgaged' : ''}">
          <div class="mp-prop-card-top" style="background:${grp.bg};color:${grp.text};">
            <span class="mp-prop-card-name">${escapeHtml(tile.name)}</span>
            <span class="mp-houses-pips">${buildIcons}</span>
          </div>
          <div class="mp-prop-card-body">
            <div class="mp-prop-rent-line">
              <span>${info.mortgaged ? '<span class="mp-mort-stamp">Hipotecada</span>' : 'Alquiler actual'}</span>
              <b>${info.mortgaged ? 'ℳ 0' : curRent}</b>
            </div>
            <div class="mp-prop-actions">
              ${tile.type === 'property' ? `
                <button onclick="window.app.buildHouse(${id}); window.app.renderProps();" ${canB ? '' : 'disabled'} class="mp-btn mp-btn-green mp-btn-sm">${ICONS.plus} ${buildLbl} (ℳ ${tile.houseCost})</button>
                <button onclick="window.app.sellHouse(${id}); window.app.renderProps();" ${canS ? '' : 'disabled'} class="mp-btn mp-btn-gold mp-btn-sm">${ICONS.minus} Vender</button>
              ` : ''}
              ${!info.mortgaged ? `
                <button onclick="window.app.mortgage(${id}); window.app.renderProps();" ${canM ? '' : 'disabled'} class="mp-btn mp-btn-ivory mp-btn-sm full">Hipotecar (+ℳ ${getMortgageValue(tile)})</button>
              ` : `
                <button onclick="window.app.unmortgage(${id}); window.app.renderProps();" ${canU ? '' : 'disabled'} class="mp-btn mp-btn-green mp-btn-sm full">Deshipotecar (-ℳ ${uCost})</button>
              `}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div>
        <div class="mp-prop-group-head">
          <div class="mp-prop-group-title">
            <span class="mp-prop-group-swatch" style="background:${grp.bg}"></span>
            <span>${grp.name} (${groupOwned.length}/${allInGroup.length})</span>
          </div>
          ${fullSet ? '<span class="mp-monopoly-tag">Monopolio completo</span>' : ''}
        </div>
        <div class="mp-props-grid">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  body.innerHTML = `${topBar}<div class="mp-props-body mp-scroll">${sections}</div>`;
}

// =========================================================
// MONOPOLY PLUS SPLIT NEGOTIATION TABLE (TRADE MODAL)
// =========================================================
function getTradableIds(pid) {
  return getOwnedTileIds(pid).filter(id => {
    const t = TILES[id];
    return t.type !== 'property' || !getGroupTiles(t.group).some(g => state.props[g.id].houses > 0);
  });
}

function normalizeJailCount(v) {
  if (typeof v === 'boolean') return v ? 1 : 0;
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.floor(n);
}

function getTradeInitiator() {
  if (tradeDraft && tradeDraft.initiatorId !== undefined) {
    return state.players[tradeDraft.initiatorId];
  }
  return currentPlayer();
}

function validateTrade(draft) {
  if (!state || !draft) return { ok: false, error: 'No hay trato activo.' };
  if (state.phase === 'MOVING' || state.phase === 'GAME_OVER' || auctionState) {
    return { ok: false, error: 'No se puede negociar en este momento.' };
  }
  const cur = state.players[draft.initiatorId];
  const partner = state.players[draft.partnerId];
  if (!cur || !partner || cur.id === partner.id || cur.bankrupt || partner.bankrupt) {
    return { ok: false, error: 'Jugadores no válidos para el trato.' };
  }
  const offM = draft.offMoney;
  const reqM = draft.reqMoney;
  if (!Number.isFinite(offM) || !Number.isFinite(reqM) || offM < 0 || reqM < 0 || Math.floor(offM) !== offM || Math.floor(reqM) !== reqM) {
    return { ok: false, error: 'Cantidad de efectivo no válida.' };
  }
  if (offM > cur.money) return { ok: false, error: `${cur.name} no tiene suficiente efectivo.` };
  if (reqM > partner.money) return { ok: false, error: `${partner.name} no tiene suficiente efectivo.` };

  syncPlayerJailDecks(cur);
  syncPlayerJailDecks(partner);
  const offJail = normalizeJailCount(draft.offJail);
  const reqJail = normalizeJailCount(draft.reqJail);
  if (offJail > cur.jailCards) return { ok: false, error: `${cur.name} no tiene suficientes justificantes.` };
  if (reqJail > partner.jailCards) return { ok: false, error: `${partner.name} no tiene suficientes justificantes.` };

  const offProps = draft.offProps instanceof Set ? draft.offProps : new Set(draft.offProps || []);
  const reqProps = draft.reqProps instanceof Set ? draft.reqProps : new Set(draft.reqProps || []);
  for (const id of offProps) {
    const t = TILES[id];
    const info = state.props[id];
    if (!t || !info || info.owner !== cur.id) return { ok: false, error: 'Alguna escritura ofrecida ya no pertenece al jugador.' };
    if (t.type === 'property' && getGroupTiles(t.group).some(g => state.props[g.id].houses > 0)) {
      return { ok: false, error: 'No se pueden negociar calles en grupos con casas.' };
    }
    if (reqProps.has(id)) return { ok: false, error: 'Escritura duplicada en el trato.' };
  }
  for (const id of reqProps) {
    const t = TILES[id];
    const info = state.props[id];
    if (!t || !info || info.owner !== partner.id) return { ok: false, error: 'Alguna escritura solicitada ya no pertenece al jugador.' };
    if (t.type === 'property' && getGroupTiles(t.group).some(g => state.props[g.id].houses > 0)) {
      return { ok: false, error: 'No se pueden negociar calles en grupos con casas.' };
    }
  }

  const hasProps = offProps.size > 0 || reqProps.size > 0;
  const hasJail = offJail > 0 || reqJail > 0;
  const hasMoney = offM > 0 || reqM > 0;
  if (!hasProps && !hasJail && !hasMoney) {
    return { ok: false, error: 'Selecciona dinero o alguna escritura para negociar.' };
  }
  if (!hasProps && !hasJail && offM === reqM) {
    return { ok: false, error: 'Un intercambio de efectivo idéntico no tiene efecto.' };
  }

  const feeForInitiator = [...reqProps].reduce((s, id) => s + (state.props[id].mortgaged ? getMortgageFee(TILES[id]) : 0), 0);
  const feeForPartner = [...offProps].reduce((s, id) => s + (state.props[id].mortgaged ? getMortgageFee(TILES[id]) : 0), 0);
  if (cur.money - offM + reqM < feeForInitiator) {
    return { ok: false, error: `${cur.name} necesita ${fmtMoney(feeForInitiator)} para la tasa del 10% por hipotecas.` };
  }
  if (partner.money + offM - reqM < feeForPartner) {
    return { ok: false, error: `${partner.name} necesita ${fmtMoney(feeForPartner)} para la tasa del 10% por hipotecas.` };
  }

  return { ok: true, cur, partner, offM, reqM, offJail, reqJail, offProps, reqProps, feeForInitiator, feeForPartner };
}

function openTradeModal(preselectedPartnerId = null) {
  if (!state) return;
  const cur = currentPlayer();
  if (!cur || !isLocalControl(cur) || auctionState || pendingBotOffer || pendingOnlineTrade) return;
  if (state.phase !== 'PRE_ROLL' && state.phase !== 'POST_ROLL') return;
  const targets = state.players.filter(p => !p.bankrupt && p.id !== cur.id);
  if (!targets.length) return;
  const chosen = targets.find(t => t.id === preselectedPartnerId) || targets[0];
  resetTradeDraft(chosen.id, cur.id, false);
  renderTradeModal();
  document.getElementById('trade-modal').classList.remove('hidden');
}

function closeTradeModal() {
  document.getElementById('trade-modal').classList.add('hidden');
  const cb = tradeDraft && tradeDraft.onCloseCallback;
  tradeDraft = null;
  if (cb) cb();
}

function resetTradeDraft(partnerId, initiatorId = undefined, preserveLock = true) {
  const prevCb = tradeDraft ? tradeDraft.onCloseCallback : null;
  const prevLock = preserveLock && tradeDraft ? !!tradeDraft.lockedPartner : false;
  const initId = initiatorId !== undefined ? initiatorId : (tradeDraft && tradeDraft.initiatorId !== undefined ? tradeDraft.initiatorId : currentPlayer().id);
  tradeDraft = {
    partnerId,
    initiatorId: initId,
    lockedPartner: prevLock,
    offMoney: 0,
    reqMoney: 0,
    offProps: new Set(),
    reqProps: new Set(),
    offJail: 0,
    reqJail: 0,
    confirmMode: false,
    error: '',
    onCloseCallback: prevCb
  };
}

function evaluateTradeValues() {
  const cur = getTradeInitiator();
  const partner = state.players[tradeDraft.partnerId];
  const isBotPartner = !!(partner && partner.isBot);

  const wouldCompleteGroup = (receiverId, group, incomingSet, outgoingSet) => {
    const grpTiles = getGroupTiles(group);
    return grpTiles.length > 0 && grpTiles.every(t => {
      if (outgoingSet.has(t.id)) return false;
      return state.props[t.id].owner === receiverId || incomingSet.has(t.id);
    });
  };

  let offPropTotal = 0;
  for (const id of tradeDraft.offProps) {
    const tile = TILES[id];
    const info = state.props[id];
    if (!tile || !info) continue;
    let val = info.mortgaged
      ? Math.max(0, Math.round(tile.price * 0.45) - getMortgageFee(tile))
      : Math.round(tile.price * 1.1);
    if (isBotPartner && !info.mortgaged && tile.type === 'property' &&
        !ownsFullGroup(partner.id, tile.group) &&
        wouldCompleteGroup(partner.id, tile.group, tradeDraft.offProps, tradeDraft.reqProps)) {
      val += Math.round(tile.price * 0.25);
    }
    offPropTotal += val;
  }

  let reqPropTotal = 0;
  for (const id of tradeDraft.reqProps) {
    const tile = TILES[id];
    const info = state.props[id];
    if (!tile || !info) continue;
    let val = info.mortgaged
      ? Math.round(tile.price * 0.45)
      : Math.round(tile.price * 1.1);
    if (isBotPartner && tile.type === 'property') {
      if (ownsFullGroup(partner.id, tile.group)) {
        val += Math.round(tile.price * 0.6);
      } else if (!ownsFullGroup(cur.id, tile.group) &&
                 wouldCompleteGroup(cur.id, tile.group, tradeDraft.reqProps, tradeDraft.offProps)) {
        val += Math.round(tile.price * 0.4);
      }
    }
    reqPropTotal += val;
  }

  const validOffJail = Math.min(normalizeJailCount(tradeDraft.offJail), cur ? cur.jailCards : 0);
  const validReqJail = Math.min(normalizeJailCount(tradeDraft.reqJail), partner ? partner.jailCards : 0);
  const offTotal = tradeDraft.offMoney + offPropTotal + validOffJail * 50;
  const reqTotal = tradeDraft.reqMoney + reqPropTotal + validReqJail * 50;
  return { offTotal, reqTotal };
}

function renderTradeSide(sideKey, player, moneyVal, selectedSet, jailCount, tradableIds) {
  const isOffer = sideKey === 'off';
  const jCount = normalizeJailCount(jailCount);
  const deedsHtml = tradableIds.length
    ? tradableIds.map(id => {
        const tile = TILES[id];
        const info = state.props[id];
        const grp = GROUP_COLORS[tile.group];
        const sel = selectedSet.has(id);
        return `
          <button type="button" onclick="window.app.tradeToggleProp('${sideKey}', ${id})" class="mp-mini-deed ${sel ? 'selected' : ''}">
            <div class="mp-mini-deed-bar" style="background:${grp.bg};color:${grp.text};">
              <span>${tile.type === 'station' ? 'VIP' : tile.type === 'utility' ? 'SERV.' : grp.name.slice(0, 6)}</span>
            </div>
            <div class="mp-mini-deed-check">${ICONS.check}</div>
            <div class="mp-mini-deed-body">
              <div class="mp-mini-deed-name">${escapeHtml(tile.name)}</div>
              <div class="mp-mini-deed-price">
                <span>${fmtMoney(tile.price)}</span>
                ${info.mortgaged ? '<span class="mp-mort-stamp">Hip.</span>' : ''}
              </div>
            </div>
          </button>
        `;
      }).join('')
    : `<div style="grid-column:1/-1;padding:18px 8px;text-align:center;font-size:11.5px;font-weight:700;color:#8c9aab;">Sin escrituras negociables</div>`;

  const jailHtml = player.jailCards > 0 ? `
    <button type="button" onclick="window.app.tradeToggleJail('${sideKey}')" class="mp-jail-toggle ${jCount > 0 ? 'selected' : ''}">
      <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.ticket} Justificante IES (${player.jailCards})</span>
      <span>${jCount > 0 ? (player.jailCards > 1 ? `×${jCount} incl.` : 'Incluido') : 'Añadir'}</span>
    </button>
  ` : '';

  return `
    <div class="mp-trade-side">
      <div class="mp-trade-side-head" style="background:${player.color}">
        <div>
          <div class="mp-trade-side-title">${isOffer ? 'Tú ofreces' : 'Pides a'}</div>
          <div class="mp-trade-side-player">${escapeHtml(player.name)}</div>
        </div>
        <div class="mp-trade-side-cash">${fmtMoney(player.money)}</div>
      </div>
      <div class="mp-trade-side-body">
        <div class="mp-cash-box">
          <div class="mp-cash-top">
            <span class="mp-cash-label">Efectivo</span>
            <div class="mp-cash-input-wrap">
              <span class="mp-cash-euro" style="margin-left:0;margin-right:3px;">ℳ</span>
              <input type="number" min="0" max="${player.money}" value="${moneyVal}"
                onchange="window.app.tradeSetMoney('${sideKey}', Number(this.value))"
                class="mp-cash-input" />
            </div>
          </div>
          <input type="range" min="0" max="${player.money}" step="10" value="${moneyVal}"
            oninput="window.app.tradeSetMoney('${sideKey}', Number(this.value))"
            class="mp-cash-slider" />
          <div class="mp-bills-row">
            <button type="button" onclick="window.app.tradeAddMoney('${sideKey}', 10)" class="mp-bill-btn mp-bill-10">+10</button>
            <button type="button" onclick="window.app.tradeAddMoney('${sideKey}', 50)" class="mp-bill-btn mp-bill-50">+50</button>
            <button type="button" onclick="window.app.tradeAddMoney('${sideKey}', 100)" class="mp-bill-btn mp-bill-100">+100</button>
            <button type="button" onclick="window.app.tradeAddMoney('${sideKey}', 500)" class="mp-bill-btn mp-bill-500">+500</button>
            <button type="button" onclick="window.app.tradeSetMoney('${sideKey}', 0)" class="mp-bill-btn mp-bill-clear">ℳ 0</button>
          </div>
        </div>
        ${jailHtml}
        <div>
          <div class="mp-section-label" style="margin-bottom:6px;">Escrituras (${selectedSet.size} selec.)</div>
          <div class="mp-trade-deeds-grid mp-scroll">${deedsHtml}</div>
        </div>
      </div>
    </div>
  `;
}

function renderTradeModal() {
  if (!tradeDraft || !state) return;
  const cur = getTradeInitiator();
  const targets = state.players.filter(p => !p.bankrupt && p.id !== cur.id);
  const partner = state.players[tradeDraft.partnerId] || targets[0];
  if (!partner) return;
  tradeDraft.partnerId = partner.id;

  const container = document.getElementById('trade-modal-body');
  const offJailCount = normalizeJailCount(tradeDraft.offJail);
  const reqJailCount = normalizeJailCount(tradeDraft.reqJail);

  // Human-to-Human Confirmation Step
  if (tradeDraft.confirmMode) {
    const offList = [...tradeDraft.offProps].map(id => `<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${GROUP_COLORS[TILES[id].group].bg};"></span>${escapeHtml(TILES[id].name)}</span>`).join('');
    const reqList = [...tradeDraft.reqProps].map(id => `<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);color:#ffffff;font-size:11.5px;font-weight:800;"><span style="width:9px;height:9px;border-radius:2px;background:${GROUP_COLORS[TILES[id].group].bg};"></span>${escapeHtml(TILES[id].name)}</span>`).join('');

    container.innerHTML = `
      <div style="padding:20px 18px;display:flex;flex-direction:column;gap:14px;">
        <div style="text-align:center;">
          <div style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#fde047;">Decisión de ${escapeHtml(partner.name)}</div>
          <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#ffffff;margin-top:2px;">
            ${escapeHtml(cur.name)} te propone este intercambio
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div class="mp-rules-box">
            <div class="mp-section-label">${escapeHtml(cur.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${fmtMoney(tradeDraft.offMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${offList || '<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${offJailCount > 0 ? `<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ ${offJailCount} Justificante${offJailCount > 1 ? 's' : ''} IES Gonzalo Nazareno</div>` : ''}
          </div>
          <div class="mp-rules-box">
            <div class="mp-section-label">${escapeHtml(partner.name)} entrega</div>
            <div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${fmtMoney(tradeDraft.reqMoney)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${reqList || '<span style="font-size:11.5px;color:rgba(226,236,245,0.7);font-weight:700;">Sin escrituras</span>'}</div>
            ${reqJailCount > 0 ? `<div style="font-size:11.5px;font-weight:800;color:#fdba74;">+ ${reqJailCount} Justificante${reqJailCount > 1 ? 's' : ''} IES Gonzalo Nazareno</div>` : ''}
          </div>
        </div>
      </div>
      <div class="mp-trade-footer">
        <button type="button" onclick="window.app.tradeBack()" class="mp-btn mp-btn-ivory">Modificar oferta</button>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
          <button type="button" onclick="window.app.commitTrade()" class="mp-btn mp-btn-green">${ICONS.check} Aceptar trato</button>
        </div>
      </div>
    `;
    return;
  }

  const myP = getTradableIds(cur.id);
  const thP = getTradableIds(partner.id);
  const { offTotal, reqTotal } = evaluateTradeValues();
  const hasAnything = tradeDraft.offMoney > 0 || tradeDraft.reqMoney > 0 || tradeDraft.offProps.size > 0 || tradeDraft.reqProps.size > 0 || offJailCount > 0 || reqJailCount > 0;

  let moodClass = 'neutral';
  let moodText = 'Añade efectivo o escrituras';
  if (hasAnything) {
    if (partner.isBot) {
      if (reqTotal === 0 && offTotal > 0) {
        moodClass = 'good'; moodText = `${escapeHtml(partner.name)} acepta el trato`;
      } else if (offTotal >= reqTotal * 0.95) {
        moodClass = 'good'; moodText = `Trato justo · ${escapeHtml(partner.name)} aceptará`;
      } else if (offTotal >= reqTotal * 0.78) {
        moodClass = 'warn'; moodText = 'Un poco corto · Añade algo más';
      } else {
        moodClass = 'bad'; moodText = `${escapeHtml(partner.name)} lo rechazará`;
      }
    } else {
      moodClass = 'good'; moodText = `Listo para enviar a ${escapeHtml(partner.name)}`;
    }
  }

  const visibleTargets = tradeDraft.lockedPartner ? [partner] : targets;
  const tabsHtml = visibleTargets.map(t => `
    <button type="button" ${tradeDraft.lockedPartner ? 'disabled' : ''} onclick="window.app.tradeSelectPartner(${t.id})" class="mp-partner-tab ${t.id === partner.id ? 'active' : ''}">
      <div class="mp-token-medallion" style="background:${t.color}">${renderTokenIcon(t.tokenId)}</div>
      <div class="mp-partner-tab-info">
        <div class="mp-partner-tab-name">${escapeHtml(t.name)}</div>
        <div class="mp-partner-tab-sub">${fmtMoney(t.money)} · ${getOwnedTileIds(t.id).length} prop.</div>
      </div>
    </button>
  `).join('');

  container.innerHTML = `
    <div class="mp-trade-partners mp-scroll">
      <span class="mp-trade-partner-label">Negociar con</span>
      ${tabsHtml}
    </div>

    <div class="mp-trade-grid mp-scroll">
      ${renderTradeSide('off', cur, tradeDraft.offMoney, tradeDraft.offProps, offJailCount, myP)}

      <div class="mp-trade-center">
        <div class="mp-trade-arrows">${ICONS.trade}</div>
        <div class="mp-trade-val-card">
          <div class="mp-trade-val-row"><span>Ofreces</span><b>${fmtMoney(offTotal)}</b></div>
          <div class="mp-trade-val-row"><span>Pides</span><b>${fmtMoney(reqTotal)}</b></div>
          <div class="mp-trade-mood ${moodClass}">${moodText}</div>
        </div>
      </div>

      ${renderTradeSide('req', partner, tradeDraft.reqMoney, tradeDraft.reqProps, reqJailCount, thP)}
    </div>

    <div class="mp-trade-footer">
      <div class="mp-trade-error">${escapeHtml(tradeDraft.error || '')}</div>
      <div style="display:flex;gap:8px;margin-left:auto;">
        <button type="button" onclick="window.app.closeTrade()" class="mp-btn mp-btn-ivory">Cancelar</button>
        <button type="button" onclick="window.app.proposeTrade()" ${hasAnything ? '' : 'disabled'} class="mp-btn mp-btn-green">${ICONS.trade} Proponer trato</button>
      </div>
    </div>
  `;
}

function proposeTrade() {
  if (!tradeDraft) return;
  const v = validateTrade(tradeDraft);
  if (!v.ok) {
    tradeDraft.error = v.error;
    renderTradeModal();
    return;
  }
  const { cur, partner, offM, reqM, offJail, reqJail, offProps, reqProps, feeForPartner } = v;
  if (onlineManager && onlineManager.isGuest()) {
    if (!isLocalControl(cur)) return;
    onlineManager.sendAction('proposeTrade', {
      initiatorId: cur.id,
      partnerId: partner.id,
      offMoney: offM,
      reqMoney: reqM,
      offProps: [...offProps],
      reqProps: [...reqProps],
      offJail,
      reqJail
    });
    document.getElementById('trade-modal').classList.add('hidden');
    tradeDraft = null;
    showOnlineToast(`Oferta enviada a ${partner.name}`);
    return;
  }
  const { offTotal, reqTotal } = evaluateTradeValues();
  if (partner.isBot) {
    if (reqM > offM && (partner.money + offM - reqM - feeForPartner) < 120) {
      tradeDraft.error = `${partner.name} rechaza el trato: necesita conservar liquidez.`;
      renderTradeModal();
      return;
    }
    if (offTotal < reqTotal * 0.95) {
      tradeDraft.error = `${partner.name} rechaza el trato: considera que pierde valor.`;
      renderTradeModal();
      return;
    }
    commitTrade();
  } else if (onlineManager && onlineManager.isHost() && partner.onlineClientId) {
    if (partner.onlineConnected === false) {
      tradeDraft.error = `${partner.name} está desconectado ahora mismo.`;
      renderTradeModal();
      return;
    }
    pendingOnlineTrade = {
      initiatorId: cur.id,
      partnerId: partner.id,
      offMoney: offM,
      reqMoney: reqM,
      offProps: [...offProps],
      reqProps: [...reqProps],
      offJail,
      reqJail,
      onCloseCallback: tradeDraft.onCloseCallback || null
    };
    document.getElementById('trade-modal').classList.add('hidden');
    tradeDraft = null;
    setBanner(`<b>${escapeHtml(cur.name)}</b> envía una oferta de trato a <b>${escapeHtml(partner.name)}</b>...`);
    renderAll();
  } else {
    tradeDraft.error = '';
    tradeDraft.confirmMode = true;
    renderTradeModal();
  }
}

function commitTrade() {
  if (!tradeDraft) return;
  const v = validateTrade(tradeDraft);
  if (!v.ok) {
    tradeDraft.error = v.error;
    tradeDraft.confirmMode = false;
    renderTradeModal();
    return;
  }
  const { cur, partner, offM, reqM, offJail, reqJail, offProps, reqProps, feeForInitiator, feeForPartner } = v;

  cur.money = cur.money - offM + reqM - feeForInitiator;
  partner.money = partner.money + offM - reqM - feeForPartner;
  const swappedIds = [...offProps, ...reqProps];
  const offIds = [...offProps];
  const reqIds = [...reqProps];
  offIds.forEach(id => { state.props[id].owner = partner.id; });
  reqIds.forEach(id => { state.props[id].owner = cur.id; });

  for (let i = 0; i < offJail; i++) {
    cur.jailCards--;
    partner.jailCards++;
    const origin = cur.jailCardDecks.pop() || 'chance';
    partner.jailCardDecks.push(origin);
  }
  for (let i = 0; i < reqJail; i++) {
    partner.jailCards--;
    cur.jailCards++;
    const origin = partner.jailCardDecks.pop() || 'chance';
    cur.jailCardDecks.push(origin);
  }

  playFreedomSound();
  if (offM > 0) scene3d.spawnMoneyTransfer(scene3d.getPlayerWorldPos(cur.id), scene3d.getPlayerWorldPos(partner.id), 7, 0x22c55e);
  if (reqM > 0) scene3d.spawnMoneyTransfer(scene3d.getPlayerWorldPos(partner.id), scene3d.getPlayerWorldPos(cur.id), 7, 0x22c55e);
  swappedIds.forEach((id, i) => scene3d.bounceTile(id, i * 0.1));
  showSplash('Negociación', '¡TRATO CERRADO!', `${cur.name} y ${partner.name} sellan el acuerdo`, cur.color);
  addLog('TRATO', `Acuerdo cerrado entre <b>${escapeHtml(cur.name)}</b> y <b>${escapeHtml(partner.name)}</b>.`);
  if (feeForInitiator > 0) addLog('BANCA', `<b>${escapeHtml(cur.name)}</b> paga tasa del 10% (${fmtMoney(feeForInitiator)}) por hipotecas recibidas.`);
  if (feeForPartner > 0) addLog('BANCA', `<b>${escapeHtml(partner.name)}</b> paga tasa del 10% (${fmtMoney(feeForPartner)}) por hipotecas recibidas.`);
  setBanner(`Trato cerrado entre <b>${escapeHtml(cur.name)}</b> y <b>${escapeHtml(partner.name)}</b>`);
  const cb = tradeDraft.onCloseCallback;
  document.getElementById('trade-modal').classList.add('hidden');
  tradeDraft = null;
  renderAll();

  // Celebrate newly completed monopolies for both participants (once per color group)
  const celebrated = new Set();
  offIds.forEach(id => {
    const t = TILES[id];
    const key = `${partner.id}:${t.group}`;
    if (t.type === 'property' && !celebrated.has(key)) {
      celebrated.add(key);
      checkAndCelebrateMonopoly(partner, t);
    }
  });
  reqIds.forEach(id => {
    const t = TILES[id];
    const key = `${cur.id}:${t.group}`;
    if (t.type === 'property' && !celebrated.has(key)) {
      celebrated.add(key);
      checkAndCelebrateMonopoly(cur, t);
    }
  });

  autoSaveGame();
  if (cb) cb();
}

// =========================================================
// OPTIONAL MECHANIC 3: LOCALSTORAGE AUTOSAVE & CONTINUE (OFF BY DEFAULT)
// =========================================================
function autoSaveGame() {
  if (!state || !state.options || !state.options.autosave) return;
  if (state.phase === 'GAME_OVER' || state.phase === 'MOVING' || state.phase === 'DEBT') return;
  try {
    const snapshot = {
      version: 1,
      savedAt: Date.now(),
      theme: currentThemeId,
      state: {
        ...state,
        pendingDebt: null
      }
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
  } catch (e) {}
}

function validateSavedState(s) {
  if (!s || typeof s !== 'object') return false;
  if (!Array.isArray(s.players) || s.players.length < 2 || s.players.length > 4) return false;
  if (!Number.isInteger(s.turnIndex) || s.turnIndex < 0 || s.turnIndex >= s.players.length) return false;
  if (s.phase === 'GAME_OVER') return false;
  if (!s.props || typeof s.props !== 'object') return false;

  let aliveCount = 0;
  for (let i = 0; i < s.players.length; i++) {
    const p = s.players[i];
    if (!p || typeof p !== 'object') return false;
    if (typeof p.name !== 'string') return false;
    if (!Number.isFinite(p.money) || p.money < 0) return false;
    if (!Number.isInteger(p.pos) || p.pos < 0 || p.pos > 39) return false;
    const jt = p.jailTurns ?? 0;
    const jc = p.jailCards ?? 0;
    if (!Number.isInteger(jt) || jt < 0 || jt > 3) return false;
    if (!Number.isInteger(jc) || jc < 0) return false;
    if (!p.bankrupt) aliveCount++;
  }
  if (aliveCount < 2) return false;

  for (const t of TILES) {
    if (t.type !== 'property' && t.type !== 'station' && t.type !== 'utility') continue;
    const info = s.props[t.id];
    if (!info || typeof info !== 'object') return false;
    if (info.owner !== null) {
      if (!Number.isInteger(info.owner) || info.owner < 0 || info.owner >= s.players.length) return false;
      if (s.players[info.owner].bankrupt) return false;
    }
    if (!Number.isInteger(info.houses) || info.houses < 0 || info.houses > 5) return false;
    if (t.type !== 'property' && info.houses !== 0) return false;
    if (typeof info.mortgaged !== 'boolean') return false;
    if (info.mortgaged && info.houses > 0) return false;
    if (info.owner === null && (info.houses > 0 || info.mortgaged)) return false;
  }

  return true;
}

function getSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !validateSavedState(parsed.state)) {
      clearSavedGame();
      return null;
    }
    return parsed;
  } catch (e) {
    clearSavedGame();
    return null;
  }
}

function clearSavedGame() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

function continueSavedGame() {
  const saved = getSavedGame();
  if (!saved) return;

  resetTransientUIState();

  state = saved.state;
  state.pendingDebt = null;
  if (state.phase === 'MOVING' || state.phase === 'ACTION' || state.phase === 'DEBT' ||
      (state.phase !== 'PRE_ROLL' && state.phase !== 'POST_ROLL')) {
    state.phase = 'POST_ROLL';
  }
  if (!Array.isArray(state.dice) || state.dice.length !== 2 ||
      !Number.isInteger(state.dice[0]) || state.dice[0] < 1 || state.dice[0] > 6 ||
      !Number.isInteger(state.dice[1]) || state.dice[1] < 1 || state.dice[1] > 6) {
    state.dice = [5, 2];
  }
  if (!Array.isArray(state.log)) state.log = [];
  if (!Number.isFinite(state.pot) || state.pot < 0) state.pot = 0;
  if (!Number.isInteger(state.turnNumber) || state.turnNumber < 1) state.turnNumber = 1;
  if (!Number.isInteger(state.doublesCount) || state.doublesCount < 0 || state.doublesCount > 2) state.doublesCount = 0;
  if (!Array.isArray(state.chanceDeck)) state.chanceDeck = shuffle([...CHANCE_CARDS]);
  if (!Array.isArray(state.chestDeck)) state.chestDeck = shuffle([...CHEST_CARDS]);
  if (!state.options) {
    state.options = { freeParkingPot: !!state.freeParkingPot, auctions: false, botTrades: false, autosave: true, fastBots: false, music: false };
  }
  if (!state.lastBotTradeTurn) state.lastBotTradeTurn = {};
  state.players.forEach((p, idx) => {
    p.id = idx;
    syncPlayerJailDecks(p);
  });
  if (state.players[state.turnIndex].bankrupt) {
    let next = (state.turnIndex + 1) % state.players.length;
    let loops = 0;
    while (state.players[next].bankrupt && loops < state.players.length) {
      next = (next + 1) % state.players.length;
      loops++;
    }
    state.turnIndex = next;
    state.phase = 'PRE_ROLL';
  }

  musicEnabled = !!state.options.music;
  if (musicEnabled) startAmbientMusic();
  else stopAmbientMusic();

  if (saved.theme) setTheme(saved.theme, false);
  if (scene3d && typeof scene3d.setDieImmediate === 'function') {
    scene3d.setDieImmediate(0, state.dice[0]);
    scene3d.setDieImmediate(1, state.dice[1]);
  }

  initBottomPlayerCards();
  state.players.forEach(p => { prevMoneyMap[p.id] = p.money; });
  syncMenuBadges();

  const cur = currentPlayer();
  setBanner(`Partida recuperada · Turno de <b>${escapeHtml(cur.name)}</b>`);
  renderAll();
  setCam('auto');
  if (cur.isBot && !cur.bankrupt) {
    if (state.phase === 'PRE_ROLL') scheduleSessionTimeout(() => runBotTurn(), botDelay(750));
    else scheduleBotContinue();
  }
}

// =========================================================
// MONOPOLY PLUS LOBBY, CAMERA, THEME & MENU CONTROLS
// =========================================================
function renderSetupPlayers() {
  const isHostMode = lobbyMode === 'host';
  const isJoinMode = lobbyMode === 'join';

  ['local', 'host', 'join'].forEach(m => {
    const t = document.getElementById(`mode-${m}`);
    if (t) t.classList.toggle('active', lobbyMode === m);
  });
  const hostPanel = document.getElementById('online-host-panel');
  const joinPanel = document.getElementById('online-join-panel');
  const playersSec = document.getElementById('lobby-players-section');
  const rulesBox = document.getElementById('lobby-rules-box');
  const startBtn = document.getElementById('btn-start-game');
  const startLbl = document.getElementById('btn-start-label');
  if (hostPanel) hostPanel.classList.toggle('hidden', !isHostMode);
  if (joinPanel) joinPanel.classList.toggle('hidden', !isJoinMode);
  if (playersSec) playersSec.classList.toggle('hidden', isJoinMode);
  if (rulesBox) rulesBox.classList.toggle('hidden', isJoinMode);
  if (startBtn) {
    startBtn.classList.toggle('hidden', isJoinMode);
    if (startLbl) startLbl.textContent = isHostMode ? 'Empezar partida online' : 'Empezar partida';
  }

  if (isHostMode && onlineManager) {
    const codeEl = document.getElementById('online-room-code');
    if (codeEl) codeEl.textContent = onlineManager.getRoomCode() ? `DH-${onlineManager.getRoomCode()}` : 'DH-····';
    const dot = document.getElementById('online-host-dot');
    const st = document.getElementById('online-host-status');
    const stVal = onlineManager.getStatus();
    if (dot) dot.className = `mp-online-dot ${stVal}`;
    if (st) {
      const nOnline = onlineManager.getConnectedCount() + 1;
      st.textContent = stVal === 'open'
        ? `Sala lista · ${nOnline}/${setupConfig.count} jugadores conectados`
        : (onlineManager.getStatusMsg() || 'Creando sala…');
    }
  }

  if (isJoinMode) {
    renderGuestJoinPanel();
  }

  [2, 3, 4].forEach(n => {
    const btn = document.getElementById(`cnt-${n}`);
    if (btn) btn.classList.toggle('active', setupConfig.count === n);
  });
  [1000, 1500, 2000].forEach(m => {
    const btn = document.getElementById(`money-${m}`);
    if (btn) btn.classList.toggle('active', setupConfig.startMoney === m);
  });
  const closeBtn = document.getElementById('setup-close-btn');
  if (closeBtn) closeBtn.classList.toggle('hidden', !state);

  // Show "Continuar partida guardada" if an autosave exists (only in Local mode)
  const saved = isHostMode || isJoinMode ? null : getSavedGame();
  const contBtn = document.getElementById('btn-continue-save');
  const contLbl = document.getElementById('btn-continue-label');
  if (contBtn) {
    contBtn.classList.toggle('hidden', !saved);
    if (saved && contLbl) {
      const curP = saved.state.players[saved.state.turnIndex];
      contLbl.textContent = `Continuar partida (Ronda ${saved.state.turnNumber} · ${curP ? curP.name : ''})`;
    }
  }

  const container = document.getElementById('setup-players');
  const activeEl = document.activeElement;
  const focusedSlot = (activeEl && container.contains(activeEl) && activeEl.classList.contains('mp-lobby-name'))
    ? {
        idx: Number(activeEl.dataset.slotIdx),
        start: activeEl.selectionStart,
        end: activeEl.selectionEnd
      }
    : null;

  container.innerHTML = '';
  for (let i = 0; i < setupConfig.count; i++) {
    const p = setupConfig.players[i];
    const isRemote = !!(isHostMode && p.onlineClientId);
    const colObj = PLAYER_COLORS[p.colorIdx !== undefined ? p.colorIdx : i % PLAYER_COLORS.length] || PLAYER_COLORS[0];
    const row = document.createElement('div');
    row.className = 'mp-lobby-slot';
    row.dataset.slotIdx = String(i);
    row.style.borderColor = colObj.color;

    const chosenTk = TOKEN_CATALOG[p.tokenIdx] || TOKEN_CATALOG[0];

    const tokenButtons = TOKEN_CATALOG.map((t, idx) => `
      <button type="button" ${isRemote ? 'disabled' : `onclick="window.app.setToken(${i}, ${idx})"`}
        class="mp-token-opt ${p.tokenIdx === idx ? 'active' : ''}"
        style="background:${colObj.color}" title="${escapeHtml(t.label)}" aria-label="${escapeHtml(t.label)}">
        ${renderTokenIcon(t.id)}
      </button>
    `).join('');

    const colorButtons = PLAYER_COLORS.map((c, cIdx) => `
      <button type="button" ${isRemote ? 'disabled' : `onclick="window.app.setColor(${i}, ${cIdx})"`}
        class="mp-color-swatch ${p.colorIdx === cIdx ? 'active' : ''}"
        style="background:${c.color}" title="${escapeHtml(c.label)}" aria-label="${escapeHtml(c.label)}"></button>
    `).join('');

    const rolePillHtml = isRemote
      ? `<span class="mp-role-pill ${p.onlineConnected !== false ? 'online' : 'offline'}">${p.onlineConnected !== false ? 'Online' : 'OFF'}</span>`
      : `<button type="button" onclick="window.app.toggleBot(${i})" class="mp-role-pill ${p.isBot ? '' : 'human'}">${p.isBot ? 'CPU' : 'Humano'}</button>`;

    row.innerHTML = `
      <div class="mp-lobby-slot-top">
        <input type="text" data-slot-idx="${i}" value="${escapeHtml(p.name)}" ${isRemote ? 'readonly' : `oninput="window.app.setName(${i}, this.value)"`}
          placeholder="Jugador ${i + 1}" class="mp-lobby-name" />
        ${rolePillHtml}
      </div>
      <div class="mp-token-head">
        <span class="mp-token-head-k">Peón</span>
        <span class="mp-token-head-v">${escapeHtml(chosenTk.label)}</span>
      </div>
      <div class="mp-token-picker">${tokenButtons}</div>
      <div class="mp-color-picker">
        <span class="mp-color-label">Color</span>
        <div class="mp-color-dots">${colorButtons}</div>
      </div>
    `;
    container.appendChild(row);
  }

  if (focusedSlot && Number.isInteger(focusedSlot.idx)) {
    const restored = container.querySelector(`.mp-lobby-name[data-slot-idx="${focusedSlot.idx}"]`);
    if (restored) {
      restored.focus();
      try { restored.setSelectionRange(focusedSlot.start, focusedSlot.end); } catch (e) {}
    }
  }

  if (isHostMode && onlineManager && onlineManager.isHost()) {
    broadcastLobbySync();
  }
}

function openSetup() {
  if (state && state.options) {
    const syncCb = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.checked = !!val;
    };
    syncCb('opt-free-parking', state.options.freeParkingPot);
    syncCb('opt-auctions', state.options.auctions);
    syncCb('opt-bot-trades', state.options.botTrades);
    syncCb('opt-autosave', state.options.autosave);
    syncCb('opt-fast-bots', state.options.fastBots);
    syncCb('opt-music', musicEnabled);
  }
  renderSetupPlayers();
  document.getElementById('setup-modal').classList.remove('hidden');
}

function startNewGame() {
  if (onlineManager && onlineManager.isGuest()) {
    showOnlineToast('Solo el anfitrión puede empezar la partida.');
    return;
  }
  const options = {
    freeParkingPot: !!document.getElementById('opt-free-parking')?.checked,
    auctions: !!document.getElementById('opt-auctions')?.checked,
    botTrades: !!document.getElementById('opt-bot-trades')?.checked,
    autosave: !!document.getElementById('opt-autosave')?.checked,
    fastBots: !!document.getElementById('opt-fast-bots')?.checked,
    music: !!document.getElementById('opt-music')?.checked
  };

  resetTransientUIState();

  const cfgs = setupConfig.players.slice(0, setupConfig.count).map(p => ({
    ...p,
    onlineClientId: (onlineManager && onlineManager.isHost() && p.onlineClientId) ? p.onlineClientId : null,
    onlineConnected: (onlineManager && onlineManager.isHost() && p.onlineClientId) ? (p.onlineConnected !== false) : true
  }));

  state = createInitialState(cfgs, setupConfig.startMoney, options);
  musicEnabled = options.music;
  if (musicEnabled) startAmbientMusic();
  else stopAmbientMusic();

  addLog('INICIO', onlineManager && onlineManager.isHost()
    ? `Arranca partida online <b>DH-${onlineManager.getRoomCode()}</b>. ¡Suerte!`
    : 'Arranca <b>Monopoly Dos Hermanas 3D</b>. Estaciones: <b>Privé</b>, <b>La B3</b> y <b>Club Kristal</b>.');

  initBottomPlayerCards();
  state.players.forEach(p => { prevMoneyMap[p.id] = p.money; });
  syncMenuBadges();

  const first = currentPlayer();
  setBanner(`Turno de <b>${escapeHtml(first.name)}</b> — Arrastra para rotar el tablero 3D`);
  renderAll();
  setCam('auto');
  autoSaveGame();
  if (first.isBot) scheduleSessionTimeout(() => runBotTurn(), botDelay(800));
}

const THEME_META = {
  day:    { label: 'Tarde',     dot: '#38bdf8' },
  sunset: { label: 'Atardecer', dot: '#fb923c' },
  night:  { label: 'Noche',     dot: '#1e3a8a' },
  galaxy: { label: 'Galaxia',   dot: '#7c3aed' }
};

function setTheme(themeId, save = true) {
  currentThemeId = themeId;
  scene3d.setTheme(themeId);
  const meta = THEME_META[themeId] || THEME_META.day;
  const label = document.getElementById('theme-btn-label');
  const dot = document.getElementById('theme-dot');
  if (label) label.textContent = meta.label;
  if (dot) dot.style.background = meta.dot;

  ['day', 'sunset', 'night', 'galaxy'].forEach((id) => {
    const active = id === themeId;
    const popBtn = document.getElementById(`th-${id}`);
    if (popBtn) popBtn.classList.toggle('active', active);
    const setupBtn = document.getElementById(`setup-th-${id}`);
    if (setupBtn) setupBtn.classList.toggle('active', active);
  });
  closeMenus();
  if (save) autoSaveGame();
}

function closeMenus() {
  const thPop = document.getElementById('theme-popover');
  const mPop = document.getElementById('menu-popover');
  if (thPop) thPop.classList.add('hidden');
  if (mPop) mPop.classList.add('hidden');
}

function toggleThemeMenu() {
  const pop = document.getElementById('theme-popover');
  const mPop = document.getElementById('menu-popover');
  if (mPop) mPop.classList.add('hidden');
  if (pop) pop.classList.toggle('hidden');
}

function toggleMainMenu() {
  const pop = document.getElementById('menu-popover');
  const thPop = document.getElementById('theme-popover');
  if (thPop) thPop.classList.add('hidden');
  if (pop) pop.classList.toggle('hidden');
  syncMenuBadges();
}

const CAM_LABELS = { auto: 'Auto', overview: 'Tablero', street: 'Calle' };
const CAM_ORDER = ['auto', 'overview', 'street'];

function setCam(mode) {
  currentCamMode = CAM_LABELS[mode] ? mode : 'auto';
  const pos = state ? currentPlayer().pos : 0;
  if (scene3d) scene3d.setCameraPreset(currentCamMode, pos);
  const lbl = document.getElementById('cam-btn-label');
  if (lbl) lbl.textContent = CAM_LABELS[currentCamMode];
}

function cycleCam() {
  const nextIdx = (CAM_ORDER.indexOf(currentCamMode) + 1) % CAM_ORDER.length;
  setCam(CAM_ORDER[nextIdx]);
}

function setOverviewTab(tab) {
  const isPlayers = tab !== 'log';
  const paneP = document.getElementById('ov-pane-players');
  const paneL = document.getElementById('ov-pane-log');
  const tabP = document.getElementById('ov-tab-players');
  const tabL = document.getElementById('ov-tab-log');
  if (paneP) paneP.classList.toggle('hidden', !isPlayers);
  if (paneL) paneL.classList.toggle('hidden', isPlayers);
  if (tabP) tabP.classList.toggle('active', isPlayers);
  if (tabL) tabL.classList.toggle('active', !isPlayers);
}

function toggleDrawer(force) {
  drawerOpen = typeof force === 'boolean' ? force : !drawerOpen;
  if (drawerOpen) setOverviewTab('players');
  document.getElementById('mobile-drawer').classList.toggle('hidden', !drawerOpen);
}

function toggleHistory() {
  historyOpen = !historyOpen;
  document.getElementById('history-drawer').classList.toggle('hidden', !historyOpen);
}

const QUALITY_KEY = 'monopoly_dh_quality_v1';
const QUALITY_ORDER = ['eco', 'normal', 'high'];
const QUALITY_LABELS = { eco: 'Eco', normal: 'Normal', high: 'Alto' };

function syncMenuBadges() {
  const qBadge = document.getElementById('menu-quality-badge');
  if (qBadge && scene3d) {
    const q = scene3d.quality || 'normal';
    qBadge.textContent = QUALITY_LABELS[q] || 'Normal';
    qBadge.classList.add('on');
    qBadge.dataset.tier = q;
  }
  const sIco = document.getElementById('menu-sound-ico');
  const sBadge = document.getElementById('menu-sound-badge');
  if (sIco) sIco.innerHTML = soundEnabled ? ICONS.soundOn : ICONS.soundOff;
  if (sBadge) {
    sBadge.textContent = soundEnabled ? 'ON' : 'OFF';
    sBadge.classList.toggle('on', soundEnabled);
  }
  const mBadge = document.getElementById('menu-music-badge');
  if (mBadge) {
    mBadge.textContent = musicEnabled ? 'ON' : 'OFF';
    mBadge.classList.toggle('on', musicEnabled);
  }
  const fb = !!(state && state.options && state.options.fastBots);
  const fBadge = document.getElementById('menu-fastbots-badge');
  if (fBadge) {
    fBadge.textContent = fb ? 'x2' : 'x1';
    fBadge.classList.toggle('on', fb);
  }
}

function cycleQuality() {
  if (!scene3d) return;
  const idx = (QUALITY_ORDER.indexOf(scene3d.quality) + 1) % QUALITY_ORDER.length;
  const next = QUALITY_ORDER[idx];
  scene3d.setQuality(next);
  try { localStorage.setItem(QUALITY_KEY, next); } catch (e) {}
  syncMenuBadges();
}

function toggleMusic() {
  musicEnabled = !musicEnabled;
  if (state && state.options) state.options.music = musicEnabled;
  if (musicEnabled) startAmbientMusic();
  else stopAmbientMusic();
  syncMenuBadges();
  autoSaveGame();
}

function toggleFastBots() {
  if (!state || !state.options) return;
  state.options.fastBots = !state.options.fastBots;
  syncMenuBadges();
  autoSaveGame();
}

// Close popovers on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.mp-theme-wrap')) {
    closeMenus();
  }
});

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
  closeTrade: closeTradeModal,
  tradeSelectPartner: (id) => {
    if (!tradeDraft || tradeDraft.lockedPartner || !state) return;
    const p = state.players[id];
    if (!p || p.bankrupt || p.id === getTradeInitiator().id) return;
    resetTradeDraft(id);
    renderTradeModal();
  },
  tradeSetMoney: (side, val) => {
    if (!tradeDraft || !state) return;
    const p = side === 'off' ? getTradeInitiator() : state.players[tradeDraft.partnerId];
    if (!p) return;
    const num = Number(val);
    const clean = Number.isFinite(num) ? Math.max(0, Math.min(p.money, Math.round(num))) : 0;
    if (side === 'off') tradeDraft.offMoney = clean;
    else tradeDraft.reqMoney = clean;
    tradeDraft.error = '';
    renderTradeModal();
  },
  tradeAddMoney: (side, delta) => {
    if (!tradeDraft) return;
    const curVal = side === 'off' ? tradeDraft.offMoney : tradeDraft.reqMoney;
    window.app.tradeSetMoney(side, curVal + delta);
  },
  tradeToggleProp: (side, tileId) => {
    if (!tradeDraft || !state) return;
    const set = side === 'off' ? tradeDraft.offProps : tradeDraft.reqProps;
    if (set.has(tileId)) {
      set.delete(tileId);
    } else {
      const owner = side === 'off' ? getTradeInitiator() : state.players[tradeDraft.partnerId];
      if (!owner || !getTradableIds(owner.id).includes(tileId)) return;
      set.add(tileId);
    }
    tradeDraft.error = '';
    renderTradeModal();
  },
  tradeToggleJail: (side) => {
    if (!tradeDraft || !state) return;
    const owner = side === 'off' ? getTradeInitiator() : state.players[tradeDraft.partnerId];
    const maxCards = owner ? Math.max(0, owner.jailCards) : 0;
    if (maxCards === 0) return;
    if (side === 'off') tradeDraft.offJail = (normalizeJailCount(tradeDraft.offJail) + 1) % (maxCards + 1);
    else tradeDraft.reqJail = (normalizeJailCount(tradeDraft.reqJail) + 1) % (maxCards + 1);
    tradeDraft.error = '';
    renderTradeModal();
  },
  tradeBack: () => { if (tradeDraft) { tradeDraft.confirmMode = false; renderTradeModal(); } },
  proposeTrade,
  commitTrade,
  auctionBid: placeAuctionBid,
  auctionFold: foldAuction,
  auctionSelectHuman: (pid) => { if (auctionState) { auctionState.selectedHumanId = pid; renderAuctionModal(); } },
  acceptBotOffer,
  declineBotOffer,
  counterBotOffer,
  inspect: openTileInspector,
  buildHouse,
  sellHouse,
  mortgage: mortgageProp,
  unmortgage: unmortgageProp,
  openSetup,
  setCount: (n) => {
    const target = Math.max(2, Math.min(4, Number(n) || 2));
    const remoteCount = setupConfig.players.filter((p, idx) => idx > 0 && p.onlineClientId).length;
    const minNeeded = Math.max(2, 1 + remoteCount);
    if (target < minNeeded) {
      setupConfig.count = minNeeded;
      showOnlineToast(`Hay ${1 + remoteCount} jugadores conectados (no se puede bajar a ${target})`);
      renderSetupPlayers();
      return;
    }
    // Compact any remote online player sitting at idx >= target into a free bot/non-online slot < target
    for (let i = target; i < setupConfig.players.length; i++) {
      if (setupConfig.players[i].onlineClientId) {
        const freeSlot = setupConfig.players.findIndex((p, idx) => idx > 0 && idx < target && !p.onlineClientId);
        if (freeSlot !== -1) {
          const tmp = setupConfig.players[freeSlot];
          setupConfig.players[freeSlot] = setupConfig.players[i];
          setupConfig.players[i] = tmp;
        }
      }
    }
    setupConfig.count = target;
    renderSetupPlayers();
  },
  setStartMoney: (m) => { setupConfig.startMoney = m; renderSetupPlayers(); },
  setToken: (i, idx) => { setupConfig.players[i].tokenIdx = idx; renderSetupPlayers(); },
  setColor: (i, cIdx) => { setupConfig.players[i].colorIdx = cIdx; renderSetupPlayers(); },
  setName: (i, val) => {
    setupConfig.players[i].name = val;
    if (lobbyMode === 'host' && onlineManager && onlineManager.isHost()) broadcastLobbySync();
  },
  toggleBot: (i) => { setupConfig.players[i].isBot = !setupConfig.players[i].isBot; renderSetupPlayers(); },
  startNewGame,
  continueSavedGame,
  setTheme,
  toggleThemeMenu,
  toggleMainMenu,
  closeMenus,
  setCam,
  cycleCam,
  cycleQuality,
  toggleDrawer,
  setOverviewTab,
  toggleHistory,
  toggleMusic,
  toggleFastBots,
  toggleSound: () => {
    soundEnabled = !soundEnabled;
    syncMenuBadges();
  },
  setLobbyMode,
  joinOnlineFromInput,
  copyOnlineInvite,
  shareOnlineInvite,
  leaveOnlineRoom,
  setGuestName: (val) => {
    guestProfile.name = String(val || '').slice(0, 20);
    if (onlineManager && onlineManager.isGuest()) onlineManager.sendProfile({ name: guestProfile.name });
  },
  setGuestToken: (idx) => {
    guestProfile.tokenIdx = idx;
    renderGuestJoinPanel(true);
    if (onlineManager && onlineManager.isGuest()) onlineManager.sendProfile({ tokenIdx: idx });
  },
  setGuestColor: (cIdx) => {
    guestProfile.colorIdx = cIdx;
    renderGuestJoinPanel(true);
    if (onlineManager && onlineManager.isGuest()) onlineManager.sendProfile({ colorIdx: cIdx });
  },
  guestBuyConfirm: () => { if (onlineManager && onlineManager.isGuest()) onlineManager.sendAction('buyConfirm'); },
  guestBuyDecline: () => { if (onlineManager && onlineManager.isGuest()) onlineManager.sendAction('buyDecline'); },
  guestCardOk: () => { if (onlineManager && onlineManager.isGuest()) onlineManager.sendAction('cardOk'); },
  acceptOnlineTrade,
  declineOnlineTrade,
  takeOverDisconnectedPlayer
};

// =========================================================
// ONLINE MULTIPLAYER ROOMS (HOST-AUTHORITATIVE PEERJS)
// =========================================================
function isLocalControl(player) {
  if (!player || player.isBot || player.bankrupt) return false;
  if (!onlineManager || !onlineManager.isOnline()) return true;
  if (onlineManager.isHost()) return !player.onlineClientId;
  return player.onlineClientId === onlineManager.getClientId();
}

function showOnlineToast(msg, ms = 3200) {
  const el = document.getElementById('mp-online-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  if (onlineToastTimer) clearTimeout(onlineToastTimer);
  onlineToastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, ms);
}

function emitOnlineEvent(ev) {
  if (!onlineManager || !onlineManager.isHost()) return;
  onlineEventsQueue.push(ev);
}

function sanitizeStateForWire(st) {
  if (!st) return null;
  return {
    players: st.players.map(p => ({ ...p, jailCardDecks: Array.isArray(p.jailCardDecks) ? [...p.jailCardDecks] : [] })),
    props: st.props,
    turnIndex: st.turnIndex,
    turnNumber: st.turnNumber,
    phase: st.phase,
    dice: [...st.dice],
    doublesCount: st.doublesCount,
    freeParkingPot: st.freeParkingPot,
    options: { ...st.options },
    pot: st.pot,
    pendingDebt: st.pendingDebt ? {
      debtorId: st.pendingDebt.debtorId,
      amount: st.pendingDebt.amount,
      creditorId: st.pendingDebt.creditorId,
      reason: st.pendingDebt.reason,
      toPot: st.pendingDebt.toPot
    } : null,
    log: st.log.slice(0, 50)
  };
}

function broadcastLobbySync() {
  if (!onlineManager || !onlineManager.isHost()) return;
  onlineManager.broadcast({
    type: 'LOBBY',
    lobby: {
      code: onlineManager.getRoomCode(),
      count: setupConfig.count,
      startMoney: setupConfig.startMoney,
      theme: currentThemeId,
      slots: setupConfig.players.slice(0, setupConfig.count).map((p, i) => ({
        slotIdx: i,
        name: p.name,
        isBot: p.isBot,
        tokenIdx: p.tokenIdx,
        colorIdx: p.colorIdx,
        onlineClientId: p.onlineClientId || null,
        onlineConnected: p.onlineConnected !== false
      }))
    }
  });
}

function broadcastOnlineSync() {
  if (!onlineManager || !onlineManager.isHost() || !state) return;
  const events = onlineEventsQueue;
  onlineEventsQueue = [];
  const snap = {
    state: sanitizeStateForWire(state),
    banner: lastBannerHtml,
    theme: currentThemeId,
    activeDecision: activeDecisionMeta ? {
      tileId: activeDecisionMeta.tileId,
      playerId: activeDecisionMeta.playerId,
      grantExtraRoll: activeDecisionMeta.grantExtraRoll
    } : null,
    activeCard: activeCardMeta ? {
      deckType: activeCardMeta.deckType,
      card: activeCardMeta.card,
      playerId: activeCardMeta.playerId
    } : null,
    activeAuction: auctionState ? {
      tileId: auctionState.tile.id,
      currentBid: auctionState.currentBid,
      highestBidder: auctionState.highestBidder,
      folded: [...auctionState.folded],
      timeLeft: auctionState.timeLeft,
      maxTime: auctionState.maxTime
    } : null,
    activeBotOffer: pendingBotOffer ? {
      botId: pendingBotOffer.botId,
      humanId: pendingBotOffer.humanId,
      reqPropId: pendingBotOffer.reqPropId,
      offPropId: pendingBotOffer.offPropId,
      offCash: pendingBotOffer.offCash
    } : null,
    activeTradeProposal: pendingOnlineTrade ? {
      initiatorId: pendingOnlineTrade.initiatorId,
      partnerId: pendingOnlineTrade.partnerId,
      offMoney: pendingOnlineTrade.offMoney,
      reqMoney: pendingOnlineTrade.reqMoney,
      offProps: [...pendingOnlineTrade.offProps],
      reqProps: [...pendingOnlineTrade.reqProps],
      offJail: pendingOnlineTrade.offJail,
      reqJail: pendingOnlineTrade.reqJail
    } : null,
    events
  };
  onlineManager.broadcast({ type: 'SYNC', snapshot: snap });
  syncOnlineMenuUI();
}

function syncOnlineMenuUI() {
  const sec = document.getElementById('menu-online-section');
  if (!sec) return;
  const active = !!(onlineManager && onlineManager.isOnline());
  sec.classList.toggle('hidden', !active);
  if (!active) return;

  const codeEl = document.getElementById('menu-online-code');
  if (codeEl) codeEl.textContent = `DH-${onlineManager.getRoomCode()}`;
  const badge = document.getElementById('menu-online-badge');
  if (badge) {
    const total = state ? state.players.filter(p => !p.isBot && !p.bankrupt).length : (onlineManager.getConnectedCount() + 1);
    const connected = onlineManager.isHost() ? (onlineManager.getConnectedCount() + 1) : total;
    badge.textContent = onlineManager.isHost() ? `${connected}/${Math.max(1, total)}` : 'Online';
  }
  const dropsEl = document.getElementById('menu-online-drop-actions');
  if (dropsEl) {
    if (onlineManager.isHost() && state) {
      const disconnected = state.players.filter(p => p.onlineClientId && p.onlineConnected === false && !p.bankrupt);
      dropsEl.innerHTML = disconnected.map(p => `
        <button type="button" onclick="window.app.takeOverDisconnectedPlayer(${p.id}); window.app.closeMenus();" class="mp-pop-item" style="color:#fde047;">
          <span>Pasar <b>${escapeHtml(p.name)}</b> a CPU</span>
        </button>
      `).join('');
    } else {
      dropsEl.innerHTML = '';
    }
  }
}

function takeOverDisconnectedPlayer(playerId) {
  if (!onlineManager || !onlineManager.isHost() || !state) return;
  const p = state.players[playerId];
  if (!p || p.bankrupt || !p.onlineClientId) return;
  p.onlineClientId = null;
  p.onlineConnected = false;
  p.isBot = true;
  addLog('ONLINE', `<b>${escapeHtml(p.name)}</b> pasa a control de la CPU.`);
  showOnlineToast(`${p.name} ahora es CPU`);
  renderAll();
  if (state.turnIndex === p.id && state.phase === 'PRE_ROLL') {
    scheduleSessionTimeout(() => runBotTurn(), botDelay(600));
  } else if (state.turnIndex === p.id && state.phase === 'POST_ROLL') {
    scheduleBotContinue();
  } else if (state.phase === 'ACTION' && activeDecisionMeta && activeDecisionMeta.playerId === p.id) {
    activeDecisionMeta.declineFn?.();
  } else if (state.phase === 'ACTION' && activeCardMeta && activeCardMeta.playerId === p.id) {
    activeCardMeta.applyFn?.();
  } else if (pendingOnlineTrade && pendingOnlineTrade.partnerId === p.id) {
    remoteBypassAuth = true;
    try { declineOnlineTrade(); } finally { remoteBypassAuth = false; }
  }
}

function acceptOnlineTrade() {
  if (!pendingOnlineTrade || !state) return;
  const t = pendingOnlineTrade;
  const partner = state.players[t.partnerId];
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(partner)) onlineManager.sendAction('onlineTradeAccept');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(partner)) return;
  pendingOnlineTrade = null;
  document.getElementById('bot-offer-modal').classList.add('hidden');
  tradeDraft = {
    initiatorId: t.initiatorId,
    partnerId: t.partnerId,
    offMoney: t.offMoney,
    reqMoney: t.reqMoney,
    offProps: new Set(t.offProps),
    reqProps: new Set(t.reqProps),
    offJail: t.offJail,
    reqJail: t.reqJail,
    onCloseCallback: t.onCloseCallback || null
  };
  commitTrade();
}

function declineOnlineTrade() {
  if (!pendingOnlineTrade || !state) return;
  const t = pendingOnlineTrade;
  const partner = state.players[t.partnerId];
  if (onlineManager && onlineManager.isGuest()) {
    if (isLocalControl(partner)) onlineManager.sendAction('onlineTradeDecline');
    return;
  }
  if (!remoteBypassAuth && !isLocalControl(partner)) return;
  pendingOnlineTrade = null;
  document.getElementById('bot-offer-modal').classList.add('hidden');
  const initiator = state.players[t.initiatorId];
  addLog('TRATO', `<b>${escapeHtml(partner.name)}</b> rechaza la oferta de <b>${escapeHtml(initiator.name)}</b>.`);
  setBanner(`<b>${escapeHtml(partner.name)}</b> rechaza el trato.`);
  if (onlineManager && onlineManager.isHost() && initiator.onlineClientId) {
    onlineManager.sendToClient(initiator.onlineClientId, { type: 'TOAST', text: `${partner.name} rechazó tu trato.` });
  }
  renderAll();
  if (t.onCloseCallback) t.onCloseCallback();
}

function renderIncomingOnlineTradeModal(t) {
  const initiator = state.players[t.initiatorId];
  const partner = state.players[t.partnerId];
  if (!initiator || !partner) return;
  const offPills = (t.offProps || []).map(id => {
    const tile = TILES[id];
    const g = GROUP_COLORS[tile.group];
    return `<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${g.bg};"></span>${escapeHtml(tile.name)}</span>`;
  }).join('');
  const reqPills = (t.reqProps || []).map(id => {
    const tile = TILES[id];
    const g = GROUP_COLORS[tile.group];
    return `<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${g.bg};"></span>${escapeHtml(tile.name)}</span>`;
  }).join('');

  document.getElementById('bot-offer-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="mp-token-medallion" style="background:${initiator.color};width:36px;height:36px;">${renderTokenIcon(initiator.tokenId)}</div>
      <div>
        <div style="font-size:15px;font-weight:900;">${escapeHtml(initiator.name)} te propone un trato</div>
        <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Intercambio online en vivo</div>
      </div>
    </div>
    <div class="mp-offer-grid">
      <div class="mp-offer-box">
        <div class="mp-section-label">${escapeHtml(initiator.name)} ofrece</div>
        ${t.offMoney > 0 ? `<div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${fmtMoney(t.offMoney)}</div>` : ''}
        ${offPills}
        ${t.offJail > 0 ? `<span class="mp-offer-pill">${t.offJail}× Justificante IES</span>` : ''}
      </div>
      <div class="mp-offer-box">
        <div class="mp-section-label">Pide a cambio</div>
        ${t.reqMoney > 0 ? `<div style="font-family:var(--font-cond);font-size:22px;font-weight:700;color:#fde047;">${fmtMoney(t.reqMoney)}</div>` : ''}
        ${reqPills}
        ${t.reqJail > 0 ? `<span class="mp-offer-pill">${t.reqJail}× Justificante IES</span>` : ''}
      </div>
    </div>
    <div class="mp-auction-controls">
      <button type="button" onclick="window.app.declineOnlineTrade()" class="mp-btn mp-btn-danger">Rechazar</button>
      <button type="button" onclick="window.app.acceptOnlineTrade()" class="mp-btn mp-btn-green">${ICONS.check} Aceptar</button>
    </div>
  `;
  document.getElementById('bot-offer-modal').classList.remove('hidden');
}

function handleGuestAction(senderClientId, action, payload) {
  if (!onlineManager || !onlineManager.isHost() || !state) return;
  const senderPlayer = state.players.find(p => p.onlineClientId === senderClientId && !p.bankrupt);
  if (!senderPlayer) return;

  remoteBypassAuth = true;
  try {
    switch (action) {
      case 'roll':
        if (currentPlayer().id === senderPlayer.id && state.phase === 'PRE_ROLL') humanRoll();
        break;
      case 'endTurn':
        if (currentPlayer().id === senderPlayer.id && state.phase === 'POST_ROLL') endTurn();
        break;
      case 'payJailFine':
        if (currentPlayer().id === senderPlayer.id) payJailFine();
        break;
      case 'useJailCard':
        if (currentPlayer().id === senderPlayer.id) useJailCard();
        break;
      case 'retryPayDebt':
        if (state.phase === 'DEBT' && state.pendingDebt && (state.pendingDebt.debtorId ?? state.turnIndex) === senderPlayer.id) {
          retryPayDebt();
        }
        break;
      case 'bankruptcy':
        if (state.phase === 'DEBT' && state.pendingDebt && (state.pendingDebt.debtorId ?? state.turnIndex) === senderPlayer.id) {
          declareBankruptcy();
        }
        break;
      case 'buyConfirm':
        if (activeDecisionMeta && activeDecisionMeta.playerId === senderPlayer.id) {
          activeDecisionMeta.confirmFn?.();
        }
        break;
      case 'buyDecline':
        if (activeDecisionMeta && activeDecisionMeta.playerId === senderPlayer.id) {
          activeDecisionMeta.declineFn?.();
        }
        break;
      case 'cardOk':
        if (activeCardMeta && activeCardMeta.playerId === senderPlayer.id) {
          activeCardMeta.applyFn?.();
        }
        break;
      case 'auctionBid':
        if (auctionState && Number(payload.pid) === senderPlayer.id) {
          placeAuctionBid(senderPlayer.id, Number(payload.amount));
        }
        break;
      case 'auctionFold':
        if (auctionState && Number(payload.pid) === senderPlayer.id) {
          foldAuction(senderPlayer.id);
        }
        break;
      case 'botOfferAccept':
        if (pendingBotOffer && pendingBotOffer.humanId === senderPlayer.id) acceptBotOffer();
        break;
      case 'botOfferDecline':
        if (pendingBotOffer && pendingBotOffer.humanId === senderPlayer.id) declineBotOffer();
        break;
      case 'onlineTradeAccept':
        if (pendingOnlineTrade && pendingOnlineTrade.partnerId === senderPlayer.id) acceptOnlineTrade();
        break;
      case 'onlineTradeDecline':
        if (pendingOnlineTrade && pendingOnlineTrade.partnerId === senderPlayer.id) declineOnlineTrade();
        break;
      case 'buildHouse':
        if (getPropertyActor()?.id === senderPlayer.id) buildHouse(Number(payload.tileId));
        break;
      case 'sellHouse':
        if (getPropertyActor()?.id === senderPlayer.id) sellHouse(Number(payload.tileId));
        break;
      case 'mortgage':
        if (getPropertyActor()?.id === senderPlayer.id) mortgageProp(Number(payload.tileId));
        break;
      case 'unmortgage':
        if (getPropertyActor()?.id === senderPlayer.id) unmortgageProp(Number(payload.tileId));
        break;
      case 'proposeTrade': {
        if (currentPlayer().id !== senderPlayer.id) break;
        if (state.phase !== 'PRE_ROLL' && state.phase !== 'POST_ROLL') break;
        if (auctionState || pendingBotOffer || pendingOnlineTrade) break;
        const draft = {
          initiatorId: senderPlayer.id,
          partnerId: Number(payload.partnerId),
          offMoney: Number(payload.offMoney) || 0,
          reqMoney: Number(payload.reqMoney) || 0,
          offProps: new Set(Array.isArray(payload.offProps) ? payload.offProps.map(Number) : []),
          reqProps: new Set(Array.isArray(payload.reqProps) ? payload.reqProps.map(Number) : []),
          offJail: Number(payload.offJail) || 0,
          reqJail: Number(payload.reqJail) || 0
        };
        const check = validateTrade(draft);
        if (!check.ok) {
          onlineManager.sendToClient(senderClientId, { type: 'TOAST', text: check.error });
          break;
        }
        const partner = check.partner;
        if (partner.isBot) {
          const prevDraft = tradeDraft;
          tradeDraft = draft;
          const { offTotal, reqTotal } = evaluateTradeValues();
          if ((check.reqM > check.offM && (partner.money + check.offM - check.reqM - check.feeForPartner) < 120) ||
              offTotal < reqTotal * 0.95) {
            tradeDraft = prevDraft;
            onlineManager.sendToClient(senderClientId, { type: 'TOAST', text: `${partner.name} rechaza el trato.` });
          } else {
            commitTrade();
          }
        } else {
          if (partner.onlineClientId && partner.onlineConnected === false) {
            onlineManager.sendToClient(senderClientId, { type: 'TOAST', text: `${partner.name} está desconectado.` });
            break;
          }
          pendingOnlineTrade = {
            initiatorId: senderPlayer.id,
            partnerId: partner.id,
            offMoney: check.offM,
            reqMoney: check.reqM,
            offProps: [...check.offProps],
            reqProps: [...check.reqProps],
            offJail: check.offJail,
            reqJail: check.reqJail,
            onCloseCallback: null
          };
          setBanner(`<b>${escapeHtml(senderPlayer.name)}</b> envía una oferta de trato a <b>${escapeHtml(partner.name)}</b>...`);
          if (isLocalControl(partner)) {
            playCardFlipSound();
            renderIncomingOnlineTradeModal(pendingOnlineTrade);
          }
          renderAll();
        }
        break;
      }
    }
  } finally {
    remoteBypassAuth = false;
  }
}

function applyGuestSnapshot(snap) {
  if (!snap || !snap.state) return;
  const firstStart = !state || document.getElementById('setup-modal')?.classList.contains('hidden') === false;
  if (firstStart) {
    resetTransientUIState();
    document.getElementById('setup-modal').classList.add('hidden');
  }

  state = snap.state;
  activeDecisionMeta = snap.activeDecision || null;
  activeCardMeta = snap.activeCard || null;
  pendingBotOffer = snap.activeBotOffer || null;
  pendingOnlineTrade = snap.activeTradeProposal || null;

  if (snap.activeAuction) {
    auctionState = {
      tile: TILES[snap.activeAuction.tileId],
      currentBid: snap.activeAuction.currentBid,
      highestBidder: snap.activeAuction.highestBidder,
      folded: new Set(snap.activeAuction.folded || []),
      timeLeft: snap.activeAuction.timeLeft,
      maxTime: snap.activeAuction.maxTime,
      selectedHumanId: null
    };
  } else {
    auctionState = null;
  }

  if (firstStart) {
    initBottomPlayerCards();
    state.players.forEach(p => { prevMoneyMap[p.id] = p.money; });
  }

  if (snap.banner) setBanner(snap.banner);
  if (snap.theme && snap.theme !== currentThemeId) setTheme(snap.theme, false);

  // Play queued one-shot 3D / audio events from Host
  if (Array.isArray(snap.events) && scene3d) {
    snap.events.forEach(ev => {
      if (ev.type === 'dice') {
        playDiceSound();
        scene3d.rollDice3D(ev.d1, ev.d2, null, ev.side, ev.spd);
      } else if (ev.type === 'jailEscape') {
        playFreedomSound();
        scene3d.triggerJailEscape(!!ev.othersInJail);
      } else if (ev.type === 'cardDraw') {
        playCardFlipSound();
        scene3d.triggerCardDraw3D(!!ev.isChance, null);
      } else if (ev.type === 'purchase') {
        playCashSound();
        scene3d.celebratePurchase(ev.tileId, ev.colorHex);
      }
    });
  }

  renderAll();
  syncOnlineMenuUI();

  // Sync interactive modals for THIS Guest
  const decModal = document.getElementById('decision-modal');
  if (activeDecisionMeta && isLocalControl(state.players[activeDecisionMeta.playerId])) {
    const p = state.players[activeDecisionMeta.playerId];
    const tile = TILES[activeDecisionMeta.tileId];
    const canAfford = p.money >= tile.price;
    const auctionsOn = !!(state.options && state.options.auctions);
    document.getElementById('decision-content').innerHTML = `
      ${buildTitleDeedHtml(tile, null, null)}
      <div class="mp-buy-tray">
        <div class="mp-buy-price-row">
          <div>
            <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Precio de compra</div>
            <div class="mp-buy-price-big">${fmtMoney(tile.price)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:rgba(226,236,245,0.74);">Tu saldo</div>
            <div style="font-size:13px;font-weight:800;color:${canAfford ? '#4ade80' : '#f87171'};">
              ${fmtMoney(p.money)} ${canAfford ? `→ ${fmtMoney(p.money - tile.price)}` : '(Insuficiente)'}
            </div>
          </div>
        </div>
        <div class="mp-buy-actions">
          <button onclick="window.app.guestBuyDecline()" class="mp-btn mp-btn-ivory">${auctionsOn ? 'Subastar' : 'Pasar'}</button>
          <button onclick="window.app.guestBuyConfirm()" ${canAfford ? '' : 'disabled'} class="mp-btn mp-btn-green">Comprar</button>
        </div>
      </div>
    `;
    decModal.classList.remove('hidden');
  } else {
    decModal.classList.add('hidden');
  }

  const cardModal = document.getElementById('card-modal');
  if (activeCardMeta && isLocalControl(state.players[activeCardMeta.playerId])) {
    const isChance = activeCardMeta.deckType === 'chance';
    document.getElementById('card-content').innerHTML = `
      <div class="mp-event-card ${isChance ? 'chance' : 'chest'}">
        <div class="mp-event-card-inner">
          <div class="mp-event-emblem">${isChance ? ICONS.question : ICONS.chest}</div>
          <div class="mp-event-kicker">${isChance ? 'Suerte' : 'Caja Nazarena'}</div>
          <div class="mp-event-text">${escapeHtml(activeCardMeta.card.text)}</div>
          <button onclick="window.app.guestCardOk()" class="mp-btn ${isChance ? 'mp-btn-ivory' : 'mp-btn-green'}" style="width:100%;">Continuar</button>
        </div>
      </div>
    `;
    cardModal.classList.remove('hidden');
  } else {
    cardModal.classList.add('hidden');
  }

  const aucModal = document.getElementById('auction-modal');
  if (auctionState) {
    renderAuctionModal();
    aucModal.classList.remove('hidden');
  } else {
    aucModal.classList.add('hidden');
  }

  const offerModal = document.getElementById('bot-offer-modal');
  if (pendingOnlineTrade && isLocalControl(state.players[pendingOnlineTrade.partnerId])) {
    renderIncomingOnlineTradeModal(pendingOnlineTrade);
  } else if (pendingBotOffer && isLocalControl(state.players[pendingBotOffer.humanId])) {
    const bot = state.players[pendingBotOffer.botId];
    const reqTile = TILES[pendingBotOffer.reqPropId];
    const reqGrp = GROUP_COLORS[reqTile.group];
    const offTile = pendingBotOffer.offPropId !== null ? TILES[pendingBotOffer.offPropId] : null;
    const offGrp = offTile ? GROUP_COLORS[offTile.group] : null;
    document.getElementById('bot-offer-body').innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div class="mp-token-medallion" style="background:${bot.color};width:36px;height:36px;">${renderTokenIcon(bot.tokenId)}</div>
        <div>
          <div style="font-size:15px;font-weight:900;">${escapeHtml(bot.name)} quiere negociar contigo</div>
          <div style="font-size:11.5px;color:rgba(226,236,245,0.78);">Propuesta directa de intercambio</div>
        </div>
      </div>
      <div class="mp-offer-grid">
        <div class="mp-offer-box">
          <div class="mp-section-label">${escapeHtml(bot.name)} te ofrece</div>
          ${pendingBotOffer.offCash > 0 ? `<div style="font-family:var(--font-cond);font-size:24px;font-weight:700;color:#fde047;">${fmtMoney(pendingBotOffer.offCash)}</div>` : ''}
          ${offTile ? `<span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${offGrp.bg};"></span>${escapeHtml(offTile.name)}</span>` : ''}
        </div>
        <div class="mp-offer-box">
          <div class="mp-section-label">A cambio de</div>
          <span class="mp-offer-pill"><span style="width:10px;height:10px;border-radius:2px;background:${reqGrp.bg};"></span>${escapeHtml(reqTile.name)} (${fmtMoney(reqTile.price)})</span>
        </div>
      </div>
      <div class="mp-auction-controls">
        <button type="button" onclick="window.app.declineBotOffer()" class="mp-btn mp-btn-danger">Rechazar</button>
        <button type="button" onclick="window.app.acceptBotOffer()" class="mp-btn mp-btn-green">${ICONS.check} Aceptar</button>
      </div>
    `;
    offerModal.classList.remove('hidden');
  } else {
    offerModal.classList.add('hidden');
  }

  if (state.phase === 'GAME_OVER') {
    const w = state.players.find(p => !p.bankrupt);
    if (w) {
      document.getElementById('victory-content').innerHTML = `
        <div class="mp-modal-head mp-modal-head-red" style="justify-content:center;">
          <h2 class="mp-modal-title">${ICONS.trophy} <span>¡Victoria Nazarena!</span></h2>
        </div>
        <div class="mp-victory-box">
          <div class="mp-victory-crown" style="background:${w.color}">${renderTokenIcon(w.tokenId)}</div>
          <div style="font-family:var(--font-cond);font-size:26px;font-weight:700;text-transform:uppercase;color:#ffffff;">${escapeHtml(w.name)} domina Dos Hermanas</div>
          <div style="font-size:13px;font-weight:600;color:rgba(226,236,245,0.82);">Termina con <b style="color:#fde047;">${fmtMoney(w.money)}</b> en ${state.turnNumber} rondas.</div>
          <button onclick="window.app.leaveOnlineRoom()" class="mp-btn mp-btn-green" style="width:100%;margin-top:6px;">Volver al lobby</button>
        </div>
      `;
      document.getElementById('victory-modal').classList.remove('hidden');
    }
  }
}

function renderGuestWaitingList() {
  const waitEl = document.getElementById('online-guest-waiting');
  if (!waitEl) return;
  const isConnected = !!(onlineManager && onlineManager.isGuest() && onlineManager.getStatus() === 'open');
  if (isConnected) {
    const slots = (guestLobby && Array.isArray(guestLobby.slots)) ? guestLobby.slots : [];
    const listHtml = slots.map(s => `
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;">
        <span><span style="display:inline-block;width:8px;height:8px;border-radius:99px;background:${(PLAYER_COLORS[s.colorIdx] || PLAYER_COLORS[0]).color};margin-right:6px;"></span>${escapeHtml(s.name)}</span>
        <span style="color:${s.onlineClientId ? '#86efac' : 'rgba(255,255,255,0.62)'};">${s.slotIdx === 0 ? 'Anfitrión' : s.onlineClientId ? 'Online' : 'CPU'}</span>
      </div>
    `).join('');
    waitEl.innerHTML = `<div>Esperando a que el anfitrión empiece la partida…</div>${listHtml}`;
    waitEl.classList.remove('hidden');
  } else {
    waitEl.classList.add('hidden');
  }
}

function renderGuestJoinPanel(forceProfileRebuild = false) {
  const dot = document.getElementById('online-join-dot');
  const st = document.getElementById('online-join-status');
  const leaveBtn = document.getElementById('btn-leave-join');
  const joinForm = document.getElementById('online-join-form');
  const profEl = document.getElementById('online-guest-profile');

  const isConnected = !!(onlineManager && onlineManager.isGuest() && onlineManager.getStatus() === 'open');
  const stVal = onlineManager ? onlineManager.getStatus() : 'idle';
  if (dot) dot.className = `mp-online-dot ${stVal}`;
  if (st) st.textContent = (onlineManager && onlineManager.getStatusMsg()) || 'Escribe el código que te ha pasado el anfitrión';
  if (leaveBtn) leaveBtn.classList.toggle('hidden', !onlineManager || !onlineManager.isGuest());
  if (joinForm) joinForm.classList.toggle('hidden', isConnected);

  if (profEl) {
    const existingInput = document.getElementById('guest-name-input');
    const isTypingName = !!(existingInput && document.activeElement === existingInput);
    if (!existingInput || (forceProfileRebuild && !isTypingName)) {
      const colObj = PLAYER_COLORS[guestProfile.colorIdx] || PLAYER_COLORS[0];
      const chosenTk = TOKEN_CATALOG[guestProfile.tokenIdx] || TOKEN_CATALOG[0];
      const tokenButtons = TOKEN_CATALOG.map((t, idx) => `
        <button type="button" onclick="window.app.setGuestToken(${idx})"
          class="mp-token-opt ${guestProfile.tokenIdx === idx ? 'active' : ''}"
          style="background:${colObj.color}" title="${escapeHtml(t.label)}">${renderTokenIcon(t.id)}</button>
      `).join('');
      const colorButtons = PLAYER_COLORS.map((c, cIdx) => `
        <button type="button" onclick="window.app.setGuestColor(${cIdx})"
          class="mp-color-swatch ${guestProfile.colorIdx === cIdx ? 'active' : ''}"
          style="background:${c.color}" title="${escapeHtml(c.label)}"></button>
      `).join('');
      profEl.innerHTML = `
        <div class="mp-lobby-slot" style="border-color:${colObj.color};">
          <div class="mp-lobby-slot-top">
            <input id="guest-name-input" type="text" value="${escapeHtml(guestProfile.name)}" oninput="window.app.setGuestName(this.value)" placeholder="Tu nombre" class="mp-lobby-name" />
            <span id="guest-role-pill" class="mp-role-pill ${isConnected ? 'online' : 'human'}">${isConnected ? 'Listo' : 'Tú'}</span>
          </div>
          <div class="mp-token-head"><span class="mp-token-head-k">Tu peón</span><span class="mp-token-head-v">${escapeHtml(chosenTk.label)}</span></div>
          <div class="mp-token-picker">${tokenButtons}</div>
          <div class="mp-color-picker"><span class="mp-color-label">Color</span><div class="mp-color-dots">${colorButtons}</div></div>
        </div>
      `;
    } else {
      const pill = document.getElementById('guest-role-pill');
      if (pill) {
        pill.className = `mp-role-pill ${isConnected ? 'online' : 'human'}`;
        pill.textContent = isConnected ? 'Listo' : 'Tú';
      }
    }
  }

  renderGuestWaitingList();
}

function initOnlineManager(peerFactory = null) {
  onlineManager = createOnlineManager({
    onStatus: () => {
      if (lobbyMode === 'host') renderSetupPlayers();
      else if (lobbyMode === 'join') renderGuestJoinPanel(false);
      syncOnlineMenuUI();
    },
    onGuestHello: (cid, pid, profile) => {
      // 1) Reconnect to existing mid-game or lobby seat
      if (state) {
        const seat = state.players.find(p => p.onlineClientId === cid);
        if (seat) {
          seat.onlineConnected = true;
          showOnlineToast(`${seat.name} se ha reconectado`);
          addLog('ONLINE', `<b>${escapeHtml(seat.name)}</b> se ha reconectado.`);
          renderAll();
          return { ok: true, slotIdx: seat.id };
        }
        return { ok: false, error: 'La partida ya está empezada.' };
      }
      // 2) Lobby seat: reconnect existing, or take first free bot slot, or any free non-online slot, before expanding to 4
      let idx = setupConfig.players.findIndex((p, i) => i > 0 && p.onlineClientId === cid);
      if (idx === -1) {
        idx = setupConfig.players.findIndex((p, i) => i > 0 && i < setupConfig.count && !p.onlineClientId && p.isBot);
      }
      if (idx === -1) {
        idx = setupConfig.players.findIndex((p, i) => i > 0 && i < setupConfig.count && !p.onlineClientId);
      }
      if (idx === -1 && setupConfig.count < 4) {
        idx = setupConfig.count;
        setupConfig.count++;
      }
      if (idx === -1 || idx >= 4) return { ok: false, error: 'La sala está llena (máx. 4).' };

      const sl = setupConfig.players[idx];
      sl.onlineClientId = cid;
      sl.onlineConnected = true;
      sl.isBot = false;
      if (profile.name) sl.name = String(profile.name).trim().slice(0, 20) || sl.name;
      if (Number.isInteger(profile.tokenIdx)) sl.tokenIdx = Math.max(0, Math.min(TOKEN_CATALOG.length - 1, profile.tokenIdx));
      if (Number.isInteger(profile.colorIdx)) sl.colorIdx = Math.max(0, Math.min(PLAYER_COLORS.length - 1, profile.colorIdx));
      showOnlineToast(`${sl.name} se ha unido a la sala`);
      renderSetupPlayers();
      return { ok: true, slotIdx: idx };
    },
    onGuestProfile: (cid, profile) => {
      const idx = setupConfig.players.findIndex(p => p.onlineClientId === cid);
      if (idx === -1 || state) return;
      const sl = setupConfig.players[idx];
      const nameChanged = typeof profile.name === 'string';
      const styleChanged = Number.isInteger(profile.tokenIdx) || Number.isInteger(profile.colorIdx);
      if (nameChanged) sl.name = profile.name.trim().slice(0, 20) || `Amigo ${idx + 1}`;
      if (Number.isInteger(profile.tokenIdx)) sl.tokenIdx = Math.max(0, Math.min(TOKEN_CATALOG.length - 1, profile.tokenIdx));
      if (Number.isInteger(profile.colorIdx)) sl.colorIdx = Math.max(0, Math.min(PLAYER_COLORS.length - 1, profile.colorIdx));

      // Update remote guest's input in-place if only name changed so Host never loses keyboard focus
      const slotEl = document.querySelector(`#setup-players .mp-lobby-slot[data-slot-idx="${idx}"]`);
      if (slotEl && !styleChanged) {
        const inp = slotEl.querySelector('.mp-lobby-name');
        if (inp) inp.value = sl.name;
        broadcastLobbySync();
      } else {
        renderSetupPlayers();
      }
    },
    onGuestDisconnect: (cid) => {
      if (state) {
        const seat = state.players.find(p => p.onlineClientId === cid);
        if (seat && !seat.bankrupt) {
          seat.onlineConnected = false;
          showOnlineToast(`${seat.name} se desconectó (puedes pasarlo a CPU en Menú)`);
          addLog('ONLINE', `<b>${escapeHtml(seat.name)}</b> ha perdido la conexión.`);
          renderAll();
        }
      } else {
        const idx = setupConfig.players.findIndex(p => p.onlineClientId === cid);
        if (idx > 0) {
          setupConfig.players[idx].onlineClientId = null;
          setupConfig.players[idx].onlineConnected = true;
          setupConfig.players[idx].isBot = true;
          renderSetupPlayers();
        }
      }
    },
    onGuestAction: handleGuestAction,
    onGuestWelcome: () => {
      showOnlineToast('Conectado a la sala');
      renderGuestJoinPanel(false);
    },
    onLobbySync: (lobby) => {
      guestLobby = lobby;
      if (lobby && lobby.theme && lobby.theme !== currentThemeId) setTheme(lobby.theme, false);
      renderGuestWaitingList();
    },
    onGameSync: applyGuestSnapshot,
    onAuctionTick: (sec) => {
      if (!auctionState) return;
      auctionState.timeLeft = sec;
      const clk = document.getElementById('auction-timer-txt');
      if (clk) clk.textContent = `${Math.ceil(sec)}s`;
      const fill = document.getElementById('auction-timer-fill');
      if (fill) fill.style.width = `${Math.max(0, (sec / (auctionState.maxTime || 8)) * 100)}%`;
    },
    onToast: (text) => showOnlineToast(text),
    onHostDisconnect: () => {
      showOnlineToast('El anfitrión cerró la sala', 5000);
      if (state) {
        setBanner('Conexión perdida con el anfitrión.');
      }
      renderGuestJoinPanel();
    }
  }, peerFactory);
  return onlineManager;
}

function setLobbyMode(mode) {
  if (mode === lobbyMode && (mode !== 'host' || (onlineManager && onlineManager.isHost()))) {
    renderSetupPlayers();
    return;
  }
  if (lobbyMode === 'host' && mode !== 'host' && onlineManager && onlineManager.isHost()) {
    onlineManager.leave();
    setupConfig.players.forEach((p, i) => { if (i > 0 && p.onlineClientId) { p.onlineClientId = null; p.isBot = true; } });
  }
  if (lobbyMode === 'join' && mode !== 'join' && onlineManager && onlineManager.isGuest()) {
    onlineManager.leave();
    guestLobby = null;
  }
  lobbyMode = mode;
  if (mode === 'host') {
    if (!onlineManager) initOnlineManager();
    onlineManager.hostRoom();
  }
  renderSetupPlayers();
}

function joinOnlineFromInput() {
  const input = document.getElementById('online-code-input');
  const code = normalizeRoomCode(input ? input.value : '');
  if (!onlineManager) initOnlineManager();
  lobbyMode = 'join';
  onlineManager.joinRoom(code, guestProfile);
  renderGuestJoinPanel();
}

function copyOnlineInvite() {
  if (!onlineManager || !onlineManager.getRoomCode()) return;
  const url = buildInviteUrl(onlineManager.getRoomCode());
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(
      () => showOnlineToast('¡Enlace de sala copiado!'),
      () => showOnlineToast(`Código: DH-${onlineManager.getRoomCode()}`)
    );
  } else {
    showOnlineToast(`Código: DH-${onlineManager.getRoomCode()}`);
  }
}

function shareOnlineInvite() {
  if (!onlineManager || !onlineManager.getRoomCode()) return;
  const code = onlineManager.getRoomCode();
  const url = buildInviteUrl(code);
  const text = `¡Únete a mi partida de Monopoly Dos Hermanas 3D! Código: DH-${code}`;
  if (navigator.share) {
    navigator.share({ title: 'Monopoly Dos Hermanas 3D', text, url }).catch(() => {});
  } else {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
    try { window.open(waUrl, '_blank', 'noopener'); } catch (e) { copyOnlineInvite(); }
  }
}

function leaveOnlineRoom() {
  if (onlineManager) onlineManager.leave();
  setupConfig.players.forEach((p, i) => {
    if (i > 0 && p.onlineClientId) {
      p.onlineClientId = null;
      p.onlineConnected = true;
      p.isBot = true;
    }
  });
  guestLobby = null;
  lobbyMode = 'local';
  resetTransientUIState();
  state = null;
  syncOnlineMenuUI();
  openSetup();
}

// Bootstrap 3D World behind Monopoly Plus Lobby
initOnlineManager();
let savedQuality = null;
try { savedQuality = localStorage.getItem(QUALITY_KEY); } catch (e) {}
scene3d = new Monopoly3DScene(document.getElementById('canvas-root'), (tileId) => openTileInspector(tileId), savedQuality);
syncMenuBadges();

// Auto-switch to Join mode if opened via invite link ?sala=XXXX
try {
  const urlSala = normalizeRoomCode(new URLSearchParams(window.location.search).get('sala'));
  if (urlSala && urlSala.length >= 3) {
    lobbyMode = 'join';
    const inp = document.getElementById('online-code-input');
    if (inp) inp.value = urlSala;
  }
} catch (e) {}

renderSetupPlayers();
