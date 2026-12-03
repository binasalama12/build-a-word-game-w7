// The Crucible's rules engine: round state, one-letter morph steps, scoring,
// and the EMBER TRAIL — the oldest chain word gutters out after 7 steps, so a
// puzzle not solved by then burns (no bonus) and the forge moves on.
import { ROUND_SECONDS, EMBER_STEPS, SOLVE_BONUS, BONUS_PER_SECOND, BAD_STEP_PENALTY, letterValue } from './config.js';
import { isWord } from './words.js';
import { parOf, orderForRun } from './puzzles.js';

export function createGame(rng) {
  return {
    phase: 'title', // title | play | over
    paused: false,
    score: 0,
    forged: 0,
    timeLeft: ROUND_SECONDS,
    order: orderForRun(rng),
    puzzleIndex: -1,
    pair: null,
    par: 0,
    chain: [],        // words forged this puzzle, chain[0] is START
    changedAt: [],    // letter index changed to reach each chain word (-1 for START)
    selected: 0,      // selected tile position in the current word
    pending: null,    // replacement letter chosen but not yet forged
    feedback: '',
    feedbackKind: 'info',
    bestChain: [],
    burnt: 0,
    rng,
  };
}

export function currentWord(g) {
  return g.chain[g.chain.length - 1];
}

export function stepsTaken(g) {
  return g.chain.length - 1;
}

// Ember brightness of chain word i: fresh words burn silver-blue bright; a
// word's ember fades as steps pile up behind it and dies at EMBER_STEPS.
export function emberLevel(g, i) {
  const age = stepsTaken(g) - i;
  if (age >= EMBER_STEPS) return 0;
  if (age >= EMBER_STEPS - 2) return 0.35;
  if (age >= EMBER_STEPS - 4) return 0.65;
  return 1;
}

export function nextPuzzle(g) {
  g.puzzleIndex++;
  if (g.puzzleIndex >= g.order.length) { // reshuffle a fresh crossing set
    g.order = orderForRun(g.rng);
    g.puzzleIndex = 0;
  }
  g.pair = g.order[g.puzzleIndex];
  g.par = parOf(g.pair);
  g.chain = [g.pair.start];
  g.changedAt = [-1];
  g.selected = 0;
  g.pending = null;
  g.feedback = `${g.pair.start} -> ${g.pair.target} — ${g.pair.note}. Change ONE letter.`;
  g.feedbackKind = 'info';
}

export function startRun(g) {
  g.score = 0; g.forged = 0; g.burnt = 0;
  g.timeLeft = ROUND_SECONDS;
  g.puzzleIndex = -1;
  g.bestChain = [];
  g.phase = 'play';
  g.paused = false;
  nextPuzzle(g);
}

function finishPuzzle(g, solvedWord) {
  const steps = stepsTaken(g);
  const timeBonus = Math.ceil(g.timeLeft) * BONUS_PER_SECOND;
  const gain = SOLVE_BONUS + timeBonus;
  g.score += gain;
  let verdict = 'CLEAN';
  if (steps < g.par) { verdict = 'FORGED ★'; g.forged++; }
  else if (steps === g.par) { g.forged++; verdict = 'FORGED ★ (clean, at par)'; }
  if (g.chain.length > g.bestChain.length) g.bestChain = g.chain.slice();
  const msg = `${solvedWord} in ${steps} steps (par ${g.par}) — ${verdict}! +${gain} incl. ${timeBonus} time bonus`;
  nextPuzzle(g);
  g.feedback = msg;
  g.feedbackKind = 'good';
}

function burnPuzzle(g) {
  g.burnt++;
  if (g.chain.length > g.bestChain.length) g.bestChain = g.chain.slice();
  const msg = `TRAIL DARK — ${g.pair.start} burnt at ${EMBER_STEPS} steps, no bonus. Next crossing.`;
  nextPuzzle(g);
  g.feedback = msg;
  g.feedbackKind = 'bad';
}

// Try to forge one step: replace the selected letter with `letter`.
export function attemptStep(g, letter) {
  if (g.phase !== 'play' || g.paused || !letter) return;
  const cur = currentWord(g);
  const cand = cur.slice(0, g.selected) + letter + cur.slice(g.selected + 1);
  if (cand === cur) { g.feedback = 'Pick a different letter — that changes nothing.'; g.feedbackKind = 'bad'; return; }
  if (!isWord(cand)) {
    g.timeLeft = Math.max(0, g.timeLeft - BAD_STEP_PENALTY);
    g.feedback = `${cand} is not a word here — -${BAD_STEP_PENALTY}s. Change exactly ONE letter to a real word.`;
    g.feedbackKind = 'bad';
    return;
  }
  const idx = stepsTaken(g);
  const gain = letterValue(letter) * (4 + idx);
  g.score += gain;
  g.chain.push(cand);
  g.changedAt.push(g.selected);
  g.pending = null;
  g.feedback = `+${gain} · ${cur[g.selected]}→${letter} — ${cur} becomes ${cand}`;
  g.feedbackKind = 'good';
  if (cand === g.pair.target) { finishPuzzle(g); return; }
  if (stepsTaken(g) >= EMBER_STEPS) burnPuzzle(g);
}

export function tick(g, dt) {
  if (g.phase !== 'play' || g.paused) return;
  g.timeLeft -= dt;
  if (g.timeLeft <= 0) {
    g.timeLeft = 0;
    g.phase = 'over';
    if (g.chain.length > g.bestChain.length) g.bestChain = g.chain.slice();
  }
}
