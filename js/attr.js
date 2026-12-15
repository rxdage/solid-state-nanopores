if (document.documentElement.lang === 'en') {
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };

  const sv = document.getElementById('wt'), D = window.WTREE;
  if (sv && D) {
    const BC = ['var(--fg2)', 'var(--blue)', 'var(--amber)', 'var(--sw)'], BN = ['Batch A', 'Batch B', 'Batch C', 'Batch D'];
    const say = document.getElementById('wt-say'), W = 840, H = 500, PADL = 14, PADR = 22, PADT = 12, PADB = 12;
    let leafN = 0, maxD = 0;
    (function walk(n, d) { n.d = d; maxD = Math.max(maxD, d); if (n.k === 'w') { n.i = leafN++; n.leaves = [n]; } else { n.c.forEach(c => walk(c, d + 1)); n.leaves = n.c.flatMap(c => c.leaves); } })(D.tree, 0);
    const lx = W - PADR, step = (H - PADT - PADB) / (leafN - 1), dx = (lx - PADL - 40) / maxD;
    (function pos(n) { if (n.k === 'w') { n.x = lx; n.y = PADT + n.i * step; } else { n.c.forEach(pos); n.x = PADL + n.d * dx; n.y = (n.c[0].y + n.c[n.c.length - 1].y) / 2; } })(D.tree);
    const gL = el('g', {}, sv), gN = el('g', {}, sv);
    const all = [];
    (function draw(n) {
      all.push(n);
      if (n.k === 'w') { n.dot = el('circle', { cx: n.x, cy: n.y, r: 4.2, fill: BC[n.b] }, gN); return; }
      n.links = n.c.map(c => { draw(c); return el('path', { d: `M${n.x},${n.y} V${c.y} H${c.x - (c.k === 'w' ? 6 : 0)}`, fill: 'none', stroke: 'var(--line2)', 'stroke-width': 1.3 }, gL); });
      const g = el('g', { class: 'nd', tabindex: 0 }, gN);
      el('circle', { cx: n.x, cy: n.y, r: 13, fill: 'transparent' }, g);
      if (n.k === 'e') el('rect', { x: n.x - 5.5, y: n.y - 5.5, width: 11, height: 11, transform: `rotate(45 ${n.x} ${n.y})`, fill: 'var(--amber)' }, g);
      else el('circle', { cx: n.x, cy: n.y, r: n.k === 'r' ? 6.5 : 5, fill: 'var(--bg)', stroke: 'var(--fg2)', 'stroke-width': 1.6 }, g);
      n.g = g;
      const on = () => hover(n), off = () => hover(null);
      g.addEventListener('mouseenter', on); g.addEventListener('mouseleave', off); g.addEventListener('focus', on); g.addEventListener('blur', off); g.addEventListener('click', on);
    })(D.tree);
    function sub(n, set) { set.add(n); if (n.c) n.c.forEach(c => sub(c, set)); return set; }
    function hover(n) {
      const set = n ? sub(n, new Set()) : null;
      all.forEach(m => {
        const inb = !set || set.has(m);
        if (m.dot) m.dot.style.opacity = inb ? 1 : .18;
        if (m.g) m.g.style.opacity = inb ? 1 : .25;
        if (m.links) m.links.forEach(l => { l.style.stroke = set && set.has(m) ? 'var(--amber)' : 'var(--line2)'; l.style.opacity = inb ? 1 : .3; });
      });
      if (!n) { say.textContent = 'Hover over a branch or select it for wafer and batch counts.'; return; }
      const bs = [...new Set(n.leaves.map(l => l.b))].sort();
      const kind = n.k === 'r' ? 'All' : n.k === 'e' ? 'Matching records' : 'Branch';
      say.innerHTML = `<b>${kind}</b> ${n.leaves.length} wafers from ${bs.length} batches (${bs.map(b => BN[b]).join(', ')})`;
    }
    const lg = document.getElementById('wt-legend');
    lg.innerHTML = BN.slice(0, D.batches).map((t, i) => `<span><i class="dot" style="background:${BC[i]}"></i>${t}</span>`).join('') +
      '<span><i class="ring"></i>Branch</span><span><i class="dia"></i>Identical records</span>' +
      `<span class="n">${D.wafers} wafers · ${D.batches} batches · ${D.equiv} matching groups</span>`;
  }

  const box = document.getElementById('counts');
  if (!box) return;
  const $ = id => document.getElementById('counts-'+id);
  const controls = ['b','p','n'].map($);
  function drawCounts() {
    const [a,b,c] = controls.map(el => Number(el.value));
    ['bv','pv','nv'].forEach((key,i) => $(key).textContent = controls[i].value);
    const fmt = n => (n > 0 ? '+' : '') + n;
    [b-a,c-b,c-a].forEach((diff,i) => {
      const bar = $('g'+(i+1));
      bar.style.left = (50 + Math.min(0, diff / 2)) + '%';
      bar.style.width = Math.abs(diff / 2) + '%';
      bar.style.background = diff < 0 ? 'var(--blue)' : 'var(--amber)';
      $('s'+(i+1)).textContent = fmt(diff);
    });
    $('s').textContent = fmt(c-a);
    $('grade').textContent = c === a ? 'Same endpoints' : c > a ? 'More at end' : 'Fewer at end';
    $('weak').textContent = a === b && b === c ? 'All equal' : (b > Math.max(a,c) ? 'B highest' : b < Math.min(a,c) ? 'B lowest' : 'Equal durations');
    $('presets').querySelectorAll('button').forEach(btn => btn.classList.toggle('on', btn.dataset.v === [a,b,c].join(',')));
  }
  controls.forEach(el => el.addEventListener('input',drawCounts));
  $('presets').querySelectorAll('button').forEach(btn => btn.onclick = () => {
    btn.dataset.v.split(',').forEach((n,i) => controls[i].value = n);
    drawCounts();
  });
  $('presets').querySelector('button').click();
})();

} else {
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };

  const sv = document.getElementById('wt'), D = window.WTREE;
  if (sv && D) {
    const BC = ['var(--fg2)', 'var(--blue)', 'var(--amber)', 'var(--sw)'], BN = ['批次 A', '批次 B', '批次 C', '批次 D'];
    const say = document.getElementById('wt-say'), W = 840, H = 500, PADL = 14, PADR = 22, PADT = 12, PADB = 12;
    let leafN = 0, maxD = 0;
    (function walk(n, d) { n.d = d; maxD = Math.max(maxD, d); if (n.k === 'w') { n.i = leafN++; n.leaves = [n]; } else { n.c.forEach(c => walk(c, d + 1)); n.leaves = n.c.flatMap(c => c.leaves); } })(D.tree, 0);
    const lx = W - PADR, step = (H - PADT - PADB) / (leafN - 1), dx = (lx - PADL - 40) / maxD;
    (function pos(n) { if (n.k === 'w') { n.x = lx; n.y = PADT + n.i * step; } else { n.c.forEach(pos); n.x = PADL + n.d * dx; n.y = (n.c[0].y + n.c[n.c.length - 1].y) / 2; } })(D.tree);
    const gL = el('g', {}, sv), gN = el('g', {}, sv);
    const all = [];
    (function draw(n) {
      all.push(n);
      if (n.k === 'w') { n.dot = el('circle', { cx: n.x, cy: n.y, r: 4.2, fill: BC[n.b] }, gN); return; }
      n.links = n.c.map(c => { draw(c); return el('path', { d: `M${n.x},${n.y} V${c.y} H${c.x - (c.k === 'w' ? 6 : 0)}`, fill: 'none', stroke: 'var(--line2)', 'stroke-width': 1.3 }, gL); });
      const g = el('g', { class: 'nd', tabindex: 0 }, gN);
      el('circle', { cx: n.x, cy: n.y, r: 13, fill: 'transparent' }, g);
      if (n.k === 'e') el('rect', { x: n.x - 5.5, y: n.y - 5.5, width: 11, height: 11, transform: `rotate(45 ${n.x} ${n.y})`, fill: 'var(--amber)' }, g);
      else el('circle', { cx: n.x, cy: n.y, r: n.k === 'r' ? 6.5 : 5, fill: 'var(--bg)', stroke: 'var(--fg2)', 'stroke-width': 1.6 }, g);
      n.g = g;
      const on = () => hover(n), off = () => hover(null);
      g.addEventListener('mouseenter', on); g.addEventListener('mouseleave', off); g.addEventListener('focus', on); g.addEventListener('blur', off); g.addEventListener('click', on);
    })(D.tree);
    function sub(n, set) { set.add(n); if (n.c) n.c.forEach(c => sub(c, set)); return set; }
    function hover(n) {
      const set = n ? sub(n, new Set()) : null;
      all.forEach(m => {
        const inb = !set || set.has(m);
        if (m.dot) m.dot.style.opacity = inb ? 1 : .18;
        if (m.g) m.g.style.opacity = inb ? 1 : .25;
        if (m.links) m.links.forEach(l => { l.style.stroke = set && set.has(m) ? 'var(--amber)' : 'var(--line2)'; l.style.opacity = inb ? 1 : .3; });
      });
      if (!n) { say.textContent = '悬停或选中分叉，查看晶圆数与批次数。'; return; }
      const bs = [...new Set(n.leaves.map(l => l.b))].sort();
      const kind = n.k === 'r' ? '整棵树' : n.k === 'e' ? '记录相同的晶圆组' : '这一支';
      say.innerHTML = `<b>${kind}</b>　${n.leaves.length} 片，来自 ${bs.length} 个批次（${bs.map(b => BN[b]).join('、')}）`;
    }
    const lg = document.getElementById('wt-legend');
    lg.innerHTML = BN.slice(0, D.batches).map((t, i) => `<span><i class="dot" style="background:${BC[i]}"></i>${t}</span>`).join('') +
      '<span><i class="ring"></i>分叉</span><span><i class="dia"></i>记录相同的一组</span>' +
      `<span class="n">${D.wafers} 片 · ${D.batches} 个批次 · ${D.equiv} 组完全相同</span>`;
  }

  const box = document.getElementById('counts');
  if (!box) return;
  const $ = id => document.getElementById('counts-'+id);
  const controls = ['b','p','n'].map($);
  function drawCounts() {
    const [a,b,c] = controls.map(el => Number(el.value));
    ['bv','pv','nv'].forEach((key,i) => $(key).textContent = controls[i].value);
    const fmt = n => (n > 0 ? '+' : '') + n;
    [b-a,c-b,c-a].forEach((diff,i) => {
      const bar = $('g'+(i+1));
      bar.style.left = (50 + Math.min(0, diff / 2)) + '%';
      bar.style.width = Math.abs(diff / 2) + '%';
      bar.style.background = diff < 0 ? 'var(--blue)' : 'var(--amber)';
      $('s'+(i+1)).textContent = fmt(diff);
    });
    $('s').textContent = fmt(c-a);
    $('grade').textContent = c === a ? '首尾相同' : c > a ? '末段较多' : '末段较少';
    $('weak').textContent = a === b && b === c ? '各段计数相同' : (b > Math.max(a,c) ? '中段最高' : b < Math.min(a,c) ? '中段最低' : '按等时长比较');
    $('presets').querySelectorAll('button').forEach(btn => btn.classList.toggle('on', btn.dataset.v === [a,b,c].join(',')));
  }
  controls.forEach(el => el.addEventListener('input',drawCounts));
  $('presets').querySelectorAll('button').forEach(btn => btn.onclick = () => {
    btn.dataset.v.split(',').forEach((n,i) => controls[i].value = n);
    drawCounts();
  });
  $('presets').querySelector('button').click();
})();

}
