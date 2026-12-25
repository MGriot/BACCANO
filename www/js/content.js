// Domande e parole seguono la lingua del tavolo: tutti devono leggere le stesse parole.
import * as it from './content/it.js';
import * as en from './content/en.js';
import * as es from './content/es.js';
import * as fr from './content/fr.js';
import * as de from './content/de.js';

const PACKS = { it, en, es, fr, de };
let cur = 'it';
export const setTable = l => { cur = PACKS[l] ? l : 'en'; };
export const C = new Proxy({}, { get: (_, k) => PACKS[cur][k] });
