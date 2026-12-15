# best-spot-the-difference-game-20261215-0400
SPDX-License-Identifier: MIT

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rudhay863/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rudhay863/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight** — a spot-the-difference game across three hand-drawn postcards.
Each picture has a twin with small lies tucked inside it: a gull that flew
off, a clock telling another time, an owl that closed its eyes. Find every
difference before the light runs out.

![Twinlight mid-hunt at the harbour, three differences ringed and five left to find](screenshots/1-cover.jpg)

## The postcards

1. **Dusk at Gullwing Harbour** — 8 differences, 2:30 on the clock. Boats,
   a lighthouse, a pier sign, and a cat who may or may not be there.
2. **Morning on Mabel's Street** — 9 differences, 2:50. A bakery window,
   bunting, a bicycle with flowers, and a cat in a bow.
3. **The Observatory Garden** — 10 differences, 3:10. A flipped moon, a
   ringed planet, toadstools, fireflies, and a very sleepy owl.

Every scene is drawn in code on a canvas — no image assets, no network,
no libraries. Both panels render from one scene function, so the twins
can only ever differ where the difference list says they do.

![The bakery street, six differences still hiding](screenshots/2-bakery.jpg)
![A hint narrowing the search in the observatory garden](screenshots/3-observatory-hint.jpg)
![Postcard complete, three stars](screenshots/4-complete.jpg)

## How to play

- Click either picture to mark a difference — the ring appears on both.
- Hover to inspect a spot through the magnifier loupe (`Z` toggles it).
- A miss costs 5 seconds and breaks your streak. Streaks pay bonus points.
- `Hint` (or `H`) dashes a quarter of the picture; press again to narrow
  the same difference to a smaller box. Three hints per postcard.
- The timer bar drains and turns coral under 30 seconds. Run out and the
  ones that got away are revealed in teal.
- Keyboard: arrows move the crosshair, `Tab` switches picture, `Enter`
  marks, `P` pauses, `R` restarts, `1`/`2`/`3` jump between postcards,
  `M` mutes the generated WebAudio chimes.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` through any static file server. Screenshot
states live at `?shot=cover`, `?shot=bakery`, `?shot=hint`,
`?shot=complete` and `?shot=title`.

## Layout

- `game/src/scene-harbour.js`, `scene-bakery.js`, `scene-observatory.js` —
  one postcard each, with its difference list as data.
- `game/src/draw-helpers.js` — shared canvas primitives (cats, lanterns,
  bunting, deterministic decoration so the twins match).
- `game/src/differences.js` — the scene registry and hit-testing rules.
- `game/src/hud.js` — masthead, the big counter, timer bar, markers, overlays.
- `game/src/main.js` — game state, scoring, hints, the loop, the loupe.
- `game/src/audio.js`, `game/src/input.js` — generated sound, pointer/keys.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xk7vph3j&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
