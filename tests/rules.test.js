import { describe, test, expect, beforeAll } from 'bun:test';
import { TILES } from '../src/data.js';
import { getHarness, assertGameInvariants, SAVE_KEY } from './harness.js';

let h;

beforeAll(async () => {
  h = await getHarness();
});

// =========================================================
// 1. DOUBLES & 3 CONSECUTIVE DOUBLES -> JAIL
// =========================================================
describe('Doubles & 3 consecutive doubles -> Jail', () => {
  test('1st and 2nd doubles grant extra rolls; non-doubles ends rolling phase', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ]
    });

    // 1st doubles: 1+1=2 (Caja Nazarena, pick gain card so no movement side-effect)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ],
      chestDeck: [{ text: '+50', action: 'gain', amount: 50 }]
    });

    h.rollHuman(1, 1, { autoClickCard: true });
    expect(h.players[0].pos).toBe(2);
    expect(h.players[0].money).toBe(1550);
    expect(h.turnIndex).toBe(0);
    expect(h.getSavedState().phase).toBe('PRE_ROLL');
    expect(h.getSavedState().doublesCount).toBe(1);

    // 2nd doubles: 4+4=8 -> tile 10 (Just Visiting)
    h.rollHuman(4, 4);
    expect(h.players[0].pos).toBe(10);
    expect(h.players[0].inJail).toBe(false);
    expect(h.turnIndex).toBe(0);
    expect(h.getSavedState().phase).toBe('PRE_ROLL');
    expect(h.getSavedState().doublesCount).toBe(2);

    // Non-doubles: 5+5 would be 3rd doubles, so roll 4+6=10 -> tile 20 (Parking)
    h.rollHuman(4, 6);
    expect(h.players[0].pos).toBe(20);
    expect(h.getSavedState().phase).toBe('POST_ROLL');
    expect(h.getSavedState().doublesCount).toBe(0);
    assertGameInvariants(h);
  });

  test('3 consecutive doubles sends player straight to Jail with NO GO money and NO landing action', () => {
    // Place Ana at tile 38 with doublesCount = 2; rolling 3+3 would cross GO to tile 4 (IBI tax) if it moved
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 38, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ],
      doublesCount: 2,
      pot: 0
    });

    h.rollHuman(3, 3);

    const ana = h.players[0];
    expect(ana.pos).toBe(10);
    expect(ana.inJail).toBe(true);
    expect(ana.jailTurns).toBe(0);
    // Must NOT collect 200 GO money and must NOT pay 200 IBI tax
    expect(ana.money).toBe(1500);
    expect(h.isVisible('decision-modal')).toBe(false);
    expect(h.isVisible('btn-roll')).toBe(false);
    expect(h.isVisible('btn-end-turn')).toBe(true);
    assertGameInvariants(h);
  });

  test('Landing on Go-to-Jail (tile 30) on doubles revokes extra roll', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 24, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ]
    });

    // 3+3=6 -> lands on tile 30 (Go to Jail)
    h.rollHuman(3, 3);
    expect(h.players[0].pos).toBe(10);
    expect(h.players[0].inJail).toBe(true);
    expect(h.getSavedState().phase).toBe('POST_ROLL');
    expect(h.getSavedState().doublesCount).toBe(0);
    assertGameInvariants(h);
  });
});

// =========================================================
// 2. JAIL MECHANICS
// =========================================================
describe('Jail mechanics', () => {
  test('Failing to roll doubles stays in jail turns 1 & 2, pays 50 and moves on turn 3', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, inJail: true, jailTurns: 0, money: 500 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 }
      ],
      options: { freeParkingPot: true, autosave: true }
    });

    // Attempt 1: 2+3 -> stays in jail (jailTurns = 1)
    h.rollHuman(2, 3);
    expect(h.players[0].inJail).toBe(true);
    expect(h.players[0].jailTurns).toBe(1);
    expect(h.players[0].pos).toBe(10);
    expect(h.players[0].money).toBe(500);
    expect(h.isVisible('btn-end-turn')).toBe(true);
    expect(h.isVisible('btn-roll')).toBe(false);

    // End Ana's turn & Beto's turn (Beto moves to tile 20)
    h.app.endTurn();
    h.rollHuman(5, 5); // Beto doubles -> tile 10
    h.rollHuman(4, 6); // Beto -> tile 20
    h.app.endTurn();

    // Attempt 2: 1+4 -> stays in jail (jailTurns = 2)
    h.rollHuman(1, 4);
    expect(h.players[0].inJail).toBe(true);
    expect(h.players[0].jailTurns).toBe(2);
    expect(h.players[0].pos).toBe(10);

    // Beto's turn
    h.app.endTurn();
    h.rollHuman(1, 2); // tile 23, decline buy
    h.doc.getElementById('btn-decline-buy')?.click();
    h.clock.flush();
    h.app.endTurn();

    // Attempt 3: 4+6=10 -> forced 50€ fine, exits jail, moves to tile 20 (Alquería -> collects pot 50€!)
    h.rollHuman(4, 6);
    expect(h.players[0].inJail).toBe(false);
    expect(h.players[0].jailTurns).toBe(0);
    expect(h.players[0].pos).toBe(20);
    // Paid 50 into freeParkingPot then landed on 20 and collected the 50 pot back
    expect(h.players[0].money).toBe(500);
    expect(h.getSavedState().phase).toBe('POST_ROLL');
    assertGameInvariants(h);
  });

  test('Paying 50 fine frees player before rolling and allows extra roll on doubles', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, inJail: true, jailTurns: 1, money: 500 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 }
      ],
      options: { freeParkingPot: true, autosave: true }
    });

    h.app.payJailFine();
    expect(h.players[0].inJail).toBe(false);
    expect(h.players[0].jailTurns).toBe(0);
    expect(h.players[0].money).toBe(450);

    // Rolling doubles after paying fine grants extra roll
    h.rollHuman(5, 5); // lands on 20 (collects 50 pot -> 500)
    expect(h.players[0].pos).toBe(20);
    expect(h.players[0].money).toBe(500);
    expect(h.getSavedState().phase).toBe('PRE_ROLL');
    assertGameInvariants(h);
  });

  test('Using jail card frees player at zero cost', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, inJail: true, jailTurns: 2, jailCards: 1, money: 200 },
        { name: 'Beto', isBot: false, pos: 0, money: 200 }
      ]
    });

    h.app.useJailCard();
    expect(h.players[0].inJail).toBe(false);
    expect(h.players[0].jailCards).toBe(0);
    expect(h.players[0].money).toBe(200);
    expect(h.isVisible('btn-roll')).toBe(true);
    assertGameInvariants(h);
  });

  test('Rolling doubles in jail frees player and moves, with NO extra roll', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, inJail: true, jailTurns: 0, money: 500 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 }
      ]
    });

    // 5+5=10 -> lands on tile 20 (Alquería)
    h.rollHuman(5, 5);
    expect(h.players[0].inJail).toBe(false);
    expect(h.players[0].pos).toBe(20);
    expect(h.players[0].money).toBe(500);
    // Standard Monopoly rule: doubles out of jail does NOT grant an extra roll
    expect(h.getSavedState().phase).toBe('POST_ROLL');
    assertGameInvariants(h);
  });

  test('Bot bankrupting on 3rd jail turn fine in 3-player game advances turn instead of deadlocking', () => {
    h.loadScenario({
      players: [
        { name: 'Bot0', isBot: true, pos: 10, inJail: true, jailTurns: 2, money: 20 },
        { name: 'Human1', isBot: false, pos: 0, money: 1500 },
        { name: 'Human2', isBot: false, pos: 0, money: 1500 }
      ],
      turnIndex: 0,
      phase: 'PRE_ROLL',
      options: { autosave: true }
    });

    // Bot0 fails to roll doubles on 3rd jail turn (2+3), cannot pay 50 -> bankrupts
    h.rng.queueDice([2, 3]);
    h.clock.flush();

    expect(h.players[0].bankrupt).toBe(true);
    // Turn MUST advance to Human1 (turnIndex 1) and Human1 must be able to roll!
    expect(h.turnIndex).toBe(1);
    expect(h.isVisible('btn-roll')).toBe(true);
    assertGameInvariants(h);
  });
});

