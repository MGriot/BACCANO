// Lingua: quella dell'indirizzo (#it-..., #en-...), poi la scelta salvata, poi il browser.
const root = document.documentElement;
const fromHash = () => /^#(it|en)-/.exec(location.hash)?.[1];
const saved = () => { try { return localStorage.getItem('baccano-docs'); } catch { return null; } };
function show(l) {
  root.dataset.lang = root.lang = l;
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
}
show(fromHash() ?? saved() ?? ((navigator.language || 'en').startsWith('it') ? 'it' : 'en'));
document.addEventListener('DOMContentLoaded', () => {
  show(root.dataset.lang);
  document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => {
    // Si resta sulla stessa sezione, nell'altra lingua.
    const l = b.dataset.set, here = [...document.querySelectorAll(`.l-${root.dataset.lang} section`)].findLast(s => s.getBoundingClientRect().top < 160);
    try { localStorage.setItem('baccano-docs', l); } catch { /* navigazione privata */ }
    show(l);
    const id = here && here.id.replace(/^../, l);
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
    if (id) document.getElementById(id).scrollIntoView();
  }));
  const links = [...document.querySelectorAll('nav a')];
  const mark = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id)); }), { rootMargin: '-15% 0px -75%' });
  document.querySelectorAll('section').forEach(s => mark.observe(s));
});
addEventListener('hashchange', () => { const l = fromHash(); if (l && l !== root.dataset.lang) { show(l); document.getElementById(location.hash.slice(1))?.scrollIntoView(); } });
