/* Client-side search with Lunr. Hindi uses a plain word index, because Lunr's stemmer and trimmer are for English. */
window.addEventListener('DOMContentLoaded', () => {
  const D = window.IDX, T = window.T, hi = document.documentElement.lang === 'hi', q = document.getElementById('sq'), out = document.getElementById('sr'), n = document.getElementById('sc'), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const idx = lunr(function () { if (hi) { this.pipeline.reset(); this.searchPipeline.reset(); this.pipeline.add(t => t.update(s => s.replace(/[।,.;:()“”"'?!–]/g, ''))); } this.ref('i'); this.field('h', { boost: 8 }); this.field('p', { boost: 3 }); this.field('x'); D.forEach((d, i) => this.add({ i, h: d.h, p: d.p, x: d.x })); });
  function snip(x, w) { const k = x.toLowerCase().indexOf(w), a = Math.max(0, k - 60), s = x.slice(a, a + 210); const e = esc((a ? '… ' : '') + s + (x.length > a + 210 ? ' …' : '')); return w.length > 1 ? e.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : e; }
  function run() {
    const v = q.value.trim().toLowerCase(); out.innerHTML = ''; if (v.length < 2) { n.textContent = T('Type at least two letters.'); return; }
    const w = v.split(/\s+/).map(s => s.replace(/[~^*:+\-"“”]/g, '')).filter(Boolean);
    let r = idx.query(y => w.forEach(t => { y.term(t, { boost: 10, usePipeline: true, presence: lunr.Query.presence.REQUIRED }); }));
    if (!r.length) r = idx.query(y => w.forEach(t => { y.term(t, { boost: 10 }); y.term(t, { wildcard: lunr.Query.wildcard.TRAILING, boost: 3, usePipeline: false }); if (t.length > 4) y.term(t, { editDistance: 1, usePipeline: false }); }));
    n.textContent = r.length ? `${r.length} ${T('results')}` : T('Nothing found. Try a shorter word, such as “FAR” or “parking”.');
    r.slice(0, 30).forEach(m => { const d = D[m.ref]; out.insertAdjacentHTML('beforeend', `<li><div><h3><a href="${d.u}">${esc(d.h)}</a></h3><p>${snip(d.x, w[0])}</p></div><span class="meta">${d.p === d.h ? '' : esc(d.p)}</span></li>`); });
  }
  document.getElementById('sf').addEventListener('submit', e => { e.preventDefault(); run(); });
  q.addEventListener('input', run); q.value = new URLSearchParams(location.search).get('q') || ''; if (q.value) run(); else n.textContent = ''; q.focus({ preventScroll: true });
});
