# Night Shift at the Observatory

A single-room point-and-click escape adventure set inside a domed observatory at midnight. Everything is self-contained in a single HTML file (`index.html`) using inline CSS, inline JavaScript, and inline SVG graphics with no external assets or network requests.

## How to Run

### Option 1: Open Directly in a Browser
Open `index.html` directly in any modern web browser (works over `file://` with no build step or server required).

### Option 2: Run with Node.js 22
Start the built-in HTTP server:

```sh
node main.ts
```

Then open `http://127.0.0.1:3000/` in your browser (override the port with `PORT`).

- `GET /` serves `index.html`
- `GET /healthz` returns `{ "ok": true }`
- Any other path returns a `404` JSON response

If `MAKEFUN_OUTPUT_DIR` is set, `node main.ts` writes `index.html` to that directory with mode `0644`, prints `wrote index.html`, and exits immediately without starting a server.

## Win Condition

Unlock and escape through the observatory exit door:
1. Search the room to find a key hidden under the rug.
2. Unlock the supply cabinet to collect the battery (and lens cap).
3. Power the telescope's clock drive with the battery to reveal tonight's target.
4. Read the target's coordinates on the wall chart and steer the telescope with its aiming arrows.
5. Once aligned, the dome shutter opens and starlight illuminates the door panel—enter the four-symbol code projected by the stars to unlock the door and win.

## Controls

- **Left-click** hotspots in the scene to examine them, pick up items, or open controls.
- **Click an inventory item** in the bottom bar to select it, then click a room object to use it.
- **Click the telescope arrows** to adjust Azimuth (`AZ`) and Altitude (`ALT`).
- **Click or type** the four celestial symbols on the door panel (`1`–`4` or `C`, `S`, `O`, `D`; `Backspace`/`Delete` to undo).
- **Keyboard shortcuts:**
  - `Esc` — Clear the selected inventory item and close any open panel.
  - `H` — Show a plain-language hint for the next step.
  - `R` — Restart the game.

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/TejashPrakash/night-shift-observatory/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/TejashPrakash/night-shift-observatory/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
