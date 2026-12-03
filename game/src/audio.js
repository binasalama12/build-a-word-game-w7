// Tiny WebAudio beeps for the Crucible: a bright ping on a forged step, a low
// thunk on a burnt or bad step. Silent until the first user gesture, and
// silent forever if WebAudio is unavailable.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  return ctx;
}
function tone(freq, dur, type, gain) {
  const c = ensure(); if (!c) return;
  const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  o.connect(g).connect(c.destination);
  o.start(); o.stop(c.currentTime + dur);
}
export const sfx = {
  forge() { tone(880, 0.09, 'triangle', 0.08); },
  bad() { tone(160, 0.14, 'sawtooth', 0.05); },
  solve() { tone(660, 0.1, 'triangle', 0.08); setTimeout(() => tone(990, 0.14, 'triangle', 0.08), 90); },
  burn() { tone(110, 0.25, 'sawtooth', 0.06); },
};
