// Lingue. T.<chiave> legge il testo nella lingua attiva in quel momento.
import it from './lang/it.js';
import en from './lang/en.js';
import es from './lang/es.js';
import fr from './lang/fr.js';
import de from './lang/de.js';

export const PACKS = { it, en, es, fr, de };
export const LANGS = Object.entries(PACKS).map(([id, p]) => [id, p.langName]);
let cur = 'it';
export const known = l => { const x = String(l ?? '').slice(0, 2).toLowerCase(); return PACKS[x] ? x : null; };
export const setLang = l => { cur = known(l) ?? 'en'; return cur; };
export const lang = () => cur;
// Ogni telefono può avere la sua lingua: la vista si compone nella lingua di chi la riceve.
export function withLang(l, f) { const old = cur; cur = known(l) ?? cur; try { return f(); } finally { cur = old; } }
export const T = new Proxy({}, { get: (_, k) => PACKS[cur][k] ?? PACKS.en[k] });
export const deviceLang = () => (navigator.languages ?? [navigator.language]).map(known).find(Boolean) ?? 'en';
// Elementi fissi delle pagine: <p data-t="chiave">, data-tp per il segnaposto, data-ta per aria-label.
export function localize(root = document) {
  document.body.classList.add('ready');
  document.documentElement.lang = cur;
  root.querySelectorAll('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
  root.querySelectorAll('[data-tp]').forEach(e => { e.placeholder = T[e.dataset.tp]; });
  root.querySelectorAll('[data-ta]').forEach(e => { e.setAttribute('aria-label', T[e.dataset.ta]); });
}
