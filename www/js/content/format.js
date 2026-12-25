// Formato dei testi: una voce per riga, campi separati da "|".
export const L = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
export const P = s => L(s).map(r => r.split('|').map(x => x.trim()));
export const themes = s => Object.fromEntries(P(s).map(([k, ...v]) => [k, v]));
// Le 40 figure di "Mercante in fiera" e "Simon dice". Ogni lingua dà i nomi nello stesso ordine, con l'articolo.
const FIGURE = '🐙 🍋 🎺 ⚽ 🌶️ 🦆 👞 🍉 🛵 🎩 🧀 🐌 ☂️ 🛋️ 🐢 🥁 🍄 🔔 🐓 ✂️ 🥒 🎈 🦀 🕰️ 🍕 🔨 🐸 🎲 🥕 🚲 👶 🛶 🐪 🗝️ ⚓ 🕯️ 🎻 ⌛ 🐈 🏮'.split(' ');
export const figures = s => s.trim().split('|').map((full, k) => { full = full.trim(); const x = full.replace(/^(l'|\S+\s)/i, ''); return [FIGURE[k], x[0].toUpperCase() + x.slice(1), full]; });
