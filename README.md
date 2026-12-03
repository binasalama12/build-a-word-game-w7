[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live rank](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w7/rank.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live reward](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w7/reward.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# The Letter Crucible

**The Letter Crucible** is a One-Letter Forge word game set in ice-blue steel
and silver. Each puzzle is a winter & mountain crossing: morph the START word
into the TARGET word by changing exactly **one letter per step**, and every
step must land on a real word in the Crucible's own store (1,053 four-letter
and 431 five-letter words, every puzzle pair BFS-verified at par 3–6).

A step scores the new letter's tile value (A=1 … Z=26) × (4 + step number);
reaching the target pays +100 plus +5 per second left, and finishing at or
under par earns a FORGED ★. A bad step costs −3 seconds. The round lasts 75
seconds — and the **EMBER TRAIL** is always burning down: chain words fade as
steps pile up, the oldest word gutters out after **7 steps**, and a puzzle
still unsolved then burns for no bonus while the forge moves on.

## How to play

- Click a tile of the current word to choose its position.
- Type a replacement letter, or tap one on the on-screen A–Z strip.
- Press **ENTER** or click **FORGE** to forge the step; **BACKSPACE** clears
  the pending letter; **SHIFT+P** pauses.
- Watch the ember trail on the left: solve before the oldest word goes dark.

## Run it

Serve `game/` with any static server (or `node serve.ts`) and open
`index.html` in desktop Chrome. No build step, no network, no libraries.
`node main.ts` with `MAKEFUN_OUTPUT_DIR` set writes the hand-in dossier.
