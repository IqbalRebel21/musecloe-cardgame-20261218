[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/IqbalRebel21/musecloe-cardgame-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/IqbalRebel21/musecloe-cardgame-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

# SIGILBOUND — Elemental Card Duels

A complete, original card-duelling roguelite in **one static HTML file**
(`game/index.html`, ~81 KB, no network, no assets — all art is procedural
SVG/CSS and all sound is WebAudio). Open it in a desktop browser and play.

Climb a **10-duelist ladder**: summon elemental minions, chain **Resonance**
combos by playing same-faction cards in a row, draft a card and shop after
every victory, collect relics, and dethrone **AURELION, Champion of Sigils**.

## Content (counted from the data tables in the source)

| Content | Count |
| --- | --- |
| Unique cards | **60** (12 each: Ember, Tide, Grove, Storm, Neutral; 9 spells, 5 legendaries) |
| Keywords | **12** — Rush, Taunt, Shield, Lifesteal, Venom, Thorns, Frenzy, Pierce, Ward, Resonance, Battlecry, Deathrattle |
| Duelists (ladder) | **10**, each with own portrait, quote, faction deck and AI aggression |
| Relics | **18**, all with real implemented effects |
| Arenas | **6**, each a layered scene with its own rule (e.g. "Healing is doubled") |
| Heroes | **3**, each with a distinct deck, HP pool and hero power |

Every card has distinct procedural art (20 silhouette templates × rotating
accessories × faction palettes over a layered scene), and every hero/duelist
has a distinct portrait (hair, accessory, skin, cloak, faction emblem).

## How to play

1. Pick a hero on the title screen, then **Begin the Climb**.
2. Each turn your Energy refills and grows (1 → 10). Click a card in hand
   (or press **1–7**) to summon a minion or cast a spell.
3. Minions attack from the next turn unless they have **Rush**. Click a
   green-outlined minion, then click an enemy minion or the enemy hero
   (**F** = attack face). **Taunt** minions must be attacked first.
4. Chain same-faction cards to build a **Resonance** chain — Resonance
   minions enter with +2/+2 (or +3/+3 with the Resonance Bell relic).
5. Hero power: **H** or the button. End turn: **SPACE**. Cancel: **Esc**.
6. Win a duel → rest-heal, **draft 1 of 3 cards** into your deck, and spend
   gold in the shop (heal / relic / +max HP forge). Lose → run summary and
   retry. Beat all 10 duelists → Champion of Sigils screen.
7. HP carries between duels, so trading efficiently matters; the enemy AI
   plays its biggest affordable cards, uses its power, respects Taunt and
   trades when it is profitable.

## Screenshots

Deterministic states via `game/index.html?shot=title|battle|victory|defeat`:

- `screenshots/1-title.jpg` — title, hero select, content counts, legendary fan
- `screenshots/2-battle.jpg` — duel 7 mid-game: 4v4 board, hand, HP totals
  (38/60 vs 47/66), score/gold, relics with labels, duel log, Resonance chain
- `screenshots/3-victory.jpg` — victory rewards, draft choice, shop
- `screenshots/4-defeat.jpg` — defeat summary, relics carried, retry

## Tech notes

- Single file, offline, keyboard + mouse, 1280×720 stage that scales to fit.
- Verified headlessly: JS syntax, data-table counts, and full-ladder
  simulations for all 3 heroes across multiple seeds (balance tuned so a
  simple aggro bot usually falls mid-ladder and only sometimes champions).
