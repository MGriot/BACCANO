// Colori dei giochi "tinta" e "filtri": tavolozza, filtri trasparenti e quanto due colori si somigliano.
// Le distanze si misurano in OKLab, dove passi uguali sembrano uguali anche all'occhio.
const hex = rgb => '#' + rgb.map(x => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0')).join('');
const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255);
const flat = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4, curve = x => x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055;
function lab(h) {
  const [r, g, b] = rgb(h).map(flat);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
function linear(L, c, deg) {
  const a = c * Math.cos(deg * Math.PI / 180), b = c * Math.sin(deg * Math.PI / 180);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
}
// Il colore più acceso che lo schermo sa mostrare con quella luce e quella tinta.
function vivid(L, deg) {
  let lo = 0, hi = .4;
  for (let i = 0; i < 20; i++) { const c = (lo + hi) / 2; linear(L, c, deg).every(x => x >= 0 && x <= 1) ? lo = c : hi = c; }
  return hex(linear(L, lo * .95, deg).map(curve));
}

// Tavolozza: tinte da sinistra a destra, dal chiaro allo scuro, i grigi nell'ultima colonna.
export const COLS = 16, ROWS = 12;
export const TILES = Array.from({ length: COLS * ROWS }, (_, k) => {
  const x = k % COLS, L = .95 - Math.floor(k / COLS) * .0625;
  return x === COLS - 1 ? hex(linear(L, 0, 0).map(curve)) : vivid(L, 20 + x * 360 / (COLS - 1));
});
export const tileName = k => String.fromCharCode(65 + k % COLS) + (Math.floor(k / COLS) + 1);
export const steps = (a, b) => Math.max(Math.abs(a % COLS - b % COLS), Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS)));

// Filtri trasparenti: ognuno trattiene un po' di luce, quindi sovrapporli vuol dire moltiplicare.
export const FILTERS = ['#7fe6ff', '#ff86d2', '#fff05a', '#b4b4b4'], LAYERS = 6;
export const stack = l => hex(l.map(k => rgb(FILTERS[k])).reduce((a, b) => a.map((x, i) => x * b[i]), [1, 1, 1]));

export function hsl([h, s, l]) {
  s /= 100; l /= 100; const f = n => { const k = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return hex([f(0), f(8), f(4)]);
}
// I tre cursori: tinta, intensità e luce, oppure rosso, verde e blu.
export const DIALS = {
  hsl: { max: [360, 100, 100], from: [180, 50, 50], hex: hsl },
  rgb: { max: [255, 255, 255], from: [128, 128, 128], hex: v => hex(v.map(x => x / 255)) },
};
// Somiglianza da 0 a 100 e i punti che vale.
export function near(a, b) { const p = lab(a), q = lab(b); return Math.max(0, Math.round(100 - 250 * Math.hypot(...p.map((x, i) => x - q[i])))); }
export const worth = s => s >= 92 ? 3 : s >= 82 ? 2 : s >= 65 ? 1 : 0;
