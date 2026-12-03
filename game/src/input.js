// Keyboard and mouse input: click a tile to select its position, type or tap
// a replacement letter, ENTER / FORGE button to forge, BACKSPACE to clear,
// SHIFT+P to pause, ENTER to start or play again.
import { W, H } from './config.js';
import { startRun, attemptStep, currentWord } from './forge.js';
import { sfx } from './audio.js';

export function bindInput(canvas, g) {
  function toGame(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
  }
  canvas.addEventListener('pointerdown', (e) => {
    const { x, y } = toGame(e);
    if (g.phase !== 'play') return;
    const cur = currentWord(g);
    const size = 92, gap = 12;
    const totalW = cur.length * (size + gap) - gap;
    const x0 = 476 + (752 - totalW) / 2;
    for (let k = 0; k < cur.length; k++) {
      const tx = x0 + k * (size + gap);
      if (x >= tx && x <= tx + size && y >= 196 && y <= 196 + size) { g.selected = k; g.pending = null; return; }
    }
    // A-Z strip
    const aw = 26, ag = 4;
    for (let c = 0; c < 26; c++) {
      const tx = 476 + c * (aw + ag);
      if (x >= tx && x <= tx + aw && y >= 512 && y <= 546) { g.pending = String.fromCharCode(65 + c); return; }
    }
    // FORGE button
    if (x >= 1030 && x <= 1220 && y >= 556 && y <= 600 && g.pending) {
      attemptStep(g, g.pending); sfx.forge(); return;
    }
    // target/current tiles of the A-Z strip for target word rows are inert
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (g.phase === 'title' || g.phase === 'over') { startRun(g); sfx.solve(); e.preventDefault(); return; }
      if (g.phase === 'play' && g.pending) { attemptStep(g, g.pending); sfx.forge(); }
      e.preventDefault(); return;
    }
    if (g.phase !== 'play') return;
    if (e.shiftKey && (e.key === 'P' || e.key === 'p')) { g.paused = !g.paused; e.preventDefault(); return; }
    if (g.paused) return;
    if (e.key === 'Backspace') { g.pending = null; e.preventDefault(); return; }
    if (e.key === 'ArrowLeft') { g.selected = Math.max(0, g.selected - 1); return; }
    if (e.key === 'ArrowRight') { g.selected = Math.min(currentWord(g).length - 1, g.selected + 1); return; }
    if (/^[a-zA-Z]$/.test(e.key)) { g.pending = e.key.toUpperCase(); }
  });
}
