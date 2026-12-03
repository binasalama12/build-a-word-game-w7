// Canvas rendering for The Letter Crucible: ice-blue steel panels, silver
// letter tiles, and an ember trail whose oldest words visibly gutter out.
import { W, H, PALETTE as P, ROUND_SECONDS, EMBER_STEPS, letterValue } from './config.js';
import { currentWord, stepsTaken, emberLevel } from './forge.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function text(ctx, s, x, y, size, color, align = 'left', bold = true) {
  ctx.fillStyle = color;
  ctx.font = `${bold ? '700' : '400'} ${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function bg(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#12202f'); grad.addColorStop(0.55, P.bgDeep); grad.addColorStop(1, '#0a121c');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  // distant ridge silhouettes
  ctx.fillStyle = '#16283a';
  ctx.beginPath(); ctx.moveTo(0, 620);
  const peaks = [[0,620],[120,470],[230,560],[360,420],[500,560],[640,450],[770,570],[900,430],[1030,555],[1150,470],[1280,560],[1280,720],[0,720]];
  for (const [x,y] of peaks) ctx.lineTo(x,y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(234,247,255,0.85)';
  for (const [x,y,s] of [[360,420,16],[900,430,14],[120,470,12],[640,450,11],[1150,470,10]]) {
    ctx.beginPath(); ctx.moveTo(x-s,y); ctx.lineTo(x,y-s*0.55); ctx.lineTo(x+s,y); ctx.closePath(); ctx.fill();
  }
}
function tile(ctx, x, y, size, ch, opts = {}) {
  const { lit = 1, changed = false, selected = false, target = false } = opts;
  ctx.save();
  ctx.globalAlpha = 0.25 + 0.75 * lit;
  rr(ctx, x, y, size, size, 9);
  const g = ctx.createLinearGradient(x, y, x, y + size);
  if (target) { g.addColorStop(0, '#dcebf5'); g.addColorStop(1, '#93aec2'); }
  else if (changed) { g.addColorStop(0, '#ffe1ae'); g.addColorStop(1, '#e08b3a'); }
  else { g.addColorStop(0, '#e8eef3'); g.addColorStop(1, '#9db2c2'); }
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = selected ? 4 : 2;
  ctx.strokeStyle = selected ? P.emberHot : (lit < 0.5 ? P.emberDead : P.steelDark);
  ctx.stroke();
  ctx.fillStyle = lit < 0.5 ? '#5a6672' : '#16222f';
  ctx.font = `800 ${Math.round(size * 0.52)}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(ch, x + size / 2, y + size / 2 - 2);
  ctx.font = `700 ${Math.round(size * 0.24)}px system-ui, sans-serif`;
  ctx.fillStyle = lit < 0.5 ? '#6b7681' : '#43586b';
  ctx.fillText(String(letterValue(ch)), x + size - 9, y + size - 9);
  ctx.restore();
  if (lit < 1 && lit > 0) { // guttering ember glow under fading tiles
    ctx.save(); ctx.globalAlpha = (1 - lit) * 0.5;
    ctx.fillStyle = P.emberDead; rr(ctx, x, y + size - 7, size, 5, 2); ctx.fill(); ctx.restore();
  }
}
function hud(ctx, g) {
  rr(ctx, 24, 18, W - 48, 58, 12); ctx.fillStyle = P.bgPanel; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = P.steel; ctx.stroke();
  text(ctx, `SCORE ${g.score}`, 48, 48, 26, P.iceBright);
  text(ctx, `FORGED ${g.forged} ★`, 330, 48, 26, P.ice);
  text(ctx, `BURNT ${g.burnt}`, 560, 48, 26, P.silverDim);
  const secs = Math.ceil(g.timeLeft);
  text(ctx, `TIME ${secs}s`, 1210, 48, 26, secs <= 10 ? '#ff6b6b' : P.iceBright, 'right');
  const bw = 210;
  rr(ctx, 800, 34, bw, 26, 8); ctx.fillStyle = '#0a141f'; ctx.fill();
  const frac = Math.max(0, g.timeLeft / ROUND_SECONDS);
  rr(ctx, 802, 36, (bw - 4) * frac, 22, 7);
  ctx.fillStyle = secs <= 10 ? '#d93636' : P.steel; ctx.fill();
}
function chainPanel(ctx, g) {
  rr(ctx, 24, 92, 400, 604, 14); ctx.fillStyle = P.bgPanel; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = P.steel; ctx.stroke();
  text(ctx, 'EMBER TRAIL', 48, 122, 24, P.ember);
  text(ctx, `oldest word dies at ${EMBER_STEPS} steps`, 48, 150, 16, P.silverDim, 'left', false);
  const size = 44, gap = 8;
  const startY = 178;
  g.chain.forEach((word, i) => {
    const y = startY + i * (size + 17);
    if (i > 0) { text(ctx, '↓', 62, y - 12, 16, P.steel); }
    const lit = emberLevel(g, i);
    for (let k = 0; k < word.length; k++) {
      tile(ctx, 92 + k * (size + gap), y, size, word[k], { lit, changed: g.changedAt[i] === k });
    }
    const labelX = 92 + word.length * (size + gap) + 4;
    if (lit === 0) text(ctx, '✕ dark', labelX, y + size / 2, 14, '#ff8f8f');
    else if (lit <= 0.35) text(ctx, 'guttering…', labelX, y + size / 2, 14, P.warn);
  });
  if (!g.chain.length) text(ctx, '—', 48, 200, 20, P.silverDim);
}
function playPanel(ctx, g) {
  const cur = currentWord(g);
  rr(ctx, 448, 92, 808, 604, 14); ctx.fillStyle = P.bgPanel; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = P.steel; ctx.stroke();
  text(ctx, `${g.pair.note}`, 476, 124, 19, P.silver, 'left', false);
  text(ctx, `TARGET — par ${g.par} steps · step ${stepsTaken(g) + 1} of ember ${EMBER_STEPS}`, 476, 154, 19, P.warn);
  const size = 92, gap = 12;
  const totalW = cur.length * (size + gap) - gap;
  let x = 476 + (752 - totalW) / 2;
  for (let k = 0; k < cur.length; k++) {
    const shown = (g.selected === k && g.pending) ? g.pending : cur[k];
    tile(ctx, x + k * (size + gap), 196, size, shown, { selected: g.selected === k, changed: g.selected === k && !!g.pending });
  }
  text(ctx, '→', 852, 356, 44, P.ice, 'center');
  const t = g.pair.target;
  const tw = t.length * (size + gap) - gap;
  x = 476 + (752 - tw) / 2;
  for (let k = 0; k < t.length; k++) tile(ctx, x + k * (size + gap), 386, size, t[k], { target: true });
  // A-Z strip
  const aw = 26, ag = 4;
  let ax = 476;
  for (let c = 0; c < 26; c++) {
    const ch = String.fromCharCode(65 + c);
    rr(ctx, ax + c * (aw + ag), 512, aw, 34, 6);
    ctx.fillStyle = g.pending === ch ? P.emberHot : P.bgPanelSoft; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = P.steelDark; ctx.stroke();
    text(ctx, ch, ax + c * (aw + ag) + aw / 2, 530, 17, g.pending === ch ? '#fff' : P.ice, 'center');
  }
  text(ctx, 'Click a tile, type or tap a letter, ENTER / FORGE to forge the step', 476, 568, 17, P.silverDim, 'left', false);
  rr(ctx, 1030, 556, 190, 44, 10); ctx.fillStyle = P.ember; ctx.fill();
  text(ctx, 'FORGE ⏎', 1125, 579, 22, '#231303', 'center');
  // feedback box
  rr(ctx, 476, 616, 752, 56, 10);
  ctx.fillStyle = g.feedbackKind === 'bad' ? '#3d1d22' : g.feedbackKind === 'good' ? '#173527' : '#101c29';
  ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = P.steelDark; ctx.stroke();
  const col = g.feedbackKind === 'bad' ? P.bad : g.feedbackKind === 'good' ? P.good : P.ice;
  text(ctx, g.feedback, 492, 645, 18, col, 'left', false);
}
function titleScreen(ctx, g) {
  bg(ctx);
  rr(ctx, 190, 60, 900, 600, 20); ctx.fillStyle = 'rgba(22,34,47,0.96)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = P.steel; ctx.stroke();
  text(ctx, 'THE LETTER CRUCIBLE', 640, 128, 58, P.iceBright, 'center');
  text(ctx, 'One-Letter Forge · ice-blue steel & silver', 640, 172, 24, P.ice, 'center');
  text(ctx, 'EMBER TRAIL: the oldest chain word gutters out after 7 steps —', 640, 214, 22, P.ember, 'center');
  text(ctx, 'finish the crossing before it goes dark, or the puzzle burns.', 640, 244, 22, P.ember, 'center');
  const lines = [
    'HOW TO PLAY',
    'Morph the START word into the TARGET word, changing exactly ONE letter per step.',
    'Every step must land on a real word in the Crucible store. Par shows the shortest route.',
    'Score: new letter value (A=1 … Z=26) × (4 + step number). Reach TARGET: +100 + 5 × seconds left.',
    'At par or under par you earn a FORGED ★. A bad step costs −3 seconds. Round: 75 seconds.',
    'EMBER TRAIL: chain words fade as steps pile up; the oldest dies at step 7 — an unsolved',
    'puzzle then burns for no bonus and the forge moves to the next crossing.',
    'Controls: click a tile to choose it, type a letter (or tap the A–Z strip), ENTER or FORGE',
    'to forge the step, BACKSPACE to clear, SHIFT+P to pause. Winter & mountain crossings await.',
  ];
  lines.forEach((s, i) => text(ctx, s, 640, 292 + i * 34, i === 0 ? 26 : 19, i === 0 ? P.iceBright : P.silver, 'center', i === 0));
  rr(ctx, 440, 606, 400, 40, 10); ctx.fillStyle = P.ember; ctx.fill();
  text(ctx, 'ENTER — START FORGING', 640, 627, 22, '#231303', 'center');
}
function overScreen(ctx, g) {
  bg(ctx);
  rr(ctx, 240, 90, 800, 540, 20); ctx.fillStyle = 'rgba(22,34,47,0.97)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = P.steel; ctx.stroke();
  text(ctx, 'TIME! THE FORGE COOLS', 640, 160, 46, P.iceBright, 'center');
  text(ctx, `SCORE  ${g.score}`, 640, 240, 64, P.ember, 'center');
  text(ctx, `FORGED ${g.forged} ★    ·    BURNT ${g.burnt} puzzles`, 640, 310, 26, P.ice, 'center');
  text(ctx, 'BEST CHAIN', 640, 372, 24, P.silverDim, 'center');
  const chain = g.bestChain.length ? g.bestChain.join('  →  ') : '—';
  text(ctx, chain, 640, 420, g.bestChain.length > 5 ? 22 : 28, P.iceBright, 'center');
  text(ctx, 'Every crossing was a winter road: snow, stone, storm and pine.', 640, 486, 19, P.silver, 'center', false);
  rr(ctx, 440, 536, 400, 44, 10); ctx.fillStyle = P.ember; ctx.fill();
  text(ctx, 'ENTER — PLAY AGAIN', 640, 559, 22, '#231303', 'center');
}
export function draw(ctx, g) {
  if (g.phase === 'title') { titleScreen(ctx, g); return; }
  if (g.phase === 'over') { overScreen(ctx, g); return; }
  bg(ctx);
  hud(ctx, g);
  chainPanel(ctx, g);
  playPanel(ctx, g);
  if (g.paused) {
    ctx.fillStyle = 'rgba(6,12,20,0.72)'; ctx.fillRect(0, 0, W, H);
    text(ctx, 'PAUSED — SHIFT+P to resume', 640, 360, 40, P.iceBright, 'center');
  }
}
