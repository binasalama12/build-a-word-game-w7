// Deterministic screenshot staging (?shot=howto|play|rush|over&seed=37).
// Every scene is built with the game's own rules: steps are forged through
// attemptStep along a BFS shortest path, scores are the real step scores.
import { createGame, startRun, attemptStep } from './forge.js';
import { bfsPath, PAIRS, parOf } from './puzzles.js';
import { mulberry32 } from './random.js';

function setPuzzle(g, start, target) {
  g.pair = PAIRS.find((p) => p.start === start && p.target === target);
  g.par = parOf(g.pair);
  g.chain = [g.pair.start];
  g.changedAt = [-1];
  g.selected = 0;
  g.pending = null;
}

function forgeAlong(g, count) {
  for (let n = 0; n < count; n++) {
    const path = bfsPath(g.chain[g.chain.length - 1], g.pair.target);
    if (!path || path.length < 2) return;
    const next = path[1];
    const cur = g.chain[g.chain.length - 1];
    let idx = 0;
    for (let i = 0; i < cur.length; i++) if (cur[i] !== next[i]) idx = i;
    g.selected = idx;
    attemptStep(g, next[idx]);
    if (g.chain.length === 1) return; // puzzle solved or burnt; stop staging steps
  }
}

export function stageScene(name, seed) {
  const g = createGame(mulberry32(seed));
  if (name === 'howto') return g; // title screen with the full HOW TO PLAY panel
  startRun(g);
  if (name === 'play') {
    // stage the PEAK -> PINE crossing and forge 3 real steps along its path
    setPuzzle(g, 'PEAK', 'PINE');
    forgeAlong(g, 3);
    g.timeLeft = 61;
    return g;
  }
  if (name === 'rush') {
    // two crossings fully forged, then the par-6 ROCK -> SNOW crossing walked
    // 5 steps deep: a 6-word chain, the oldest ember guttering, clock red
    forgeAlong(g, 99); // solve crossing 1
    forgeAlong(g, 99); // solve crossing 2
    setPuzzle(g, 'ROCK', 'SNOW');
    forgeAlong(g, 5);
    g.timeLeft = 9;
    return g;
  }
  if (name === 'over') {
    // play honestly until the score is comfortably past 1,000, then time out
    let guard = 0;
    while (g.score < 1050 && guard++ < 12) forgeAlong(g, 99);
    if (g.chain.length > g.bestChain.length) g.bestChain = g.chain.slice();
    g.timeLeft = 0;
    g.phase = 'over';
    return g;
  }
  return g;
}
