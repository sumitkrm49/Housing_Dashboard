/* Bar charts drawn as plain HTML, so values are readable text. Data comes from the JSON block on the page. */
(function () {
  const get = id => { const e = document.getElementById(id); return e ? JSON.parse(e.textContent) : null; };
  const S = get('d-states'), P = get('d-pmay'), T = window.T, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let state = '', pm = 'pct';
  /* rows: [name, [[value, colour, text]]] */
  function bars(el, rows, max, legend) {
    el.innerHTML = '<div class="bars">' + rows.map(([n, vs]) => `<div class="br"><b>${esc(T(n))}</b><div class="trk">${vs.map(([v, c, t]) => v == null ? `<div class="b na">${esc(T('Not available'))}</div>` : `<div class="b" style="--c:${c}"><i style="--w:${v / max * 100}"></i><span>${esc(t ?? v)}</span></div>`).join('')}</div></div>`).join('') + '</div>' + (legend ? `<div class="lg">${legend.map(([c, t]) => `<span><i style="background:${c}"></i>${esc(T(t))}</span>`).join('')}</div>` : '');
  }
  const G = 'var(--mute)', D = 'var(--dcr)', O = 'var(--tod)', f = v => v == null ? v : v.toFixed(2);
  const both = [[G, 'General rules'], [O, 'TOD zone']];
  function draw() {
    document.querySelectorAll('[data-chart]').forEach(el => {
      const k = el.dataset.chart;
      if (k === 'pmay') {
        const v = r => pm === 'pct' ? Math.round(r.completed / r.sanctioned * 100) : r[pm], mx = pm === 'pct' ? 100 : Math.max(...P.map(v));
        document.getElementById('pmt').textContent = T(pm === 'pct' ? 'Houses completed as a share of those sanctioned' : 'Houses ' + pm);
        return bars(el, [...P].sort((a, b) => v(b) - v(a)).map(r => [r.name, [[v(r), 'var(--hou)', pm === 'pct' ? v(r) + '%' : v(r).toLocaleString('en-IN')]]]), mx);
      }
      const R = S.filter(s => s.id !== 'model' && (!state || s.id === state)), M = S.find(s => s.id === 'model'), all = !state;
      if (k === 'far') bars(el, R.map(s => [s.name, [[s.max, G, f(s.max)], [s.tod, O, f(s.tod)]]]).concat([[M.name, [[M.tod, O, '4.0–7.0']]]]), 7, both);
      if (k === 'far3') bars(el, R.map(s => [s.name, [[s.base, 'var(--ink2)', f(s.base)], [s.max, G, f(s.max)], [s.tod, O, f(s.tod)]]]), 5.25, [['var(--ink2)', 'Base'], ...both]);
      if (k === 'ecs') bars(el, R.map(s => [s.name, [[s.ecs, G, f(s.ecs)], [s.todEcs, O, f(s.todEcs)]]]), 1.85, both);
      if (k === 'appr') bars(el, R.map(s => [s.name, [[s.appr, G, s.appr], [s.todAppr, O, s.todAppr]]]).concat([[M.name, [[M.todAppr, O, M.todAppr]]]]), 12, both);
      if (k === 'stamp') bars(el, R.map(s => [s.name, [[s.stamp, D, s.stamp + '%']]]), 8.2);
      if (k === 'reach') { const m = { delhi: 500, haryana: 800, rajasthan: 800, up: 1500 }; bars(el, R.map(s => [s.name, [[m[s.id], O, m[s.id].toLocaleString('en-IN') + (s.id === 'rajasthan' ? ' (' + T('reported') + ')' : '')]]]).concat([[M.name, [[800, O, '500–800']]]]), 1500); }
    });
    const c = document.getElementById('cities'); if (c) { const n = state && S.find(s => s.id === state).name; c.querySelectorAll('tbody tr').forEach(r => { r.hidden = n && r.dataset.s !== n; }); }
  }
  const pressed = (sel, b) => document.querySelectorAll(sel).forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('[data-state]').forEach(b => b.addEventListener('click', () => { state = b.dataset.state; pressed('[data-state]', b); draw(); }));
  document.querySelectorAll('[data-pm]').forEach(b => b.addEventListener('click', () => { pm = b.dataset.pm; pressed('[data-pm]', b); draw(); }));
  document.querySelectorAll('[data-col]').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); document.querySelectorAll(`[data-c="${b.dataset.col}"]`).forEach(x => { x.hidden = !on; }); }));
  if (S || P) draw();
})();
