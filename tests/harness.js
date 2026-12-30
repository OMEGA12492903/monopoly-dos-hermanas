import fs from 'node:fs';
import path from 'node:path';
import { mock } from 'bun:test';
import { TILES, CHANCE_CARDS, CHEST_CARDS, TOKEN_CATALOG, PLAYER_COLORS } from '../src/data.js';

export const SAVE_KEY = 'monopoly_dh_save_v1';
const ROOT_DIR = path.resolve(import.meta.dir, '..');
const INDEX_HTML_PATH = path.join(ROOT_DIR, 'index.html');

// =========================================================
// DETERMINISTIC SEEDABLE PRNG + EXPLICIT DICE QUEUE
// =========================================================
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class DeterministicRandom {
  constructor(seed = 123456) {
    this._origRandom = Math.random;
    this._prng = mulberry32(seed);
    this._queue = [];
    this._installed = false;
  }

  install() {
    if (this._installed) return;
    this._installed = true;
    Math.random = () => {
      if (this._queue.length > 0) return this._queue.shift();
      return this._prng();
    };
  }

  restore() {
    if (!this._installed) return;
    this._installed = false;
    Math.random = this._origRandom;
  }

  setSeed(seed) {
    this._prng = mulberry32(seed);
    this._queue.length = 0;
  }

  queueValues(...vals) {
    this._queue.push(...vals);
  }

  queueDice(...rolls) {
    // Accepts pairs like queueDice([3, 4], [6, 6]) or flat numbers queueDice(3, 4)
    for (const item of rolls) {
      if (Array.isArray(item)) {
        for (const d of item) this._queue.push((d - 0.5) / 6);
      } else {
        this._queue.push((item - 0.5) / 6);
      }
    }
  }

  clearQueue() {
    this._queue.length = 0;
  }
}

// =========================================================
// FAST VIRTUAL CLOCK (setTimeout / setInterval / rAF)
// =========================================================
class VirtualClock {
  constructor() {
    this.now = 1000;
    this._nextId = 1;
    this._timers = new Map();
    this._rafs = new Map();
    this._installed = false;
    this._originals = null;
  }

  install() {
    if (this._installed) return;
    this._installed = true;
    this._originals = {
      setTimeout: globalThis.setTimeout,
      clearTimeout: globalThis.clearTimeout,
      setInterval: globalThis.setInterval,
      clearInterval: globalThis.clearInterval,
      requestAnimationFrame: globalThis.requestAnimationFrame,
      cancelAnimationFrame: globalThis.cancelAnimationFrame,
      perfNow: globalThis.performance.now.bind(globalThis.performance)
    };

    const self = this;

    globalThis.setTimeout = (fn, delay = 0, ...args) => {
      const id = self._nextId++;
      const d = Math.max(0, Number(delay) || 0);
      self._timers.set(id, {
        id,
        time: self.now + d,
        interval: null,
        fn,
        args
      });
      return id;
    };

    globalThis.clearTimeout = (id) => {
      self._timers.delete(id);
    };

    globalThis.setInterval = (fn, delay = 0, ...args) => {
      const id = self._nextId++;
      const d = Math.max(1, Number(delay) || 1);
      self._timers.set(id, {
        id,
        time: self.now + d,
        interval: d,
        fn,
        args
      });
      return id;
    };

    globalThis.clearInterval = (id) => {
      self._timers.delete(id);
    };

    globalThis.requestAnimationFrame = (fn) => {
      const id = self._nextId++;
      self._rafs.set(id, { id, time: self.now + 16, fn });
      return id;
    };

    globalThis.cancelAnimationFrame = (id) => {
      self._rafs.delete(id);
    };

    globalThis.performance.now = () => self.now;
  }

  restore() {
    if (!this._installed || !this._originals) return;
    this._installed = false;
    globalThis.setTimeout = this._originals.setTimeout;
    globalThis.clearTimeout = this._originals.clearTimeout;
    globalThis.setInterval = this._originals.setInterval;
    globalThis.clearInterval = this._originals.clearInterval;
    globalThis.requestAnimationFrame = this._originals.requestAnimationFrame;
    globalThis.cancelAnimationFrame = this._originals.cancelAnimationFrame;
    globalThis.performance.now = this._originals.perfNow;
  }

  clearAll() {
    this._timers.clear();
    this._rafs.clear();
  }

