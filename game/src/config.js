// The Letter Crucible — shared constants: stage size, the ice-steel palette,
// round timing and the EMBER TRAIL limit that gives this forge its name.
export const W = 1280;
export const H = 720;
export const ROUND_SECONDS = 75;
export const EMBER_STEPS = 7; // the oldest chain word gutters out after 7 steps
export const SOLVE_BONUS = 100;
export const BONUS_PER_SECOND = 5;
export const BAD_STEP_PENALTY = 3;

export const PALETTE = {
  bgDeep: '#0d1622',
  bgPanel: '#16222f',
  bgPanelSoft: '#1b2a3a',
  steel: '#7f9bb3',
  steelDark: '#43586b',
  ice: '#bfe3f2',
  iceBright: '#eaf7ff',
  silver: '#c9d4dd',
  silverDim: '#8fa1b0',
  ember: '#ffb347',
  emberHot: '#ff7a2f',
  emberDead: '#3a3f45',
  good: '#8fe3b0',
  bad: '#ff8f8f',
  warn: '#ffd97a',
};

export function letterValue(ch) {
  return ch.charCodeAt(0) - 64; // A=1 .. Z=26, tile points
}