// =========================================================
// 3. RENT CALCULATIONS
// =========================================================
describe('Rent calculations', () => {
  test('Street rent: base, 2x full unimproved monopoly (even if sibling mortgaged #4-12), 0 when landed tile mortgaged', () => {
    // Brown group: tile 1 (base 2), tile 3 (base 4)
    // Case A: Only tile 3 owned -> rent 4
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 3: { owner: 1 } }
    });
    h.rollHuman(1, 2); // Ana lands on tile 3
    expect(h.players[0].money).toBe(996);
    expect(h.players[1].money).toBe(1004);

    // Case B: Full brown monopoly (1 & 3), neither mortgaged -> 2x rent (8)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 1: { owner: 1 }, 3: { owner: 1 } }
    });
    h.rollHuman(1, 2); // Ana lands on tile 3
    expect(h.players[0].money).toBe(992);
    expect(h.players[1].money).toBe(1008);

    // Case C (#4-12 official rules): Full brown monopoly with tile 1 mortgaged -> unmortgaged tile 3 STILL gets 2x (rent 8), mortgaged tile 1 charges 0
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 1: { owner: 1, mortgaged: true }, 3: { owner: 1 } }
    });
    h.rollHuman(1, 2); // Ana lands on tile 3
    expect(h.players[0].money).toBe(992);

    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 39, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 1: { owner: 1, mortgaged: true }, 3: { owner: 1 } }
    });
    h.rollHuman(1, 1); // Ana passes GO (+200 -> 1200) and lands on mortgaged tile 1 -> 0 rent
    expect(h.players[0].money).toBe(1200);
    expect(h.players[1].money).toBe(1000);
  });

  test('3 Nightclub Stations (Privé 5, La B3 15, Club Kristal 25): 50 / 100 / 200 and mortgaged sibling counts for tier', () => {
    // 1 station -> 50
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 5: { owner: 1 } }
    });
    h.rollHuman(2, 3); // tile 5 (Privé)
    expect(h.players[0].money).toBe(950);
    expect(h.players[1].money).toBe(1050);

    // 2 stations -> 100
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 5: { owner: 1 }, 15: { owner: 1 } }
    });
    h.rollHuman(2, 3); // tile 15 (La B3)
    expect(h.players[0].money).toBe(900);
    expect(h.players[1].money).toBe(1100);

    // 3 stations -> 200
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 20, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 5: { owner: 1 }, 15: { owner: 1 }, 25: { owner: 1 } }
    });
    h.rollHuman(2, 3); // tile 25 (Club Kristal)
    expect(h.players[0].money).toBe(800);
    expect(h.players[1].money).toBe(1200);

    // #4-12 official rules: 3 stations owned, 1 mortgaged -> unmortgaged tile 25 still charges 3-station tier (200)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 20, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 5: { owner: 1, mortgaged: true }, 15: { owner: 1 }, 25: { owner: 1 } }
    });
    h.rollHuman(2, 3); // tile 25
    expect(h.players[0].money).toBe(800);
  });

  test('Utilities (Luz Nazarena 12, Agua Emasesa 28): 4x with 1, 10x with 2, 0 if landed tile mortgaged', () => {
    // 1 utility, roll 3+4=7 -> 28
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 5, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 12: { owner: 1 } }
    });
    h.rollHuman(3, 4); // lands on 12
    expect(h.players[0].money).toBe(972);
    expect(h.players[1].money).toBe(1028);

    // 2 utilities, roll 5+3=8 -> 80
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 20, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 12: { owner: 1 }, 28: { owner: 1 } }
    });
    h.rollHuman(5, 3); // lands on 28
    expect(h.players[0].money).toBe(920);
    expect(h.players[1].money).toBe(1080);

    // #4-12 official rules: 2 utilities owned, tile 12 mortgaged -> unmortgaged tile 28 still charges 10x (80)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 20, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 12: { owner: 1, mortgaged: true }, 28: { owner: 1 } }
    });
    h.rollHuman(5, 3);
    expect(h.players[0].money).toBe(920);
  });

  test('Improved street rent matches rents[houses] for 1..4 houses and hotel (5)', () => {
    // Tile 39 (Condequinto): rents = [50, 200, 600, 1400, 1700, 2000]
    for (const [houses, expectedRent] of [[1, 200], [3, 1400], [5, 2000]]) {
      h.loadScenario({
        players: [
          { name: 'Ana', isBot: false, pos: 34, money: 3000 },
          { name: 'Beto', isBot: false, pos: 0, money: 1000 }
        ],
        props: {
          37: { owner: 1, houses },
          39: { owner: 1, houses }
        }
      });
      h.rollHuman(2, 3); // lands on 39
      expect(h.players[0].money).toBe(3000 - expectedRent);
      expect(h.players[1].money).toBe(1000 + expectedRent);
    }
  });
});