  pendingCount({ includeIntervals = false } = {}) {
    let n = 0;
    for (const t of this._timers.values()) {
      if (!includeIntervals && t.interval !== null) continue;
      n++;
    }
    return n;
  }

  pendingIntervals() {
    let n = 0;
    for (const t of this._timers.values()) {
      if (t.interval !== null) n++;
    }
    return n;
  }

  _nextDue(maxTime = Infinity, includeAmbientInterval = true) {
    let best = null;
    for (const t of this._timers.values()) {
      if (!includeAmbientInterval && t.interval === 680) continue;
      if (t.time <= maxTime && (!best || t.time < best.time || (t.time === best.time && t.id < best.id))) {
        best = t;
      }
    }
    return best;
  }

  tick(ms, maxSteps = 20000) {
    const target = this.now + Math.max(0, ms);
    let steps = 0;
    while (steps < maxSteps) {
      const next = this._nextDue(target, true);
      if (!next) break;
      this.now = next.time;
      if (next.interval !== null) {
        next.time = this.now + next.interval;
      } else {
        this._timers.delete(next.id);
      }
      steps++;
      next.fn(...next.args);
    }
    this.now = target;
    return steps;
  }

  // Advances until no one-shot timers or non-music intervals remain (or stopFn returns true)
  runUntil(stopFn, { maxSteps = 5000, maxVirtualMs = 120000 } = {}) {
    const endLimit = this.now + maxVirtualMs;
    let steps = 0;
    while (steps < maxSteps) {
      if (stopFn && stopFn()) return { stopped: true, steps };
      const next = this._nextDue(endLimit, false);
      if (!next) return { stopped: !!(stopFn && stopFn()), steps, idle: true };
      this.now = next.time;
      if (next.interval !== null) {
        next.time = this.now + next.interval;
      } else {
        this._timers.delete(next.id);
      }
      steps++;
      next.fn(...next.args);
    }
    return { stopped: !!(stopFn && stopFn()), steps, hitLimit: true };
  }

  flush(maxSteps = 2000, maxVirtualMs = 30000) {
    return this.runUntil(null, { maxSteps, maxVirtualMs });
  }
}

// =========================================================
// LIGHTWEIGHT HIGH-SPEED DOM STUB (LOADED FROM REAL index.html)
// =========================================================
const PARSE_INNER_HTML_IDS = new Set([
  'players-list-desktop',
  'decision-content',
  'card-content',
  'auction-body',
  'bot-offer-body',
  'trade-modal-body',
  'tile-modal-content',
  'props-modal-body',
  'victory-content',
  'setup-players'
]);

class MiniClassList {
  constructor(el, initial = '') {
    this._el = el;
    this._set = new Set(String(initial).split(/\s+/).filter(Boolean));
  }
  add(...names) {
    for (const n of names) if (n) this._set.add(n);
  }
  remove(...names) {
    for (const n of names) this._set.delete(n);
  }
  contains(name) {
    return this._set.has(name);
  }
  toggle(name, force) {
    if (typeof force === 'boolean') {
      if (force) this._set.add(name);
      else this._set.delete(name);
      return force;
    }
    if (this._set.has(name)) {
      this._set.delete(name);
      return false;
    }
    this._set.add(name);
    return true;
  }
  toString() {
    return [...this._set].join(' ');
  }
}

