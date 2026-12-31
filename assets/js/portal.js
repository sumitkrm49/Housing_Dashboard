/* Shared behaviour: header tools, menu, tabs, table filters, print and external links. */
(function () {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  window.T = s => (window.HI && window.HI[s]) || s;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* not stored */ } };
  const review = $('#review'); if (review && window.PORTAL && window.PORTAL.reviewBuild) review.hidden = false;
  const theme = $('#theme'), paint = () => { const d = root.dataset.theme === 'dark'; theme.setAttribute('aria-pressed', d); theme.textContent = T(d ? 'Light mode' : 'Dark mode'); };
  theme.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; save('ukpTheme', root.dataset.theme); paint(); }); paint();
  let size = 0; try { size = +localStorage.getItem('ukpSize') || 0; } catch (e) { /* default */ }
  $$('[data-size]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.size; size = d ? Math.max(-1, Math.min(4, size + d)) : 0; root.style.fontSize = (100 + size * 12.5) + '%'; save('ukpSize', size); }));
  const menu = $('#menu'), nav = $('#nav');
  menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); menu.focus(); } });
  $$('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; if (!a.querySelector('.ext')) a.insertAdjacentHTML('beforeend', `<span class="ext"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2H2v8h8V8M6.5 1.500H10.500V5.500M10.500 1.500L5.500 6.500"/></svg><span class="vh"> (${T('opens an external website')})</span></span>`); });
  $$('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
  /* Filter chips: <div data-filter="listId"> with buttons carrying data-key and data-val */
  $$('[data-filter]').forEach(box => {
    const list = document.getElementById(box.dataset.filter), items = [...list.children].filter(x => x.dataset.tags), state = {}, count = $('#' + box.dataset.filter + '-count'), text = box.querySelector('input');
    const run = () => { let n = 0; items.forEach(it => { const tags = it.dataset.tags.split('|'); const ok = Object.values(state).every(v => !v || tags.includes(v)) && (!text || it.textContent.toLowerCase().includes(text.value.trim().toLowerCase())); it.hidden = !ok; n += ok; }); if (count) count.textContent = n ? `${n} ${T('of')} ${items.length} ${T('shown')}` : T('Nothing matches. Clear a filter to see more.'); };
    box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { state[b.dataset.key] = b.dataset.val; box.querySelectorAll(`[data-key="${b.dataset.key}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }));
    box.querySelectorAll('select').forEach(s => s.addEventListener('change', () => { state[s.name] = s.value; run(); }));
    if (text) text.addEventListener('input', run); run();
  });
  /* Single-choice explorers: buttons [data-pick=group][data-i] show [data-panel=group][data-i] */
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => pick(b.dataset.pick, b.dataset.i)));
  function pick(g, i) { $$(`[data-pick="${g}"]`).forEach(x => x.setAttribute('aria-pressed', x.dataset.i === i)); $$(`[data-panel="${g}"]`).forEach(x => { x.hidden = x.dataset.i !== i; }); $$(`[data-lit="${g}"]`).forEach(x => x.classList.toggle('lit', x.dataset.i === i)); }
  /* In-page contents highlight */
  const toc = $$('.toc a'); if (toc.length && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) toc.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-25% 0px -65% 0px' }); toc.forEach(a => { const s = document.getElementById(a.hash.slice(1)); if (s) io.observe(s); }); }
})();