// =========================================================
// 4. HOUSES & HOTELS
// =========================================================
describe('Houses & Hotels', () => {
  test('Requires full monopoly, blocked by any mortgage in group, enforces even building/selling and 50% refund', () => {
    // Brown group: 1 & 3, houseCost = 50
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 1000 },
        { name: 'Beto', isBot: false, money: 1000 }
      ],
      props: { 1: { owner: 0 } }
    });

    // Cannot build without full group
    h.app.buildHouse(1);
    expect(h.props[1].houses).toBe(0);

    // Give full group, but mortgage tile 3 -> cannot build on tile 1
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 1000 },
        { name: 'Beto', isBot: false, money: 1000 }
      ],
      props: { 1: { owner: 0 }, 3: { owner: 0, mortgaged: true } }
    });
    h.app.buildHouse(1);
    expect(h.props[1].houses).toBe(0);

    // Unmortgage tile 3 -> now can build evenly
    h.app.unmortgage(3);
    expect(h.props[3].mortgaged).toBe(false);
    const afterUnmort = h.players[0].money;

    // Build 1 on tile 1 -> ok
    h.app.buildHouse(1);
    expect(h.props[1].houses).toBe(1);
    expect(h.players[0].money).toBe(afterUnmort - 50);

    // Try building 2nd house on tile 1 while tile 3 has 0 -> MUST be blocked (even building)
    h.app.buildHouse(1);
    expect(h.props[1].houses).toBe(1);

    // Build on tile 3 -> ok, then build all the way to hotels (5)
    h.app.buildHouse(3);
    expect(h.props[3].houses).toBe(1);
    for (let level = 2; level <= 5; level++) {
      h.app.buildHouse(1);
      h.app.buildHouse(3);
      expect(h.props[1].houses).toBe(level);
      expect(h.props[3].houses).toBe(level);
    }
    // Cannot exceed hotel (5)
    const moneyAtHotel = h.players[0].money;
    h.app.buildHouse(1);
    expect(h.props[1].houses).toBe(5);
    expect(h.players[0].money).toBe(moneyAtHotel);

    // Even selling: sell from tile 1 (5->4), then trying to sell again from tile 1 while tile 3 has 5 MUST fail
    h.app.sellHouse(1);
    expect(h.props[1].houses).toBe(4);
    expect(h.players[0].money).toBe(moneyAtHotel + 25); // 50% of 50

    h.app.sellHouse(1);
    expect(h.props[1].houses).toBe(4); // blocked!
    h.app.sellHouse(3);
    expect(h.props[3].houses).toBe(4);
    expect(h.players[0].money).toBe(moneyAtHotel + 50);
    assertGameInvariants(h);
  });
});

// =========================================================
// 5. MORTGAGES & UNMORTGAGING
// =========================================================
describe('Mortgages & Unmortgaging', () => {
  test('Mortgage pays 50%, blocked when group has houses, unmortgage costs +10% interest', () => {
    // Tile 6 (Av. de Andalucía): price 100 -> mortgage +50, unmortgage ceil(50*1.1)=55
    // Tile 9 (La Moneda): price 120 -> mortgage +60, unmortgage ceil(60*1.1)=66
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 500 },
        { name: 'Beto', isBot: false, money: 500 }
      ],
      props: {
        6: { owner: 0, houses: 1 },
        8: { owner: 0, houses: 1 },
        9: { owner: 0, houses: 0 }
      }
    });

    // Tile 9 has 0 houses, but sibling 6 & 8 have houses -> mortgaging 9 MUST be blocked
    h.app.mortgage(9);
    expect(h.props[9].mortgaged).toBe(false);

    // Sell houses on 6 & 8 first
    h.app.sellHouse(6);
    h.app.sellHouse(8);
    expect(h.players[0].money).toBe(550);

    // Now mortgage tile 6 (+50 -> 600) and tile 9 (+60 -> 660)
    h.app.mortgage(6);
    h.app.mortgage(9);
    expect(h.props[6].mortgaged).toBe(true);
    expect(h.props[9].mortgaged).toBe(true);
    expect(h.players[0].money).toBe(660);

    // Double mortgage is a no-op
    h.app.mortgage(6);
    expect(h.players[0].money).toBe(660);

    // Unmortgage tile 6 (-55 -> 605) and tile 9 (-66 -> 539)
    h.app.unmortgage(6);
    h.app.unmortgage(9);
    expect(h.props[6].mortgaged).toBe(false);
    expect(h.props[9].mortgaged).toBe(false);
    expect(h.players[0].money).toBe(539);

    // Cannot unmortgage with insufficient funds
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 54 },
        { name: 'Beto', isBot: false, money: 500 }
      ],
      props: { 6: { owner: 0, mortgaged: true } }
    });
    h.app.unmortgage(6);
    expect(h.props[6].mortgaged).toBe(true);
    expect(h.players[0].money).toBe(54);
    assertGameInvariants(h);
  });
});