function kebabToCamel(s) {
  return s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

class MiniElement {
  constructor(tagName, ownerDoc, opts = {}) {
    this.tagName = String(tagName || 'div').toUpperCase();
    this.ownerDocument = ownerDoc;
    this.id = opts.id || '';
    this.classList = new MiniClassList(this, opts.className || '');
    this.dataset = { ...(opts.dataset || {}) };
    this.style = {
      _vars: {},
      setProperty(k, v) { this._vars[k] = String(v); },
      getPropertyValue(k) { return this._vars[k] || ''; }
    };
    this.children = [];
    this.parentNode = null;
    this.checked = !!opts.checked;
    this.disabled = !!opts.disabled;
    this.value = opts.value !== undefined ? String(opts.value) : '';
    this.title = opts.title || '';
    this.onclick = null;
    this._listeners = new Map();
    this._innerHTML = '';
    this._textContent = '';
    this._attrs = { ...(opts.attrs || {}) };
    this._qsCache = null;
  }

  get className() {
    return this.classList.toString();
  }
  set className(val) {
    this.classList = new MiniClassList(this, val);
  }

  get textContent() {
    if (this._textContent === null) {
      this._textContent = this._innerHTML.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    }
    return this._textContent;
  }
  set textContent(val) {
    this._textContent = String(val ?? '');
    this._innerHTML = this._textContent;
  }

  get innerHTML() {
    return this._innerHTML;
  }
  set innerHTML(val) {
    const html = String(val ?? '');
    this._innerHTML = html;
    this._textContent = null;
    if (this.id && PARSE_INNER_HTML_IDS.has(this.id)) {
      this._unregisterSubtreeIds();
      this.children = [];
      this._qsCache = null;
      parseHtmlFragmentInto(html, this, this.ownerDocument);
    }
  }

  _unregisterSubtreeIds() {
    for (const c of this.children) {
      if (c.id && this.ownerDocument._idMap.get(c.id) === c) {
        this.ownerDocument._idMap.delete(c.id);
      }
      c._unregisterSubtreeIds();
    }
  }

  appendChild(child) {
    if (child.parentNode) child.remove();
    child.parentNode = this;
    this.children.push(child);
    this._qsCache = null;
    if (child.id) this.ownerDocument._idMap.set(child.id, child);
    return child;
  }

  removeChild(child) {
    const idx = this.children.indexOf(child);
    if (idx !== -1) {
      this.children.splice(idx, 1);
      child.parentNode = null;
      this._qsCache = null;
    }
    return child;
  }

  remove() {
    if (this.parentNode) this.parentNode.removeChild(this);
  }

  addEventListener(type, fn) {
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    this._listeners.get(type).push(fn);
  }

  removeEventListener(type, fn) {
    const arr = this._listeners.get(type);
    if (!arr) return;
    const idx = arr.indexOf(fn);
    if (idx !== -1) arr.splice(idx, 1);
  }

  click() {
    if (this.disabled) return;
    const ev = { target: this, stopPropagation() {}, preventDefault() {} };
    if (typeof this.onclick === 'function') this.onclick(ev);
    const listeners = this._listeners.get('click') || [];
    for (const fn of listeners) fn(ev);
  }

  getAttribute(name) {
    if (name === 'id') return this.id || null;
    if (name === 'class') return this.className || null;
    if (name.startsWith('data-')) {
      const k = kebabToCamel(name.slice(5));
      return this.dataset[k] !== undefined ? String(this.dataset[k]) : null;
    }
    return this._attrs[name] !== undefined ? this._attrs[name] : null;
  }

  matches(selector) {
    return matchesSimpleSelector(this, selector);
  }

  closest(selector) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  getBoundingClientRect() {
    return { left: 100, top: 600, right: 240, bottom: 680, width: 140, height: 80 };
  }

  querySelector(selector) {
    if (this._qsCache && this._qsCache.has(selector)) {
      return this._qsCache.get(selector);
    }
    let res = null;
    for (const c of this.children) {
      if (c.matches(selector)) { res = c; break; }
      const found = c.querySelector(selector);
      if (found) { res = found; break; }
    }
    if (!this._qsCache) this._qsCache = new Map();
    this._qsCache.set(selector, res);
    return res;
  }

  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const c of node.children) {
        if (c.matches(selector)) out.push(c);
        walk(c);
      }
    };
    walk(this);
    return out;
  }
}

function matchesSimpleSelector(el, selector) {
  const sel = selector.trim();
  if (!sel) return false;
  // Support combined selectors like .mp-plus-card[data-pid="0"], [data-role="cash-num"], #id, .cls
  let rest = sel;
  const idMatch = rest.match(/^#([a-zA-Z0-9_-]+)/);
  if (idMatch) {
    if (el.id !== idMatch[1]) return false;
    rest = rest.slice(idMatch[0].length);
  }
  const tagMatch = rest.match(/^([a-zA-Z][a-zA-Z0-9-]*)/);
  if (tagMatch) {
    if (el.tagName !== tagMatch[1].toUpperCase()) return false;
    rest = rest.slice(tagMatch[0].length);
  }
  const classRe = /\.([a-zA-Z0-9_-]+)/g;
  let m;
  while ((m = classRe.exec(rest)) !== null) {
    if (!el.classList.contains(m[1])) return false;
  }
  const attrRe = /\[([a-zA-Z0-9_-]+)(?:=["']?([^"'\]]*)["']?)?\]/g;
  while ((m = attrRe.exec(rest)) !== null) {
    const val = el.getAttribute(m[1]);
    if (val === null) return false;
    if (m[2] !== undefined && val !== m[2]) return false;
  }
  return true;
}

const VOID_TAGS = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'circle', 'line', 'rect', 'path', 'polygon', 'polyline', 'ellipse']);

