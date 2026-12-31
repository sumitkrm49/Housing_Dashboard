/* Calculators. Each block runs only on pages that contain its form. All work happens in the browser. */
(function () {
  const $ = i => document.getElementById(i), T = window.T, num = i => { const e = $(i), v = parseFloat(e.value), lo = +e.min || 0, hi = e.max ? +e.max : Infinity; return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo; };
  const nf = (v, d = 0) => v.toLocaleString('en-IN', { maximumFractionDigits: d }), rs = v => (v < 0 ? '−' : '') + '₹' + (Math.abs(v) >= 1e7 ? nf(Math.abs(v) / 1e7, 2) + ' ' + T('crore') : Math.abs(v) >= 1e5 ? nf(Math.abs(v) / 1e5, 2) + ' ' + T('lakh') : nf(Math.abs(v)));
  const range = (a, b) => a === b ? rs(a) : rs(a) + ' ' + T('to') + ' ' + rs(b);
  const kv = r => '<dl class="kv">' + r.filter(Boolean).map(([a, b]) => `<dt>${T(a)}</dt><dd>${b}</dd>`).join('') + '</dl>', big = (l, v, c = '') => `<span>${T(l)}</span><span class="big ${c}">${v}</span>`;
  const bind = (id, fn) => { if (!$(id)) return; $(id).addEventListener('input', fn); $(id).addEventListener('change', fn); fn(); };

  /* TOD floor space */
  bind('farf', () => {
    const a = num('fa'), b = num('fb'), u = num('fu'), p = num('fp'), t = num('ft'), r = num('fr'), c = num('fc'), d = num('fd') / 100, tot = b + u + p + t, cost = p * a * c * d;
    $('faro').innerHTML = big('Total FAR', nf(tot, 2)) + kv([['Total floor area', nf(tot * a) + ' ' + T('sq m')], ['Free floor area (base and uplift)', nf((b + u) * a) + ' ' + T('sq m')], ['Purchased floor area', nf(p * a) + ' ' + T('sq m')], ['Price of purchased floor area', rs(cost)], ['Saving against full circle rate', rs(p * a * c - cost)], ['TDR certificates needed', nf(t * a / r) + ' ' + T('sq m')], ['Parking outside the zone', nf(tot * a / 100 * num('fk')) + ' ' + T('car spaces')], ['Parking ceiling at a 50% cut', nf(tot * a / 100 * num('fk') / 2) + ' ' + T('car spaces')]]) + (tot > 7 ? `<p class="no">${T('Above the model’s upper limit of FAR 7.0. Reduce one of the layers.')}</p>` : '') + (p > 1.5 || t > 1.5 ? `<p class="note">${T('The model illustrates purchasable FAR and TDR of up to 1.5 each. Unused TDR quota may be bought as purchasable FAR.')}</p>` : '');
  });

  /* Checklist */
  if ($('ck')) {
    const C = JSON.parse($('d-check').textContent), st = {}; let k = 0;
    $('ck').innerHTML = C.map((c, ci) => `<details class="ck"${ci ? '' : ' open'}><summary><span>${T(c.cat)}</span><span id="cs${ci}"></span></summary>${c.items.map(it => `<div class="cki"><b>${T(it.n)} <span class="tier">${T(it.tier === 'N' ? 'Non-negotiable' : 'Critical')}</span></b>${it.subs.map(s => { const id = k++; st[id] = { c: ci, it, s, v: 0 }; return `<div class="ckr"><span>${T(s[0])} <span class="note">(${s[1]})</span></span><span class="opts" role="group" aria-label="${T(s[0])}">${[['Not met', 0], ['Partly', .5], ['Met', 1]].map(([l, v]) => `<button type="button" data-id="${id}" data-v="${v}" aria-pressed="${v === 0}">${T(l)}</button>`).join('')}</span></div>`; }).join('')}</div>`).join('')}</details>`).join('');
    const L = Object.values(st), run = () => {
      const cat = C.map((_, i) => L.filter(x => x.c === i).reduce((a, x) => a + x.v * x.s[1], 0)), tot = cat.reduce((a, b) => a + b, 0);
      $('cks').textContent = nf(tot, 1); C.forEach((c, i) => { $('cs' + i).textContent = nf(cat[i], 1) + ' / ' + c.w; });
      $('ckb').innerHTML = '<div class="bars">' + C.map((c, i) => `<div><span class="note">${T(c.cat)}</span><div class="b" style="--w:${cat[i] / c.w * 100}"><i></i>${nf(cat[i], 1)} / ${c.w}</div></div>`).join('') + '</div>';
      const items = [...new Set(L.map(x => x.it))].map(it => { const g = L.filter(x => x.it === it), w = g.reduce((a, x) => a + x.s[1], 0); return { it, w, got: g.reduce((a, x) => a + x.v * x.s[1], 0) }; }), miss = items.filter(x => x.it.tier === 'N' && x.got < x.w / 2), low = items.filter(x => x.got < x.w).sort((a, b) => (b.w - b.got) - (a.w - a.got)).slice(0, 3);
      $('ckn').innerHTML = !tot ? `<p class="note">${T('Start marking items to see the score and the largest gaps.')}</p>` : (miss.length ? `<p class="no">${T('Non-negotiable features less than half met')}: ${miss.length} ${T('of')} 7</p>` : `<p class="ok">${T('All non-negotiable features are at least half met.')}</p>`) + (low.length ? `<b>${T('Largest gaps')}</b><ul style="margin:4px 0 0;padding-left:1.1em">${low.map(x => `<li>${T(x.it.n)} (${nf(x.w - x.got, 1)})</li>`).join('')}</ul>` : '');
    };
    $('ck').addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b) return; st[b.dataset.id].v = +b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); });
    $('ckcsv').addEventListener('click', () => { const q = s => '"' + String(s).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"', rows = [['Station', $('stn').value], ['Category', 'Feature', 'Item', 'Weight', 'Rating', 'Score'], ...L.map(x => [C[x.c].cat, x.it.n, x.s[0], x.s[1], x.v === 1 ? 'Met' : x.v ? 'Partly' : 'Not met', x.v * x.s[1]]), ['Total', '', '', 100, '', L.reduce((a, x) => a + x.v * x.s[1], 0)]]; const u = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' })), a = document.createElement('a'); a.href = u; a.download = 'tod-checklist.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); });
    run();
  }

  /* LVC primer: charge by ring and year */
  if ($('yr')) { const run = () => { const y = +$('yr').value, z = y < 5 ? 0 : y < 10 ? 1 : 0, b = y < 10; $('yro').textContent = y; $('tz').textContent = z ? '₹30–60' : T('Nil'); $('tb').textContent = b ? '₹80–150' : T('Nil'); $('rz').setAttribute('opacity', z ? .28 : .04); $('rb').setAttribute('opacity', b ? .62 : .05); $('yrs').textContent = T(y < 5 ? 'The zone pays no impact fee, so building inside stays cheaper while the node forms.' : y < 10 ? 'The node has formed. A reduced fee, 40 to 50% of the belt rate, now applies inside it.' : 'The ten-year window has closed. Neither area pays.'); }; $('yr').addEventListener('input', run); run(); }

  /* LVC estimator */
  bind('lvcf', () => {
    const r = $('lr').value, k = $('lk').value, y = num('ly'), fee = k === 'new' || k === 'aff'; $('la').closest('.f').hidden = !fee; $('lt').closest('.f').hidden = fee;
    let h = '', tot = 0;
    if (fee) { let q = [0, 0]; if (r === 'belt' && y < 10) q = [80, 150]; if (r === 'zone' && y >= 5 && y < 10 && k !== 'aff') q = [30, 60]; const v = q.map(x => x * num('la')); tot = v[1]; h = big('One-time impact fee', tot ? range(...v) : T('Nil')) + kv([['Rate per sq ft', tot ? `₹${q[0]}–${q[1]}` : T('Nil')]]); }
    else { let p = [0, 0]; if (r !== 'out' && y < 10) p = r === 'zone' && k === 'home' ? [10, 15] : [20, 25]; const v = p.map(x => x / 100 * num('lt')), left = Math.max(0, 10 - y); tot = v[1]; h = big('Betterment cess a year', tot ? range(...v) : T('Nil')) + kv([['Rate, % of property tax', tot ? `${p[0]}–${p[1]}%` : T('Nil')], ['Years left to pay', nf(tot ? left : 0)], ['Total over those years', tot ? range(v[0] * left, v[1] * left) : T('Nil')]]); }
    if (tot) h += `<p>${T(r === 'zone' ? 'The Fund gives about 25% to the TOD SPV and 75% to the local body, for public realm in the zone.' : 'The Fund shares it equally between the TOD SPV and the local body.')}</p>`;
    else h += `<p>${T(r === 'out' ? 'No charge applies this far from the station.' : y >= 10 ? 'The ten-year window has closed.' : k === 'aff' ? 'Affordable, mixed-use and IT floor space is exempt inside the zone.' : 'No impact fee applies in the zone for the first five years.')}</p>`;
    $('lvco').innerHTML = h;
  });

  /* Building envelope */
  const env = $('env');
  if (env) {
    const run = () => {
      const a = num('ea'), far = num('ef'), cov = num('ec') / 100, fh = $('eh') ? num('eh') : 3.2, tod = $('et') ? $('et').value === '1' : true, s = Math.sqrt(a);
      const sb = !tod ? [0, 0, 0] : a < 200 ? [0, 0, 0] : a <= 500 ? [2, 2, 1] : a <= 1000 ? [3, 3, 2] : [6, 4, 4], w0 = Math.max(0, s - 2 * sb[2]), d0 = Math.max(0, s - sb[0] - sb[1]), maxC = w0 * d0 / a, c = Math.min(cov, maxC), k = Math.sqrt(c / maxC), w = w0 * k, d = d0 * k, fl = far / c, n = Math.ceil(fl - 1e-6), H = n * fh;
      const sc = Math.min(430 / (s * 1.732), 360 / (s + H)), P = (x, y, z) => [260 + (x - y) * .866 * sc, 425 - s * sc + (x + y) * .5 * sc - z * sc].map(v => v.toFixed(1)).join(','), poly = (p, f, o = 1) => `<polygon points="${p.map(q => P(...q)).join(' ')}" fill="${f}" opacity="${o}"/>`, x0 = (s - w) / 2, y0 = sb[1] + (d0 - d) / 2, x1 = x0 + w, y1 = y0 + d;
      let g = poly([[0, 0, 0], [s, 0, 0], [s, s, 0], [0, s, 0]], 'var(--grid)') + `<polygon points="${[[sb[2], sb[1], 0], [s - sb[2], sb[1], 0], [s - sb[2], s - sb[0], 0], [sb[2], s - sb[0], 0]].map(q => P(...q)).join(' ')}" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="6 5"/>`;
      g += poly([[x0, y1, 0], [x1, y1, 0], [x1, y1, H], [x0, y1, H]], 'var(--dcr)') + poly([[x1, y0, 0], [x1, y1, 0], [x1, y1, H], [x1, y0, H]], 'var(--dcr)') + `<polygon points="${[[x1, y0, 0], [x1, y1, 0], [x1, y1, H], [x1, y0, H]].map(q => P(...q)).join(' ')}" fill="#000" opacity=".25"/>` + poly([[x0, y0, H], [x1, y0, H], [x1, y1, H], [x0, y1, H]], 'var(--dcr)') + `<polygon points="${[[x0, y0, H], [x1, y0, H], [x1, y1, H], [x0, y1, H]].map(q => P(...q)).join(' ')}" fill="#fff" opacity=".35"/>`;
      for (let i = 1; i < n; i++) g += `<polyline points="${P(x0, y1, i * fh)} ${P(x1, y1, i * fh)} ${P(x1, y0, i * fh)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".75"/>`;
      env.innerHTML = g;
      [['ea', nf(a)], ['ef', nf(far, 2)], ['ec', nf(cov * 100) + '%']].forEach(([i, v]) => { const o = $(i + 'o'); if (o) o.textContent = v; });
      const warn = c < cov - 1e-6 ? `${T('Setbacks limit coverage to')} ${nf(maxC * 100)}%.` : '';
      if ($('envt')) $('envt').innerHTML = `<b>${n} ${T('floors')}</b>, ${T('about')} ${nf(H)} m. ${nf(a * far)} ${T('sq m of floor area')}. ${warn}`;
      if ($('envo')) { const e = a * far / 100 * num('ep'); $('envo').innerHTML = big('Floors', n) + kv([['Total floor area', nf(a * far) + ' ' + T('sq m')], ['Building footprint', nf(a * c) + ' ' + T('sq m')], ['Approximate height', nf(H) + ' m'], ['Setbacks: front, rear, sides', tod ? sb.join(', ') + ' m' : T('As the State provides')], [tod ? 'Most parking allowed' : 'Least parking required', nf(tod ? e / 2 : e) + ' ' + T('car spaces')], ['Open ground on the plot', nf((1 - c) * 100) + '%']]) + (warn ? `<p class="no">${warn}</p>` : ''); }
    };
    ['ea', 'ef', 'ec', 'eh', 'ep', 'et'].forEach(i => { if ($(i)) { $(i).addEventListener('input', run); $(i).addEventListener('change', run); } }); run();
  }

  /* Housing: eligibility */
  bind('elf', () => {
    const i = num('hi'), g = i <= 3e5 ? 'EWS' : i <= 6e5 ? 'LIG' : i <= 9e5 ? 'MIG' : '', no = $('ho').value === '1' ? 'A family that owns a pucca house anywhere in India is not eligible.' : $('hb').value === '1' ? 'A family that has had a housing scheme benefit in the last 20 years is not eligible.' : !g ? 'Household income is above ₹9 lakh a year, the upper limit of the scheme.' : '';
    $('elo').innerHTML = no ? big('Result', T('Not eligible'), 'no') + `<p style="margin-top:12px">${T(no)}</p>` : big('Likely eligible as', T(g)) + `<p style="margin:14px 0 6px"><b>${T('Routes open to this household')}</b></p><ul style="margin:0;padding-left:1.1em">${(g === 'EWS' ? ['Building on own land (BLC): up to ₹2.50 lakh', 'Buying in a partnership project (AHP): up to ₹2.50 lakh'] : []).concat(g !== 'MIG' ? ['Renting (ARH)'] : [], ['Home loan interest subsidy (ISS): up to ₹1.80 lakh']).map(x => `<li>${T(x)}</li>`).join('')}</ul><p class="note" style="margin-top:12px">${T('A family can use only one route.')}</p>`;
  });
  /* Housing: affordability */
  bind('aff', () => {
    const e = num('am') * num('as') / 100, r = num('ar') / 1200, n = num('at') * 12, loan = r ? e * (1 - Math.pow(1 + r, -n)) / r : e * n, p = loan + num('ad'), z = num('az');
    $('affo').innerHTML = big('Highest home price', rs(p)) + kv([['Monthly instalment', rs(e)], ['Loan this supports', rs(loan)], ['Price per sq m of carpet area', '₹' + nf(p / z)], ['Price per sq ft of carpet area', '₹' + nf(p / z / 10.764)]]);
  });
  /* Housing: viability */
  bind('vif', () => {
    const a = num('va'), base = num('vb'), far = num('vf'), s = num('vs') / 100, c = num('vc'), F = a * far, X = a * Math.max(0, far - base), rev = F * ((1 - s) * num('vm') + s * num('vp')), fix = a * num('vl') + F * num('vk'), ov = 1 + num('vo') / 100;
    const run = pay => { const cost = (fix + pay) * ov; return { pay, cost, pr: rev - cost, m: rev ? (rev - cost) / rev * 100 : 0 }; }, A = run(X * c * .4), B = run(X * c * .25 * (1 - s) + X * c * .125 * s), pc = v => (v < 0 ? '−' : '') + nf(Math.abs(v), 1) + '%';
    $('vio').innerHTML = big('Margin with the package', pc(B.m), B.m < 0 ? 'no' : '') + kv([['Margin without the package', pc(A.m)], ['Sales', rs(rev)], ['Cost without, with', rs(A.cost) + ', ' + rs(B.cost)], ['Extra floor space without, with', rs(A.pay) + ', ' + rs(B.pay)], ['Profit with the package', rs(B.pr)], ['Affordable floor area', nf(F * s) + ' ' + T('sq m')], ['Affordable homes of 45 sq m carpet area, about', nf(F * s / 60)]]) + `<p class="note">${T('Assumes 60 sq m of floor area for each 45 sq m home.')}</p>`;
  });
})();
