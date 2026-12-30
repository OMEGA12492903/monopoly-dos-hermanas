import { getHarness, assertGameInvariants } from './harness.js';

export const RULE_PROFILES = [
  { name: 'default',       options: { freeParkingPot: true,  auctions: false, botTrades: false, autosave: false, fastBots: true } },
  { name: 'auctions',      options: { freeParkingPot: true,  auctions: true,  botTrades: false, autosave: false, fastBots: true } },
  { name: 'botOffers',     options: { freeParkingPot: true,  auctions: false, botTrades: true,  autosave: false, fastBots: true } },
  { name: 'noPot',         options: { freeParkingPot: false, auctions: false, botTrades: false, autosave: false, fastBots: true } },
  { name: 'autosave',      options: { freeParkingPot: true,  auctions: false, botTrades: false, autosave: true,  fastBots: true } },
  { name: 'allOn',         options: { freeParkingPot: true,  auctions: true,  botTrades: true,  autosave: true,  fastBots: true } },
  { name: 'auctionsNoPot', options: { freeParkingPot: false, auctions: true,  botTrades: true,  autosave: true,  fastBots: false } }
];

const PLAYER_COUNTS = [2, 3, 4];
const START_MONEY_OPTS = [1000, 1500, 2000];

export function runSingleBotGame(h, gameIndex, maxTurns = 220) {
  const count = PLAYER_COUNTS[gameIndex % PLAYER_COUNTS.length];
  const profile = RULE_PROFILES[gameIndex % RULE_PROFILES.length];
  const startMoney = START_MONEY_OPTS[gameIndex % START_MONEY_OPTS.length];
  const seed = 10000 + gameIndex * 7919;

  const playersCfg = Array.from({ length: count }, (_, i) => ({
    name: `Bot${i + 1}`,
    isBot: true,
    tokenIdx: i,
    colorIdx: i
  }));

  h.startGame({
    count,
    startMoney,
    players: playersCfg,
    options: profile.options,
    seed,
    clearTimersFirst: true
  });

  const MAX_IDLE_STEPS = 400;
  const MAX_TOTAL_STEPS = 25000;

  let turnsObserved = 0;
  let totalSteps = 0;
  let stepsSinceProgress = 0;
  let lastRollCount = h.scene.calls.rollDice3D || 0;
  let lastTurnIdx = h.turnIndex;

  while (totalSteps < MAX_TOTAL_STEPS) {
    if (h.isVisible('victory-modal')) {
      assertGameInvariants(h, { context: `game#${gameIndex} end` });
      const alive = h.players.filter(p => !p.bankrupt);
      if (alive.length !== 1) {
        return {
          gameIndex, seed, count, profile: profile.name, startMoney,
          status: 'INVARIANT_ERROR',
          turns: turnsObserved,
          steps: totalSteps,
          detail: `Victory modal visible but alive.length=${alive.length}`
        };
      }
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'WINNER',
        winner: alive[0].name,
        turns: turnsObserved,
        steps: totalSteps
      };
    }

    const next = h.clock._nextDue(Infinity, false);
    if (!next) {
      const summary = h.players.map(p =>
        `${p.name}(pos=${p.pos},€=${p.money},jail=${p.inJail}/${p.jailTurns},ko=${p.bankrupt})`
      ).join(', ');
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'DEADLOCK',
        turns: turnsObserved,
        steps: totalSteps,
        detail: `No pending timers before GAME_OVER (turnIndex=${h.turnIndex}, banner="${h.doc.getElementById('hud-banner')?.textContent}", players=[${summary}])`
      };
    }

    h.clock.now = next.time;
    if (next.interval !== null) {
      next.time = h.clock.now + next.interval;
    } else {
      h.clock._timers.delete(next.id);
    }

    try {
      next.fn(...next.args);
    } catch (err) {
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'EXCEPTION',
        turns: turnsObserved,
        steps: totalSteps,
        detail: err?.stack || String(err)
      };
    }

    totalSteps++;

    try {
      assertGameInvariants(h, { context: `game#${gameIndex} step#${totalSteps}` });
    } catch (invErr) {
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'INVARIANT_ERROR',
        turns: turnsObserved,
        steps: totalSteps,
        detail: invErr.message
      };
    }

    const curRolls = h.scene.calls.rollDice3D || 0;
    const curTurn = h.turnIndex;
    if (curRolls !== lastRollCount || curTurn !== lastTurnIdx) {
      if (curRolls !== lastRollCount) turnsObserved++;
      lastRollCount = curRolls;
      lastTurnIdx = curTurn;
      stepsSinceProgress = 0;
    } else {
      stepsSinceProgress++;
    }

    if (stepsSinceProgress >= MAX_IDLE_STEPS) {
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'STUCK_LOOP',
        turns: turnsObserved,
        steps: totalSteps,
        detail: `${MAX_IDLE_STEPS} timer steps with no roll or turn change (turnIndex=${h.turnIndex})`
      };
    }

    if (turnsObserved >= maxTurns) {
      return {
        gameIndex, seed, count, profile: profile.name, startMoney,
        status: 'MAX_TURNS_BOUNDED',
        turns: turnsObserved,
        steps: totalSteps
      };
    }
  }

  return {
    gameIndex, seed, count, profile: profile.name, startMoney,
    status: 'MAX_STEPS_BOUNDED',
    turns: turnsObserved,
    steps: totalSteps
  };
}

// CLI shard entrypoint: bun tests/stress-worker.js <startIdx> <endIdx> [maxTurns]
if (import.meta.main) {
  const startIdx = Number(process.argv[2] ?? 0);
  const endIdx = Number(process.argv[3] ?? 25);
  const maxTurns = Number(process.argv[4] ?? 220);
  const h = await getHarness();
  const results = [];
  for (let i = startIdx; i < endIdx; i++) {
    results.push(runSingleBotGame(h, i, maxTurns));
  }
  process.stdout.write(JSON.stringify(results));
}