function parseAttrs(attrStr) {
  const attrs = {};
  const dataset = {};
  let id = '';
  let className = '';
  let checked = false;
  let disabled = false;
  let value;
  let title = '';

  const re = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(attrStr)) !== null) {
    const key = m[1];
    const val = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : '';
    attrs[key] = val;
    if (key === 'id') id = val;
    else if (key === 'class') className = val;
    else if (key === 'checked') checked = true;
    else if (key === 'disabled') disabled = true;
    else if (key === 'value') value = val;
    else if (key === 'title') title = val;
    else if (key.startsWith('data-')) dataset[kebabToCamel(key.slice(5))] = val;
  }
  return { id, className, checked, disabled, value, title, dataset, attrs };
}

function parseHtmlFragmentInto(html, parentEl, doc) {
  const stack = [parentEl];
  const tagRe = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z0-9-]+)([^>]*?)(\/?)>/g;
  let m;
  while ((m = tagRe.exec(html)) !== null) {
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const closeTag = m[1].toUpperCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tagName === closeTag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }
    const tag = m[2].toLowerCase();
    const attrStr = m[3] || '';
    const selfClosing = m[4] === '/' || VOID_TAGS.has(tag);
    // Skip deeply nested SVG primitives to keep parsing blazing fast
    if (tag === 'svg' || (stack.length > 1 && stack[stack.length - 1].tagName === 'SVG')) {
      if (tag === 'svg' && !selfClosing) {
        const el = new MiniElement('svg', doc, parseAttrs(attrStr));
        stack[stack.length - 1].appendChild(el);
        stack.push(el);
      }
      continue;
    }
    const el = new MiniElement(tag, doc, parseAttrs(attrStr));
    stack[stack.length - 1].appendChild(el);
    if (!selfClosing) stack.push(el);
  }
}

class MiniDocument {
  constructor(htmlText) {
    this._idMap = new Map();
    this._listeners = new Map();
    this.documentElement = new MiniElement('html', this);
    this.body = new MiniElement('body', this);
    this.documentElement.appendChild(this.body);

    // Parse all elements from real index.html
    const bodyMatch = htmlText.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const bodyHtml = bodyMatch ? bodyMatch[1] : htmlText;
    parseHtmlFragmentInto(bodyHtml, this.body, this);
  }

  getElementById(id) {
    return this._idMap.get(id) || null;
  }

  createElement(tag) {
    return new MiniElement(tag, this);
  }

  querySelector(sel) {
    if (sel.startsWith('.mp-plus-card')) {
      const row = this._idMap.get('players-list-desktop');
      return row ? row.querySelector(sel) : null;
    }
    return this.body.querySelector(sel);
  }

  querySelectorAll(sel) {
    return this.body.querySelectorAll(sel);
  }

  addEventListener(type, fn) {
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    this._listeners.get(type).push(fn);
  }
}

class MemoryStorage {
  constructor() {
    this._map = new Map();
  }
  getItem(k) {
    return this._map.has(k) ? this._map.get(k) : null;
  }
  setItem(k, v) {
    this._map.set(String(k), String(v));
  }
  removeItem(k) {
    this._map.delete(k);
  }
  clear() {
    this._map.clear();
  }
}

// =========================================================
// LIGHTWEIGHT MOCK OF ./scene3d.js (NO WEBGL / THREE RENDERER)
// =========================================================
const mockSceneTracker = {
  instance: null
};

class MockMonopoly3DScene {
  constructor(container, onTileClick, quality) {
    this.container = container;
    this.onTileClick = onTileClick;
    this.quality = quality || 'normal';
    this.cameraMode = 'auto';
    this.theme = 'day';
    this.tokenMeshes = {};
    this.scene = { remove() {} };
    this.jailCage = { visible: false };
    this.jailAnim = null;
    this.jailSirenTimer = 0;

    // Live references captured directly from src/main.js renderAll()
    this.lastPlayers = null;
    this.lastProps = null;
    this.lastActiveId = null;
    this.lastDice = null;
    this.calls = {};
    this.stepLog = [];
    mockSceneTracker.instance = this;
  }