// =========================================================
// 6. TRADES
// =========================================================
describe('Trades', () => {
  test('Valid human-to-human trade transfers cash, properties, and jail cards', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 1000, jailCards: 1 },
        { name: 'Beto', isBot: false, money: 800, jailCards: 0 }
      ],
      props: {
        1: { owner: 0 },
        5: { owner: 1 }
      }
    });

    h.app.openTrade(1);
    h.app.tradeSetMoney('off', 150);
    h.app.tradeToggleProp('off', 1);
    h.app.tradeToggleJail('off');
    h.app.tradeSetMoney('req', 50);
    h.app.tradeToggleProp('req', 5);
    h.app.proposeTrade(); // enters confirmMode for human-to-human
    h.app.commitTrade();

    expect(h.players[0].money).toBe(900); // 1000 - 150 + 50
    expect(h.players[1].money).toBe(900); // 800 + 150 - 50
    expect(h.props[1].owner).toBe(1);
    expect(h.props[5].owner).toBe(0);
    expect(h.players[0].jailCards).toBe(0);
    expect(h.players[1].jailCards).toBe(1);
    assertGameInvariants(h);
  });

  test('Negative and NaN trade amounts are sanitized and empty trades are rejected', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 500 },
        { name: 'Bot1', isBot: true, money: 500 }
      ],
      props: { 1: { owner: 1 } }
    });

    h.app.openTrade(1);
    h.app.tradeSetMoney('off', -200);
    h.app.tradeSetMoney('req', Number.NaN);
    h.app.proposeTrade();
    // Should still be open with error, no money corrupted
    expect(h.isVisible('trade-modal')).toBe(true);
    expect(h.players[0].money).toBe(500);
    expect(h.players[1].money).toBe(500);

    // Unfair offer to bot (offering 10 for tile 1 worth 60*1.1=66) must be rejected
    h.app.tradeSetMoney('off', 10);
    h.app.tradeToggleProp('req', 1);
    h.app.proposeTrade();
    expect(h.props[1].owner).toBe(1);
    expect(h.isVisible('trade-modal')).toBe(true);

    // Fair offer to bot (70 >= 66*0.95) succeeds
    h.app.tradeSetMoney('off', 70);
    h.app.proposeTrade();
    expect(h.props[1].owner).toBe(0);
    expect(h.players[0].money).toBe(430);
    expect(h.players[1].money).toBe(570);
    assertGameInvariants(h);
  });

  test('Rejects trading house-bearing or unowned properties', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, money: 1000 },
        { name: 'Beto', isBot: false, money: 1000 }
      ],
      props: {
        1: { owner: 0, houses: 1 },
        3: { owner: 0, houses: 1 },
        5: { owner: null } // unowned!
      }
    });

    h.app.openTrade(1);
    // Attempt to add house-bearing tile 1 and unowned tile 5
    h.app.tradeToggleProp('off', 1);
    h.app.tradeToggleProp('req', 5);
    h.app.tradeSetMoney('off', 10);
    h.app.proposeTrade();
    h.app.commitTrade();

    // House-bearing tile MUST NOT have changed owner, unowned tile MUST remain unowned
    expect(h.props[1].owner).toBe(0);
    expect(h.props[5].owner).toBe(null);
    assertGameInvariants(h);
  });
});

