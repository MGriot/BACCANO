// Genera tokens.css da tokens.json e ferma tutto se un contrasto non passa.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url);
const t = JSON.parse(readFileSync(new URL('tokens.json', here), 'utf8'));
// Una palette alternativa ridefinisce solo le scale "brand" e "accent".
const palettes = { cobalto: { label: 'Cobalto' } };
for (const f of readdirSync(new URL('palettes/', here))) palettes[f.replace('.json', '')] = JSON.parse(readFileSync(new URL('palettes/' + f, here), 'utf8'));
const DEFAULT = t.defaultPalette;
if (!palettes[DEFAULT]) throw new Error('Palette di default sconosciuta: ' + DEFAULT);
const prim = (p, pal = DEFAULT) => {
  const [scale, step] = p.split('.');
  const own = palettes[pal][scale];
  const v = own ? own[step] : p.split('.').reduce((o, k) => o?.[k], t.primitive.color)?.$value;
  if (!v) throw new Error(`Primitivo mancante: ${p} (palette ${pal})`);
  return v;
};
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
  .reduce((s, c, i) => s + c * [.2126, .7152, .0722][i], 0);
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const roles = Object.keys(t.semantic.light).filter(k => k[0] !== '$');
const block = (m, pal) => roles.map(r => {
  if (!t.semantic[m][r]) throw new Error(`Ruolo ${r} mancante nel tema ${m}`);
  return `  --${r}: ${prim(t.semantic[m][r], pal)};`;
}).join('\n');
let bad = 0;
for (const pal in palettes) for (const m of ['light', 'dark']) for (const [f, b, min] of t.contrast) {
  const r = ratio(prim(t.semantic[m][f], pal), prim(t.semantic[m][b], pal));
  if (r < min) { bad++; console.error(`NO ${pal} ${m} ${f} su ${b}: ${r.toFixed(2)} < ${min}`); }
}
for (const [k, v] of Object.entries(t.primitive.color.player)) {
  const r = ratio(v.$value, prim('ink.950'));
  if (r < 4.5) { bad++; console.error(`NO player ${k}: ${r.toFixed(2)}`); }
}
if (bad) process.exit(1);
const css = `/* GENERATO da design/tokens.json con "node design/build.mjs": non modificare a mano. */
:root {
  color-scheme: light;
${Object.entries(t.base).map(([k, v]) => `  --${k}: ${v.$value};`).join('\n')}
${Object.entries(t.primitive.color.player).map(([k, v]) => `  --player-${k}: ${v.$value};`).join('\n')}
${block('light')}
}
@media (prefers-color-scheme: dark) {
:root:not([data-theme="light"]) {
  color-scheme: dark;
${block('dark')}
}
}
[data-theme="dark"] {
  color-scheme: dark;
${block('dark')}
}
[data-theme="light"] {
  color-scheme: light;
${block('light')}
}
`;
const alt = Object.keys(palettes).map(p => `[data-palette="${p}"] {\n${block('light', p)}\n}\n[data-theme="dark"] [data-palette="${p}"] {\n${block('dark', p)}\n}`).join('\n');
writeFileSync(new URL('tokens.css', here), css + alt + '\n');
writeFileSync(new URL('../www/css/tokens.css', here), css);
writeFileSync(new URL('tokens.data.js', here), 'window.TOKENS=' + JSON.stringify({ roles, contrast: t.contrast, palettes: Object.entries(palettes).map(([id, p]) => [id, p.label]) }) + ';');
console.log(`ok: ${roles.length} ruoli, ${t.contrast.length * 2 * Object.keys(palettes).length} contrasti verificati`);