  _bump(name) {
    this.calls[name] = (this.calls[name] || 0) + 1;
  }

  syncPlayers(players, activeId) {
    this._bump('syncPlayers');
    this.lastPlayers = players;
    this.lastActiveId = activeId;
  }

  syncProperties(props, players) {
    this._bump('syncProperties');
    this.lastProps = props;
    if (players) this.lastPlayers = players;
  }

  rollDice3D(d1, d2, onDone, side, speedMult) {
    this._bump('rollDice3D');
    this.lastDice = [d1, d2];
    this.lastSpeedMult = speedMult;
    setTimeout(() => { if (onDone) onDone(); }, 10);
  }

  animateTokenStep(playerId, tileId, inJail, slotIdx, onDone, direct, speedMult) {
    this._bump('animateTokenStep');
    this.stepLog.push({ playerId, tileId, inJail, direct, speedMult });
    setTimeout(() => { if (onDone) onDone(); }, 5);
  }

  triggerCardDraw3D(isChance, onDone) {
    this._bump('triggerCardDraw3D');
    setTimeout(() => { if (onDone) onDone(); }, 5);
  }

  getTileWorldPos(tileId) {
    return { x: tileId, y: 0, z: 0 };
  }

  getPlayerWorldPos(pid) {
    return { x: pid, y: 0, z: 0 };
  }

  projectToScreen() {
    return { x: 640, y: 400 };
  }

  setTheme(id) { this._bump('setTheme'); this.theme = id; }
  setCameraPreset(mode) { this._bump('setCameraPreset'); this.cameraMode = mode; }
  setQuality(q) { this._bump('setQuality'); this.quality = q; }
  focusCameraOnTile(id) { this._bump('focusCameraOnTile'); this.focusedTile = id; }
  setDieImmediate(idx, num) {
    this._bump('setDieImmediate');
    if (idx !== 0 && idx !== 1) {
      throw new TypeError(`MockMonopoly3DScene.setDieImmediate: invalid die index ${idx} (expected 0 or 1)`);
    }
    if (!Array.isArray(this.lastDice)) this.lastDice = [1, 1];
    this.lastDice[idx] = num;
  }
  resetMatch() {
    this._bump('resetMatch');
    this.tokenMeshes = {};
    this.jailAnim = null;
    this.jailSirenTimer = 0;
    if (this.jailCage) this.jailCage.visible = false;
  }
  celebratePurchase() { this._bump('celebratePurchase'); }
  celebrateMonopoly() { this._bump('celebrateMonopoly'); }
  celebrateVictory() { this._bump('celebrateVictory'); }
  spawnCoinFountain() { this._bump('spawnCoinFountain'); }
  spawnMoneyTransfer() { this._bump('spawnMoneyTransfer'); }
  spawnShockwave() { this._bump('spawnShockwave'); }
  bounceTile() { this._bump('bounceTile'); }
  triggerClubParty() { this._bump('triggerClubParty'); }
  triggerJailSlam() { this._bump('triggerJailSlam'); }
  triggerJailShake() { this._bump('triggerJailShake'); }
  triggerJailEscape() { this._bump('triggerJailEscape'); }
  triggerBankruptcy() { this._bump('triggerBankruptcy'); }
  triggerMortgageFlip() { this._bump('triggerMortgageFlip'); }
  triggerHouseDemolish() { this._bump('triggerHouseDemolish'); }
}

// =========================================================
// SINGLETON BOOTSTRAP OF REAL src/main.js
// =========================================================
let harnessInstance = null;

