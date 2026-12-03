// Puzzle pairs for The Letter Crucible: winter & mountain crossings, each
// BFS-verified against this game's own word store at par 3-6 during authoring
// (14/14 passed). Par and a shortest path are recomputed here by BFS so the
// HUD's par is always honest and screenshot staging can walk a real solution.
import { wordSetFor } from './words.js';

export const PAIRS = [
  { start: 'COLD', target: 'COAL', note: 'cold seam to coal seam' },
  { start: 'COLD', target: 'WARM', note: 'out of the cold, into the warm hut' },
  { start: 'WIND', target: 'COLD', note: 'the wind turns cold' },
  { start: 'PEAK', target: 'PINE', note: 'down from the peak to the pines' },
  { start: 'ROCK', target: 'SNOW', note: 'bare rock under fresh snow' },
  { start: 'MIST', target: 'SNOW', note: 'mist thickens into snow' },
  { start: 'COLD', target: 'HAIL', note: 'cold air, falling hail' },
  { start: 'SNOW', target: 'STAR', note: 'snowfield under a winter star' },
  { start: 'MIST', target: 'WIND', note: 'mist torn by wind' },
  { start: 'SLOPE', target: 'STORM', note: 'a storm rolls over the slope' },
  { start: 'LODGE', target: 'RIDGE', note: 'from the lodge up to the ridge' },
  { start: 'STORM', target: 'WHITE', note: 'the storm whites everything out' },
  { start: 'PINES', target: 'WINDY', note: 'pines in a windy pass' },
  { start: 'STONE', target: 'WHITE', note: 'grey stone, white summit' },
];

export function bfsPath(start, target) {
  const set = wordSetFor(start.length);
  if (!set.has(start) || !set.has(target)) return null;
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length) {
    const w = queue.shift();
    if (w === target) break;
    for (let i = 0; i < w.length; i++) {
      for (let c = 65; c <= 90; c++) {
        const ch = String.fromCharCode(c);
        if (ch === w[i]) continue;
        const n = w.slice(0, i) + ch + w.slice(i + 1);
        if (set.has(n) && !prev.has(n)) { prev.set(n, w); queue.push(n); }
      }
    }
  }
  if (!prev.has(target)) return null;
  const path = [];
  for (let w = target; w; w = prev.get(w)) path.unshift(w);
  return path;
}

export function parOf(pair) {
  const p = bfsPath(pair.start, pair.target);
  return p ? p.length - 1 : 0;
}

// Puzzle order for a run: the two gentlest 4-letter crossings first, then a
// seeded shuffle of the rest, with 5-letter crossings mixed in as it deepens.
export function orderForRun(rng) {
  const four = PAIRS.filter((p) => p.start.length === 4);
  const five = PAIRS.filter((p) => p.start.length === 5);
  const restFour = four.slice(2);
  for (let i = restFour.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [restFour[i], restFour[j]] = [restFour[j], restFour[i]]; }
  for (let i = five.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [five[i], five[j]] = [five[j], five[i]]; }
  const order = [four[0], four[1]];
  let fi = 0;
  restFour.forEach((p, i) => { order.push(p); if (i % 2 === 1 && fi < five.length) order.push(five[fi++]); });
  while (fi < five.length) order.push(five[fi++]);
  return order;
}
