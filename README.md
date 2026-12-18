[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/IqbalRebel21/musecloe-cardgame-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/IqbalRebel21/musecloe-cardgame-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

# SIGILBOUND — Elemental Card Duels

A complete, original roguelike card battler in a single HTML file. Pick one of
**3 heroes**, fight up a ladder of **10 named duelists**, and draft your deck
into something broken before the Sigil Sovereign ends your run. Your HP carries
between duels, defeat ends the run, and every victory offers a card-or-relic
draft plus a shop visit.

## Content (counted from the data tables in `game/index.html`)

- **60 unique cards** — 12 Ember, 12 Tide, 12 Grove, 12 Storm, 12 Neutral;
  minions and spells with readable cost, Attack/Health and effect text
- **12 keywords** — Rush, Burn, Freeze, Taunt, Thorns, Pierce, Leech, Grow,
  Rebirth, Combo, Draw, Shield
- **10 opponents** with distinct decks, AI styles (aggro, control, burn, wall,
  combo, boss), taunts and escalating HP (34 → 88)
- **18 relics** that bend the rules (Phoenix Feather revival, Resonance draws,
  hero Thorns, cheaper shop, first-minion Rush…)
- **6 arenas**, each with its own palette, scenery and duel rule
- **3 heroes** with passives and element hero powers; **6 shop items**
- **Resonance combos**: play 2 cards of one element in a turn for a bonus
  (Ember burns, Tide draws + shields, Grove heals + grows, Storm refunds energy)

## How to play

Open `game/index.html` in desktop Chrome — fully offline, no network requests,
no assets (all art is procedural SVG, all sound is WebAudio oscillators).

- **Mouse**: click a card to play it, click a glowing minion then its target,
  click the enemy portrait to strike the hero.
- **Keyboard**: `1`–`7` play a card, `SPACE` end turn, `H` hero power,
  `F` attack face, `←`/`→` select attacker, `Esc` cancel.
- Energy refills and grows each turn; minions attack from the next turn
  (Rush attacks immediately); Taunt minions must be attacked first.
- Win a duel → **VICTORY** screen with a 3-card + relic draft and the Sigil
  Shop. Lose → **DEFEAT** screen with run stats and one-click retry.
  Beat all 10 duelists for the **SIGIL CHAMPION** ending.

## Screenshots

1. Title / hero select with the full 10-duelist ladder
2. Mid-ladder battle vs Zara Stormveil — both hands, both boards, statuses,
   Resonance, relics, duel log, HP/shield/energy
3. VICTORY draft + shop + next-duelist preview
4. DEFEAT screen with ladder progress and run statistics

## Build / dossier

`main.ts` (Node 22+) copies `game/` and `screenshots/` to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json` via the
vendored `buildDossier` helper under the bounty caps.

## License

MIT — see `LICENSE`.
