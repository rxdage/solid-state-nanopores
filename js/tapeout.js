if (document.documentElement.lang === 'en') {
(function () {
  const root = document.getElementById('tp');
  if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const C = { sub: 'var(--fg2)', pat: 'var(--blue)', win: 'var(--amber)', qc: 'var(--sw)' };
  const GROUPS = [['sub', 'Wafer and film'], ['pat', 'Patterning'], ['win', 'Window and dicing'], ['qc', 'Tests and pore formation']];
  const STEPS = [
  {
    "g": "sub",
    "t": "Wafer",
    "name": "Wafer",
    "pic": "Silicon supports the device",
    "what": "A wafer holds many dies.",
    "mine": "Both wafer faces",
    "rec": "Wafer and incoming inspection",
    "tool": "Wafer map"
  },
  {
    "g": "sub",
    "t": "Deposit film",
    "name": "Film",
    "pic": "A film covers the silicon",
    "what": "Part of this film will span the window.",
    "mine": "Film and wafer interface",
    "rec": "Thickness map",
    "tool": "Film measurements"
  },
  {
    "g": "sub",
    "t": "Coating",
    "name": "Coating",
    "pic": "A coating protects the film",
    "what": "The cover keeps the film separate from its surroundings.",
    "mine": "Colors distinguish materials",
    "rec": "Layers and surface",
    "tool": "Process logs"
  },
  {
    "g": "pat",
    "t": "Lithography",
    "name": "Rear pattern",
    "pic": "Window pattern in the resist",
    "what": "The pattern marks the future window.",
    "mine": "Resist and window",
    "rec": "Mask revision",
    "tool": "Layout tool"
  },
  {
    "g": "pat",
    "t": "Transfer",
    "name": "Transfer",
    "pic": "The window area exposes silicon",
    "what": "An opening in the rear film defines the window region.",
    "mine": "Material at the opening",
    "rec": "Surface images",
    "tool": "Microscope"
  },
  {
    "g": "pat",
    "t": "Clean",
    "name": "Clean",
    "pic": "Temporary resist comes off",
    "what": "The pattern remains in the underlying film.",
    "mine": "Rear pattern edges",
    "rec": "Inspection log",
    "tool": "Micrographs"
  },
  {
    "g": "win",
    "t": "Open window",
    "name": "Window",
    "pic": "A cavity leaves a film at the front",
    "what": "The center is free of silicon. The frame still supports the film.",
    "mine": "Free and supported areas",
    "rec": "Window outline",
    "tool": "Metrology"
  },
  {
    "g": "win",
    "t": "Uncover",
    "name": "Exposed film",
    "pic": "The window film is exposed",
    "what": "The section shows the film and silicon frame that remain.",
    "mine": "Space on either side",
    "rec": "Film inspection",
    "tool": "Micrographs"
  },
  {
    "g": "win",
    "t": "Dicing",
    "name": "Dies",
    "pic": "A wafer separates into chips",
    "what": "Each chip has its own window.",
    "mine": "Cut lines and die edges",
    "rec": "Row and column",
    "tool": "Die map"
  },
  {
    "g": "qc",
    "t": "Metrology",
    "name": "Measurements",
    "pic": "Film thickness and window span",
    "what": "Compare dimensions across the wafer.",
    "mine": "Width vs. thickness",
    "rec": "Dimensions and shape",
    "tool": "Electron microscopy"
  },
  {
    "g": "qc",
    "t": "Form pore",
    "name": "Nanopore",
    "pic": "A pore crosses the free film",
    "what": "The enlarged pore connects the two sides of the membrane.",
    "mine": "Hole in the center",
    "rec": "Chip electrical record",
    "tool": "Array instrument"
  },
  {
    "g": "qc",
    "t": "Testing",
    "name": "Readout",
    "pic": "Electrolyte connects via the pore",
    "what": "Electrodes and a detector record ionic current over time.",
    "mine": "Path through the pore",
    "rec": "Trace and baseline noise",
    "tool": "Detector"
  }
];
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };
  const txt = (s, a, p) => { const e = el('text', a, p); e.textContent = s; return e; };

  const sv = document.getElementById('tp-flow'), info = document.getElementById('tp-info');
  const W = 106, GAP = 10, SG = 44, Y = 60, H = 50;
  const SX = i => i * (W + GAP) + (i >= 9 ? SG - GAP : 0);
  const SECS = [['Wafer fabrication', 0, 8], ['After fabrication', 9, 11]];
  el('rect', { x: SX(9) - SG / 2, y: 0, width: 1416 - SX(9) + SG / 2, height: 114, fill: 'var(--amber-soft)' }, sv);
  el('line', { x1: SX(9) - SG / 2, x2: SX(9) - SG / 2, y1: 0, y2: 114, stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, sv);
  SECS.forEach(([name, a, b]) => {
    const x0 = SX(a), x1 = SX(b) + W;
    txt(name, { x: x0, y: 17, 'font-size': 16.5, fill: 'var(--fg)', 'font-weight': 600, 'letter-spacing': 1 }, sv);
    el('polyline', { points: `${x0},30 ${x0},25 ${x1},25 ${x1},30`, fill: 'none', stroke: 'var(--fg3)', 'stroke-width': 1 }, sv);
  });
  GROUPS.forEach(([k, name], gi) => {
    const x = SX(gi * 3);
    el('rect', { x, y: 51, width: 3 * W + 2 * GAP, height: 2, fill: C[k] }, sv);
    txt(name, { x, y: 45, 'font-size': 13.5, fill: C[k], 'font-weight': 500, 'letter-spacing': 1 }, sv);
  });
  const boxes = STEPS.map((s, i) => {
    const x = SX(i);
    const g = el('g', { class: 'st', tabindex: 0, role: 'button', 'aria-label': s.name }, sv);
    el('rect', { class: 'bx', x: x + .5, y: Y, width: W - 1, height: H, fill: 'var(--bg2)', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    txt(String(i + 1).padStart(2, '0'), { x: x + 8, y: Y + 17, 'font-size': 12.5, fill: C[s.g], 'font-weight': 600, 'font-family': 'var(--num)' }, g);
    txt(s.t, { x: x + W / 2, y: Y + 37, 'font-size': 16.5, 'text-anchor': 'middle', fill: 'var(--fg)', 'font-weight': 500 }, g);
    g.addEventListener('click', () => select(i));
    g.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); select(i); } });
    return g;
  });

  const xs = document.getElementById('tp-xs'), cap = document.getElementById('tp-cap');
  const X0 = 70, X1 = 530, YT = 120, YB = 250, OL = 170, OR = 430, TL = 262, TR = 338;
  function drawXS(n) {
    xs.innerHTML = '';
    const g = el('g', {}, xs);
    txt('Front', { x: X0, y: 78, 'font-size': 18, fill: 'var(--fg3)' }, g);
    txt('Back', { x: X0, y: 312, 'font-size': 18, fill: 'var(--fg3)' }, g);
    if (n === 12) {
      el('rect', { x: X0, y: 62, width: X1 - X0, height: YT - 10 - 62, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
      el('polygon', { points: `${OL},${YB + 10} ${OR},${YB + 10} ${OR},${YB + 46} ${OL},${YB + 46}`, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
    }
    el('rect', { x: X0, y: YT, width: X1 - X0, height: YB - YT, fill: 'var(--bg3)', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    if (n >= 7) el('polygon', { points: `${OL},${YB + .5} ${OR},${YB + .5} ${TR},${YT - .5} ${TL},${YT - .5}`, fill: n === 12 ? 'var(--bg)' : 'var(--bg)' }, g);
    if (n >= 7 && n === 12) el('polygon', { points: `${OL},${YB} ${OR},${YB} ${TR},${YT} ${TL},${YT}`, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
    if (n >= 7) el('polyline', { points: `${OL},${YB} ${TL},${YT} ${TR},${YT} ${OR},${YB}`, fill: 'none', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    const seg = (x, w, y, h, fill, op) => el('rect', { x, y, width: w, height: h, fill, 'fill-opacity': op == null ? 1 : op }, g);
    if (n >= 2) {
      if (n >= 11) { seg(X0, 300 - 3 - X0, YT - 10, 10, 'var(--blue)'); seg(303, X1 - 303, YT - 10, 10, 'var(--blue)'); } else seg(X0, X1 - X0, YT - 10, 10, 'var(--blue)');
      if (n >= 5) { seg(X0, OL - X0, YB, 10, 'var(--blue)'); seg(OR, X1 - OR, YB, 10, 'var(--blue)'); } else seg(X0, X1 - X0, YB, 10, 'var(--blue)');
    }
    if (n >= 3 && n < 8) {
      seg(X0, X1 - X0, YT - 20, 10, 'var(--fg3)', .85);
      if (n >= 5) { seg(X0, OL - X0, YB + 10, 10, 'var(--fg3)', .85); seg(OR, X1 - OR, YB + 10, 10, 'var(--fg3)', .85); } else seg(X0, X1 - X0, YB + 10, 10, 'var(--fg3)', .85);
    }
    if (n === 4 || n === 5) { seg(X0, OL - X0, YB + 20, 14, 'var(--hw)'); seg(OR, X1 - OR, YB + 20, 14, 'var(--hw)'); }
    if (n === 4) txt('Pattern', { x: 300, y: YB + 46, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--hw)' }, g);
    if (n >= 9) [112, 488].forEach(x => el('line', { x1: x, x2: x, y1: 86, y2: 290, stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, g));
    if (n === 9) txt('Street', { x: 488, y: 78, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--amber)' }, g);
    if (n === 10) {
      el('line', { x1: TL, x2: TR, y1: 92, y2: 92, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
      [TL, TR].forEach(x => el('line', { x1: x, x2: x, y1: 86, y2: 98, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g));
      txt('Width', { x: 300, y: 80, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--amber)' }, g);
      el('line', { x1: 548, x2: 548, y1: YT - 10, y2: YT, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
      txt('Film', { x: 556, y: YT, 'font-size': 18, fill: 'var(--amber)' }, g);
    }
    if (n >= 11) el('circle', { cx: 301.5, cy: YT - 5, r: n === 11 ? 13 : 9, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
    if (n === 11) txt('Nanopore', { x: 322, y: YT - 20, 'font-size': 18, fill: 'var(--amber)' }, g);
    if (n === 12) {
      el('line', { x1: 301.5, x2: 301.5, y1: 70, y2: 200, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '2 5' }, g);
      txt('Ionic current', { x: 316, y: 190, 'font-size': 18, fill: 'var(--amber)' }, g);
      [[150, 52, '−'], [150, YB + 34, '+']].forEach(([x, y, s]) => { el('rect', { x: x - 26, y: y - 9, width: 52, height: 12, fill: 'var(--fg2)' }, g); txt(s, { x: x + 38, y: y + 2, 'font-size': 19, fill: 'var(--fg2)' }, g); });
    }

    const LG = [['var(--bg3)', 'Silicon'], ['var(--blue)', 'SiN film']];
    if (n >= 3 && n < 8) LG.push(['var(--fg3)', 'Coating']);
    if (n === 4 || n === 5) LG.push(['var(--hw)', 'Resist']);
    let lx = X0;
    LG.forEach(([c, t]) => { el('rect', { x: lx, y: 331, width: 16, height: 12, fill: c, stroke: 'var(--line2)', 'stroke-width': .6 }, g); const e = txt(t, { x: lx + 23, y: 344, 'font-size': 17, fill: 'var(--fg3)' }, g); lx += 23 + t.length * 17 + 22; });
  }

  const x3 = document.getElementById('tp-3d');
  const K = .92, OX = 34, OY = 150, DZ = 230, ZX = .55, ZY = .32;
  const M = { W: 460, T: 0, B: 130, OL: 100, OR: 360, TL: 192, TR: 268 };
  const ZB = (M.OR - M.OL) / 2, ZT = (M.TR - M.TL) / 2;
  const pj = (x, y, z) => (OX + K * (x + z * ZX)).toFixed(1) + ',' + (OY + K * (y - z * ZY)).toFixed(1);
  function draw3D(n) {
    x3.innerHTML = '';
    const g = el('g', {}, x3);
    const poly = (pts, fill, o) => el('polygon', Object.assign({ points: pts.map(p => pj(p[0], p[1], p[2])).join(' '), fill, stroke: 'var(--line2)', 'stroke-width': .8, 'stroke-linejoin': 'round' }, o || {}), g);
    const shade = (pts, op) => el('polygon', { points: pts.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#000', 'fill-opacity': op }, g);
    const SI = 'var(--bg3)', SIN = 'var(--blue)', PR = 'var(--fg3)', RES = 'var(--hw)';
    const prot = n >= 3 && n < 8, open = n >= 5, pit = n >= 7, resist = n === 4 || n === 5;
    const top = prot ? -20 : n >= 2 ? -10 : 0;

    const L = [];
    if (prot) L.push([-20, -10, PR, false]);
    if (n >= 2) L.push([-10, 0, SIN, false]);
    L.push([0, 130, SI, false]);
    if (n >= 2) L.push([130, 140, SIN, open]);
    if (prot) L.push([140, 150, PR, open]);
    if (resist) L.push([150, 164, RES, true]);
    if (n === 12) {
      const e0 = top - 44;
      poly([[0, e0, 0], [M.W, e0, 0], [M.W, e0, DZ], [0, e0, DZ]], 'var(--blue)', { 'fill-opacity': .14, stroke: 'var(--blue)', 'stroke-opacity': .5 });
      poly([[M.W, e0, 0], [M.W, e0, DZ], [M.W, top, DZ], [M.W, top, 0]], 'var(--blue)', { 'fill-opacity': .2, stroke: 'var(--blue)', 'stroke-opacity': .5 });
      poly([[0, e0, 0], [M.W, e0, 0], [M.W, top, 0], [0, top, 0]], 'var(--blue)', { 'fill-opacity': .12, stroke: 'var(--blue)', 'stroke-opacity': .5 });
    }
    if (pit) {
      el('polygon', { points: [[M.OL, 130, 0], [M.OR, 130, 0], [M.TR, 0, 0], [M.TL, 0, 0]].map(p => pj(p[0], p[1], p[2])).join(' '), fill: 'var(--bg)' }, g);
      const far = [[M.OL, 130, ZB], [M.OR, 130, ZB], [M.TR, 0, ZT], [M.TL, 0, ZT]], left = [[M.OL, 130, 0], [M.OL, 130, ZB], [M.TL, 0, ZT], [M.TL, 0, 0]];
      poly(far, SI); shade(far, .34); poly(left, SI); shade(left, .18);
      if (n === 12) el('polygon', { points: [[M.OL, 130, 0], [M.OR, 130, 0], [M.TR, 0, 0], [M.TL, 0, 0]].map(p => pj(p[0], p[1], p[2])).join(' '), fill: 'var(--blue)', 'fill-opacity': .2 }, g);
    }

    L.forEach(([y0, y1, c]) => { const q = [[M.W, y0, 0], [M.W, y0, DZ], [M.W, y1, DZ], [M.W, y1, 0]]; poly(q, c); shade(q, .26); });

    const tq = [[0, top, 0], [M.W, top, 0], [M.W, top, DZ], [0, top, DZ]];
    poly(tq, prot ? PR : n >= 2 ? SIN : SI);
    el('polygon', { points: tq.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#fff', 'fill-opacity': .1 }, g);
    if (pit) {
      const wq = [[M.TL, top, 0], [M.TR, top, 0], [M.TR, top, ZT], [M.TL, top, ZT]];
      el('polygon', { points: wq.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#fff', 'fill-opacity': prot ? .12 : .34, stroke: n === 10 ? 'var(--amber)' : 'var(--fg)', 'stroke-width': n === 10 ? 2 : 1, 'stroke-dasharray': n === 10 ? '' : '4 3' }, g);
    }

    L.forEach(([y0, y1, c, cutOpen]) => {
      if (c === SI && pit) { poly([[0, 0, 0], [M.TL, 0, 0], [M.OL, 130, 0], [0, 130, 0]], c); poly([[M.TR, 0, 0], [M.W, 0, 0], [M.W, 130, 0], [M.OR, 130, 0]], c); }
      else if (cutOpen) { poly([[0, y0, 0], [M.OL, y0, 0], [M.OL, y1, 0], [0, y1, 0]], c); poly([[M.OR, y0, 0], [M.W, y0, 0], [M.W, y1, 0], [M.OR, y1, 0]], c); }
      else poly([[0, y0, 0], [M.W, y0, 0], [M.W, y1, 0], [0, y1, 0]], c);
    });
    const P2 = (x, y, z) => pj(x, y, z).split(',').map(Number);
    const note = (t, x, y, z, dx, dy, col) => { const [a, b] = P2(x, y, z); txt(t, { x: a + dx, y: b + dy, 'font-size': 18, fill: col || 'var(--amber)', stroke: 'var(--bg)', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, g); };
    const seg3 = (a, b, o) => { const [x1, y1] = P2(a[0], a[1], a[2]), [x2, y2] = P2(b[0], b[1], b[2]); return el('line', Object.assign({ x1, y1, x2, y2, stroke: 'var(--amber)', 'stroke-width': 1.6 }, o || {}), g); };
    if (n === 4) note('Rear pattern', M.OL + 20, 164, 0, 0, 24, 'var(--hw)');
    if (n === 7) note('Window', M.TR, top, ZT, 12, -4);
    if (n >= 9) {
      [46, M.W - 46].forEach(x => seg3([x, top, 0], [x, top, DZ], { 'stroke-dasharray': '6 5' }));
      seg3([0, top, DZ - 46], [M.W, top, DZ - 46], { 'stroke-dasharray': '6 5' });
    }
    if (n === 9) note('Street', 46, top, DZ, 6, -8);
    if (n === 10) note('Width', M.TR, top, ZT, 12, -4);
    if (n >= 11) {
      const [cx, cy] = P2((M.TL + M.TR) / 2, top, 0);
      el('ellipse', { cx, cy: cy - 1, rx: n === 11 ? 11 : 8, ry: n === 11 ? 5 : 3.6, fill: 'var(--bg)', stroke: 'var(--amber)', 'stroke-width': 2 }, g);
    }
    if (n === 11) note('Nanopore', M.TR, top, ZT, 12, -4);
    if (n === 12) {
      const [cx, cy] = P2((M.TL + M.TR) / 2, top, 0);
      el('line', { x1: cx, x2: cx, y1: cy - 48, y2: cy + 84, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '2 5' }, g);
      note('Ionic current', (M.TL + M.TR) / 2, 60, 0, 14, 6);
      note('Electrolyte', M.W, top - 44, DZ, -64, 26, 'var(--blue)');
    }
    const [lx0, ly0] = P2(0, top, 0), [, ly1] = P2(0, 130, 0);
    txt('Front', { x: lx0, y: ly0 - (n === 12 ? 106 : 72), 'font-size': 18, fill: 'var(--fg3)' }, g);
    txt('Back', { x: lx0, y: ly1 + 52, 'font-size': 18, fill: 'var(--fg3)' }, g);
  }
  function select(i) {
    const s = STEPS[i];
    boxes.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
    drawXS(i + 1); draw3D(i + 1);
    cap.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b>${s.pic}`;
    info.innerHTML = `<h4>${s.name}<span class="grp" style="color:${C[s.g]}">${GROUPS.find(g => g[0] === s.g)[1]}</span></h4>
      <dl><dt>Structure</dt><dd>${s.what}</dd><dt>Location</dt><dd>${s.mine}</dd><dt>Records</dt><dd>${s.rec}</dd><dt>Tools</dt><dd>${s.tool}</dd>${i === 1 ? '<dt>Example</dt><dd><a class="go" data-flowx style="margin:0">Sample wafer and chip records ›</a></dd>' : ''}</dl>`;
    cur = i;
  }
  let cur = 6;
  document.getElementById('tp-prev').onclick = () => select((cur + 11) % 12);
  document.getElementById('tp-next').onclick = () => select((cur + 1) % 12);
  const q = +new URLSearchParams(location.search).get('step');
  select(q >= 1 && q <= 12 ? q - 1 : 6);

  const FX_STAGE = ['Wafer','Film','Pattern','Window','Chip','Test'];
  const FX_COL = ['var(--fg2)', 'var(--blue)', 'var(--amber)', 'var(--sw)', 'var(--fg3)', 'var(--hw)'];
  const fields = [
    'Wafer ID','Material','Specification','Incoming image','Film type','Thickness map','Surface log','Film image',
    'Mask version','Die position','Pattern check','Layout','Window outline','Width','Film condition','Result',
    'Chip ID','Wafer position','Device photo','Inspection','Trace','Baseline','Event list','Spectrum'
  ];
  const FX = fields.map((name,i) => [i+1, Math.floor(i/4), name, 25+(i*23)%58, 1+i%4, 13+(i*17)%65, 1+(i%5), (i+1)%4===0]);
  const fx = document.getElementById('tp-flowx');
  if (fx) {
    const nums = FX.reduce((a, r) => a + r[4] + r[6], 0), chars = FX.reduce((a, r) => a + r[3] + r[5], 0), gates = FX.filter(r => r[7]).length;
    const bar = (len, k) => `<i class="rd" style="width:${Math.round(Math.min(len, 96) * k)}px"></i>`;
    const row = (r, first) => `<div class="r${r[7] ? ' gate' : ''}" style="--c:${FX_COL[r[1]]}"><span class="st">${first ? FX_STAGE[r[1]] : ''}</span><span class="no">${r[0]}</span><span class="nm">${r[2]}</span><span class="pa">${bar(r[3], 1.75)}<em>${r[4] ? r[4] + (r[4] === 1 ? ' item' : ' items') : ''}</em></span><span class="nt">${bar(r[5], 1.45)}<em>${r[6] ? r[6] + (r[6] === 1 ? ' item' : ' items') : ''}</em></span></div>`;
    const half = Math.ceil(FX.length / 2);
    const col = part => '<div class="col"><div class="r hd"><span class="st">Stage</span><span class="no"></span><span class="nm">Entry</span><span class="pa">Measurements</span><span class="nt">Notes</span></div>' + part.map((r, i) => row(r, i === 0 || part[i - 1][1] !== r[1])).join('') + '</div>';
    fx.innerHTML = `<div class="top"><div><h3>Sample wafer and chip records</h3><p>Sample data. Bars show entry length. Numbers indicate field counts.</p></div>
      <div class="nums"><span><b>${FX.length}</b>records</span><span><b>${FX_STAGE.length}</b>stages</span><span><b>${nums}</b>fields</span><span><b>${gates}</b>summaries</span><span><b>${(chars / 1000).toFixed(1)}k</b>characters</span></div>
      <button class="btn" id="tp-fx-x">Close</button></div><div class="tb">${col(FX.slice(0, half))}${col(FX.slice(half))}</div>
      <p class="ft">Wafer ID and position link wafer-level records to individual chips.</p>`;
    const openFx = on => { fx.hidden = !on; };
    root.closest('.slide').addEventListener('click', e => { if (e.target.closest('[data-flowx]')) { e.preventDefault(); openFx(true); } else if (e.target.id === 'tp-fx-x') openFx(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !fx.hidden) { openFx(false); e.stopPropagation(); } }, true);
    document.addEventListener('pageshow', () => openFx(false));
    if (new URLSearchParams(location.search).get('flowx')) openFx(true);
  }
  window.TP = { select, STEPS };
})();

} else {
(function () {
  const root = document.getElementById('tp');
  if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const C = { sub: 'var(--fg2)', pat: 'var(--blue)', win: 'var(--amber)', qc: 'var(--sw)' };
  const GROUPS = [['sub', '衬底与薄膜'], ['pat', '图形化'], ['win', '成窗与切割'], ['qc', '量测、打孔与电学']];
  const STEPS = [
  {
    "g": "sub",
    "t": "硅片",
    "name": "硅片",
    "pic": "整片硅作为器件的支撑材料",
    "what": "一片晶圆可承载多个芯片单元。",
    "mine": "硅片两侧的平面",
    "rec": "晶圆规格与来料记录",
    "tool": "晶圆位置索引"
  },
  {
    "g": "sub",
    "t": "窗口膜沉积",
    "name": "窗口膜",
    "pic": "硅片表面覆盖薄膜",
    "what": "一部分薄膜将在窗口处悬空。",
    "mine": "薄膜与衬底的交界",
    "rec": "膜厚分布",
    "tool": "薄膜测量记录"
  },
  {
    "g": "sub",
    "t": "保护层",
    "name": "保护层",
    "pic": "窗口膜外侧的覆盖层",
    "what": "覆盖层将窗口膜与外部环境暂时隔开。",
    "mine": "不同颜色代表不同材料",
    "rec": "材料层次与表面状态",
    "tool": "工艺记录"
  },
  {
    "g": "pat",
    "t": "背面光刻",
    "name": "背面图形",
    "pic": "背面光刻胶中的窗口图形",
    "what": "光刻图形标出将要开窗的区域。",
    "mine": "光刻胶与窗口位置",
    "rec": "图形版本",
    "tool": "光罩版图平台"
  },
  {
    "g": "pat",
    "t": "图形转移",
    "name": "图形转移",
    "pic": "开窗区域露出硅衬底",
    "what": "背面薄膜上的开口限定窗口所在的区域。",
    "mine": "开口处的材料变化",
    "rec": "表面图像",
    "tool": "显微镜"
  },
  {
    "g": "pat",
    "t": "去胶清洗",
    "name": "表面清理",
    "pic": "图形转移后移除临时的光刻胶",
    "what": "图形已保留在下层薄膜中。",
    "mine": "背面图形的边缘",
    "rec": "表面检查记录",
    "tool": "显微图像"
  },
  {
    "g": "win",
    "t": "形成窗口",
    "name": "悬空窗口",
    "pic": "背面形成空腔，前侧留下薄膜",
    "what": "中央区域失去下方硅的支撑，周围的硅框仍托住薄膜。",
    "mine": "悬空区与支撑区",
    "rec": "窗口轮廓",
    "tool": "几何测量"
  },
  {
    "g": "win",
    "t": "去保护层",
    "name": "窗口膜表面",
    "pic": "覆盖层移除后，窗口膜露出",
    "what": "剖面显示最终保留的薄膜和硅框。",
    "mine": "薄膜两侧的空间",
    "rec": "膜面检查记录",
    "tool": "显微图像"
  },
  {
    "g": "win",
    "t": "晶圆分割",
    "name": "晶圆与芯片",
    "pic": "同一片晶圆分成多颗芯片",
    "what": "每颗芯片携带一个独立的窗口。",
    "mine": "切割道与芯片边界",
    "rec": "行列位置",
    "tool": "芯片位置索引"
  },
  {
    "g": "qc",
    "t": "量测",
    "name": "窗口与薄膜量测",
    "pic": "膜厚和窗口尺寸分属不同方向",
    "what": "尺寸记录用于比较不同位置的芯片。",
    "mine": "横向窗口与纵向膜厚",
    "rec": "尺寸和形貌",
    "tool": "电镜计量"
  },
  {
    "g": "qc",
    "t": "造孔",
    "name": "纳米孔",
    "pic": "悬空薄膜中出现贯穿的孔道",
    "what": "纳米孔连接薄膜两面的空间，图中孔径经过放大。",
    "mine": "薄膜中央的小孔",
    "rec": "单颗芯片的电学记录",
    "tool": "阵列打孔机"
  },
  {
    "g": "qc",
    "t": "电学检测",
    "name": "电学读出",
    "pic": "纳米孔连通两侧电解液",
    "what": "电极与检测仪记录离子电流随时间的变化。",
    "mine": "电流穿过孔道的路径",
    "rec": "电流波形与基线噪声",
    "tool": "单分子检测仪"
  }
];
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };
  const txt = (s, a, p) => { const e = el('text', a, p); e.textContent = s; return e; };

  const sv = document.getElementById('tp-flow'), info = document.getElementById('tp-info');
  const W = 106, GAP = 10, SG = 44, Y = 60, H = 50;
  const SX = i => i * (W + GAP) + (i >= 9 ? SG - GAP : 0);
  const SECS = [['FAB 内 · 流片', 0, 8], ['出片后 · 量测、打孔、检测', 9, 11]];
  el('rect', { x: SX(9) - SG / 2, y: 0, width: 1416 - SX(9) + SG / 2, height: 114, fill: 'var(--amber-soft)' }, sv);
  el('line', { x1: SX(9) - SG / 2, x2: SX(9) - SG / 2, y1: 0, y2: 114, stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, sv);
  SECS.forEach(([name, a, b]) => {
    const x0 = SX(a), x1 = SX(b) + W;
    txt(name, { x: x0, y: 17, 'font-size': 16.5, fill: 'var(--fg)', 'font-weight': 600, 'letter-spacing': 1 }, sv);
    el('polyline', { points: `${x0},30 ${x0},25 ${x1},25 ${x1},30`, fill: 'none', stroke: 'var(--fg3)', 'stroke-width': 1 }, sv);
  });
  GROUPS.forEach(([k, name], gi) => {
    const x = SX(gi * 3);
    el('rect', { x, y: 51, width: 3 * W + 2 * GAP, height: 2, fill: C[k] }, sv);
    txt(name, { x, y: 45, 'font-size': 13.5, fill: C[k], 'font-weight': 500, 'letter-spacing': 1 }, sv);
  });
  const boxes = STEPS.map((s, i) => {
    const x = SX(i);
    const g = el('g', { class: 'st', tabindex: 0, role: 'button', 'aria-label': s.name }, sv);
    el('rect', { class: 'bx', x: x + .5, y: Y, width: W - 1, height: H, fill: 'var(--bg2)', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    txt(String(i + 1).padStart(2, '0'), { x: x + 8, y: Y + 17, 'font-size': 12.5, fill: C[s.g], 'font-weight': 600, 'font-family': 'var(--num)' }, g);
    txt(s.t, { x: x + W / 2, y: Y + 37, 'font-size': 16.5, 'text-anchor': 'middle', fill: 'var(--fg)', 'font-weight': 500 }, g);
    g.addEventListener('click', () => select(i));
    g.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); select(i); } });
    return g;
  });

  const xs = document.getElementById('tp-xs'), cap = document.getElementById('tp-cap');
  const X0 = 70, X1 = 530, YT = 120, YB = 250, OL = 170, OR = 430, TL = 262, TR = 338;
  function drawXS(n) {
    xs.innerHTML = '';
    const g = el('g', {}, xs);
    txt('正面', { x: X0, y: 78, 'font-size': 18, fill: 'var(--fg3)' }, g);
    txt('背面', { x: X0, y: 312, 'font-size': 18, fill: 'var(--fg3)' }, g);
    if (n === 12) {
      el('rect', { x: X0, y: 62, width: X1 - X0, height: YT - 10 - 62, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
      el('polygon', { points: `${OL},${YB + 10} ${OR},${YB + 10} ${OR},${YB + 46} ${OL},${YB + 46}`, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
    }
    el('rect', { x: X0, y: YT, width: X1 - X0, height: YB - YT, fill: 'var(--bg3)', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    if (n >= 7) el('polygon', { points: `${OL},${YB + .5} ${OR},${YB + .5} ${TR},${YT - .5} ${TL},${YT - .5}`, fill: n === 12 ? 'var(--bg)' : 'var(--bg)' }, g);
    if (n >= 7 && n === 12) el('polygon', { points: `${OL},${YB} ${OR},${YB} ${TR},${YT} ${TL},${YT}`, fill: 'var(--blue)', 'fill-opacity': .16 }, g);
    if (n >= 7) el('polyline', { points: `${OL},${YB} ${TL},${YT} ${TR},${YT} ${OR},${YB}`, fill: 'none', stroke: 'var(--line2)', 'stroke-width': 1 }, g);
    const seg = (x, w, y, h, fill, op) => el('rect', { x, y, width: w, height: h, fill, 'fill-opacity': op == null ? 1 : op }, g);
    if (n >= 2) {
      if (n >= 11) { seg(X0, 300 - 3 - X0, YT - 10, 10, 'var(--blue)'); seg(303, X1 - 303, YT - 10, 10, 'var(--blue)'); } else seg(X0, X1 - X0, YT - 10, 10, 'var(--blue)');
      if (n >= 5) { seg(X0, OL - X0, YB, 10, 'var(--blue)'); seg(OR, X1 - OR, YB, 10, 'var(--blue)'); } else seg(X0, X1 - X0, YB, 10, 'var(--blue)');
    }
    if (n >= 3 && n < 8) {
      seg(X0, X1 - X0, YT - 20, 10, 'var(--fg3)', .85);
      if (n >= 5) { seg(X0, OL - X0, YB + 10, 10, 'var(--fg3)', .85); seg(OR, X1 - OR, YB + 10, 10, 'var(--fg3)', .85); } else seg(X0, X1 - X0, YB + 10, 10, 'var(--fg3)', .85);
    }
    if (n === 4 || n === 5) { seg(X0, OL - X0, YB + 20, 14, 'var(--hw)'); seg(OR, X1 - OR, YB + 20, 14, 'var(--hw)'); }
    if (n === 4) txt('开窗图形', { x: 300, y: YB + 46, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--hw)' }, g);
    if (n >= 9) [112, 488].forEach(x => el('line', { x1: x, x2: x, y1: 86, y2: 290, stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, g));
    if (n === 9) txt('切割道', { x: 488, y: 78, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--amber)' }, g);
    if (n === 10) {
      el('line', { x1: TL, x2: TR, y1: 92, y2: 92, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
      [TL, TR].forEach(x => el('line', { x1: x, x2: x, y1: 86, y2: 98, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g));
      txt('窗口尺寸', { x: 300, y: 80, 'font-size': 18, 'text-anchor': 'middle', fill: 'var(--amber)' }, g);
      el('line', { x1: 548, x2: 548, y1: YT - 10, y2: YT, stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
      txt('膜厚', { x: 556, y: YT, 'font-size': 18, fill: 'var(--amber)' }, g);
    }
    if (n >= 11) el('circle', { cx: 301.5, cy: YT - 5, r: n === 11 ? 13 : 9, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 1.5 }, g);
    if (n === 11) txt('纳米孔', { x: 322, y: YT - 20, 'font-size': 18, fill: 'var(--amber)' }, g);
    if (n === 12) {
      el('line', { x1: 301.5, x2: 301.5, y1: 70, y2: 200, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '2 5' }, g);
      txt('离子电流', { x: 316, y: 190, 'font-size': 18, fill: 'var(--amber)' }, g);
      [[150, 52, '−'], [150, YB + 34, '+']].forEach(([x, y, s]) => { el('rect', { x: x - 26, y: y - 9, width: 52, height: 12, fill: 'var(--fg2)' }, g); txt(s, { x: x + 38, y: y + 2, 'font-size': 19, fill: 'var(--fg2)' }, g); });
    }

    const LG = [['var(--bg3)', '硅'], ['var(--blue)', '氮化硅（窗口膜）']];
    if (n >= 3 && n < 8) LG.push(['var(--fg3)', '保护层']);
    if (n === 4 || n === 5) LG.push(['var(--hw)', '光刻胶']);
    let lx = X0;
    LG.forEach(([c, t]) => { el('rect', { x: lx, y: 331, width: 16, height: 12, fill: c, stroke: 'var(--line2)', 'stroke-width': .6 }, g); const e = txt(t, { x: lx + 23, y: 344, 'font-size': 17, fill: 'var(--fg3)' }, g); lx += 23 + t.length * 17 + 22; });
  }

  const x3 = document.getElementById('tp-3d');
  const K = .92, OX = 34, OY = 150, DZ = 230, ZX = .55, ZY = .32;
  const M = { W: 460, T: 0, B: 130, OL: 100, OR: 360, TL: 192, TR: 268 };
  const ZB = (M.OR - M.OL) / 2, ZT = (M.TR - M.TL) / 2;
  const pj = (x, y, z) => (OX + K * (x + z * ZX)).toFixed(1) + ',' + (OY + K * (y - z * ZY)).toFixed(1);
  function draw3D(n) {
    x3.innerHTML = '';
    const g = el('g', {}, x3);
    const poly = (pts, fill, o) => el('polygon', Object.assign({ points: pts.map(p => pj(p[0], p[1], p[2])).join(' '), fill, stroke: 'var(--line2)', 'stroke-width': .8, 'stroke-linejoin': 'round' }, o || {}), g);
    const shade = (pts, op) => el('polygon', { points: pts.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#000', 'fill-opacity': op }, g);
    const SI = 'var(--bg3)', SIN = 'var(--blue)', PR = 'var(--fg3)', RES = 'var(--hw)';
    const prot = n >= 3 && n < 8, open = n >= 5, pit = n >= 7, resist = n === 4 || n === 5;
    const top = prot ? -20 : n >= 2 ? -10 : 0;

    const L = [];
    if (prot) L.push([-20, -10, PR, false]);
    if (n >= 2) L.push([-10, 0, SIN, false]);
    L.push([0, 130, SI, false]);
    if (n >= 2) L.push([130, 140, SIN, open]);
    if (prot) L.push([140, 150, PR, open]);
    if (resist) L.push([150, 164, RES, true]);
    if (n === 12) {
      const e0 = top - 44;
      poly([[0, e0, 0], [M.W, e0, 0], [M.W, e0, DZ], [0, e0, DZ]], 'var(--blue)', { 'fill-opacity': .14, stroke: 'var(--blue)', 'stroke-opacity': .5 });
      poly([[M.W, e0, 0], [M.W, e0, DZ], [M.W, top, DZ], [M.W, top, 0]], 'var(--blue)', { 'fill-opacity': .2, stroke: 'var(--blue)', 'stroke-opacity': .5 });
      poly([[0, e0, 0], [M.W, e0, 0], [M.W, top, 0], [0, top, 0]], 'var(--blue)', { 'fill-opacity': .12, stroke: 'var(--blue)', 'stroke-opacity': .5 });
    }
    if (pit) {
      el('polygon', { points: [[M.OL, 130, 0], [M.OR, 130, 0], [M.TR, 0, 0], [M.TL, 0, 0]].map(p => pj(p[0], p[1], p[2])).join(' '), fill: 'var(--bg)' }, g);
      const far = [[M.OL, 130, ZB], [M.OR, 130, ZB], [M.TR, 0, ZT], [M.TL, 0, ZT]], left = [[M.OL, 130, 0], [M.OL, 130, ZB], [M.TL, 0, ZT], [M.TL, 0, 0]];
      poly(far, SI); shade(far, .34); poly(left, SI); shade(left, .18);
      if (n === 12) el('polygon', { points: [[M.OL, 130, 0], [M.OR, 130, 0], [M.TR, 0, 0], [M.TL, 0, 0]].map(p => pj(p[0], p[1], p[2])).join(' '), fill: 'var(--blue)', 'fill-opacity': .2 }, g);
    }

    L.forEach(([y0, y1, c]) => { const q = [[M.W, y0, 0], [M.W, y0, DZ], [M.W, y1, DZ], [M.W, y1, 0]]; poly(q, c); shade(q, .26); });

    const tq = [[0, top, 0], [M.W, top, 0], [M.W, top, DZ], [0, top, DZ]];
    poly(tq, prot ? PR : n >= 2 ? SIN : SI);
    el('polygon', { points: tq.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#fff', 'fill-opacity': .1 }, g);
    if (pit) {
      const wq = [[M.TL, top, 0], [M.TR, top, 0], [M.TR, top, ZT], [M.TL, top, ZT]];
      el('polygon', { points: wq.map(p => pj(p[0], p[1], p[2])).join(' '), fill: '#fff', 'fill-opacity': prot ? .12 : .34, stroke: n === 10 ? 'var(--amber)' : 'var(--fg)', 'stroke-width': n === 10 ? 2 : 1, 'stroke-dasharray': n === 10 ? '' : '4 3' }, g);
    }

    L.forEach(([y0, y1, c, cutOpen]) => {
      if (c === SI && pit) { poly([[0, 0, 0], [M.TL, 0, 0], [M.OL, 130, 0], [0, 130, 0]], c); poly([[M.TR, 0, 0], [M.W, 0, 0], [M.W, 130, 0], [M.OR, 130, 0]], c); }
      else if (cutOpen) { poly([[0, y0, 0], [M.OL, y0, 0], [M.OL, y1, 0], [0, y1, 0]], c); poly([[M.OR, y0, 0], [M.W, y0, 0], [M.W, y1, 0], [M.OR, y1, 0]], c); }
      else poly([[0, y0, 0], [M.W, y0, 0], [M.W, y1, 0], [0, y1, 0]], c);
    });
    const P2 = (x, y, z) => pj(x, y, z).split(',').map(Number);
    const note = (t, x, y, z, dx, dy, col) => { const [a, b] = P2(x, y, z); txt(t, { x: a + dx, y: b + dy, 'font-size': 18, fill: col || 'var(--amber)', stroke: 'var(--bg)', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, g); };
    const seg3 = (a, b, o) => { const [x1, y1] = P2(a[0], a[1], a[2]), [x2, y2] = P2(b[0], b[1], b[2]); return el('line', Object.assign({ x1, y1, x2, y2, stroke: 'var(--amber)', 'stroke-width': 1.6 }, o || {}), g); };
    if (n === 4) note('背面开窗图形', M.OL + 20, 164, 0, 0, 24, 'var(--hw)');
    if (n === 7) note('悬空窗', M.TR, top, ZT, 12, -4);
    if (n >= 9) {
      [46, M.W - 46].forEach(x => seg3([x, top, 0], [x, top, DZ], { 'stroke-dasharray': '6 5' }));
      seg3([0, top, DZ - 46], [M.W, top, DZ - 46], { 'stroke-dasharray': '6 5' });
    }
    if (n === 9) note('切割道', 46, top, DZ, 6, -8);
    if (n === 10) note('窗口尺寸', M.TR, top, ZT, 12, -4);
    if (n >= 11) {
      const [cx, cy] = P2((M.TL + M.TR) / 2, top, 0);
      el('ellipse', { cx, cy: cy - 1, rx: n === 11 ? 11 : 8, ry: n === 11 ? 5 : 3.6, fill: 'var(--bg)', stroke: 'var(--amber)', 'stroke-width': 2 }, g);
    }
    if (n === 11) note('纳米孔', M.TR, top, ZT, 12, -4);
    if (n === 12) {
      const [cx, cy] = P2((M.TL + M.TR) / 2, top, 0);
      el('line', { x1: cx, x2: cx, y1: cy - 48, y2: cy + 84, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '2 5' }, g);
      note('离子电流', (M.TL + M.TR) / 2, 60, 0, 14, 6);
      note('电解液', M.W, top - 44, DZ, -64, 26, 'var(--blue)');
    }
    const [lx0, ly0] = P2(0, top, 0), [, ly1] = P2(0, 130, 0);
    txt('正面', { x: lx0, y: ly0 - (n === 12 ? 106 : 72), 'font-size': 18, fill: 'var(--fg3)' }, g);
    txt('背面', { x: lx0, y: ly1 + 52, 'font-size': 18, fill: 'var(--fg3)' }, g);
  }
  function select(i) {
    const s = STEPS[i];
    boxes.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
    drawXS(i + 1); draw3D(i + 1);
    cap.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b>${s.pic}`;
    info.innerHTML = `<h4>${s.name}<span class="grp" style="color:${C[s.g]}">${GROUPS.find(g => g[0] === s.g)[1]}</span></h4>
      <dl><dt>结构说明</dt><dd>${s.what}</dd><dt>图中位置</dt><dd>${s.mine}</dd><dt>相关记录</dt><dd>${s.rec}</dd><dt>相关工具</dt><dd>${s.tool}</dd>${i === 1 ? '<dt>示例</dt><dd><a class="go" data-flowx style="margin:0">晶圆与芯片的记录示例 ›</a></dd>' : ''}</dl>`;
    cur = i;
  }
  let cur = 6;
  document.getElementById('tp-prev').onclick = () => select((cur + 11) % 12);
  document.getElementById('tp-next').onclick = () => select((cur + 1) % 12);
  const q = +new URLSearchParams(location.search).get('step');
  select(q >= 1 && q <= 12 ? q - 1 : 6);

  const FX_STAGE = ['衬底','薄膜','图形','窗口','芯片','测量'];
  const FX_COL = ['var(--fg2)', 'var(--blue)', 'var(--amber)', 'var(--sw)', 'var(--fg3)', 'var(--hw)'];
  const fields = [
    '晶圆身份','材料类别','规格文件','来料图像','薄膜类别','膜厚分布','表面记录','薄膜图像',
    '光罩版本','芯片位置','图形检查','版图预览','窗口轮廓','窗口尺寸','膜面状态','检查结果',
    '芯片身份','晶圆位置','器件照片','检查记录','波形记录','基线统计','事件表','频谱图'
  ];
  const FX = fields.map((name,i) => [i+1, Math.floor(i/4), name, 25+(i*23)%58, 1+i%4, 13+(i*17)%65, 1+(i%5), (i+1)%4===0]);
  const fx = document.getElementById('tp-flowx');
  if (fx) {
    const nums = FX.reduce((a, r) => a + r[4] + r[6], 0), chars = FX.reduce((a, r) => a + r[3] + r[5], 0), gates = FX.filter(r => r[7]).length;
    const bar = (len, k) => `<i class="rd" style="width:${Math.round(Math.min(len, 96) * k)}px"></i>`;
    const row = (r, first) => `<div class="r${r[7] ? ' gate' : ''}" style="--c:${FX_COL[r[1]]}"><span class="st">${first ? FX_STAGE[r[1]] : ''}</span><span class="no">${r[0]}</span><span class="nm">${r[2]}</span><span class="pa">${bar(r[3], 1.75)}<em>${r[4] ? r[4] + ' 项' : ''}</em></span><span class="nt">${bar(r[5], 1.45)}<em>${r[6] ? r[6] + ' 项' : ''}</em></span></div>`;
    const half = Math.ceil(FX.length / 2);
    const col = part => '<div class="col"><div class="r hd"><span class="st">阶段</span><span class="no"></span><span class="nm">内容</span><span class="pa">测量记录</span><span class="nt">补充说明</span></div>' + part.map((r, i) => row(r, i === 0 || part[i - 1][1] !== r[1])).join('') + '</div>';
    fx.innerHTML = `<div class="top"><div><h3>晶圆与芯片的记录示例</h3><p>模拟数据。条形长度代表记录篇幅，数字代表字段数。</p></div>
      <div class="nums"><span><b>${FX.length}</b>条记录</span><span><b>${FX_STAGE.length}</b>个阶段</span><span><b>${nums}</b>个字段</span><span><b>${gates}</b>组小结</span><span><b>${(chars / 1000).toFixed(1)}k</b>字说明</span></div>
      <button class="btn" id="tp-fx-x">关闭</button></div><div class="tb">${col(FX.slice(0, half))}${col(FX.slice(half))}</div>
      <p class="ft">有些记录对应整片晶圆，另一些对应单颗芯片。两类记录通过晶圆身份与位置关联。</p>`;
    const openFx = on => { fx.hidden = !on; };
    root.closest('.slide').addEventListener('click', e => { if (e.target.closest('[data-flowx]')) { e.preventDefault(); openFx(true); } else if (e.target.id === 'tp-fx-x') openFx(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !fx.hidden) { openFx(false); e.stopPropagation(); } }, true);
    document.addEventListener('pageshow', () => openFx(false));
    if (new URLSearchParams(location.search).get('flowx')) openFx(true);
  }
  window.TP = { select, STEPS };
})();

}