// =========================================================
// 7. CHANCE & COMMUNITY CHEST CARDS
// =========================================================
describe('Chance & Community Chest cards', () => {
  test('moveTo passing GO awards +200; moveTo not passing GO awards +0', () => {
    // Pass GO: start at 20 -> roll 1+1=2 -> tile 22 (Chance) -> moveTo 15 (La B3, unowned -> decline)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 20, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      chanceDeck: [{ text: 'Ve a La B3', action: 'moveTo', target: 15 }]
    });
    h.rollHuman(1, 1, { autoClickCard: true, buyDecision: 'decline' });
    expect(h.players[0].pos).toBe(15);
    expect(h.players[0].money).toBe(1200);

    // Not passing GO: start at 5 -> roll 1+1=2 -> tile 7 (Chance) -> moveTo 15
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 5, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      chanceDeck: [{ text: 'Ve a La B3', action: 'moveTo', target: 15 }]
    });
    h.rollHuman(1, 1, { autoClickCard: true, buyDecision: 'decline' });
    expect(h.players[0].pos).toBe(15);
    expect(h.players[0].money).toBe(1000);
  });

  test('moveBack 3 spaces lands on IBI Tax (tile 4) and charges 200', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 5, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      chanceDeck: [{ text: 'Retrocede 3', action: 'moveBack', steps: 3 }],
      options: { freeParkingPot: true, autosave: true }
    });
    h.rollHuman(1, 1, { autoClickCard: true }); // lands on 7 -> back 3 -> tile 4 (IBI 200)
    expect(h.players[0].pos).toBe(4);
    expect(h.players[0].money).toBe(800);
    expect(h.getSavedState().pot).toBe(200);
  });

  test('repairs card charges correctly per house and per hotel', () => {
    // 2 houses on brown (1,3) + 1 hotel (5) on darkblue (37) + 4 houses on darkblue (39)
    // Total houses = 2+4 = 6, hotels = 1 -> Chance (25*6 + 100*1 = 250)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 5, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      props: {
        1: { owner: 0, houses: 1 },
        3: { owner: 0, houses: 1 },
        37: { owner: 0, houses: 5 },
        39: { owner: 0, houses: 4 }
      },
      chanceDeck: [{ text: 'Reformas', action: 'repairs', house: 25, hotel: 100 }]
    });
    h.rollHuman(1, 1, { autoClickCard: true });
    expect(h.players[0].money).toBe(750);
  });

  test('payEach pays every alive opponent without leaking into freeParkingPot', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 5, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 },
        { name: 'Carla', isBot: false, pos: 0, money: 500 },
        { name: 'KO', isBot: false, pos: 0, money: 0, bankrupt: true }
      ],
      pot: 100,
      options: { freeParkingPot: true, autosave: true },
      chanceDeck: [{ text: 'Ronda de tapas', action: 'payEach', amount: 25 }]
    });
    h.rollHuman(1, 1, { autoClickCard: true });
    // 2 alive opponents -> pays 50 total
    expect(h.players[0].money).toBe(950);
    expect(h.players[1].money).toBe(525);
    expect(h.players[2].money).toBe(525);
    expect(h.players[3].money).toBe(0);
    expect(h.getSavedState().pot).toBe(100); // pot unchanged!
  });

  test('collectEach collects from solvent alive opponents, and jailCard grants a card', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 100 },
        { name: 'Carla', isBot: false, pos: 0, money: 80 }
      ],
      chestDeck: [
        { text: 'Cumpleaños', action: 'collectEach', amount: 30 },
        { text: 'Justificante', action: 'jailCard' }
      ]
    });

    h.rollHuman(1, 1, { autoClickCard: true }); // lands on tile 2 (Chest) -> collectEach
    expect(h.players[0].money).toBe(1060); // +30 +30
    expect(h.players[1].money).toBe(70);
    expect(h.players[2].money).toBe(50);

    // Move to tile 17 (Chest) for jailCard
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 15, money: 1000, jailCards: 0 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      chestDeck: [{ text: 'Justificante', action: 'jailCard' }]
    });
    h.rollHuman(1, 1, { autoClickCard: true });
    expect(h.players[0].jailCards).toBe(1);
    assertGameInvariants(h);
  });

  test('collectEach (#4-3): bot opponent with <30 cash but mortgageable property liquidates to pay full 30', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'BotRich', isBot: true, pos: 0, money: 10 } // owns tile 6 (price 100, mortgage +50)
      ],
      props: { 6: { owner: 1 } },
      chestDeck: [{ text: 'Cumpleaños', action: 'collectEach', amount: 30 }]
    });

    h.rollHuman(1, 1, { autoClickCard: true });
    expect(h.players[0].money).toBe(1030);
    expect(h.props[6].mortgaged).toBe(true);
    expect(h.players[1].money).toBe(30); // 10 + 50 - 30
    assertGameInvariants(h);
  });

  test('jailCard (#4-7): reshuffling empty deck does not duplicate held Get Out of Jail Free cards', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500, jailCards: 0 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500, jailCards: 0 }
      ],
      chestDeck: [{ text: 'Justificante', action: 'jailCard' }]
    });

    // Draw the chest jailCard (now chestDeck is empty and Ana holds 1)
    h.rollHuman(1, 1, { autoClickCard: true }); // tile 2
    expect(h.players[0].jailCards).toBe(1);

    // Trigger reshuffle of chestDeck by drawing again (move to tile 17: roll 5+5=10 -> 12, then 2+3=5 -> 17)
    // Simpler: draw from chest deck by rolling onto tile 17 with deck empty
    h.players[0].pos = 14;
    h.rollHuman(1, 2, { autoClickCard: true }); // lands on tile 17 -> reshuffles chestDeck
    const saved = h.getSavedState();
    const jailCardsInReshuffledDeck = saved.chestDeck.filter(c => c.action === 'jailCard').length;
    const totalChestJailCards = h.players[0].jailCards + jailCardsInReshuffledDeck;
    expect(totalChestJailCards).toBeLessThanOrEqual(1);
  });
});

// =========================================================
// 8. BANKRUPTCY VS BANK & VS PLAYER + VICTORY + DEBT GUARD
// =========================================================
describe('Bankruptcy, Debt Resolution & Victory', () => {
  test('Human debt can be resolved by mortgaging and calling retryPayDebt; cannot skip DEBT via endTurn', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 1, money: 100 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 }
      ],
      props: { 39: { owner: 0 } } // Condequinto: mortgage gives +200
    });

    // Land on tile 4 (IBI tax 200) with only 100€ -> enters DEBT phase
    h.rollHuman(1, 2);
    expect(h.isVisible('debt-bar')).toBe(true);
    expect(h.players[0].money).toBe(100);

    // Attempting to call endTurn() while in DEBT MUST NOT bypass the debt!
    h.app.endTurn();
    expect(h.turnIndex).toBe(0);
    expect(h.isVisible('debt-bar')).toBe(true);

    // Mortgage Condequinto (+200 -> 300) and pay debt (-200 -> 100)
    h.app.mortgage(39);
    expect(h.players[0].money).toBe(300);
    h.app.retryPayDebt();
    expect(h.players[0].money).toBe(100);
    expect(h.isVisible('debt-bar')).toBe(false);
    expect(h.isVisible('btn-end-turn')).toBe(true);
    assertGameInvariants(h);
  });

  test('Bankruptcy vs Bank returns all assets to bank and advances turn in 3-player game', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 1, money: 50, jailCards: 1 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 },
        { name: 'Carla', isBot: false, pos: 0, money: 1000 }
      ],
      props: {
        1: { owner: 0, houses: 1 },
        3: { owner: 0, houses: 1 }
      }
    });

    h.rollHuman(1, 2); // tile 4 IBI 200 -> DEBT
    expect(h.isVisible('debt-bar')).toBe(true);
    h.app.bankruptcy();

    expect(h.players[0].bankrupt).toBe(true);
    expect(h.players[0].money).toBe(0);
    expect(h.players[0].jailCards).toBe(0);
    expect(h.props[1]).toEqual({ owner: null, houses: 0, mortgaged: false });
    expect(h.props[3]).toEqual({ owner: null, houses: 0, mortgaged: false });
    expect(h.isVisible('victory-modal')).toBe(false);
    expect(h.turnIndex).toBe(1);
    assertGameInvariants(h);
  });

  test('Bankruptcy vs Player transfers cash, properties, and jail cards to creditor and triggers victory', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 34, money: 120, jailCards: 2 },
        { name: 'Beto', isBot: false, pos: 0, money: 500, jailCards: 0 }
      ],
      props: {
        5: { owner: 0 },
        37: { owner: 1, houses: 5 },
        39: { owner: 1, houses: 5 } // Rent 2000!
      }
    });

    h.rollHuman(2, 3); // lands on 39 -> owes 2000 to Beto -> DEBT
    expect(h.isVisible('debt-bar')).toBe(true);
    h.app.bankruptcy();

    expect(h.players[0].bankrupt).toBe(true);
    expect(h.players[0].money).toBe(0);
    expect(h.players[0].jailCards).toBe(0);
    expect(h.players[1].money).toBe(620); // 500 + 120
    expect(h.players[1].jailCards).toBe(2);
    expect(h.props[5].owner).toBe(1);
    expect(h.isVisible('victory-modal')).toBe(true);
    expect(h.storage.getItem(SAVE_KEY)).toBe(null); // autosave cleared on victory
    assertGameInvariants(h);
  });
});

