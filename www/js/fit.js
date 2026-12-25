// Fa riempire la riga a ogni .fit: prima l'asse di larghezza del font (62-125%), poi la dimensione.
// Misurare costa: chi non ha cambiato testo né larghezza si salta, salvo "again" (font appena caricato, finestra ridimensionata).
export function fit(root = document, again = false) {
  for (const el of root.querySelectorAll('.fit')) {
    const W = el.clientWidth, key = W + el.textContent;
    if (!W || (el.fitted === key && !again)) continue;
    el.fitted = key; el.style.fontSize = '';
    const range = document.createRange();
    range.selectNodeContents(el);
    const width = w => { el.style.fontStretch = w + '%'; return range.getBoundingClientRect().width; };
    let lo = 62, hi = 125;
    if (width(lo) > W) { el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * W / width(lo) * .99 + 'px'; continue; }
    if (width(hi) <= W) {
      const size = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = Math.min(size * W / width(hi) * .99, size * (+el.dataset.grow || 2.4)) + 'px';
      continue;
    }
    for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; width(m) > W ? hi = m : lo = m; }
    width(lo);
  }
}
export function autofit() {
  const run = () => fit(document, true);
  document.fonts.load('900 20px Archivo').then(run, run);
  let q; addEventListener('resize', () => { cancelAnimationFrame(q); q = requestAnimationFrame(run); });
}
