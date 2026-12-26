// Genera docs/index.html e le tabelle dei giochi nei README. Dalla cartella desktop: "npm run docs".
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PACKS } from '../www/js/i18n.js';
import { catalog } from '../www/js/room.js';
import { FAMILIES, KIND } from '../www/js/kinds.js';
import { SECTIONS, SOURCES } from './content.mjs';

const at = p => new URL(p, import.meta.url), read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const version = JSON.parse(read('../desktop/package.json')).version;
const UI = {
  it: { lead: 'Ventidue giochi di società. Un dispositivo ospita, gli altri giocano dal telefono.', nav: 'Sezioni', skip: 'Vai al contenuto', from: n => `Da ${n} giocatori`, like: 'Simile a', source: 'Fonte delle regole', own: 'Regole proprie', intro: 'Le regole complete si leggono anche nell\'app, prima di giocare e durante la partita. I punteggi sono adattati, perché tutti i giochi alimentano una sola classifica.', head: ['Gioco', 'Famiglia', 'Giocatori', 'Nome commerciale simile, non usato', 'Fonte delle regole'] },
  en: { lead: 'Twenty-two party games. One device hosts, everyone else plays from their phone.', nav: 'Sections', skip: 'Skip to content', from: n => `${n} players or more`, like: 'Similar to', source: 'Rules source', own: 'Original rules', intro: 'Full rules are also in the app, before and during each game. Scoring is adapted, because all games feed a single ranking.', head: ['Game', 'Family', 'Players', 'Similar commercial name, not used', 'Rules source'] },
};
for (const g of catalog) if (!SOURCES[g.id]) throw new Error('Manca la fonte di ' + g.id);

const games = l => `<p>${UI[l].intro}</p>` + FAMILIES.map(f => `<h3>${PACKS[l].kinds[f]}</h3>` + catalog.filter(g => KIND[g.id] === f).map(({ id, min }) => {
  const g = PACKS[l].games[id], [like, src] = SOURCES[id];
  return `<details class="game ${f}" id="${l}-game-${id}"><summary><b>${esc(g.name)}</b><span>${esc(g.how)}</span><small>${UI[l].from(min)}</small></summary><ol>${g.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ol><p class="muted">${src.length ? `${UI[l].source}: ${src.map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ')}` : UI[l].own}.${like ? ` ${UI[l].like}: ${like}.` : ''}</p></details>`;
}).join('')).join('');
const part = l => `<div class="l-${l}" lang="${l}">
<nav aria-label="${UI[l].nav}"><ol>${SECTIONS.map(s => `<li><a href="#${l}-${s.id}">${s[l][0]}</a></li>`).join('')}</ol></nav>
<main id="${l}-main"><p class="lead">${UI[l].lead}</p>
${SECTIONS.map(s => `<section id="${l}-${s.id}"><h2>${s[l][0]}</h2>${s.id === 'games' ? games(l) : s[l][1]}</section>`).join('\n')}
</main></div>`;

mkdirSync(at('assets/'), { recursive: true });
copyFileSync(at('../www/fonts/archivo.woff2'), at('assets/archivo.woff2')); copyFileSync(at('../www/fonts/OFL.txt'), at('assets/OFL.txt')); copyFileSync(at('../www/icon.svg'), at('assets/icon.svg'));
writeFileSync(at('assets/tokens.css'), read('../www/css/tokens.css'));
writeFileSync(at('index.html'), `<!DOCTYPE html>
<!-- GENERATO da docs/build.mjs: i testi si cambiano in docs/content.mjs. -->
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Baccano: docs</title>
<meta name="description" content="${UI.en.lead}">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/tokens.css"><link rel="stylesheet" href="docs.css">
<script src="docs.js"></script>
</head>
<body>
<header class="top"><a class="mark" href="#">Baccano</a><span class="version">${version}</span>
<div class="langs" role="group" aria-label="Language / Lingua"><button type="button" lang="it" data-set="it">Italiano</button><button type="button" lang="en" data-set="en">English</button></div></header>
${part('en')}
${part('it')}
</body>
</html>
`);

// Tabelle dei README, tra i segni <!-- games --> e <!-- /games -->.
for (const [l, f] of [['en', '../README.md'], ['it', '../README.it.md']]) {
  const rows = catalog.map(({ id, min }) => { const [like, src] = SOURCES[id]; return `| ${PACKS[l].games[id].name} | ${PACKS[l].kinds[KIND[id]]} | ${min}+ | ${like} | ${src.map(([n, u]) => `[${n}](${u})`).join(', ') || UI[l].own.toLowerCase()} |`; });
  const s = read(f), out = s.replace(/(<!-- games -->\n)[\s\S]*?(<!-- \/games -->)/, (_, a, b) => `${a}| ${UI[l].head.join(' | ')} |\n|${'---|'.repeat(5)}\n${rows.join('\n')}\n${b}`);
  if (!out.includes('|---|')) throw new Error('Segni mancanti in ' + f);
  writeFileSync(at(f), out);
}
console.log(`ok: ${SECTIONS.length} sezioni e ${catalog.length} giochi, in 2 lingue`);