// =========================================================
// 9. SETTINGS, GAME MODES, RESTART & SAVE/LOAD ROUNDTRIP
// =========================================================
describe('Settings, Game Modes, Clean Restart & Save/Load', () => {
  test('freeParkingPot OFF does not accumulate taxes or pay out on tile 20', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 1, money: 1000 },
        { name: 'Beto', isBot: false, pos: 15, money: 1000 }
      ],
      options: { freeParkingPot: false, autosave: true }
    });

    h.rollHuman(1, 2); // Ana pays 200 IBI tax
    expect(h.players[0].money).toBe(800);
    expect(h.getSavedState().pot).toBe(0);
    h.app.endTurn();

    h.rollHuman(2, 3); // Beto lands on tile 20 (Alquería)
    expect(h.players[1].money).toBe(1000);
    expect(h.getSavedState().pot).toBe(0);
  });

  test('auctions ON starts live auction on decline and sells to highest bidder', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Bot1', isBot: true, pos: 0, money: 1000 }
      ],
      options: { auctions: true, autosave: true }
    });

    // Ana lands on tile 3 (price 60) and declines -> auction opens
    h.rollHuman(1, 2);
    expect(h.isVisible('decision-modal')).toBe(true);
    h.doc.getElementById('btn-decline-buy').click();
    expect(h.isVisible('auction-modal')).toBe(true);

    // Fold Ana so Bot1 wins cleanly
    h.app.auctionFold(0);
    h.clock.flush();

    expect(h.isVisible('auction-modal')).toBe(false);
    expect(h.props[3].owner).toBe(1);
    expect(h.players[1].money).toBeLessThan(1000);
    expect(h.players[0].money).toBe(1000);
    assertGameInvariants(h);
  });

  test('auctions reject NaN / negative bids (must not corrupt currentBid and void the sale)', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Bot1', isBot: true, pos: 0, money: 1000 }
      ],
      options: { auctions: true, autosave: true }
    });
    h.rollHuman(1, 2);
    h.doc.getElementById('btn-decline-buy').click();
    expect(h.isVisible('auction-modal')).toBe(true);

    h.app.auctionBid(0, Number.NaN);
    h.app.auctionBid(0, -50);
    h.app.auctionFold(0);
    h.clock.flush();

    // If invalid bids were accepted, currentBid becomes NaN/negative and the bot "wins" at <=0 -> tile stays unowned
    expect(h.props[3].owner).toBe(1);
    expect(Number.isFinite(h.players[1].money)).toBe(true);
    expect(h.players[1].money).toBeLessThan(1000);
    assertGameInvariants(h);
  });

  test('auctions (#6-8): leading bidder cannot fold while holding highest bid', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1000 },
        { name: 'Beto', isBot: false, pos: 0, money: 1000 }
      ],
      options: { auctions: true, autosave: true }
    });
    h.rollHuman(1, 2);
    h.doc.getElementById('btn-decline-buy').click();
    h.app.auctionBid(0, 40);  // Ana leads
    h.app.auctionFold(0);     // Must be ignored while Ana is highestBidder!

    // Ana must NOT be marked as folded/Retirado in the auction modal
    const auctionHtml = h.doc.getElementById('auction-body').innerHTML;
    expect(auctionHtml).not.toContain('Retirado');

    // Cleanly finish auction so no interval leaks
    h.app.auctionFold(1);
    h.clock.flush();
    expect(h.props[3].owner).toBe(0);
    expect(h.players[0].money).toBe(960);
  });

  test('botTrades ON triggers incoming bot trade offer to human; OFF never does', () => {
    // Bot0 owns tile 1 (brown), Human1 owns tile 3 (brown), turnNumber >= 2
    h.loadScenario({
      players: [
        { name: 'Bot0', isBot: true, pos: 0, money: 1200 },
        { name: 'Ana', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 1: { owner: 0 }, 3: { owner: 1 } },
      turnIndex: 0,
      turnNumber: 3,
      options: { botTrades: true, autosave: true }
    });

    // Advance just enough for runBotTurn to open bot-offer-modal
    h.clock.runUntil(() => h.isVisible('bot-offer-modal'), { maxSteps: 200 });
    expect(h.isVisible('bot-offer-modal')).toBe(true);

    // Human accepts offer -> Bot0 now owns full brown monopoly and resumes turn
    h.rng.queueDice([1, 2]);
    h.app.acceptBotOffer();
    expect(h.props[3].owner).toBe(0);
    expect(h.players[1].money).toBeGreaterThan(1000);
    h.clock.flush();
    expect(h.turnIndex).toBe(1); // Bot0 finished its turn!
    assertGameInvariants(h);

    // Same setup with botTrades OFF -> never opens bot-offer-modal
    h.loadScenario({
      players: [
        { name: 'Bot0', isBot: true, pos: 0, money: 1200 },
        { name: 'Ana', isBot: false, pos: 0, money: 1000 }
      ],
      props: { 1: { owner: 0 }, 3: { owner: 1 } },
      turnIndex: 0,
      turnNumber: 3,
      options: { botTrades: false, autosave: false }
    });
    h.rng.queueDice([1, 2]);
    let sawOffer = false;
    h.clock.runUntil(() => {
      if (h.isVisible('bot-offer-modal')) sawOffer = true;
      return h.turnIndex === 1;
    }, { maxSteps: 500 });
    expect(sawOffer).toBe(false);
    expect(h.props[3].owner).toBe(1);
  });

  test('fastBots toggles speed multiplier passed to scene3d', () => {
    h.loadScenario({
      players: [
        { name: 'Bot0', isBot: true, pos: 0, money: 1000 },
        { name: 'Ana', isBot: false, pos: 0, money: 1000 }
      ],
      options: { fastBots: false, autosave: true }
    });
    h.rng.queueDice([1, 2]);
    h.clock.runUntil(() => h.scene.calls.rollDice3D >= 1, { maxSteps: 200 });
    expect(h.scene.lastSpeedMult).toBe(1);

    h.loadScenario({
      players: [
        { name: 'Bot0', isBot: true, pos: 0, money: 1000 },
        { name: 'Ana', isBot: false, pos: 0, money: 1000 }
      ],
      options: { fastBots: true, autosave: true }
    });
    h.rng.queueDice([1, 2]);
    h.clock.runUntil(() => h.scene.calls.rollDice3D >= 1, { maxSteps: 200 });
    expect(h.scene.lastSpeedMult).toBe(2);
  });

  test('autosave OFF writes nothing; autosave ON roundtrips full state via continueSavedGame', () => {
    h.startGame({ count: 2, startMoney: 1500, options: { autosave: false } });
    expect(h.storage.getItem(SAVE_KEY)).toBe(null);

    h.startGame({
      count: 2,
      startMoney: 2000,
      players: [
        { name: 'Ana', isBot: false },
        { name: 'Beto', isBot: false }
      ],
      options: { autosave: true, freeParkingPot: true, auctions: true }
    });
    h.rollHuman(1, 2, { buyDecision: 'buy' }); // buys tile 3 (60) -> 1940
    h.app.endTurn();

    const saved = h.getSavedSnapshot();
    expect(saved).not.toBeNull();
    expect(saved.state.players[0].money).toBe(1940);
    expect(saved.state.props[3].owner).toBe(0);
    expect(saved.state.turnIndex).toBe(1);
    expect(saved.state.options.auctions).toBe(true);

    // Start a completely different game with autosave OFF, then reload the saved snapshot
    const savedRaw = h.storage.getItem(SAVE_KEY);
    h.startGame({ count: 4, startMoney: 1000, options: { autosave: false } });
    expect(h.players.length).toBe(4);
    h.storage.setItem(SAVE_KEY, savedRaw);
    h.app.continueSavedGame();

    expect(h.players.length).toBe(2);
    expect(h.players[0].name).toBe('Ana');
    expect(h.players[0].money).toBe(1940);
    expect(h.props[3].owner).toBe(0);
    expect(h.turnIndex).toBe(1);
  });

  test('Clean restart mid-bot-turn cancels leaked timers and closes open modals', () => {
    // Start an all-bot game and advance partially into Bot0's roll/movement so timers are in-flight
    h.startGame({
      count: 2,
      startMoney: 1500,
      players: [
        { name: 'OldBot0', isBot: true },
        { name: 'OldBot1', isBot: true }
      ],
      options: { autosave: true }
    });
    // Advance 900ms so OldBot0 has started rolling/stepping with pending setTimeouts
    h.clock.tick(900);
    expect(h.clock.pendingCount()).toBeGreaterThan(0);

    // Now start a brand-new HUMAN game WITHOUT manually clearing the clock!
    h.startGame({
      count: 2,
      startMoney: 1500,
      players: [
        { name: 'NewHuman', isBot: false },
        { name: 'NewHuman2', isBot: false }
      ],
      options: { autosave: true },
      clearTimersFirst: false
    });

    // Flush the virtual clock — if old timers leaked, they will move NewHuman or corrupt phase/dice!
    h.clock.tick(10000);

    expect(h.players[0].name).toBe('NewHuman');
    expect(h.players[0].pos).toBe(0);
    expect(h.players[0].money).toBe(1500);
    expect(h.turnIndex).toBe(0);
    expect(h.getSavedState().phase).toBe('PRE_ROLL');
  });

  test('Clean restart closes open modals (decision/trade/card/props) and clears tradeDraft', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ],
      props: { 1: { owner: 0 }, 5: { owner: 1 } }
    });
    // Open trade modal and set a draft
    h.app.openTrade(1);
    h.app.tradeSetMoney('off', 500);
    expect(h.isVisible('trade-modal')).toBe(true);

    // Start new game -> trade modal must be hidden and calling commitTrade must be a no-op
    h.startGame({
      count: 2,
      startMoney: 1500,
      players: [
        { name: 'Fresh1', isBot: false },
        { name: 'Fresh2', isBot: false }
      ]
    });
    expect(h.isVisible('trade-modal')).toBe(false);
    h.app.commitTrade();
    expect(h.players[0].money).toBe(1500);
    expect(h.players[1].money).toBe(1500);
  });

  test('autosave ON persists jailTurns and POST_ROLL after failed jail roll', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 10, inJail: true, jailTurns: 0, money: 500 },
        { name: 'Beto', isBot: false, pos: 0, money: 500 }
      ],
      options: { autosave: true }
    });
    h.rollHuman(2, 3);
    const saved = h.getSavedState();
    expect(saved.phase).toBe('POST_ROLL');
    expect(saved.players[0].jailTurns).toBe(1);
  });

  test('Rapid double endTurn (#6-2) does not skip the next player', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 },
        { name: 'Carla', isBot: false, pos: 0, money: 1500 }
      ],
      turnIndex: 0,
      phase: 'POST_ROLL'
    });

    h.app.endTurn();
    h.app.endTurn();
    // Second call must be ignored because Beto is in PRE_ROLL, not POST_ROLL
    expect(h.turnIndex).toBe(1);
  });

  test('Corrupt localStorage saves (#6-4) do not crash continueSavedGame()', () => {
    h.startGame({ count: 2, startMoney: 1500 });

    // Empty players array
    h.storage.setItem(SAVE_KEY, JSON.stringify({
      version: 1,
      savedAt: Date.now(),
      theme: 'day',
      state: { players: [], props: {}, turnIndex: 0, turnNumber: 1, phase: 'PRE_ROLL' }
    }));
    expect(() => h.app.continueSavedGame()).not.toThrow();

    // Missing props object
    h.storage.setItem(SAVE_KEY, JSON.stringify({
      version: 1,
      savedAt: Date.now(),
      theme: 'day',
      state: {
        players: [
          { id: 0, name: 'A', isBot: false, money: 1500, pos: 0, inJail: false, jailTurns: 0, jailCards: 0, bankrupt: false, color: '#e11d48', hex: 0xe11d48, tokenId: 'tophat' },
          { id: 1, name: 'B', isBot: false, money: 1500, pos: 0, inJail: false, jailTurns: 0, jailCards: 0, bankrupt: false, color: '#2563eb', hex: 0x2563eb, tokenId: 'dog' }
        ],
        turnIndex: 0,
        turnNumber: 1,
        phase: 'PRE_ROLL',
        dice: [1, 2],
        log: []
      }
    }));
    expect(() => h.app.continueSavedGame()).not.toThrow();
  });

  test('continueSavedGame restores 3D dice via setDieImmediate(0, d1) & setDieImmediate(1, d2) without throwing', () => {
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 0, money: 1500 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ],
      dice: [5, 2],
      options: { autosave: true }
    });
    expect(h.scene.calls.setDieImmediate).toBe(2);
    expect(h.scene.lastDice).toEqual([5, 2]);
  });

  test('collectEach does not deadlock if active player bankrupts from inherited 10% mortgage fee', () => {
    h.loadScenario({
      players: [
        { name: 'ActiveBot', isBot: true, pos: 0, money: 0 },
        { name: 'MortgagedBot', isBot: true, pos: 0, money: 0 },
        { name: 'Human2', isBot: false, pos: 0, money: 1500 },
        { name: 'Human3', isBot: false, pos: 0, money: 1500 }
      ],
      props: {
        34: { owner: 1, mortgaged: true }, // 10% fee = 16
        37: { owner: 1, mortgaged: true }, // 10% fee = 18
        39: { owner: 1, mortgaged: true }  // 10% fee = 20 (total 54 > 0)
      },
      turnIndex: 0,
      phase: 'PRE_ROLL',
      chestDeck: [{ text: 'Cumpleaños', action: 'collectEach', amount: 30 }],
      options: { auctions: false, autosave: true }
    });

    // ActiveBot rolls 1+1=2 (Caja Nazarena) -> draws collectEach -> MortgagedBot bankrupts to ActiveBot
    // -> ActiveBot cannot pay 10% mortgage transfer fee -> ActiveBot bankrupts to Bank -> turn MUST advance to Human2!
    h.rng.queueDice([1, 1]);
    h.clock.flush();

    expect(h.players[1].bankrupt).toBe(true);
    expect(h.players[0].bankrupt).toBe(true);
    expect(h.turnIndex).toBe(2);
    expect(h.players[h.turnIndex].bankrupt).toBe(false);
    expect(h.isVisible('btn-roll')).toBe(true);
    assertGameInvariants(h);
  });

  test('Human with Hotels in DEBT when Bank has <4 houses left can liquidate group buildings and pay debt', () => {
    // 32/32 Bank houses occupied by Beto (8 streets x 4 houses = 32 -> housesLeft === 0)
    h.loadScenario({
      players: [
        { name: 'Ana', isBot: false, pos: 1, money: 0 },
        { name: 'Beto', isBot: false, pos: 0, money: 1500 }
      ],
      props: {
        // Ana owns brown monopoly with 2 Hotels (houseCost 50; 10 building levels -> 50% liquidation = 10 * 25 = 250)
        1: { owner: 0, houses: 5 },
        3: { owner: 0, houses: 5 },
        // Beto occupies all 32 Bank houses
        6: { owner: 1, houses: 4 },
        8: { owner: 1, houses: 4 },
        9: { owner: 1, houses: 4 },
        11: { owner: 1, houses: 4 },
        13: { owner: 1, houses: 4 },
        14: { owner: 1, houses: 4 },
        37: { owner: 1, houses: 4 },
        39: { owner: 1, houses: 4 }
      }
    });

    // Ana rolls 1+2 -> lands on tile 4 (IBI Tax 200) -> DEBT
    h.rollHuman(1, 2);
    expect(h.isVisible('debt-bar')).toBe(true);

    // Selling hotel with 0 Bank houses left must liquidate brown group buildings down to 0 at 50%
    h.app.sellHouse(1);
    expect(h.props[1].houses).toBe(0);
    expect(h.props[3].houses).toBe(0);
    expect(h.players[0].money).toBe(250);
    assertGameInvariants(h);

    // Now Ana pays the 200 debt and exits DEBT cleanly
    h.app.retryPayDebt();
    expect(h.players[0].money).toBe(50);
    expect(h.isVisible('debt-bar')).toBe(false);
    expect(h.isVisible('btn-end-turn')).toBe(true);
    assertGameInvariants(h);
  });
});
