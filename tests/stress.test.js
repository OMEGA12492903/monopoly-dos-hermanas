import { describe, test, expect } from 'bun:test';
import os from 'node:os';
import path from 'node:path';

const WORKER_PATH = path.join(import.meta.dir, 'stress-worker.js');

describe('100-Game Full Bot Stress Simulator', () => {
  test('100 complete bot-vs-bot games across 2/3/4 players and all rule profiles with per-step invariant checks', async () => {
    const t0 = Date.now();
    const TOTAL_GAMES = 100;
    const MAX_TURNS = 220;
    const workers = Math.max(1, Math.min(os.cpus().length || 4, 8));
    const chunkSize = Math.ceil(TOTAL_GAMES / workers);

    const procs = [];
    for (let w = 0; w < workers; w++) {
      const start = w * chunkSize;
      const end = Math.min(TOTAL_GAMES, start + chunkSize);
      if (start >= end) break;
      const proc = Bun.spawn(
        ['bun', WORKER_PATH, String(start), String(end), String(MAX_TURNS)],
        { stdout: 'pipe', stderr: 'pipe' }
      );
      procs.push({ proc, start, end });
    }

    const shardResults = await Promise.all(
      procs.map(async ({ proc, start, end }) => {
        const [stdout, stderr, exitCode] = await Promise.all([
          new Response(proc.stdout).text(),
          new Response(proc.stderr).text(),
          proc.exited
        ]);
        if (exitCode !== 0) {
          throw new Error(`Stress worker [${start}..${end}) failed (exit ${exitCode}): ${stderr}`);
        }
        return JSON.parse(stdout);
      })
    );

    const results = shardResults.flat().sort((a, b) => a.gameIndex - b.gameIndex);
    const elapsedMs = Date.now() - t0;

    const winners = results.filter(r => r.status === 'WINNER');
    const bounded = results.filter(r => r.status === 'MAX_TURNS_BOUNDED' || r.status === 'MAX_STEPS_BOUNDED');
    const deadlocks = results.filter(r => r.status === 'DEADLOCK' || r.status === 'STUCK_LOOP');
    const exceptions = results.filter(r => r.status === 'EXCEPTION');
    const invariantErrors = results.filter(r => r.status === 'INVARIANT_ERROR');
    const totalTurns = results.reduce((s, r) => s + r.turns, 0);
    const totalSteps = results.reduce((s, r) => s + (r.steps || 0), 0);

    console.log(
      `[STRESS 100 GAMES | ${workers} workers] elapsed=${elapsedMs}ms | winners=${winners.length} | bounded=${bounded.length} | ` +
      `deadlocks=${deadlocks.length} | exceptions=${exceptions.length} | invariantErrors=${invariantErrors.length} | ` +
      `totalRolls=${totalTurns} | totalTimerSteps=${totalSteps}`
    );

    if (deadlocks.length > 0) {
      console.log('Deadlock samples:', JSON.stringify(deadlocks.slice(0, 5), null, 2));
    }
    if (exceptions.length > 0) {
      console.log('Exception samples:', JSON.stringify(exceptions.slice(0, 5), null, 2));
    }
    if (invariantErrors.length > 0) {
      console.log('Invariant error samples:', JSON.stringify(invariantErrors.slice(0, 5), null, 2));
    }

    expect(results.length).toBe(TOTAL_GAMES);
    expect(exceptions).toEqual([]);
    expect(invariantErrors).toEqual([]);
    expect(deadlocks).toEqual([]);
    expect(winners.length + bounded.length).toBe(TOTAL_GAMES);
  }, 120000);
});