export async function getHarness() {
  if (harnessInstance) return harnessInstance;

  const html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const doc = new MiniDocument(html);
  const storage = new MemoryStorage();
  const clock = new VirtualClock();
  const rng = new DeterministicRandom(123456);

  clock.install();
  rng.install();

  globalThis.document = doc;
  globalThis.localStorage = storage;
  globalThis.window = globalThis;
  globalThis.innerWidth = 1280;
  globalThis.innerHeight = 800;
  // Disable AudioContext in headless test runs
  globalThis.AudioContext = undefined;
  globalThis.webkitAudioContext = undefined;

  // Cache Intl.NumberFormat per locale so src/main.js fmtMoney() doesn't rebuild formatters 100k+ times in stress tests
  const origToLocaleString = Number.prototype.toLocaleString;
  const nfCache = new Map();
  Number.prototype.toLocaleString = function cachedToLocaleString(locales, options) {
    if (options === undefined && typeof locales === 'string') {
      let fmt = nfCache.get(locales);
      if (!fmt) {
        fmt = new Intl.NumberFormat(locales);
        nfCache.set(locales, fmt);
      }
      return fmt.format(this);
    }
    return origToLocaleString.call(this, locales, options);
  };

  // Mock ONLY ./scene3d.js so real src/main.js, src/data.js, src/icons.js all run unmodified!
  const scene3dPath = path.join(ROOT_DIR, 'src', 'scene3d.js');
  mock.module(scene3dPath, () => ({
    Monopoly3DScene: MockMonopoly3DScene
  }));
  mock.module('../src/scene3d.js', () => ({
    Monopoly3DScene: MockMonopoly3DScene
  }));

  await import('../src/main.js');

  const app = globalThis.window.app;
  if (!app) {
    throw new Error('src/main.js did not initialize window.app');
  }

  harnessInstance = {
    app,
    doc,
    storage,
    clock,
    rng,
    get scene() {
      return mockSceneTracker.instance;
    },
    get players() {
      return mockSceneTracker.instance?.lastPlayers || [];
    },
    get props() {
      return mockSceneTracker.instance?.lastProps || {};
    },
    get turnIndex() {
      return mockSceneTracker.instance?.lastActiveId ?? 0;
    },
    get currentPlayer() {
      const ps = this.players;
      return ps[this.turnIndex] || null;
    },
    getSavedSnapshot() {
      const raw = storage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    },
    getSavedState() {
      return this.getSavedSnapshot()?.state || null;
    },
    isVisible(id) {
      const el = doc.getElementById(id);
      return !!el && !el.classList.contains('hidden');
    },
    setCheckbox(id, val) {
      const el = doc.getElementById(id);
      if (!el) throw new Error(`Missing checkbox #${id}`);
      el.checked = !!val;
    },
    // Cleanly start a fresh game through the real Lobby / startNewGame UI flow
    startGame({
      count = 2,
      startMoney = 1500,
      players = null,
      options = {},
      seed = 42,
      clearTimersFirst = true
    } = {}) {
      if (clearTimersFirst) clock.clearAll();
      storage.clear();
      rng.setSeed(seed);
      mockSceneTracker.instance.calls = {};
      mockSceneTracker.instance.stepLog = [];

      // Reset checkboxes to default then apply overrides
      this.setCheckbox('opt-free-parking', options.freeParkingPot ?? true);
      this.setCheckbox('opt-auctions', options.auctions ?? false);
      this.setCheckbox('opt-bot-trades', options.botTrades ?? false);
      this.setCheckbox('opt-autosave', options.autosave ?? false);
      this.setCheckbox('opt-fast-bots', options.fastBots ?? false);
      this.setCheckbox('opt-music', options.music ?? false);

      app.setCount(count);
      app.setStartMoney(startMoney);

      // Default player configs: slot 0 human, slots 1..3 bots unless overridden
      const desired = players || Array.from({ length: count }, (_, i) => ({
        name: i === 0 ? 'Jugador 1' : `Bot ${i}`,
        isBot: i > 0,
        tokenIdx: i,
        colorIdx: i
      }));

      // Inspect current isBot state via setup-players DOM HTML so toggleBot sets exact desired value
      for (let i = 0; i < count; i++) {
        const cfg = desired[i];
        app.setName(i, cfg.name ?? `P${i}`);
        if (cfg.tokenIdx !== undefined) app.setToken(i, cfg.tokenIdx);
        if (cfg.colorIdx !== undefined) app.setColor(i, cfg.colorIdx);
        const slots = doc.getElementById('setup-players').children;
        const slotHtml = slots[i]?.innerHTML || '';
        const currentlyBot = !slotHtml.includes('mp-role-pill human');
        if (currentlyBot !== !!cfg.isBot) {
          app.toggleBot(i);
        }
      }

      app.startNewGame();
      return {
        players: this.players,
        props: this.props
      };
    },
    // Inject an exact deterministic game state into REAL src/main.js via continueSavedGame()
    loadScenario({
      players,
      props: propOverrides = {},
      turnIndex = 0,
      turnNumber = 1,
      phase = 'PRE_ROLL',
      dice = [3, 4],
      doublesCount = 0,
      pot = 0,
      options = {},
      chanceDeck = null,
      chestDeck = null,
      lastBotTradeTurn = {},
      seed = 100
    } = {}) {
      clock.clearAll();
      rng.setSeed(seed);
      mockSceneTracker.instance.calls = {};
      mockSceneTracker.instance.stepLog = [];

      const props = {};
      for (const t of TILES) {
        if (t.type === 'property' || t.type === 'station' || t.type === 'utility') {
          props[t.id] = { owner: null, houses: 0, mortgaged: false };
        }
      }
      for (const [k, v] of Object.entries(propOverrides)) {
        props[Number(k)] = { owner: null, houses: 0, mortgaged: false, ...v };
      }

      const normPlayers = (players || [
        { name: 'Ana', isBot: false },
        { name: 'Beto', isBot: false }
      ]).map((p, idx) => {
        const tk = TOKEN_CATALOG[p.tokenIdx ?? idx % TOKEN_CATALOG.length];
        const col = PLAYER_COLORS[p.colorIdx ?? idx % PLAYER_COLORS.length];
        return {
          id: idx,
          name: p.name ?? `Jugador ${idx + 1}`,
          isBot: !!p.isBot,
          tokenIdx: p.tokenIdx ?? idx,
          tokenId: tk.id,
          tokenLabel: tk.label,
          colorIdx: p.colorIdx ?? idx,
          color: col.color,
          hex: col.hex,
          money: p.money ?? 1500,
          pos: p.pos ?? 0,
          inJail: !!p.inJail,
          jailTurns: p.jailTurns ?? 0,
          jailCards: p.jailCards ?? 0,
          bankrupt: !!p.bankrupt
        };
      });

      const mergedOptions = {
        freeParkingPot: options.freeParkingPot ?? true,
        auctions: options.auctions ?? false,
        botTrades: options.botTrades ?? false,
        autosave: options.autosave ?? true,
        fastBots: options.fastBots ?? false,
        music: options.music ?? false
      };

      const scenarioState = {
        players: normPlayers,
        props,
        turnIndex,
        turnNumber,
        phase,
        dice,
        doublesCount,
        freeParkingPot: mergedOptions.freeParkingPot,
        options: mergedOptions,
        lastBotTradeTurn,
        pot,
        chanceDeck: chanceDeck ? [...chanceDeck] : [...CHANCE_CARDS],
        chestDeck: chestDeck ? [...chestDeck] : [...CHEST_CARDS],
        pendingDebt: null,
        log: []
      };

      // Hide any leftover modals before loading scenario
      for (const modalId of [
        'setup-modal', 'decision-modal', 'auction-modal', 'bot-offer-modal',
        'card-modal', 'tile-modal', 'props-modal', 'trade-modal', 'victory-modal'
      ]) {
        doc.getElementById(modalId)?.classList.add('hidden');
      }

      storage.setItem(SAVE_KEY, JSON.stringify({
        version: 1,
        savedAt: Date.now(),
        theme: 'day',
        state: scenarioState
      }));

      app.continueSavedGame();
      if (!mergedOptions.autosave) {
        storage.removeItem(SAVE_KEY);
      }

      return {
        players: this.players,
        props: this.props
      };
    },
    // Helper: roll specific dice for the current human player and flush until landing resolves
    rollHuman(d1, d2, { autoClickCard = false, buyDecision = null } = {}) {
      rng.queueDice([d1, d2]);
      app.roll();
      clock.flush();
      if (autoClickCard && this.isVisible('card-modal')) {
        doc.getElementById('card-ok-btn')?.click();
        clock.flush();
      }
      if (buyDecision === 'buy' && this.isVisible('decision-modal')) {
        doc.getElementById('btn-confirm-buy')?.click();
        clock.flush();
      } else if (buyDecision === 'decline' && this.isVisible('decision-modal')) {
        doc.getElementById('btn-decline-buy')?.click();
        clock.flush();
      }
    }
  };

  return harnessInstance;
}

