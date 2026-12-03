// Boot for The Letter Crucible: canvas setup, the fixed-step 60 Hz loop, and
// ?shot= staging. With no query the game opens on its title screen.
import { W, H } from './config.js';
import { createGame, tick } from './forge.js';
import { draw } from './render.js';
import { bindInput } from './input.js';
import { stageScene } from './shots.js';
import { mulberry32 } from './random.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
canvas.width = W; canvas.height = H;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '37') || 37;

let game;
if (shot) {
  game = stageScene(shot, seed);
} else {
  game = createGame(mulberry32((Math.random() * 1e9) | 0));
}
bindInput(canvas, game);

let last = performance.now();
let acc = 0;
const STEP = 1000 / 60;
function frame(now) {
  acc += Math.min(250, now - last);
  last = now;
  while (acc >= STEP) {
    if (!shot) tick(game, STEP / 1000); // staged scenes hold their clock still
    acc -= STEP;
  }
  draw(ctx, game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
