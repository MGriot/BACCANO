// Suoni sintetizzati: nessun file audio.
import { T } from './i18n.js';
let ctx;
const N = { ok: [[523, 0], [784, .09]], no: [[196, 0], [147, .14]], tick: [[880, 0]], boom: [[90, 0], [60, .08], [45, .18]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]] };
export function play(kind) {
  if (!N[kind]) return;
  ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume();
  for (const [f, at] of N[kind]) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at, len = kind === 'boom' ? .5 : .16;
    o.type = kind === 'boom' || kind === 'no' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  }
}
export function say(x) {
  if (window.Native?.say) return window.Native.say(x, T.voice);
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(x); u.lang = T.voice; speechSynthesis.speak(u);
}
