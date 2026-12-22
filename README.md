[![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Ohhei/makefun-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Ohhei/makefun-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

Bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

# The Clockmaker's Last Room

A complete, original, one-room escape game for the make.fun bounty
**"Make the best escape room game"** (ends 2026-12-22 16:00 UTC / 24:00 Beijing).
Total prize pool $100 USDC, top 50 places paid (1st $20 … 15th–50th $1).

## Play

Open `game/index.html` in any desktop browser. Fully offline, no network
requests, no build step. Mouse + keyboard (Esc closes dialogs, digits/Enter
work on the keypad).

## The room (single frame, three locks)

You wake in a clockmaker's room at night. Everything is visible at once:

1. **Keypad drawer** — the grandfather clock is stopped at **7:25**, a clue
   hidden in plain sight. Code `725` → screwdriver.
2. **Vent + clock mechanism** — unscrew the vent, recover the hidden brass
   gear, refit it so the clock ticks again (this mechanically enables the safe).
3. **Dial safe** — three brass dials: **3** stars in the painting, **4** red
   book spines, **1** moon → `341` → exit key → door.

Features: inventory bar with select-and-use items, lock counter, timer,
contextual hint system, WebAudio sound effects (mutable), restart, win screen
with time/hints used, keyboard-accessible hotspots.

## Layout (per bounty deliverables)

- `game/index.html` — the whole game as one static file
- `main.ts` — Node 22 entry that verifies/prints the game files
- `vendor/makefun-game.ts` — **must be copied unchanged from the make.fun kit
  before submitting** (not included here; see below)
- `screenshots/` — 3–4 real renders of the game (see `screenshots/README.md`)
- `LICENSE` — MIT

## Still needed before submitting (owner actions)

1. A make.fun account + Solana wallet for USDC payout (registration not done).
2. A public GitHub repository (created after the bounty opened) under your
   account, or a source bundle — plus the AI session transcripts that built it.
3. Copy `vendor/makefun-game.ts` from the official kit unchanged.
4. Screenshots done: screenshots/01-room.png .. 04-win.png (real headless-Chrome renders).
5. Submit before **2026-12-22 24:00 Beijing time**; last submission counts.