// =========================================================
// STRICT GAME INVARIANT CHECKER (SHARED BY UNIT & STRESS)
// =========================================================
export function assertGameInvariants(harness, { allowDebt = true, context = '' } = {}) {
  const players = harness.players;
  const props = harness.props;
  const prefix = context ? `[${context}] ` : '';

  if (!Array.isArray(players) || players.length < 2) {
    throw new Error(`${prefix}Invalid players array: ${players?.length}`);
  }

  const ownedByAny = new Set();
  for (const p of players) {
    if (!Number.isFinite(p.money) || Number.isNaN(p.money)) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has non-finite money: ${p.money}`);
    }
    if (!allowDebt && p.money < 0) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has negative money: ${p.money}`);
    }
    if (p.money < 0) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has negative money (${p.money}) — money should never go negative even in DEBT`);
    }
    if (!Number.isInteger(p.pos) || p.pos < 0 || p.pos > 39) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has invalid pos: ${p.pos}`);
    }
    if (!Number.isInteger(p.jailTurns) || p.jailTurns < 0 || p.jailTurns > 3) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has invalid jailTurns: ${p.jailTurns}`);
    }
    if (!Number.isInteger(p.jailCards) || p.jailCards < 0) {
      throw new Error(`${prefix}Player ${p.id} (${p.name}) has invalid jailCards: ${p.jailCards}`);
    }
    if (p.bankrupt && p.money !== 0) {
      throw new Error(`${prefix}Bankrupt player ${p.id} still has money=${p.money}`);
    }
    if (p.bankrupt && p.jailCards !== 0) {
      throw new Error(`${prefix}Bankrupt player ${p.id} still has jailCards=${p.jailCards}`);
    }
  }

  // Group tiles by color for monopoly/even-building invariants
  const groupMap = new Map();
  for (const tile of TILES) {
    if (tile.type !== 'property' && tile.type !== 'station' && tile.type !== 'utility') continue;
    const info = props[tile.id];
    if (!info) throw new Error(`${prefix}Missing prop entry for tile ${tile.id}`);

    if (info.owner !== null) {
      if (!Number.isInteger(info.owner) || info.owner < 0 || info.owner >= players.length) {
        throw new Error(`${prefix}Tile ${tile.id} has invalid owner ${info.owner}`);
      }
      if (players[info.owner].bankrupt) {
        throw new Error(`${prefix}Tile ${tile.id} is still owned by bankrupt player ${info.owner}`);
      }
      if (ownedByAny.has(tile.id)) {
        throw new Error(`${prefix}Duplicate ownership of tile ${tile.id}`);
      }
      ownedByAny.add(tile.id);
    }

    if (!Number.isInteger(info.houses) || info.houses < 0 || info.houses > 5) {
      throw new Error(`${prefix}Tile ${tile.id} has invalid houses=${info.houses}`);
    }

    if (tile.type !== 'property' && info.houses !== 0) {
      throw new Error(`${prefix}Non-property tile ${tile.id} (${tile.type}) has houses=${info.houses}`);
    }

    if (info.mortgaged && info.houses > 0) {
      throw new Error(`${prefix}Mortgaged tile ${tile.id} has houses=${info.houses}`);
    }

    if (info.owner === null && (info.houses > 0 || info.mortgaged)) {
      throw new Error(`${prefix}Unowned tile ${tile.id} has houses=${info.houses} mortgaged=${info.mortgaged}`);
    }

    if (tile.type === 'property') {
      if (!groupMap.has(tile.group)) groupMap.set(tile.group, []);
      groupMap.get(tile.group).push({ tile, info });
    }
  }

  // Validate per-color-group invariants: houses require full monopoly, no mortgaged sibling, and even building (max - min <= 1)
  for (const [group, items] of groupMap.entries()) {
    const housesList = items.map(x => x.info.houses);
    const maxH = Math.max(...housesList);
    const minH = Math.min(...housesList);
    if (maxH > 0) {
      const firstOwner = items[0].info.owner;
      const allSameOwner = firstOwner !== null && items.every(x => x.info.owner === firstOwner);
      if (!allSameOwner) {
        throw new Error(`${prefix}Group ${group} has houses (${housesList.join(',')}) without a single monopoly owner`);
      }
      if (items.some(x => x.info.mortgaged)) {
        throw new Error(`${prefix}Group ${group} has houses (${housesList.join(',')}) while a tile in the group is mortgaged`);
      }
      if (maxH - minH > 1) {
        throw new Error(`${prefix}Group ${group} violates even-building rule: houses=${housesList.join(',')}`);
      }
    }
  }
}
