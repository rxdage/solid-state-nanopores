if (document.documentElement.lang === 'en') {
(function () {
  const root = document.getElementById('nz');
  if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const D = window.SPECTRA;
  const C = { fw: 'var(--fw)', hw: 'var(--hw)', sw: 'var(--sw)', gd: 'var(--chip)', navy: 'var(--fg)', gold: 'var(--amber)' };
  const TAG = { fw: 'Firmware', hw: 'Hardware', sw: 'Software', gd: 'Chip' };

  const ITEMS = {
  "usb": {
    "no": "①",
    "name": "Comb",
    "f": "Equally spaced peaks",
    "src": "Periodic pulses can generate a fundamental and harmonics.",
    "fix": [
      [
        "sw",
        "Compare the spacing of adjacent peaks."
      ]
    ],
    "eff": "A broadband background remains after reducing the comb.",
    "st": "Illustration",
    "parts": [
      "boards",
      "shield",
      "shell"
    ],
    "blocks": [
      "fx2",
      "fpga",
      "sw_comb"
    ],
    "fam": "usb"
  },
  "single": {
    "no": "②",
    "name": "Narrow peak",
    "f": "Isolated spike",
    "src": "A periodic signal can leave a narrow spectral peak.",
    "fix": [
      [
        "fw",
        "Compare peak positions across recordings."
      ]
    ],
    "eff": "Matching positions alone do not identify a source.",
    "st": "Illustration",
    "parts": [
      "boards"
    ],
    "blocks": [
      "fpga"
    ],
    "fam": "single"
  },
  "alias": {
    "no": "③",
    "name": "Aliased peaks",
    "f": "Group of lower peaks",
    "src": "Sampling can make high frequencies appear lower.",
    "fix": [
      [
        "fw",
        "Compare traces in the same band."
      ]
    ],
    "eff": "One group of narrow peaks weakens. Others remain.",
    "st": "Illustration",
    "parts": [
      "boards",
      "rear"
    ],
    "blocks": [
      "fx2"
    ],
    "fam": "alias"
  },
  "dcdc": {
    "no": "④",
    "name": "Supply ripple",
    "f": "Two peaks at higher frequencies",
    "src": "Periodic supply variations may appear in current recordings.",
    "fix": [
      [
        "hw",
        "Check whether one frequency is a multiple of the other."
      ]
    ],
    "eff": "The low band illustrates folding from outside the band.",
    "st": "Illustration",
    "parts": [
      "boards"
    ],
    "blocks": [
      "dcdc",
      "ana",
      "sw_cic"
    ],
    "fam": "dcdc"
  },
  "kick": {
    "no": "⑤",
    "name": "Sampling peak",
    "f": "Isolated high peak",
    "src": "Digital sampling can produce periodic disturbances.",
    "fix": [
      [
        "hw",
        "Compare the peak with nearby background."
      ]
    ],
    "eff": "Check measurement conditions to identify the source.",
    "st": "Illustration",
    "parts": [
      "boards"
    ],
    "blocks": [
      "adc"
    ],
    "fam": "kick"
  },
  "floor": {
    "no": "⑥",
    "name": "Noise floor",
    "f": "Broadband noise",
    "src": "Many small random fluctuations produce a continuous background.",
    "fix": [
      [
        "sw",
        "Compare background at different bandwidths."
      ]
    ],
    "eff": "Lower bandwidth can also reduce the depth of brief events.",
    "st": "Illustration",
    "parts": [
      "shield"
    ],
    "blocks": [
      "tia",
      "adc",
      "sw_cic",
      "sw_lp"
    ],
    "fam": "floor"
  },
  "bias": {
    "no": "⑦",
    "name": "Chip capacitance",
    "f": "Frequency-dependent background",
    "src": "A changing voltage drives current through a capacitance.",
    "fix": [
      [
        "gd",
        "Locate the chip in the flow cell view."
      ]
    ],
    "eff": "The same chip can behave differently across bands.",
    "st": "Illustration",
    "parts": [
      "cell"
    ],
    "blocks": [
      "dac",
      "lpf",
      "rc",
      "cell"
    ],
    "fam": null,
    "dev": "cell",
    "dparts": [
      "chip"
    ]
  }
};
  const PARTS = {
    shell: { n: 1, t: 'Enclosure', s: 'The case protects the instrument and contributes to shielding.', it: ['usb', 'alias'], p: [0.4042, 0.25], bb: [0.2104, 0.1083, 0.5656, 0.4483] },
    front: { n: 2, t: 'Front panel', s: 'The flow cell slides into the front opening.', it: ['usb'], p: [0.2135, 0.4233], bb: [0.1208, 0.3217, 0.3052, 0.5283] },
    rear: { n: 3, t: 'Rear panel · Type-C', s: 'Power and data connections sit at the rear.', it: ['alias'], p: [0.5667, 0.14], bb: [0.4479, 0.0633, 0.6188, 0.2367] },
    bay: { n: 4, t: 'Shield and bay', s: 'The flow cell sits at the front, ahead of the acquisition circuit.', it: ['usb'], p: [0.3542, 0.5683], bb: [0.2469, 0.475, 0.4406, 0.6817] },
    shield: { n: 5, t: 'Preamp shield', s: 'The preamp converts very small currents into voltages.', it: ['floor', 'usb'], p: [0.4448, 0.5183], bb: [0.3708, 0.4617, 0.4781, 0.62] },
    cell: { n: 6, t: 'Cell and chip', s: 'The chip separates the reservoirs. Ions cross through the pore.', it: ['bias'], p: [0.1875, 0.7067], bb: [0.1635, 0.6683, 0.2115, 0.7467] },
    boards: { n: 7, t: 'Circuit board', s: 'The board acquires, converts and transfers signals.', it: ['alias', 'usb', 'single', 'dcdc', 'kick'], p: [0.4635, 0.6317], bb: [0.2948, 0.585, 0.5344, 0.7267] }
  };

  const BLOCKS = {
  "cell": {
    "t": "Cell and chip",
    "s": "Electrodes sense ionic current through the pore."
  },
  "tia": {
    "t": "Transimpedance amplifier",
    "s": "Converts current to voltage for acquisition."
  },
  "amp2": {
    "t": "Conditioning",
    "s": "Adjusts amplitude and bandwidth."
  },
  "adc": {
    "t": "ADC",
    "s": "Converts analog voltages to digital samples at regular intervals."
  },
  "fpga": {
    "t": "Digital logic",
    "s": "Manages timing and digital records."
  },
  "fx2": {
    "t": "Interface",
    "s": "Transfers data to the computer."
  },
  "host": {
    "t": "Computer",
    "s": "Displays waveforms and calculates statistics."
  },
  "dac": {
    "t": "Bias voltage",
    "s": "Sets the potential difference for measurement."
  },
  "lpf": {
    "t": "Low-pass filter",
    "s": "Attenuates high frequencies."
  },
  "rc": {
    "t": "Electrodes",
    "s": "Connects the circuit to the solution."
  },
  "ana": {
    "t": "Analog supply",
    "s": "Powers analog circuits."
  },
  "dcdc": {
    "t": "Power conversion",
    "s": "Provides voltages to the modules."
  },
  "usb5": {
    "t": "External power",
    "s": "Supplies the instrument."
  },
  "sw_comb": {
    "t": "Periodic signals",
    "what": "Evenly spaced peaks",
    "how": "Identify periodic fluctuations.",
    "eff": "Comb peaks become smaller.",
    "lim": "Changing the period shifts the peaks.",
    "st": "Illustration",
    "view": "raw",
    "it": [
      "usb"
    ],
    "filter": true,
    "show": {
      "before": true,
      "fw": true,
      "sw": true
    }
  },
  "sw_cic": {
    "t": "Anti-aliasing",
    "what": "Folding to low frequencies",
    "how": "Limit bandwidth before downsampling.",
    "eff": "Less interference from higher frequencies.",
    "lim": "Noise within the retained band remains.",
    "st": "Illustration",
    "view": "qc",
    "it": [
      "floor",
      "dcdc",
      "kick"
    ],
    "filter": true
  },
  "sw_lp": {
    "t": "Low-pass filter",
    "what": "Brief fluctuations and resolution",
    "how": "Compare traces at different bandwidths.",
    "eff": "Smoother trace with fewer fast fluctuations.",
    "lim": "Very brief events may shrink or disappear.",
    "st": "Illustration",
    "view": "raw",
    "it": [
      "floor"
    ],
    "filter": true
  }
};
  const WTXT = {
  "cell": "A brief deviation from the open-pore baseline.",
  "tia": "Current changes become voltage changes.",
  "amp2": "Bandwidth affects amplitude and pulse edges.",
  "adc": "A continuous trace becomes discrete samples.",
  "fpga": "Samples follow time order.",
  "fx2": "The trace splits into packets.",
  "host": "Software reconstructs current over time.",
  "dac": "DC supplies can fluctuate.",
  "lpf": "High-frequency fluctuations decrease.",
  "rc": "Voltage changes near electrodes can alter current.",
  "ana": "Voltage fluctuations can affect analog signals.",
  "dcdc": "Periodic fluctuations produce supply ripple.",
  "usb5": "Supply voltage may show transients.",
  "sw_comb": "Reduced periodic variation with a brief dip still visible.",
  "sw_cic": "Fewer samples and less high-frequency variation.",
  "sw_lp": "Slower pulse edges and less fast variation."
};
  const itemsOfBlock = id => Object.keys(ITEMS).filter(k => ITEMS[k].blocks.includes(id));
  const CPARTS = {
    half: { n: 1, t: 'Acrylic plate × 2', s: 'Two plates grip the chip and form two reservoirs.', it: [], p: [0.3283,0.3361], bb: [0.1862,0.2861,0.8508,0.9464] },
    gasket: { n: 2, t: 'Silicone gasket × 2', s: 'The flexible gasket seals the chip against the cell.', it: [], p: [0.4835,0.4848], bb: [0.4542,0.5298,0.5829,0.648] },
    chip: { n: 3, t: 'SiN nanopore chip', s: 'A nanopore crosses the membrane at the center.', it: ['bias'], p: [0.5188,0.6783], bb: [0.5068,0.5583,0.5295,0.6183] },
    elec: { n: 4, t: 'Silver electrode + Silicone plug × 2', s: 'Each electrode contacts one reservoir.', it: [], p: [0.6809,0.2643], bb: [0.3038,0.054,0.7534,0.4237] },
    screw: { n: 5, t: 'Fastener', s: 'Fasteners hold the cell together.', it: [], p: [0.1133,0.6722], bb: [0.0881,0.2802,0.3497,0.6272] }
  };
  const DEVS = {
    alpha: { parts: PARTS, img: 'img/alpha_explode.webp', alt: 'Spect Alpha exploded view', hint: 'Spect Alpha Exploded view', dt: 'Part function' },
    cell: { parts: CPARTS, img: 'img/cell_old_explode.webp', alt: 'Exploded first-generation flow cell', hint: 'First-generation flow cell · Gasket shown schematically. Chip and gasket enlarged.', dt: 'In the flow cell' },
    board: { parts: {}, img: null, hint: 'Functional blocks and signals', dt: '' }
  };
  let dev = 'alpha';
  const P_ = () => DEVS[dev].parts;
  const IMG = { l: 9.6, t: -2.9, w: 147.2, h: 92 };

  const ex = document.getElementById('nz-ex'), inn = document.getElementById('nz-in'), hl = document.getElementById('nz-hl'), plab = document.getElementById('nz-part');
  const exImg = ex.querySelector('img');
  function buildHots() {
    ex.querySelectorAll('.hot').forEach(h => h.remove());
    Object.entries(P_()).forEach(([k, p]) => {
      const d = document.createElement('div');
      d.className = 'hot'; d.dataset.part = k; d.textContent = p.n;
      d.style.left = (p.p[0] * 100) + '%'; d.style.top = (p.p[1] * 100) + '%';
      d.title = p.t;
      d.onclick = () => selectPart(k);
      inn.appendChild(d);
    });
  }
  const devs = document.createElement('div');
  devs.className = 'devs';
  devs.innerHTML = '<div class="seg"><button data-dev="alpha" class="on">Spect Alpha</button><button data-dev="cell">Flow cell</button><button data-dev="board">Circuit board</button></div>';
  ex.appendChild(devs);

  const onDrag = (i, last) => {
    hl.classList.remove('on'); ex.querySelectorAll('.hot').forEach(h => h.classList.remove('on', 'rel')); selPart = null;
    plab.innerHTML = i === last ? idle() : 'Drag to separate<small>Drag fully right to select a part</small>';
    if (zoom) setZoom(zoom.t === 'part' ? null : { t: 'fit' }, true);
  };
  const mkX = (dir, d, lazy) => window.Explode ? window.Explode(ex, { dir: 'img/frames/' + dir, n: 48, full: DEVS[d].img, onChange: onDrag, lazy }) : null;
  const xp = mkX('alpha', 'alpha'), xpC = mkX('cell_old', 'cell', true);
  if (xpC) xpC.show(false);
  const X = () => dev === 'alpha' ? xp : dev === 'cell' ? xpC : null;

  const FIT = { alpha: [[0.215, 0.532, 0.587, 0.914], [0.12, 0.064, 0.738, 1]], cell: [[0.354,0.352,0.73,0.885], [0.088,0.053,0.932,0.997]] };
  const zm = document.createElement('div');
  zm.className = 'zm';
  zm.innerHTML = '<button data-z="in">Zoom</button><button data-z="out" disabled>Reset</button>';
  ex.appendChild(zm);
  let zoom = null, selPart = null;
  const PAD = { x: 28, t: 54, b: 58 };
  function frameBox() { const x = X(), F = FIT[dev]; const u = x ? +x.bar.querySelector('input').value / x.last : 1; return F[0].map((v, i) => v + (F[1][i] - v) * u); }
  function applyZoom(bb, smax, smin, fast) {
    inn.classList.toggle('fast', !!fast);
    let s = 1;
    if (bb) {
      const W = ex.clientWidth, H = ex.clientHeight, w = inn.offsetWidth, h = inn.offsetHeight, aw = W - 2 * PAD.x, ah = H - PAD.t - PAD.b;
      s = Math.max(smin, Math.min(aw / ((bb[2] - bb[0]) * w), ah / ((bb[3] - bb[1]) * h), smax));
      const tx = w / 2 - s * (bb[0] + bb[2]) / 2 * w, ty = PAD.t + ah / 2 - s * (bb[1] + bb[3]) / 2 * h;
      inn.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(3)})`;
    } else inn.style.transform = '';
    inn.style.setProperty('--z', s.toFixed(3));
    ex.classList.toggle('zoomed', s > 1.02);
    return s;
  }
  function setZoom(z, fast) {
    zoom = z;
    if (!z) applyZoom(null, 1, 1, fast);
    else if (z.t === 'part') { const b = P_()[z.k].bb, mx = (b[2] - b[0]) * .22, my = (b[3] - b[1]) * .22; applyZoom([b[0] - mx, b[1] - my, b[2] + mx, b[3] + my], 3, 1.3, fast); }
    else applyZoom(frameBox(), 2.6, z.min || 1, fast);
    zm.querySelector('[data-z="out"]').disabled = !zoom;
    ex.querySelectorAll('.hot').forEach(h => { const q = P_()[h.dataset.part]; if (!q) return; const c = zoom && zoom.t === 'part' && zoom.k === h.dataset.part ? [q.bb[0], q.bb[1]] : q.p; h.style.left = (c[0] * 100) + '%'; h.style.top = (c[1] * 100) + '%'; });
  }
  zm.querySelector('[data-z="in"]').onclick = () => {
    if (selPart && hl.classList.contains('on')) return setZoom({ t: 'part', k: selPart });
    setZoom({ t: 'fit' });
    if (!ex.classList.contains('zoomed')) setZoom({ t: 'fit', min: 1.5 });
  };
  zm.querySelector('[data-z="out"]').onclick = () => setZoom(null);
  function setDevice(d) {
    if (d === dev && ex.querySelector('.hot')) return;
    dev = d;
    [xp, xpC].forEach(x => { if (x) { x.stop(); x.show(false); x.bar.querySelector('input').value = x.last; } });
    ex.classList.remove('part'); selPart = null; setZoom(null, true);
    const x = X(); if (x) { x.show(true); x.set(x.last, true); if (d === 'cell') x.preload(); }
    ex.classList.toggle('brd', d === 'board');
    root.classList.toggle('brdv', d === 'board');
    kick(); if (d === 'board') drawFlow(T);
    if (DEVS[d].img) { exImg.src = DEVS[d].img; exImg.alt = DEVS[d].alt; }
    devs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.dev === d));
    hl.classList.remove('on');
    buildHots();
    plab.innerHTML = idle();
  }
  devs.querySelectorAll('button').forEach(b => b.onclick = e => { e.stopPropagation(); setDevice(b.dataset.dev); cur = null; markBlocks(dev === 'cell' ? ['cell'] : []); view = 'raw'; syncTabs(); draw(); info.innerHTML = intro(); bindLinks(); });
  buildHots();
  function showBox(k, rel) {
    const x = X(); if (x) x.set(x.last, true);
    selPart = k;
    const b = P_()[k].bb;
    hl.style.left = (b[0] * 100 - .7) + '%'; hl.style.top = (b[1] * 100 - 1.1) + '%';
    hl.style.width = ((b[2] - b[0]) * 100 + 1.4) + '%'; hl.style.height = ((b[3] - b[1]) * 100 + 2.2) + '%';
    hl.classList.add('on');
    ex.querySelectorAll('.hot').forEach(h => { h.classList.toggle('on', h.dataset.part === k); h.classList.toggle('rel', !!rel && rel.includes(h.dataset.part) && h.dataset.part !== k); });
    plab.innerHTML = `Part ${P_()[k].n} · ${P_()[k].t}<small>${P_()[k].s}</small>`;
  }
  const idle = () => dev === 'board' ? `Circuit board · Select block or number<small>${DEVS.board.hint}</small>` : `Select a number to zoom<small>${DEVS[dev].hint}</small>`;
  function clearBox() { selPart = null; hl.classList.remove('on'); ex.querySelectorAll('.hot').forEach(h => h.classList.remove('on', 'rel')); plab.innerHTML = idle(); }
  ex.addEventListener('click', e => { if (!e.target.closest('.hot,.devs,.xp,.zm,.an,.bz,.bn')) reset(); });

  const chain = document.getElementById('nz-chain');

  const BW = 16, BG = 2.2, BX = i => 1 + i * (BW + BG);
  const BL = [
    ['cell', BX(0), 1.5, BW, 9.5, ['Cell', 'Chip'], 'gd'], ['tia', BX(1), 1.5, BW, 9.5, ['Amp', 'TIA'], 'hw'], ['amp2', BX(2), 1.5, BW, 9.5, ['Signal', 'Filter'], ''],
    ['adc', BX(3), 1.5, BW, 9.5, ['ADC', ''], 'hw'], ['fpga', BX(4), 1.5, BW, 9.5, ['FPGA', ''], 'fw'], ['fx2', BX(5), 1.5, BW, 9.5, ['USB', 'MCU'], 'fw'], ['host', BX(6), 1.5, BW, 9.5, ['Host', ''], 'sw'],
    ['dac', BX(1), 14, BW, 8.5, ['DAC', ''], 'hw'], ['lpf', BX(2), 14, BW, 8.5, ['LPF', ''], ''], ['rc', BX(3), 14, BW, 8.5, ['Cell link', ''], 'hw'],
    ['ana', BX(1), 25.5, BW, 8.5, ['Analog', ''], ''], ['dcdc', BX(2), 25.5, BW, 8.5, ['DC/DC', ''], 'hw'], ['usb5', BX(3), 25.5, BW, 8.5, ['USB', 'Power'], ''],
    ['sw_comb', BX(6), 14, BW, 6, ['Comb', ''], 'sw'], ['sw_cic', BX(6), 20.7, BW, 6, ['Anti-alias', ''], 'sw'], ['sw_lp', BX(6), 27.4, BW, 6.6, ['Low-pass', ''], 'sw']
  ];
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };
  const defs = el('defs', {}, chain);
  defs.innerHTML = '<marker id="nz-a" viewBox="0 0 6 6" refX="5.5" refY="3" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L6,3 L0,6z" style="fill:var(--fg3)"/></marker><marker id="nz-ap" viewBox="0 0 6 6" refX="5.5" refY="3" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L6,3 L0,6z" fill="#D9A45B"/></marker>'
    + '<linearGradient id="nz-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>'
    + '<filter id="nz-s" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy=".5" stdDeviation=".45" flood-color="#000" flood-opacity=".4"/></filter>';
  const line = (pts) => el('polyline', { points: pts, fill: 'none', stroke: 'var(--fg3)', 'stroke-width': .3, 'marker-end': 'url(#nz-a)' }, chain);
  for (let i = 0; i < 6; i++) line(`${BX(i) + BW},6.25 ${BX(i + 1)},6.25`);
  line(`${BX(1) + BW},18.25 ${BX(2)},18.25`); line(`${BX(2) + BW},18.25 ${BX(3)},18.25`);
  line(`${BX(3) + BW},18.25 ${BX(3) + BW + 1.6},18.25 ${BX(3) + BW + 1.6},12.5 9,12.5 9,11.4`);
  line(`${BX(3)},29.75 ${BX(2) + BW},29.75`); line(`${BX(2)},29.75 ${BX(1) + BW},29.75`); line(`${BX(1) + 4},25.5 ${BX(1) + 4},11.4`);
  el('text', { x: 1, y: 19.2, 'font-size': 2.7, fill: 'var(--fg3)' }, chain).textContent = 'Bias';
  el('text', { x: 1, y: 30.7, 'font-size': 2.7, fill: 'var(--fg3)' }, chain).textContent = 'Power';
  el('text', { x: BX(6) - 1.6, y: 24.6, 'font-size': 2.7, 'text-anchor': 'end', fill: 'var(--fg3)' }, chain).textContent = 'Software';
  const blocks = {};
  BL.forEach(([id, x, y, w, h, t, ty]) => {
    const g = el('g', { class: 'blk', 'data-b': id }, chain);
    el('rect', { class: 'bx', x, y, width: w, height: h, rx: .9, fill: 'var(--bg3)', stroke: ty ? C[ty] : 'var(--line2)', 'stroke-width': ty ? .45 : .3, filter: 'url(#nz-s)' }, g);
    el('rect', { x, y, width: w, height: h, rx: .9, fill: 'url(#nz-g)', 'pointer-events': 'none' }, g);
    if (ty) el('rect', { x: x + .5, y: y + 1.2, width: .9, height: h - 2.4, rx: .45, fill: C[ty] }, g);
    const t1 = el('text', { x: x + w / 2 + .5, y: y + (t[1] ? h / 2 - .4 : h / 2 + .9), 'font-size': 2.7, 'text-anchor': 'middle', fill: 'var(--fg)', 'font-weight': 500 }, g); t1.textContent = t[0];
    if (t[1]) { const t2 = el('text', { x: x + w / 2 + .5, y: y + h / 2 + 2.6, 'font-size': 2.7, 'text-anchor': 'middle', fill: 'var(--fg2)' }, g); t2.textContent = t[1]; }
    g.addEventListener('click', () => selectBlock(id));
    blocks[id] = g;
  });

  const board = document.createElementNS(NS, 'svg');

  board.id = 'nz-board'; board.setAttribute('viewBox', '0 0 178 151.3'); board.setAttribute('role', 'img'); board.setAttribute('aria-label', 'Circuit board functions');
  ex.insertBefore(board, ex.firstChild);
  const zones = {}, nums = [];
  const PCB = [[22, 14, 74, 40, 'Preamp'], [22, 60, 74, 40, 'Bias circuit'], [101, 14, 74, 86, 'Main PCB']];
  PCB.forEach(([x, y, w, h, t]) => { el('rect', { class: 'pcb', x, y, width: w, height: h, rx: 1.4 }, board); el('text', { class: 'pcbt', x: x + 2.4, y: y + 4.6 }, board).textContent = t; });
  el('rect', { class: 'shd', x: 23.6, y: 20.4, width: 49, height: 31.2, rx: 1 }, board); el('text', { class: 'shdt', x: 75, y: 26.6 }, board).textContent = 'Dashed line'; el('text', { class: 'shdt', x: 75, y: 30.4 }, board).textContent = 'Shield';
  const hostG = el('g', { class: 'bz pc', 'data-b': 'host' }, board);
  el('rect', { class: 'zx', x: 74, y: 110, width: 101, height: 37, rx: 1.4, stroke: C.sw }, hostG);
  el('text', { class: 'pct', x: 76.4, y: 114.7 }, hostG).textContent = 'Host filters';
  hostG.addEventListener('click', () => selectBlock('host')); zones.host = hostG;
  const wire = (d, t, tx, ty) => { el('path', { class: 'bw', d, 'marker-end': 'url(#nz-a)' }, board); if (t) el('text', { class: 'bwt', x: tx, y: ty }, board).textContent = t; };
  wire('M18.5,36 H25'); wire('M47,36 H49'); wire('M71,36 H104', 'Analog', 78, 40.2); wire('M126,36 H128'); wire('M149,36 H151');
  wire('M47,82 H49'); wire('M69,82 H71'); wire('M82,68 V57 H10.5 V50');
  wire('M172,36 H177 V105 H78 V130 H84', 'USB → Host', 104, 103.5); wire('M111,130 H115'); wire('M142,130 H146');

  const pwr = d => el('path', { class: 'bw pw', d, 'marker-end': 'url(#nz-ap)' }, board);
  pwr('M151,80 H149'); pwr('M128,80 H126'); pwr('M115,66 V50');
  pwr('M104,74 H98.5 V17.5 H42 V22'); pwr('M98.5,74 V98 H36 V96');
  el('circle', { class: 'pwj', cx: 98.5, cy: 74, r: .75 }, board);
  el('text', { class: 'bwt', x: 175, y: 150.3, 'text-anchor': 'end' }, board).textContent = 'Solid Signal · Dashed Power · Dot Blockade · Simulated trace';
  const flow = el('g', { class: 'fd' }, board);
  const BZ = [['cell', 2.5, 22, 16, 28], ['tia', 25, 22, 22, 28], ['amp2', 49, 22, 22, 28], ['dac', 25, 68, 22, 28], ['lpf', 49, 68, 20, 28], ['rc', 71, 68, 22, 28],
    ['adc', 104, 22, 22, 28], ['fpga', 128, 22, 21, 28], ['fx2', 151, 22, 21, 28], ['ana', 104, 66, 22, 28], ['dcdc', 128, 66, 21, 28], ['usb5', 151, 66, 21, 28],
    ['sw_comb', 84, 117, 27, 26], ['sw_cic', 115, 117, 27, 26], ['sw_lp', 146, 117, 27, 26]];

  const WAVE = {
    cell: { st: 0, k: 'a', gain: .32, K: 1 }, tia: { st: 1, k: 'a', gain: 1, K: 1, sp: 1 }, amp2: { st: 2, k: 'a', gain: 1.1, K: 4, sp: 1 },
    adc: { st: 3, k: 'adc', gain: 1.1, K: 4, sp: 1, c: 'dg' }, fpga: { st: 4, k: 'bits', c: 'dg' }, fx2: { st: 5, k: 'pkt', c: 'dg' },
    sw_comb: { st: 6, k: 'a', gain: 1.1, K: 4, step: 3, c: 'sf' }, sw_cic: { st: 7, k: 'a', gain: 1.1, K: 7, step: 6, dots: 1, c: 'sf' }, sw_lp: { st: 8, k: 'a', gain: 1.1, K: 11, step: 3, mark: 1, c: 'sf' },
    dac: { k: 'dc', n: .8, K: 1, c: 'bi' }, lpf: { k: 'dc', n: .8, K: 5, c: 'bi' }, rc: { k: 'dc', n: .8, K: 16, c: 'bi' },
    usb5: { k: 'pw', saw: 0, n: .16, sp: .7, c: 'pw' }, dcdc: { k: 'pw', saw: .7, n: .1, sp: .2, c: 'pw' }, ana: { k: 'pw', saw: .32, n: .06, sp: 0, c: 'pw' }
  };
  const SCOPES = [];
  function addScope(g, id, x, y, w, h) {
    const wv = WAVE[id]; if (!wv) return;
    el('rect', { class: 'sco', x, y, width: w, height: h, rx: .5 }, g);
    const fl = wv.k === 'pkt' ? ' fl' : '';
    SCOPES.push({ wv, x, y, w, h, p: el('path', { class: 'scp ' + (wv.c || '') + fl }, g), p2: el('path', { class: 'scp ' + (wv.k === 'adc' || wv.dots ? 'dt ' + wv.c : 'ev' + fl) }, g) });
  }
  BZ.forEach(([id, x, y, w, h]) => {
    const b = BL.find(r => r[0] === id), ty = b[6], its = itemsOfBlock(id);
    const g = el('g', { class: 'bz', 'data-b': id }, board);
    el('rect', { class: 'zx', x, y, width: w, height: h, rx: .9, stroke: ty ? C[ty] : '#5A6673' }, g);
    const two = !!b[5][1], sy = y + (two ? 10.6 : 9.2);
    el('text', { x: x + w / 2, y: y + (two ? 5 : 6.4) }, g).textContent = b[5][0];
    if (two) el('text', { class: 's2', x: x + w / 2, y: y + 8.9 }, g).textContent = b[5][1];
    addScope(g, id, x + 1.8, sy, w - 3.6, y + h - (its.length ? 7 : 2) - sy);
    g.addEventListener('click', () => selectBlock(id));
    zones[id] = g;
    its.forEach((k, i) => {
      const cx = x + w / 2 + (i - (its.length - 1) / 2) * 5.6, cyy = y + h - 3.6;
      const n = el('g', { class: 'bn', 'data-it': k }, board);
      el('circle', { cx, cy: cyy, r: 2.3 }, n); el('text', { x: cx, y: cyy + 1.05 }, n).textContent = ITEMS[k].no;
      n.addEventListener('click', e => { e.stopPropagation(); select(k); });
      nums.push(n);
    });
  });

  const DT = 1 / 48, WIN = 1.5, TE = 1.9, SPK = 12, BITW = 1 / 24;
  const ST = ['cell', 'tia', 'amp2', 'adc', 'fpga', 'fx2', 'sw_comb', 'sw_cic', 'sw_lp'];
  const CUM = [0, .45, .9, 1.6, 2.05, 2.5, 4.3, 4.85, 5.4], HOLD = .5;
  const h1 = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
  const evOf = k => { const r = h1(k * 7 + 3) * .5 + .5, r2 = h1(k * 13 + 5) * .5 + .5; return { t0: k * TE + .2 + r * .45, d: .24 + r2 * .3, a: .6 + .4 * (h1(k * 3 + 1) * .5 + .5) }; };
  const evAt = u => { const e = evOf(Math.floor(u / TE)); return u >= e.t0 && u < e.t0 + e.d ? e.a : 0; };
  const raw = (g, sp) => -evAt(g * DT) + .3 * h1(g) + (sp && g % SPK === 0 ? -.6 : 0);
  const box = (g, K, sp) => { let s = 0; for (let j = 0; j < K; j++) s += raw(g - j, sp); return s / K; };
  const nbox = (g, K) => { let s = 0; for (let j = 0; j < K; j++) s += h1(g - j + 5000); return s / K; };
  const cc = id => { const z = BZ.find(r => r[0] === id); return [z[1] + z[3] / 2, z[2] + z[4] / 2]; };
  const ROUTE = ST.slice(0, -1).map((id, i) => {
    const pts = i === 5 ? [cc(id), [177, 36], [177, 105], [78, 105], [78, 130], cc(ST[i + 1])] : [cc(id), cc(ST[i + 1])];
    const len = pts.slice(1).map((p, j) => Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]));
    return { pts, len, sum: len.reduce((a, b) => a + b, 0) };
  });
  const along = (r, f) => { let d = f * r.sum; for (let j = 0; j < r.len.length; j++) { if (d <= r.len[j] || j === r.len.length - 1) { const u = Math.min(1, d / r.len[j]), a = r.pts[j], b = r.pts[j + 1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; } d -= r.len[j]; } };
  const DOTS = [0, 1, 2, 3, 4].map(() => { const g = el('g', { style: 'opacity:0' }, flow); el('circle', { class: 'h', r: 2.4 }, g); el('circle', { r: 1 }, g); return g; });
  const f2 = v => v.toFixed(2);
  function drawFlow(t) {
    SCOPES.forEach(s => {
      const w = s.wv, ti = t - CUM[w.st || 0], t0 = ti - WIN;
      const X = u => s.x + Math.min(1, Math.max(0, (u - t0) / WIN)) * s.w;
      const CY = y => Math.min(s.y + s.h - .5, Math.max(s.y + .5, y));
      let d = '', d2 = '';
      if (w.k === 'a') {
        const yb = s.y + s.h * .3, A = s.h * .46 * w.gain, st = w.step || 1;
        for (let g = Math.ceil(t0 / DT / st) * st; g * DT <= ti; g += st) { const x = f2(X(g * DT)), y = f2(CY(yb - box(g, w.K, w.sp) * A)); d += (d ? 'L' : 'M') + x + ',' + y; if (w.dots) d2 += 'M' + x + ',' + y + 'h0'; }
        if (w.mark) for (let k = Math.floor(t0 / TE) - 1; k <= Math.floor(ti / TE); k++) { const e = evOf(k), a = e.t0 + w.K * DT / 2, b = a + e.d; if (b > t0 && a < ti) d2 += 'M' + f2(X(a)) + ',' + f2(s.y + s.h - .8) + 'H' + f2(X(b)); }
      } else if (w.k === 'adc') {
        const yb = s.y + s.h * .3, A = s.h * .46 * w.gain;
        for (let g = Math.floor(t0 / DT / 3) * 3; g * DT <= ti; g += 3) { const x = f2(X(g * DT)), y = f2(CY(yb - box(g, w.K, w.sp) * A)); d += (d ? 'V' + y : 'M' + x + ',' + y) + 'H' + f2(X((g + 3) * DT)); if (g * DT >= t0) d2 += 'M' + x + ',' + y + 'h0'; }
      } else if (w.k === 'bits') {
        const hi = f2(s.y + s.h * .25), lo = f2(s.y + s.h * .75);
        for (let b = Math.floor(t0 / BITW); b * BITW <= ti; b++) { const y = b % 10 < 8 && h1(b * 3 + 17) > -.1 ? hi : lo, x = f2(X(b * BITW)), x2 = f2(X((b + 1) * BITW)); d += (d ? 'V' + y : 'M' + x + ',' + y) + 'H' + x2; if (evAt((b + .5) * BITW)) d2 += 'M' + x + ',' + y + 'H' + x2; }
      } else if (w.k === 'pkt') {
        const y1 = f2(s.y + s.h * .24), hh = f2(s.h * .52), TP = SPK * DT;
        for (let k = Math.floor(t0 / TP); k * TP <= ti; k++) { const a = X(k * TP + .03), b = X(k * TP + .18); if (b - a < .05) continue; const r = 'M' + f2(a) + ',' + y1 + 'h' + f2(b - a) + 'v' + hh + 'h' + f2(a - b) + 'z'; if (evAt(k * TP + .1)) d2 += r; else d += r; }
      } else if (w.k === 'dc') {
        const yb = s.y + s.h / 2;
        for (let g = Math.ceil(t0 / DT); g * DT <= ti; g++) d += (d ? 'L' : 'M') + f2(X(g * DT)) + ',' + f2(yb - nbox(g, w.K) * w.n * s.h * .42);
      } else {
        const yb = s.y + s.h * .42;
        for (let g = Math.ceil(t0 / DT); g * DT <= ti; g++) { const v = w.saw * ((g % 6) / 6 - .5) + w.n * h1(g + 999) + (w.sp && g % SPK === 0 ? -w.sp : 0); d += (d ? 'L' : 'M') + f2(X(g * DT)) + ',' + f2(CY(yb - v * s.h * .5)); }
      }
      s.p.setAttribute('d', d); s.p2.setAttribute('d', d2);
    });
    const END = CUM[CUM.length - 1] + HOLD, hit = {};
    let n = 0;
    for (let k = Math.floor((t - END) / TE) - 1; k <= Math.floor(t / TE); k++) {
      const tt = t - evOf(k).t0;
      if (tt < 0 || tt > END || n >= DOTS.length) continue;
      let i = 0; while (i < ROUTE.length - 1 && tt >= CUM[i + 1]) i++;
      const p = along(ROUTE[i], Math.min(1, (tt - CUM[i]) / (CUM[i + 1] - CUM[i])));
      DOTS[n].setAttribute('transform', `translate(${f2(p[0])},${f2(p[1])})`); DOTS[n].style.opacity = f2(Math.max(0, Math.min(1, tt / .15, (END - tt) / .35))); n++;
      CUM.forEach((c, j) => { if (tt > c - .08 && tt < c + .3) hit[ST[j]] = 1; });
    }
    for (; n < DOTS.length; n++) DOTS[n].style.opacity = 0;
    ST.forEach(id => zones[id].classList.toggle('hit', !!hit[id]));
  }

  const slide = root.closest('.slide');
  let T = 100, playing = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), raf = 0, lastTs = 0;
  const active = () => dev === 'board' && slide.classList.contains('on') && !document.hidden && !document.body.classList.contains('overview');
  function frame(ts) { raf = 0; if (!playing || !active()) return board.classList.remove('run'); T += Math.min(.05, Math.max(0, (ts - lastTs) / 1000)) * .85; lastTs = ts; drawFlow(T); raf = requestAnimationFrame(frame); }
  function kick() { const go = playing && active(); board.classList.toggle('run', go); if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } if (go && !raf) { lastTs = performance.now(); raf = requestAnimationFrame(frame); } }
  const an = document.createElement('div');
  an.className = 'an';
  an.innerHTML = '<button></button>';
  ex.appendChild(an);
  const anBtn = an.querySelector('button');
  const syncAn = () => { anBtn.textContent = playing ? 'Pause' : 'Play'; };
  anBtn.onclick = e => { e.stopPropagation(); playing = !playing; syncAn(); kick(); };
  syncAn();
  document.addEventListener('pageshow', kick); document.addEventListener('visibilitychange', kick);

  const sv = document.getElementById('nz-spec');
  const P = { L: 11, R: 134, T: 7, B: 60 };
  let view = 'raw', cur = null;
  const shown = { before: true, fw: false, sw: true };
  const lx = f => P.L + (Math.log10(f) - Math.log10(20)) / (Math.log10(500e3) - Math.log10(20)) * (P.R - P.L);
  const ly = a => P.T + (Math.log10(3) - Math.log10(Math.max(a, 1e-3))) / (Math.log10(3) - Math.log10(0.006)) * (P.B - P.T);
  const qx = f => P.L + f / 25000 * (P.R - P.L);
  const STY = { before: ['var(--fg3)', .3], fw: ['var(--blue)', .3], sw: ['var(--fg)', .4], pick: ['var(--fg3)', .32], filtered: ['var(--fg)', .42] };

  const SHORT = Object.fromEntries(Object.entries(ITEMS).map(([key,x]) => [key,x.name]));
  function draw() {
    sv.innerHTML = '';
    const g = el('g', {}, sv);
    const X = view === 'raw' ? lx : qx;
    if (view === 'raw') {
      el('rect', { x: lx(20), y: P.T, width: lx(5000) - lx(20), height: P.B - P.T, fill: 'var(--sw)', 'fill-opacity': .09 }, g);
      el('rect', { x: lx(10000), y: P.T, width: P.R - lx(10000), height: P.B - P.T, fill: 'var(--amber)', 'fill-opacity': .07 }, g);
      el('text', { x: lx(25), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--sw)' }, g).textContent = 'In band';
      el('text', { x: lx(10500), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--amber)' }, g).textContent = 'Out of band · Aliasing';
    } else {
      el('rect', { x: qx(0), y: P.T, width: qx(5000) - qx(0), height: P.B - P.T, fill: 'var(--sw)', 'fill-opacity': .09 }, g);
      el('text', { x: qx(200), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--sw)' }, g).textContent = 'In band';
    }
    [0.01, 0.1, 1].forEach(v => { el('line', { x1: P.L, x2: P.R, y1: ly(v), y2: ly(v), stroke: 'var(--line)', 'stroke-width': .2 }, g); });
    const xt = view === 'raw' ? [[100,'0.1'],[1000,'1'],[10000,'10'],[100000,'100']] : [[0,'0'],[5000,'5'],[10000,'10'],[15000,'15'],[20000,'20']];
    xt.forEach(([v, t]) => { el('line', { x1: X(v), x2: X(v), y1: P.T, y2: P.B, stroke: 'var(--line)', 'stroke-width': .2 }, g); });
    xt.forEach(([v,t]) => { if (X(v) < 103) el('text',{x:X(v),y:P.B+3.4,'font-size':2.3,fill:'var(--fg3)','text-anchor':'middle'},g).textContent=t; });
    el('text', { x: P.R, y: P.B + 3.4, 'font-size': 2.6, 'text-anchor': 'end', fill: 'var(--fg3)' }, g).textContent = view === 'raw' ? 'Relative frequency (log) →' : 'Relative frequency →';
    el('line', { x1: P.L, x2: P.R, y1: P.B, y2: P.B, stroke: 'var(--fg2)', 'stroke-width': .3 }, g);
    el('text', { x: 2.4, y: (P.T + P.B) / 2, 'font-size': 2.6, fill: 'var(--fg3)', transform: `rotate(-90 2.4 ${(P.T + P.B) / 2})`, 'text-anchor': 'middle' }, g).textContent = 'Relative noise (log)';
    if (!D) { el('text', { x: 60, y: 30, 'font-size': 3.2, fill: 'var(--warn)', 'text-anchor': 'middle' }, g).textContent = 'No spectrum data'; return; }
    if (cur && view === 'raw') {
      const it = ITEMS[cur];
      if (it.fam === 'floor') el('rect', { x: lx(100), y: P.T, width: lx(10000) - lx(100), height: P.B - P.T, fill: 'var(--amber)', 'fill-opacity': .16 }, g);
      else if (it.fam && D.families[it.fam]) D.families[it.fam].forEach(([f]) => el('line', { x1: lx(f), x2: lx(f), y1: P.T, y2: P.B, stroke: 'var(--amber)', 'stroke-width': .45, opacity: .75 }, g));
    }
    const series = view === 'raw' ? ['before', 'fw', 'sw'].filter(k => shown[k]).map(k => [k, D.curves[k]]) : [['pick', D.low.pick], ['filtered', D.low.filtered]];
    series.forEach(([k, s]) => {
      let d = '';
      for (let i = 0; i < s.f.length; i++) { const xx = X(s.f[i]); if (xx < P.L || xx > P.R) continue; d += (d ? 'L' : 'M') + xx.toFixed(2) + ',' + ly(s.peak[i]).toFixed(2); }
      el('path', { d, fill: 'none', stroke: STY[k][0], 'stroke-width': STY[k][1], 'stroke-linejoin': 'round' }, g);
    });
    const lg = view === 'raw' ? series.map(([k]) => [k, { before: 'Original', fw: 'Reduced peak', sw: 'Reduced comb' }[k]]) : [['pick', 'Uniform sampling'], ['filtered', 'Anti-aliasing']];
    lg.forEach(([k, t], i) => { const yy = 2.6; const xx = P.L + 1 + i * (view === 'raw' ? 30 : 56); el('line', { x1: xx, x2: xx + 4, y1: yy, y2: yy, stroke: STY[k][0], 'stroke-width': .8 }, g); el('text', { x: xx + 5, y: yy + .8, 'font-size': 2.6, fill: 'var(--fg2)' }, g).textContent = t; });
    if (view === 'raw') {
      const mk = [['alias',960,0],['usb',2600,1],['floor',2000,2],['dcdc',60000,0],['kick',300000,1],['single',180000,2]];
      mk.forEach(([k, f, row]) => {
        const xx = lx(f), yy = k === 'floor' ? ly(0.035) : P.T + 3.6 + row * 4.4;
        const gg = el('g', { style: 'cursor:pointer' }, g);
        el('circle', { cx: xx, cy: yy, r: 3.4, fill: 'transparent' }, gg);
        el('circle', { cx: xx, cy: yy, r: 1.9, fill: cur === k ? 'var(--amber)' : 'var(--bg2)', stroke: 'var(--amber)', 'stroke-width': .35 }, gg);
        el('text', { x: xx, y: yy + .85, 'font-size': 2.7, 'text-anchor': 'middle', fill: cur === k ? 'var(--amber-ink)' : 'var(--amber)', 'font-weight': 600 }, gg).textContent = ITEMS[k].no;
        const lf = xx > 100, nm = SHORT[k];
        el('text', { x: xx + (lf ? -3 : 3), y: yy + .85, 'font-size': 2.6, 'text-anchor': lf ? 'end' : 'start', fill: C[ITEMS[k].fix[0][0]], 'font-weight': cur === k ? 700 : 500, stroke: 'var(--bg)', 'stroke-width': .8, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, gg).textContent = nm;
        gg.addEventListener('click', () => select(k));
      });
      const g8 = el('g', { style: 'cursor:pointer' }, g);
      el('rect', { x: P.L + 1.5, y: P.T + 1, width: 27, height: 5, fill: cur === 'bias' ? 'var(--amber)' : 'var(--bg2)', stroke: 'var(--amber)', 'stroke-width': .3 }, g8);
      el('text', { x: P.L + 15, y: P.T + 4.4, 'font-size': 2.6, 'text-anchor': 'middle', fill: cur === 'bias' ? 'var(--amber-ink)' : 'var(--amber)' }, g8).textContent = '⑦ Chip capacitance';
      g8.addEventListener('click', () => select('bias'));
    }
  }

  const info = document.getElementById('nz-info');
  function renderItem(k) {
    const it = ITEMS[k];
    const tags = [...new Set(it.fix.map(f => f[0]))].map(t => `<span class="tag ${t}">${TAG[t]}</span>`).join(' ');
    info.innerHTML = `<h4><span class="no">Peak ${it.no}</span>${it.name} ${tags}</h4>
      <dl><dt>Location</dt><dd>${it.f}</dd><dt>Principle</dt><dd>${it.src}</dd>
      <dt>Reading</dt><dd>${it.fix.map(f => `<span class="tag ${f[0]}">${TAG[f[0]]}</span> ${f[1]}`).join('<br>')}</dd>
      <dt>Effect</dt><dd>${it.eff}</dd><dt>Status</dt><dd><b>${it.st}</b></dd></dl>`;
  }
  function renderPart(k) {
    const p = P_()[k];
    const more = dev === 'alpha' && k === 'cell' ? '<dt>View</dt><dd><a href="javascript:void 0" data-dev="cell">Open flow cell ›</a></dd>'
      : dev === 'alpha' && k === 'boards' ? '<dt>View</dt><dd><a href="javascript:void 0" data-dev="board">Show circuit blocks ›</a></dd>' : '';
    info.innerHTML = `<h4><span class="no">Part ${p.n}</span>${p.t}</h4><dl><dt>${DEVS[dev].dt}</dt><dd>${p.s}</dd><dt>Peaks</dt><dd>${p.it.length ? links(p.it) : 'No linked peaks'}</dd>${more}</dl>`;
    bindLinks();
  }
  function markBlocks(ids) {
    Object.entries(blocks).forEach(([id, g]) => g.classList.toggle('on', ids.includes(id)));
    Object.entries(zones).forEach(([id, g]) => g.classList.toggle('on', ids.includes(id)));
    nums.forEach(n => n.classList.toggle('on', n.dataset.it === cur));
  }
  const links = ids => ids.map(i => `<a href="javascript:void 0" data-it="${i}">${ITEMS[i].no} ${ITEMS[i].name}</a>`).join('');
  function bindLinks() {
    info.querySelectorAll('[data-it]').forEach(a => a.onclick = () => select(a.dataset.it));
    info.querySelectorAll('[data-dev]').forEach(a => a.onclick = () => devs.querySelector(`[data-dev="${a.dataset.dev}"]`).click());
  }
  const CELL_INTRO = '<h4>First-generation flow cell</h4><dl><dt>Design</dt><dd>The two halves hold a chip with solution on both sides.</dd><dt>Related</dt><dd><a href="javascript:void 0" data-it="bias">⑦ Chip capacitance</a></dd><dt>Reading</dt><dd>Separate the parts, then select a gold number.</dd></dl>';
  function renderBlock(id) {
    const b = BLOCKS[id], its = b.it || itemsOfBlock(id);
    const rel = (its.length ? links(its) : 'No linked peaks') + (dev === 'board' && WTXT[id] ? `</dd><dt>Time trace</dt><dd>${WTXT[id]}` : '');
    if (b.filter) {
      info.innerHTML = `<h4><span class="no">Filter</span>${b.t} <span class="tag sw">${TAG.sw}</span></h4>
        <dl><dt>Target</dt><dd>${b.what}</dd><dt>Notes</dt><dd>${b.how}</dd><dt>Effect</dt><dd>${b.eff}</dd><dt>Limits</dt><dd>${b.lim}</dd>
        <dt>Status</dt><dd><b>${b.st}</b></dd><dt>Peaks</dt><dd>${rel}</dd></dl>`;
    } else {
      info.innerHTML = `<h4><span class="no">Path</span>${b.t}</h4><dl><dt>Role</dt><dd>${b.s}</dd><dt>Peaks</dt><dd>${rel}</dd></dl>`;
    }
    bindLinks();
  }
  function renderQC() {
    info.innerHTML = `<h4><span class="no">Illustration</span>Low-band aliasing</h4>
      <dl><dt>Gray</dt><dd>Direct downsampling can make high frequencies appear lower.</dd>
      <dt>Other</dt><dd>Bandwidth limiting before downsampling reduces some aliases.</dd>
      <dt>Reading</dt><dd>These simulated curves illustrate aliasing. Their difference does not measure device performance.</dd>
      <dt>Related</dt><dd><a href="javascript:void 0" data-blk="sw_cic">Filter · Anti-aliasing</a></dd></dl>`;
    info.querySelectorAll('[data-blk]').forEach(a => a.onclick = () => selectBlock(a.dataset.blk));
  }
  const BOARD_INTRO = '<h4>Acquisition circuit</h4><dl><dt>Solid</dt><dd>Signal path. The gold dot follows a brief change.</dd><dt>Dashed</dt><dd>Power connections. The layout is conceptual.</dd><dt>Blocks</dt><dd>Select a block to see its waveform and associated peaks.</dd></dl>';
  const intro = () => dev === 'cell' ? CELL_INTRO : dev === 'board' ? BOARD_INTRO : INTRO;
  const INTRO = '<h4>Reading the spectrum</h4><dl><dt>X-axis</dt><dd>Frequency increases to the right. In the low band, compare two ways to downsample.</dd><dt>Y-axis</dt><dd>Higher curves mean stronger fluctuations at that frequency.</dd><dt>Parts</dt><dd>Choose a gold number to zoom in and see what it does.</dd><dt>Path</dt><dd>Select a block or peak. Toggle the curves above to compare.</dd></dl>';
  function syncTabs() {
    root.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === view));
    root.querySelectorAll('[data-c]').forEach(b => { b.classList.toggle('on', shown[b.dataset.c]); b.style.visibility = view === 'raw' ? '' : 'hidden'; });
  }
  function select(k) { cur = k; const it = ITEMS[k]; if (dev !== 'board') { setDevice(it.dev || 'alpha'); const ps = it.dev ? it.dparts : it.parts; showBox(ps[0], ps); setZoom(null); } markBlocks(it.blocks); view = 'raw'; syncTabs(); draw(); renderItem(k); }
  function selectPart(k) { cur = null; showBox(k); setZoom({ t: 'part', k }); markBlocks(dev === 'cell' && !P_()[k].it.length ? ['cell'] : [...new Set(P_()[k].it.flatMap(i => ITEMS[i].blocks))]); view = 'raw'; syncTabs(); renderPart(k); draw(); }
  function selectBlock(id) {
    const b = BLOCKS[id]; if (!b) return;
    const its = b.it || itemsOfBlock(id);
    cur = its.length === 1 && !b.filter ? its[0] : null;
    const viaCell = its.length && its.every(i => ITEMS[i].dev === 'cell');
    if (dev !== 'board') {
      setDevice(viaCell ? 'cell' : 'alpha');
      const parts = [...new Set(its.flatMap(i => viaCell ? ITEMS[i].dparts : ITEMS[i].parts))];
      if (parts.length) showBox(parts[0], parts); else clearBox();
      setZoom(null);
    }
    if (b.filter) { view = b.view; if (b.show) Object.assign(shown, b.show); if (id === 'sw_comb') cur = 'usb'; }
    else view = 'raw';
    markBlocks([id]);
    syncTabs(); draw(); renderBlock(id);
  }
  function setView(v) { view = v; syncTabs(); draw(); if (v === 'qc') { cur = null; if (dev !== 'board') { setDevice('alpha'); clearBox(); } markBlocks(['sw_cic']); renderQC(); } else if (!cur) reset(); }
  function reset() { cur = null; clearBox(); setZoom(null); markBlocks(dev === 'cell' ? ['cell'] : []); view = 'raw'; syncTabs(); draw(); info.innerHTML = intro(); bindLinks(); }
  root.querySelectorAll('[data-v]').forEach(b => b.onclick = () => setView(b.dataset.v));
  root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (shown[b.dataset.c] && Object.values(shown).filter(Boolean).length === 1) return; shown[b.dataset.c] = !shown[b.dataset.c]; syncTabs(); draw(); });

  info.innerHTML = INTRO;
  syncTabs(); draw();
  window.NZ = { select, selectPart, selectBlock, setView, reset, setDevice, dev: () => dev, zoom: () => zoom, X, flow: { draw: drawFlow, t: () => T, playing: () => playing, running: () => !!raf } };

  const qs = new URLSearchParams(location.search);
  if (DEVS[qs.get('nzdev')]) devs.querySelector(`[data-dev="${qs.get('nzdev')}"]`).click();
  if (ITEMS[qs.get('nzsel')]) select(qs.get('nzsel'));

  if (X() && qs.has('nzf')) { X().preload(); X().set(+qs.get('nzf')); }
  if (qs.has('nzzoom')) zm.querySelector('[data-z="in"]').click();
  if (P_()[qs.get('nzpart')]) selectPart(qs.get('nzpart'));
})();

} else {
(function () {
  const root = document.getElementById('nz');
  if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const D = window.SPECTRA;
  const C = { fw: 'var(--fw)', hw: 'var(--hw)', sw: 'var(--sw)', gd: 'var(--chip)', navy: 'var(--fg)', gold: 'var(--amber)' };
  const TAG = { fw: '固件', hw: '硬件', sw: '软件', gd: '芯片' };

  const ITEMS = {
  "usb": {
    "no": "①",
    "name": "梳状谱",
    "f": "一系列频率等间隔的峰",
    "src": "周期性脉冲可以产生基频及其谐波。",
    "fix": [
      [
        "sw",
        "观察各峰之间的频率间距。"
      ]
    ],
    "eff": "弱化梳状峰后，宽带背景仍可见。",
    "st": "概念示例",
    "parts": [
      "boards",
      "shield",
      "shell"
    ],
    "blocks": [
      "fx2",
      "fpga",
      "sw_comb"
    ],
    "fam": "usb"
  },
  "single": {
    "no": "②",
    "name": "固定窄峰",
    "f": "孤立的尖峰",
    "src": "具有稳定周期的信号可能在频谱上留下窄峰。",
    "fix": [
      [
        "fw",
        "比较不同记录中峰的位置。"
      ]
    ],
    "eff": "峰的位置相近，仍需其他证据确定来源。",
    "st": "概念示例",
    "parts": [
      "boards"
    ],
    "blocks": [
      "fpga"
    ],
    "fam": "single"
  },
  "alias": {
    "no": "③",
    "name": "混叠峰",
    "f": "出现在较低频率的一组峰",
    "src": "采样可能使高频成分呈现为低频波动。",
    "fix": [
      [
        "fw",
        "比较同一频段中几条示意曲线的差异。"
      ]
    ],
    "eff": "示例中的一组窄峰变弱，其他峰仍在。",
    "st": "概念示例",
    "parts": [
      "boards",
      "rear"
    ],
    "blocks": [
      "fx2"
    ],
    "fam": "alias"
  },
  "dcdc": {
    "no": "④",
    "name": "电源纹波",
    "f": "较高频率的一对谱峰",
    "src": "电源中的周期性起伏可能出现在电流记录里。",
    "fix": [
      [
        "hw",
        "观察两个峰的位置是否存在倍频关系。"
      ]
    ],
    "eff": "低频视图可用于理解带外成分的折叠。",
    "st": "概念示例",
    "parts": [
      "boards"
    ],
    "blocks": [
      "dcdc",
      "ana",
      "sw_cic"
    ],
    "fam": "dcdc"
  },
  "kick": {
    "no": "⑤",
    "name": "采样相关峰",
    "f": "高频段的孤立峰",
    "src": "数字采样的周期性可能伴随重复扰动。",
    "fix": [
      [
        "hw",
        "将窄峰与邻近频率的背景比较。"
      ]
    ],
    "eff": "实际来源仍需结合测量条件判断。",
    "st": "概念示例",
    "parts": [
      "boards"
    ],
    "blocks": [
      "adc"
    ],
    "fam": "kick"
  },
  "floor": {
    "no": "⑥",
    "name": "宽带底噪",
    "f": "分布于较宽的频率范围",
    "src": "许多微小的随机起伏叠加，形成连续的噪声背景。",
    "fix": [
      [
        "sw",
        "比较不同带宽下的背景波动。"
      ]
    ],
    "eff": "减小带宽也可能让短事件变浅。",
    "st": "概念示例",
    "parts": [
      "shield"
    ],
    "blocks": [
      "tia",
      "adc",
      "sw_cic",
      "sw_lp"
    ],
    "fam": "floor"
  },
  "bias": {
    "no": "⑦",
    "name": "芯片电容与噪声",
    "f": "与频率有关的背景成分",
    "src": "变化的电压可通过电容产生电流。",
    "fix": [
      [
        "gd",
        "在流道池拆解图中查看芯片位置。"
      ]
    ],
    "eff": "同一颗芯片在不同频率范围内的表现可以不同。",
    "st": "概念示例",
    "parts": [
      "cell"
    ],
    "blocks": [
      "dac",
      "lpf",
      "rc",
      "cell"
    ],
    "fam": null,
    "dev": "cell",
    "dparts": [
      "chip"
    ]
  }
};
  const PARTS = {
    shell: { n: 1, t: '外壳', s: '外壳包围仪器主体，也是电磁屏蔽结构的一部分。', it: ['usb', 'alias'], p: [0.4042, 0.25], bb: [0.2104, 0.1083, 0.5656, 0.4483] },
    front: { n: 2, t: '前面板', s: '前部开口供流道池插入。', it: ['usb'], p: [0.2135, 0.4233], bb: [0.1208, 0.3217, 0.3052, 0.5283] },
    rear: { n: 3, t: '后面板 · Type-C', s: '供电和数据连接位于仪器后侧。', it: ['alias'], p: [0.5667, 0.14], bb: [0.4479, 0.0633, 0.6188, 0.2367] },
    bay: { n: 4, t: '前舱屏蔽罩与模组仓', s: '前舱容纳流道池，后部是采集电路。', it: ['usb'], p: [0.3542, 0.5683], bb: [0.2469, 0.475, 0.4406, 0.6817] },
    shield: { n: 5, t: '前放屏蔽室', s: '前置放大器将微小的输入电流转换成电压。', it: ['floor', 'usb'], p: [0.4448, 0.5183], bb: [0.3708, 0.4617, 0.4781, 0.62] },
    cell: { n: 6, t: '流道池与芯片', s: '芯片隔开两个液腔，孔道允许离子通过。', it: ['bias'], p: [0.1875, 0.7067], bb: [0.1635, 0.6683, 0.2115, 0.7467] },
    boards: { n: 7, t: '电路板', s: '电路板承担信号采集、转换和传输。', it: ['alias', 'usb', 'single', 'dcdc', 'kick'], p: [0.4635, 0.6317], bb: [0.2948, 0.585, 0.5344, 0.7267] }
  };

  const BLOCKS = {
  "cell": {
    "t": "流道池与芯片",
    "s": "电极拾取通过孔道的离子电流。"
  },
  "tia": {
    "t": "跨阻放大器",
    "s": "将电流转换为电压，便于后续采集。"
  },
  "amp2": {
    "t": "信号调理",
    "s": "调整电压信号的幅度和带宽。"
  },
  "adc": {
    "t": "模数转换器 ADC",
    "s": "按固定时间间隔将模拟电压转换为数字读数。"
  },
  "fpga": {
    "t": "数字逻辑",
    "s": "组织采样时序与数字记录。"
  },
  "fx2": {
    "t": "通信接口",
    "s": "把采集到的数据传送给上位机。"
  },
  "host": {
    "t": "上位机",
    "s": "显示波形并计算统计量。"
  },
  "dac": {
    "t": "偏置电压",
    "s": "为测量提供所需的电势差。"
  },
  "lpf": {
    "t": "低通滤波",
    "s": "抑制信号中的高频成分。"
  },
  "rc": {
    "t": "电极连接",
    "s": "电极将测量电路与溶液连接。"
  },
  "ana": {
    "t": "模拟供电",
    "s": "为模拟电路供电。"
  },
  "dcdc": {
    "t": "电源转换",
    "s": "为不同模块提供合适的电压。"
  },
  "usb5": {
    "t": "外部供电",
    "s": "向仪器提供电能。"
  },
  "sw_comb": {
    "t": "梳状谱与周期分量",
    "what": "等间隔排列的一组窄峰",
    "how": "识别重复出现的波动。",
    "eff": "示意曲线中梳状峰变弱。",
    "lim": "周期变化时，谱峰位置也可能变化。",
    "st": "示意",
    "view": "raw",
    "it": [
      "usb"
    ],
    "filter": true,
    "show": {
      "before": true,
      "fw": true,
      "sw": true
    }
  },
  "sw_cic": {
    "t": "抗混叠抽取",
    "what": "高频成分向低频的折叠",
    "how": "降低采样率前限制带宽。",
    "eff": "来自高频段的干扰减弱。",
    "lim": "原来就在保留频段内的噪声仍然存在。",
    "st": "示意",
    "view": "qc",
    "it": [
      "floor",
      "dcdc",
      "kick"
    ],
    "filter": true
  },
  "sw_lp": {
    "t": "低通与带宽",
    "what": "短时起伏与信号分辨率",
    "how": "比较不同带宽下的波形。",
    "eff": "快速起伏变小，波形更平滑。",
    "lim": "很短的事件可能变浅或消失。",
    "st": "示意",
    "view": "raw",
    "it": [
      "floor"
    ],
    "filter": true
  }
};
  const WTXT = {
  "cell": "开孔基线上出现短时偏移。",
  "tia": "电流变化表现为电压的变化。",
  "amp2": "幅度和脉冲边缘随带宽而变化。",
  "adc": "连续曲线变成离散采样点。",
  "fpga": "采样点按时间顺序排列。",
  "fx2": "连续记录分成数据包。",
  "host": "上位机还原随时间变化的电流记录。",
  "dac": "直流电压上也可能存在微小起伏。",
  "lpf": "高频起伏减小。",
  "rc": "电极附近的电压波动可影响电流。",
  "ana": "电压起伏可能影响模拟信号。",
  "dcdc": "周期性波动表现为电源纹波。",
  "usb5": "供电电压可能带有短暂波动。",
  "sw_comb": "重复波动较弱，短时偏移仍可见。",
  "sw_cic": "离散点变稀疏，高频起伏减小。",
  "sw_lp": "脉冲边缘更缓，快速波动减弱。"
};
  const itemsOfBlock = id => Object.keys(ITEMS).filter(k => ITEMS[k].blocks.includes(id));
  const CPARTS = {
    half: { n: 1, t: '亚克力板 × 2', s: '两片池体夹持芯片，形成两个液腔。', it: [], p: [0.3283,0.3361], bb: [0.1862,0.2861,0.8508,0.9464] },
    gasket: { n: 2, t: '硅胶垫 × 2', s: '弹性垫片密封芯片与池体的接触面。', it: [], p: [0.4835,0.4848], bb: [0.4542,0.5298,0.5829,0.648] },
    chip: { n: 3, t: '氮化硅纳米孔芯片', s: '芯片中央的薄膜上有一个纳米孔。', it: ['bias'], p: [0.5188,0.6783], bb: [0.5068,0.5583,0.5295,0.6183] },
    elec: { n: 4, t: '银电极 + 硅胶塞 × 2', s: '两个电极分别接触两侧的溶液。', it: [], p: [0.6809,0.2643], bb: [0.3038,0.054,0.7534,0.4237] },
    screw: { n: 5, t: '紧固件', s: '紧固件用于连接两片池体。', it: [], p: [0.1133,0.6722], bb: [0.0881,0.2802,0.3497,0.6272] }
  };
  const DEVS = {
    alpha: { parts: PARTS, img: 'img/alpha_explode.webp', alt: 'Spect Alpha 拆解渲染', hint: 'Spect Alpha 部件拆解', dt: '部件功能' },
    cell: { parts: CPARTS, img: 'img/cell_old_explode.webp', alt: '第一代流道池拆解渲染', hint: '第一代流道池 · 硅胶垫为示意，芯片与垫片画得比实际大', dt: '在流道池里' },
    board: { parts: {}, img: null, hint: '功能分区与波形示意', dt: '' }
  };
  let dev = 'alpha';
  const P_ = () => DEVS[dev].parts;
  const IMG = { l: 9.6, t: -2.9, w: 147.2, h: 92 };

  const ex = document.getElementById('nz-ex'), inn = document.getElementById('nz-in'), hl = document.getElementById('nz-hl'), plab = document.getElementById('nz-part');
  const exImg = ex.querySelector('img');
  function buildHots() {
    ex.querySelectorAll('.hot').forEach(h => h.remove());
    Object.entries(P_()).forEach(([k, p]) => {
      const d = document.createElement('div');
      d.className = 'hot'; d.dataset.part = k; d.textContent = p.n;
      d.style.left = (p.p[0] * 100) + '%'; d.style.top = (p.p[1] * 100) + '%';
      d.title = p.t;
      d.onclick = () => selectPart(k);
      inn.appendChild(d);
    });
  }
  const devs = document.createElement('div');
  devs.className = 'devs';
  devs.innerHTML = '<div class="seg"><button data-dev="alpha" class="on">整机 Spect Alpha</button><button data-dev="cell">第一代流道池</button><button data-dev="board">电路板</button></div>';
  ex.appendChild(devs);

  const onDrag = (i, last) => {
    hl.classList.remove('on'); ex.querySelectorAll('.hot').forEach(h => h.classList.remove('on', 'rel')); selPart = null;
    plab.innerHTML = i === last ? idle() : '拖动看拆解过程<small>拖至最右端可选部件编号</small>';
    if (zoom) setZoom(zoom.t === 'part' ? null : { t: 'fit' }, true);
  };
  const mkX = (dir, d, lazy) => window.Explode ? window.Explode(ex, { dir: 'img/frames/' + dir, n: 48, full: DEVS[d].img, onChange: onDrag, lazy }) : null;
  const xp = mkX('alpha', 'alpha'), xpC = mkX('cell_old', 'cell', true);
  if (xpC) xpC.show(false);
  const X = () => dev === 'alpha' ? xp : dev === 'cell' ? xpC : null;

  const FIT = { alpha: [[0.215, 0.532, 0.587, 0.914], [0.12, 0.064, 0.738, 1]], cell: [[0.354,0.352,0.73,0.885], [0.088,0.053,0.932,0.997]] };
  const zm = document.createElement('div');
  zm.className = 'zm';
  zm.innerHTML = '<button data-z="in">放大</button><button data-z="out" disabled>还原</button>';
  ex.appendChild(zm);
  let zoom = null, selPart = null;
  const PAD = { x: 28, t: 54, b: 58 };
  function frameBox() { const x = X(), F = FIT[dev]; const u = x ? +x.bar.querySelector('input').value / x.last : 1; return F[0].map((v, i) => v + (F[1][i] - v) * u); }
  function applyZoom(bb, smax, smin, fast) {
    inn.classList.toggle('fast', !!fast);
    let s = 1;
    if (bb) {
      const W = ex.clientWidth, H = ex.clientHeight, w = inn.offsetWidth, h = inn.offsetHeight, aw = W - 2 * PAD.x, ah = H - PAD.t - PAD.b;
      s = Math.max(smin, Math.min(aw / ((bb[2] - bb[0]) * w), ah / ((bb[3] - bb[1]) * h), smax));
      const tx = w / 2 - s * (bb[0] + bb[2]) / 2 * w, ty = PAD.t + ah / 2 - s * (bb[1] + bb[3]) / 2 * h;
      inn.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(3)})`;
    } else inn.style.transform = '';
    inn.style.setProperty('--z', s.toFixed(3));
    ex.classList.toggle('zoomed', s > 1.02);
    return s;
  }
  function setZoom(z, fast) {
    zoom = z;
    if (!z) applyZoom(null, 1, 1, fast);
    else if (z.t === 'part') { const b = P_()[z.k].bb, mx = (b[2] - b[0]) * .22, my = (b[3] - b[1]) * .22; applyZoom([b[0] - mx, b[1] - my, b[2] + mx, b[3] + my], 3, 1.3, fast); }
    else applyZoom(frameBox(), 2.6, z.min || 1, fast);
    zm.querySelector('[data-z="out"]').disabled = !zoom;
    ex.querySelectorAll('.hot').forEach(h => { const q = P_()[h.dataset.part]; if (!q) return; const c = zoom && zoom.t === 'part' && zoom.k === h.dataset.part ? [q.bb[0], q.bb[1]] : q.p; h.style.left = (c[0] * 100) + '%'; h.style.top = (c[1] * 100) + '%'; });
  }
  zm.querySelector('[data-z="in"]').onclick = () => {
    if (selPart && hl.classList.contains('on')) return setZoom({ t: 'part', k: selPart });
    setZoom({ t: 'fit' });
    if (!ex.classList.contains('zoomed')) setZoom({ t: 'fit', min: 1.5 });
  };
  zm.querySelector('[data-z="out"]').onclick = () => setZoom(null);
  function setDevice(d) {
    if (d === dev && ex.querySelector('.hot')) return;
    dev = d;
    [xp, xpC].forEach(x => { if (x) { x.stop(); x.show(false); x.bar.querySelector('input').value = x.last; } });
    ex.classList.remove('part'); selPart = null; setZoom(null, true);
    const x = X(); if (x) { x.show(true); x.set(x.last, true); if (d === 'cell') x.preload(); }
    ex.classList.toggle('brd', d === 'board');
    root.classList.toggle('brdv', d === 'board');
    kick(); if (d === 'board') drawFlow(T);
    if (DEVS[d].img) { exImg.src = DEVS[d].img; exImg.alt = DEVS[d].alt; }
    devs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.dev === d));
    hl.classList.remove('on');
    buildHots();
    plab.innerHTML = idle();
  }
  devs.querySelectorAll('button').forEach(b => b.onclick = e => { e.stopPropagation(); setDevice(b.dataset.dev); cur = null; markBlocks(dev === 'cell' ? ['cell'] : []); view = 'raw'; syncTabs(); draw(); info.innerHTML = intro(); bindLinks(); });
  buildHots();
  function showBox(k, rel) {
    const x = X(); if (x) x.set(x.last, true);
    selPart = k;
    const b = P_()[k].bb;
    hl.style.left = (b[0] * 100 - .7) + '%'; hl.style.top = (b[1] * 100 - 1.1) + '%';
    hl.style.width = ((b[2] - b[0]) * 100 + 1.4) + '%'; hl.style.height = ((b[3] - b[1]) * 100 + 2.2) + '%';
    hl.classList.add('on');
    ex.querySelectorAll('.hot').forEach(h => { h.classList.toggle('on', h.dataset.part === k); h.classList.toggle('rel', !!rel && rel.includes(h.dataset.part) && h.dataset.part !== k); });
    plab.innerHTML = `部件 ${P_()[k].n} · ${P_()[k].t}<small>${P_()[k].s}</small>`;
  }
  const idle = () => dev === 'board' ? `电路板 · 点模块或编号<small>${DEVS.board.hint}</small>` : `点编号放大到部件<small>${DEVS[dev].hint}</small>`;
  function clearBox() { selPart = null; hl.classList.remove('on'); ex.querySelectorAll('.hot').forEach(h => h.classList.remove('on', 'rel')); plab.innerHTML = idle(); }
  ex.addEventListener('click', e => { if (!e.target.closest('.hot,.devs,.xp,.zm,.an,.bz,.bn')) reset(); });

  const chain = document.getElementById('nz-chain');

  const BW = 16, BG = 2.2, BX = i => 1 + i * (BW + BG);
  const BL = [
    ['cell', BX(0), 1.5, BW, 9.5, ['流道池', '芯片'], 'gd'], ['tia', BX(1), 1.5, BW, 9.5, ['前放', '跨阻'], 'hw'], ['amp2', BX(2), 1.5, BW, 9.5, ['信号', '调理'], ''],
    ['adc', BX(3), 1.5, BW, 9.5, ['ADC', ''], 'hw'], ['fpga', BX(4), 1.5, BW, 9.5, ['FPGA', ''], 'fw'], ['fx2', BX(5), 1.5, BW, 9.5, ['USB', '控制器'], 'fw'], ['host', BX(6), 1.5, BW, 9.5, ['上位机', ''], 'sw'],
    ['dac', BX(1), 14, BW, 8.5, ['基准 + DAC', ''], 'hw'], ['lpf', BX(2), 14, BW, 8.5, ['低通', ''], ''], ['rc', BX(3), 14, BW, 8.5, ['电极连接', ''], 'hw'],
    ['ana', BX(1), 25.5, BW, 8.5, ['模拟电源', ''], ''], ['dcdc', BX(2), 25.5, BW, 8.5, ['电源转换', ''], 'hw'], ['usb5', BX(3), 25.5, BW, 8.5, ['USB 供电', '接口'], ''],
    ['sw_comb', BX(6), 14, BW, 6, ['周期分量', ''], 'sw'], ['sw_cic', BX(6), 20.7, BW, 6, ['抗混叠抽取', ''], 'sw'], ['sw_lp', BX(6), 27.4, BW, 6.6, ['低通滤波', ''], 'sw']
  ];
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) { const v = a[k]; if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v); else e.setAttribute(k, v); } if (p) p.appendChild(e); return e; };
  const defs = el('defs', {}, chain);
  defs.innerHTML = '<marker id="nz-a" viewBox="0 0 6 6" refX="5.5" refY="3" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L6,3 L0,6z" style="fill:var(--fg3)"/></marker><marker id="nz-ap" viewBox="0 0 6 6" refX="5.5" refY="3" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L6,3 L0,6z" fill="#D9A45B"/></marker>'
    + '<linearGradient id="nz-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>'
    + '<filter id="nz-s" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy=".5" stdDeviation=".45" flood-color="#000" flood-opacity=".4"/></filter>';
  const line = (pts) => el('polyline', { points: pts, fill: 'none', stroke: 'var(--fg3)', 'stroke-width': .3, 'marker-end': 'url(#nz-a)' }, chain);
  for (let i = 0; i < 6; i++) line(`${BX(i) + BW},6.25 ${BX(i + 1)},6.25`);
  line(`${BX(1) + BW},18.25 ${BX(2)},18.25`); line(`${BX(2) + BW},18.25 ${BX(3)},18.25`);
  line(`${BX(3) + BW},18.25 ${BX(3) + BW + 1.6},18.25 ${BX(3) + BW + 1.6},12.5 9,12.5 9,11.4`);
  line(`${BX(3)},29.75 ${BX(2) + BW},29.75`); line(`${BX(2)},29.75 ${BX(1) + BW},29.75`); line(`${BX(1) + 4},25.5 ${BX(1) + 4},11.4`);
  el('text', { x: 1, y: 19.2, 'font-size': 2.7, fill: 'var(--fg3)' }, chain).textContent = '偏置通路';
  el('text', { x: 1, y: 30.7, 'font-size': 2.7, fill: 'var(--fg3)' }, chain).textContent = '供电';
  el('text', { x: BX(6) - 1.6, y: 24.6, 'font-size': 2.7, 'text-anchor': 'end', fill: 'var(--fg3)' }, chain).textContent = '上位机算法';
  const blocks = {};
  BL.forEach(([id, x, y, w, h, t, ty]) => {
    const g = el('g', { class: 'blk', 'data-b': id }, chain);
    el('rect', { class: 'bx', x, y, width: w, height: h, rx: .9, fill: 'var(--bg3)', stroke: ty ? C[ty] : 'var(--line2)', 'stroke-width': ty ? .45 : .3, filter: 'url(#nz-s)' }, g);
    el('rect', { x, y, width: w, height: h, rx: .9, fill: 'url(#nz-g)', 'pointer-events': 'none' }, g);
    if (ty) el('rect', { x: x + .5, y: y + 1.2, width: .9, height: h - 2.4, rx: .45, fill: C[ty] }, g);
    const t1 = el('text', { x: x + w / 2 + .5, y: y + (t[1] ? h / 2 - .4 : h / 2 + .9), 'font-size': 2.7, 'text-anchor': 'middle', fill: 'var(--fg)', 'font-weight': 500 }, g); t1.textContent = t[0];
    if (t[1]) { const t2 = el('text', { x: x + w / 2 + .5, y: y + h / 2 + 2.6, 'font-size': 2.7, 'text-anchor': 'middle', fill: 'var(--fg2)' }, g); t2.textContent = t[1]; }
    g.addEventListener('click', () => selectBlock(id));
    blocks[id] = g;
  });

  const board = document.createElementNS(NS, 'svg');

  board.id = 'nz-board'; board.setAttribute('viewBox', '0 0 178 151.3'); board.setAttribute('role', 'img'); board.setAttribute('aria-label', '电路板模块分区示意');
  ex.insertBefore(board, ex.firstChild);
  const zones = {}, nums = [];
  const PCB = [[22, 14, 74, 40, '前放板'], [22, 60, 74, 40, '偏置板 · 电压回到电极'], [101, 14, 74, 86, '主板']];
  PCB.forEach(([x, y, w, h, t]) => { el('rect', { class: 'pcb', x, y, width: w, height: h, rx: 1.4 }, board); el('text', { class: 'pcbt', x: x + 2.4, y: y + 4.6 }, board).textContent = t; });
  el('rect', { class: 'shd', x: 23.6, y: 20.4, width: 49, height: 31.2, rx: 1 }, board); el('text', { class: 'shdt', x: 75, y: 26.6 }, board).textContent = '虚线内'; el('text', { class: 'shdt', x: 75, y: 30.4 }, board).textContent = '是屏蔽室';
  const hostG = el('g', { class: 'bz pc', 'data-b': 'host' }, board);
  el('rect', { class: 'zx', x: 74, y: 110, width: 101, height: 37, rx: 1.4, stroke: C.sw }, hostG);
  el('text', { class: 'pct', x: 76.4, y: 114.7 }, hostG).textContent = '上位机 · 三个软件滤波器';
  hostG.addEventListener('click', () => selectBlock('host')); zones.host = hostG;
  const wire = (d, t, tx, ty) => { el('path', { class: 'bw', d, 'marker-end': 'url(#nz-a)' }, board); if (t) el('text', { class: 'bwt', x: tx, y: ty }, board).textContent = t; };
  wire('M18.5,36 H25'); wire('M47,36 H49'); wire('M71,36 H104', '模拟信号', 78, 40.2); wire('M126,36 H128'); wire('M149,36 H151');
  wire('M47,82 H49'); wire('M69,82 H71'); wire('M82,68 V57 H10.5 V50');
  wire('M172,36 H177 V105 H78 V130 H84', 'USB 线 → 上位机', 104, 103.5); wire('M111,130 H115'); wire('M142,130 H146');

  const pwr = d => el('path', { class: 'bw pw', d, 'marker-end': 'url(#nz-ap)' }, board);
  pwr('M151,80 H149'); pwr('M128,80 H126'); pwr('M115,66 V50');
  pwr('M104,74 H98.5 V17.5 H42 V22'); pwr('M98.5,74 V98 H36 V96');
  el('circle', { class: 'pwj', cx: 98.5, cy: 74, r: .75 }, board);
  el('text', { class: 'bwt', x: 175, y: 150.3, 'text-anchor': 'end' }, board).textContent = '实线 信号 · 虚线 供电 · 金点 阻断事件 · 波形为示意';
  const flow = el('g', { class: 'fd' }, board);
  const BZ = [['cell', 2.5, 22, 16, 28], ['tia', 25, 22, 22, 28], ['amp2', 49, 22, 22, 28], ['dac', 25, 68, 22, 28], ['lpf', 49, 68, 20, 28], ['rc', 71, 68, 22, 28],
    ['adc', 104, 22, 22, 28], ['fpga', 128, 22, 21, 28], ['fx2', 151, 22, 21, 28], ['ana', 104, 66, 22, 28], ['dcdc', 128, 66, 21, 28], ['usb5', 151, 66, 21, 28],
    ['sw_comb', 84, 117, 27, 26], ['sw_cic', 115, 117, 27, 26], ['sw_lp', 146, 117, 27, 26]];

  const WAVE = {
    cell: { st: 0, k: 'a', gain: .32, K: 1 }, tia: { st: 1, k: 'a', gain: 1, K: 1, sp: 1 }, amp2: { st: 2, k: 'a', gain: 1.1, K: 4, sp: 1 },
    adc: { st: 3, k: 'adc', gain: 1.1, K: 4, sp: 1, c: 'dg' }, fpga: { st: 4, k: 'bits', c: 'dg' }, fx2: { st: 5, k: 'pkt', c: 'dg' },
    sw_comb: { st: 6, k: 'a', gain: 1.1, K: 4, step: 3, c: 'sf' }, sw_cic: { st: 7, k: 'a', gain: 1.1, K: 7, step: 6, dots: 1, c: 'sf' }, sw_lp: { st: 8, k: 'a', gain: 1.1, K: 11, step: 3, mark: 1, c: 'sf' },
    dac: { k: 'dc', n: .8, K: 1, c: 'bi' }, lpf: { k: 'dc', n: .8, K: 5, c: 'bi' }, rc: { k: 'dc', n: .8, K: 16, c: 'bi' },
    usb5: { k: 'pw', saw: 0, n: .16, sp: .7, c: 'pw' }, dcdc: { k: 'pw', saw: .7, n: .1, sp: .2, c: 'pw' }, ana: { k: 'pw', saw: .32, n: .06, sp: 0, c: 'pw' }
  };
  const SCOPES = [];
  function addScope(g, id, x, y, w, h) {
    const wv = WAVE[id]; if (!wv) return;
    el('rect', { class: 'sco', x, y, width: w, height: h, rx: .5 }, g);
    const fl = wv.k === 'pkt' ? ' fl' : '';
    SCOPES.push({ wv, x, y, w, h, p: el('path', { class: 'scp ' + (wv.c || '') + fl }, g), p2: el('path', { class: 'scp ' + (wv.k === 'adc' || wv.dots ? 'dt ' + wv.c : 'ev' + fl) }, g) });
  }
  BZ.forEach(([id, x, y, w, h]) => {
    const b = BL.find(r => r[0] === id), ty = b[6], its = itemsOfBlock(id);
    const g = el('g', { class: 'bz', 'data-b': id }, board);
    el('rect', { class: 'zx', x, y, width: w, height: h, rx: .9, stroke: ty ? C[ty] : '#5A6673' }, g);
    const two = !!b[5][1], sy = y + (two ? 10.6 : 9.2);
    el('text', { x: x + w / 2, y: y + (two ? 5 : 6.4) }, g).textContent = b[5][0];
    if (two) el('text', { class: 's2', x: x + w / 2, y: y + 8.9 }, g).textContent = b[5][1];
    addScope(g, id, x + 1.8, sy, w - 3.6, y + h - (its.length ? 7 : 2) - sy);
    g.addEventListener('click', () => selectBlock(id));
    zones[id] = g;
    its.forEach((k, i) => {
      const cx = x + w / 2 + (i - (its.length - 1) / 2) * 5.6, cyy = y + h - 3.6;
      const n = el('g', { class: 'bn', 'data-it': k }, board);
      el('circle', { cx, cy: cyy, r: 2.3 }, n); el('text', { x: cx, y: cyy + 1.05 }, n).textContent = ITEMS[k].no;
      n.addEventListener('click', e => { e.stopPropagation(); select(k); });
      nums.push(n);
    });
  });

  const DT = 1 / 48, WIN = 1.5, TE = 1.9, SPK = 12, BITW = 1 / 24;
  const ST = ['cell', 'tia', 'amp2', 'adc', 'fpga', 'fx2', 'sw_comb', 'sw_cic', 'sw_lp'];
  const CUM = [0, .45, .9, 1.6, 2.05, 2.5, 4.3, 4.85, 5.4], HOLD = .5;
  const h1 = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
  const evOf = k => { const r = h1(k * 7 + 3) * .5 + .5, r2 = h1(k * 13 + 5) * .5 + .5; return { t0: k * TE + .2 + r * .45, d: .24 + r2 * .3, a: .6 + .4 * (h1(k * 3 + 1) * .5 + .5) }; };
  const evAt = u => { const e = evOf(Math.floor(u / TE)); return u >= e.t0 && u < e.t0 + e.d ? e.a : 0; };
  const raw = (g, sp) => -evAt(g * DT) + .3 * h1(g) + (sp && g % SPK === 0 ? -.6 : 0);
  const box = (g, K, sp) => { let s = 0; for (let j = 0; j < K; j++) s += raw(g - j, sp); return s / K; };
  const nbox = (g, K) => { let s = 0; for (let j = 0; j < K; j++) s += h1(g - j + 5000); return s / K; };
  const cc = id => { const z = BZ.find(r => r[0] === id); return [z[1] + z[3] / 2, z[2] + z[4] / 2]; };
  const ROUTE = ST.slice(0, -1).map((id, i) => {
    const pts = i === 5 ? [cc(id), [177, 36], [177, 105], [78, 105], [78, 130], cc(ST[i + 1])] : [cc(id), cc(ST[i + 1])];
    const len = pts.slice(1).map((p, j) => Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]));
    return { pts, len, sum: len.reduce((a, b) => a + b, 0) };
  });
  const along = (r, f) => { let d = f * r.sum; for (let j = 0; j < r.len.length; j++) { if (d <= r.len[j] || j === r.len.length - 1) { const u = Math.min(1, d / r.len[j]), a = r.pts[j], b = r.pts[j + 1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; } d -= r.len[j]; } };
  const DOTS = [0, 1, 2, 3, 4].map(() => { const g = el('g', { style: 'opacity:0' }, flow); el('circle', { class: 'h', r: 2.4 }, g); el('circle', { r: 1 }, g); return g; });
  const f2 = v => v.toFixed(2);
  function drawFlow(t) {
    SCOPES.forEach(s => {
      const w = s.wv, ti = t - CUM[w.st || 0], t0 = ti - WIN;
      const X = u => s.x + Math.min(1, Math.max(0, (u - t0) / WIN)) * s.w;
      const CY = y => Math.min(s.y + s.h - .5, Math.max(s.y + .5, y));
      let d = '', d2 = '';
      if (w.k === 'a') {
        const yb = s.y + s.h * .3, A = s.h * .46 * w.gain, st = w.step || 1;
        for (let g = Math.ceil(t0 / DT / st) * st; g * DT <= ti; g += st) { const x = f2(X(g * DT)), y = f2(CY(yb - box(g, w.K, w.sp) * A)); d += (d ? 'L' : 'M') + x + ',' + y; if (w.dots) d2 += 'M' + x + ',' + y + 'h0'; }
        if (w.mark) for (let k = Math.floor(t0 / TE) - 1; k <= Math.floor(ti / TE); k++) { const e = evOf(k), a = e.t0 + w.K * DT / 2, b = a + e.d; if (b > t0 && a < ti) d2 += 'M' + f2(X(a)) + ',' + f2(s.y + s.h - .8) + 'H' + f2(X(b)); }
      } else if (w.k === 'adc') {
        const yb = s.y + s.h * .3, A = s.h * .46 * w.gain;
        for (let g = Math.floor(t0 / DT / 3) * 3; g * DT <= ti; g += 3) { const x = f2(X(g * DT)), y = f2(CY(yb - box(g, w.K, w.sp) * A)); d += (d ? 'V' + y : 'M' + x + ',' + y) + 'H' + f2(X((g + 3) * DT)); if (g * DT >= t0) d2 += 'M' + x + ',' + y + 'h0'; }
      } else if (w.k === 'bits') {
        const hi = f2(s.y + s.h * .25), lo = f2(s.y + s.h * .75);
        for (let b = Math.floor(t0 / BITW); b * BITW <= ti; b++) { const y = b % 10 < 8 && h1(b * 3 + 17) > -.1 ? hi : lo, x = f2(X(b * BITW)), x2 = f2(X((b + 1) * BITW)); d += (d ? 'V' + y : 'M' + x + ',' + y) + 'H' + x2; if (evAt((b + .5) * BITW)) d2 += 'M' + x + ',' + y + 'H' + x2; }
      } else if (w.k === 'pkt') {
        const y1 = f2(s.y + s.h * .24), hh = f2(s.h * .52), TP = SPK * DT;
        for (let k = Math.floor(t0 / TP); k * TP <= ti; k++) { const a = X(k * TP + .03), b = X(k * TP + .18); if (b - a < .05) continue; const r = 'M' + f2(a) + ',' + y1 + 'h' + f2(b - a) + 'v' + hh + 'h' + f2(a - b) + 'z'; if (evAt(k * TP + .1)) d2 += r; else d += r; }
      } else if (w.k === 'dc') {
        const yb = s.y + s.h / 2;
        for (let g = Math.ceil(t0 / DT); g * DT <= ti; g++) d += (d ? 'L' : 'M') + f2(X(g * DT)) + ',' + f2(yb - nbox(g, w.K) * w.n * s.h * .42);
      } else {
        const yb = s.y + s.h * .42;
        for (let g = Math.ceil(t0 / DT); g * DT <= ti; g++) { const v = w.saw * ((g % 6) / 6 - .5) + w.n * h1(g + 999) + (w.sp && g % SPK === 0 ? -w.sp : 0); d += (d ? 'L' : 'M') + f2(X(g * DT)) + ',' + f2(CY(yb - v * s.h * .5)); }
      }
      s.p.setAttribute('d', d); s.p2.setAttribute('d', d2);
    });
    const END = CUM[CUM.length - 1] + HOLD, hit = {};
    let n = 0;
    for (let k = Math.floor((t - END) / TE) - 1; k <= Math.floor(t / TE); k++) {
      const tt = t - evOf(k).t0;
      if (tt < 0 || tt > END || n >= DOTS.length) continue;
      let i = 0; while (i < ROUTE.length - 1 && tt >= CUM[i + 1]) i++;
      const p = along(ROUTE[i], Math.min(1, (tt - CUM[i]) / (CUM[i + 1] - CUM[i])));
      DOTS[n].setAttribute('transform', `translate(${f2(p[0])},${f2(p[1])})`); DOTS[n].style.opacity = f2(Math.max(0, Math.min(1, tt / .15, (END - tt) / .35))); n++;
      CUM.forEach((c, j) => { if (tt > c - .08 && tt < c + .3) hit[ST[j]] = 1; });
    }
    for (; n < DOTS.length; n++) DOTS[n].style.opacity = 0;
    ST.forEach(id => zones[id].classList.toggle('hit', !!hit[id]));
  }

  const slide = root.closest('.slide');
  let T = 100, playing = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), raf = 0, lastTs = 0;
  const active = () => dev === 'board' && slide.classList.contains('on') && !document.hidden && !document.body.classList.contains('overview');
  function frame(ts) { raf = 0; if (!playing || !active()) return board.classList.remove('run'); T += Math.min(.05, Math.max(0, (ts - lastTs) / 1000)) * .85; lastTs = ts; drawFlow(T); raf = requestAnimationFrame(frame); }
  function kick() { const go = playing && active(); board.classList.toggle('run', go); if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } if (go && !raf) { lastTs = performance.now(); raf = requestAnimationFrame(frame); } }
  const an = document.createElement('div');
  an.className = 'an';
  an.innerHTML = '<button></button>';
  ex.appendChild(an);
  const anBtn = an.querySelector('button');
  const syncAn = () => { anBtn.textContent = playing ? '暂停动画' : '播放动画'; };
  anBtn.onclick = e => { e.stopPropagation(); playing = !playing; syncAn(); kick(); };
  syncAn();
  document.addEventListener('pageshow', kick); document.addEventListener('visibilitychange', kick);

  const sv = document.getElementById('nz-spec');
  const P = { L: 11, R: 134, T: 7, B: 60 };
  let view = 'raw', cur = null;
  const shown = { before: true, fw: false, sw: true };
  const lx = f => P.L + (Math.log10(f) - Math.log10(20)) / (Math.log10(500e3) - Math.log10(20)) * (P.R - P.L);
  const ly = a => P.T + (Math.log10(3) - Math.log10(Math.max(a, 1e-3))) / (Math.log10(3) - Math.log10(0.006)) * (P.B - P.T);
  const qx = f => P.L + f / 25000 * (P.R - P.L);
  const STY = { before: ['var(--fg3)', .3], fw: ['var(--blue)', .3], sw: ['var(--fg)', .4], pick: ['var(--fg3)', .32], filtered: ['var(--fg)', .42] };

  const SHORT = Object.fromEntries(Object.entries(ITEMS).map(([key,x]) => [key,x.name]));
  function draw() {
    sv.innerHTML = '';
    const g = el('g', {}, sv);
    const X = view === 'raw' ? lx : qx;
    if (view === 'raw') {
      el('rect', { x: lx(20), y: P.T, width: lx(5000) - lx(20), height: P.B - P.T, fill: 'var(--sw)', 'fill-opacity': .09 }, g);
      el('rect', { x: lx(10000), y: P.T, width: P.R - lx(10000), height: P.B - P.T, fill: 'var(--amber)', 'fill-opacity': .07 }, g);
      el('text', { x: lx(25), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--sw)' }, g).textContent = '观察带';
      el('text', { x: lx(10500), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--amber)' }, g).textContent = '带外 · 可能发生混叠';
    } else {
      el('rect', { x: qx(0), y: P.T, width: qx(5000) - qx(0), height: P.B - P.T, fill: 'var(--sw)', 'fill-opacity': .09 }, g);
      el('text', { x: qx(200), y: P.B - 1.4, 'font-size': 2.6, fill: 'var(--sw)' }, g).textContent = '观察带';
    }
    [0.01, 0.1, 1].forEach(v => { el('line', { x1: P.L, x2: P.R, y1: ly(v), y2: ly(v), stroke: 'var(--line)', 'stroke-width': .2 }, g); });
    const xt = view === 'raw' ? [[100,'0.1'],[1000,'1'],[10000,'10'],[100000,'100']] : [[0,'0'],[5000,'5'],[10000,'10'],[15000,'15'],[20000,'20']];
    xt.forEach(([v, t]) => { el('line', { x1: X(v), x2: X(v), y1: P.T, y2: P.B, stroke: 'var(--line)', 'stroke-width': .2 }, g); });
    xt.forEach(([v,t]) => { if (X(v) < 103) el('text',{x:X(v),y:P.B+3.4,'font-size':2.3,fill:'var(--fg3)','text-anchor':'middle'},g).textContent=t; });
    el('text', { x: P.R, y: P.B + 3.4, 'font-size': 2.6, 'text-anchor': 'end', fill: 'var(--fg3)' }, g).textContent = view === 'raw' ? '相对频率（对数）→' : '相对频率 →';
    el('line', { x1: P.L, x2: P.R, y1: P.B, y2: P.B, stroke: 'var(--fg2)', 'stroke-width': .3 }, g);
    el('text', { x: 2.4, y: (P.T + P.B) / 2, 'font-size': 2.6, fill: 'var(--fg3)', transform: `rotate(-90 2.4 ${(P.T + P.B) / 2})`, 'text-anchor': 'middle' }, g).textContent = '相对噪声（对数）';
    if (!D) { el('text', { x: 60, y: 30, 'font-size': 3.2, fill: 'var(--warn)', 'text-anchor': 'middle' }, g).textContent = '谱数据未载入'; return; }
    if (cur && view === 'raw') {
      const it = ITEMS[cur];
      if (it.fam === 'floor') el('rect', { x: lx(100), y: P.T, width: lx(10000) - lx(100), height: P.B - P.T, fill: 'var(--amber)', 'fill-opacity': .16 }, g);
      else if (it.fam && D.families[it.fam]) D.families[it.fam].forEach(([f]) => el('line', { x1: lx(f), x2: lx(f), y1: P.T, y2: P.B, stroke: 'var(--amber)', 'stroke-width': .45, opacity: .75 }, g));
    }
    const series = view === 'raw' ? ['before', 'fw', 'sw'].filter(k => shown[k]).map(k => [k, D.curves[k]]) : [['pick', D.low.pick], ['filtered', D.low.filtered]];
    series.forEach(([k, s]) => {
      let d = '';
      for (let i = 0; i < s.f.length; i++) { const xx = X(s.f[i]); if (xx < P.L || xx > P.R) continue; d += (d ? 'L' : 'M') + xx.toFixed(2) + ',' + ly(s.peak[i]).toFixed(2); }
      el('path', { d, fill: 'none', stroke: STY[k][0], 'stroke-width': STY[k][1], 'stroke-linejoin': 'round' }, g);
    });
    const lg = view === 'raw' ? series.map(([k]) => [k, { before: '原始示例', fw: '弱化窄峰', sw: '弱化梳状峰' }[k]]) : [['pick', '等间隔抽点'], ['filtered', '抗混叠抽取示意']];
    lg.forEach(([k, t], i) => { const yy = 2.6; const xx = P.L + 1 + i * (view === 'raw' ? 30 : 56); el('line', { x1: xx, x2: xx + 4, y1: yy, y2: yy, stroke: STY[k][0], 'stroke-width': .8 }, g); el('text', { x: xx + 5, y: yy + .8, 'font-size': 2.6, fill: 'var(--fg2)' }, g).textContent = t; });
    if (view === 'raw') {
      const mk = [['alias',960,0],['usb',2600,1],['floor',2000,2],['dcdc',60000,0],['kick',300000,1],['single',180000,2]];
      mk.forEach(([k, f, row]) => {
        const xx = lx(f), yy = k === 'floor' ? ly(0.035) : P.T + 3.6 + row * 4.4;
        const gg = el('g', { style: 'cursor:pointer' }, g);
        el('circle', { cx: xx, cy: yy, r: 3.4, fill: 'transparent' }, gg);
        el('circle', { cx: xx, cy: yy, r: 1.9, fill: cur === k ? 'var(--amber)' : 'var(--bg2)', stroke: 'var(--amber)', 'stroke-width': .35 }, gg);
        el('text', { x: xx, y: yy + .85, 'font-size': 2.7, 'text-anchor': 'middle', fill: cur === k ? 'var(--amber-ink)' : 'var(--amber)', 'font-weight': 600 }, gg).textContent = ITEMS[k].no;
        const lf = xx > 100, nm = SHORT[k];
        el('text', { x: xx + (lf ? -3 : 3), y: yy + .85, 'font-size': 2.6, 'text-anchor': lf ? 'end' : 'start', fill: C[ITEMS[k].fix[0][0]], 'font-weight': cur === k ? 700 : 500, stroke: 'var(--bg)', 'stroke-width': .8, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, gg).textContent = nm;
        gg.addEventListener('click', () => select(k));
      });
      const g8 = el('g', { style: 'cursor:pointer' }, g);
      el('rect', { x: P.L + 1.5, y: P.T + 1, width: 27, height: 5, fill: cur === 'bias' ? 'var(--amber)' : 'var(--bg2)', stroke: 'var(--amber)', 'stroke-width': .3 }, g8);
      el('text', { x: P.L + 15, y: P.T + 4.4, 'font-size': 2.6, 'text-anchor': 'middle', fill: cur === 'bias' ? 'var(--amber-ink)' : 'var(--amber)' }, g8).textContent = '⑦ 芯片电容';
      g8.addEventListener('click', () => select('bias'));
    }
  }

  const info = document.getElementById('nz-info');
  function renderItem(k) {
    const it = ITEMS[k];
    const tags = [...new Set(it.fix.map(f => f[0]))].map(t => `<span class="tag ${t}">${TAG[t]}</span>`).join(' ');
    info.innerHTML = `<h4><span class="no">谱线 ${it.no}</span>${it.name} ${tags}</h4>
      <dl><dt>位置</dt><dd>${it.f}</dd><dt>原理</dt><dd>${it.src}</dd>
      <dt>读图</dt><dd>${it.fix.map(f => `<span class="tag ${f[0]}">${TAG[f[0]]}</span> ${f[1]}`).join('<br>')}</dd>
      <dt>效果</dt><dd>${it.eff}</dd><dt>状态</dt><dd><b>${it.st}</b></dd></dl>`;
  }
  function renderPart(k) {
    const p = P_()[k];
    const more = dev === 'alpha' && k === 'cell' ? '<dt>关联图</dt><dd><a href="javascript:void 0" data-dev="cell">看流道池的拆解 ›</a></dd>'
      : dev === 'alpha' && k === 'boards' ? '<dt>关联图</dt><dd><a href="javascript:void 0" data-dev="board">看电路板的模块分区 ›</a></dd>' : '';
    info.innerHTML = `<h4><span class="no">部件 ${p.n}</span>${p.t}</h4><dl><dt>${DEVS[dev].dt}</dt><dd>${p.s}</dd><dt>相关谱线</dt><dd>${p.it.length ? links(p.it) : '本页没有指向它的谱线'}</dd>${more}</dl>`;
    bindLinks();
  }
  function markBlocks(ids) {
    Object.entries(blocks).forEach(([id, g]) => g.classList.toggle('on', ids.includes(id)));
    Object.entries(zones).forEach(([id, g]) => g.classList.toggle('on', ids.includes(id)));
    nums.forEach(n => n.classList.toggle('on', n.dataset.it === cur));
  }
  const links = ids => ids.map(i => `<a href="javascript:void 0" data-it="${i}">${ITEMS[i].no} ${ITEMS[i].name}</a>`).join('');
  function bindLinks() {
    info.querySelectorAll('[data-it]').forEach(a => a.onclick = () => select(a.dataset.it));
    info.querySelectorAll('[data-dev]').forEach(a => a.onclick = () => devs.querySelector(`[data-dev="${a.dataset.dev}"]`).click());
  }
  const CELL_INTRO = '<h4>第一代流道池</h4><dl><dt>结构</dt><dd>两片池体将芯片夹在中间，芯片的两面分别接触溶液。</dd><dt>相关条目</dt><dd><a href="javascript:void 0" data-it="bias">⑦ 芯片电容与噪声</a></dd><dt>读图</dt><dd>拆开后，选择金色编号查看对应部件。</dd></dl>';
  function renderBlock(id) {
    const b = BLOCKS[id], its = b.it || itemsOfBlock(id);
    const rel = (its.length ? links(its) : '本页没有指向它的谱线') + (dev === 'board' && WTXT[id] ? `</dd><dt>时域波形</dt><dd>${WTXT[id]}` : '');
    if (b.filter) {
      info.innerHTML = `<h4><span class="no">滤波</span>${b.t} <span class="tag sw">${TAG.sw}</span></h4>
        <dl><dt>对象</dt><dd>${b.what}</dd><dt>说明</dt><dd>${b.how}</dd><dt>效果</dt><dd>${b.eff}</dd><dt>边界</dt><dd>${b.lim}</dd>
        <dt>状态</dt><dd><b>${b.st}</b></dd><dt>相关谱线</dt><dd>${rel}</dd></dl>`;
    } else {
      info.innerHTML = `<h4><span class="no">链路</span>${b.t}</h4><dl><dt>功能</dt><dd>${b.s}</dd><dt>相关谱线</dt><dd>${rel}</dd></dl>`;
    }
    bindLinks();
  }
  function renderQC() {
    info.innerHTML = `<h4><span class="no">示意</span>低频段的混叠</h4>
      <dl><dt>灰线</dt><dd>直接抽点时，高频波动可能表现为低频波动。</dd>
      <dt>对照曲线</dt><dd>限制带宽后再抽点，混叠带来的部分起伏减弱。</dd>
      <dt>读图</dt><dd>两条曲线用于说明混叠现象，幅度差不代表设备性能。</dd>
      <dt>相关</dt><dd><a href="javascript:void 0" data-blk="sw_cic">滤波 · 抗混叠抽取</a></dd></dl>`;
    info.querySelectorAll('[data-blk]').forEach(a => a.onclick = () => selectBlock(a.dataset.blk));
  }
  const BOARD_INTRO = '<h4>采集电路功能示意</h4><dl><dt>实线</dt><dd>表示信号传递方向，金点代表沿信号链传递的一次短暂波动。</dd><dt>虚线</dt><dd>表示供电关系。图示仅按功能分组。</dd><dt>模块</dt><dd>选择一个模块，查看该处的波形和相关谱峰。</dd></dl>';
  const intro = () => dev === 'cell' ? CELL_INTRO : dev === 'board' ? BOARD_INTRO : INTRO;
  const INTRO = '<h4>频谱读图指南</h4><dl><dt>横轴</dt><dd>频率从左到右增加。切换低频段可比较两种抽取方式的示意结果。</dd><dt>纵轴</dt><dd>同一频率下，曲线越高，波动越强。</dd><dt>拆解图</dt><dd>金色数字对应仪器部件。选择编号可放大并查看相关说明。</dd><dt>信号链</dt><dd>选择方框或谱峰可查看对应解释。可切换上方曲线进行比较。</dd></dl>';
  function syncTabs() {
    root.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === view));
    root.querySelectorAll('[data-c]').forEach(b => { b.classList.toggle('on', shown[b.dataset.c]); b.style.visibility = view === 'raw' ? '' : 'hidden'; });
  }
  function select(k) { cur = k; const it = ITEMS[k]; if (dev !== 'board') { setDevice(it.dev || 'alpha'); const ps = it.dev ? it.dparts : it.parts; showBox(ps[0], ps); setZoom(null); } markBlocks(it.blocks); view = 'raw'; syncTabs(); draw(); renderItem(k); }
  function selectPart(k) { cur = null; showBox(k); setZoom({ t: 'part', k }); markBlocks(dev === 'cell' && !P_()[k].it.length ? ['cell'] : [...new Set(P_()[k].it.flatMap(i => ITEMS[i].blocks))]); view = 'raw'; syncTabs(); renderPart(k); draw(); }
  function selectBlock(id) {
    const b = BLOCKS[id]; if (!b) return;
    const its = b.it || itemsOfBlock(id);
    cur = its.length === 1 && !b.filter ? its[0] : null;
    const viaCell = its.length && its.every(i => ITEMS[i].dev === 'cell');
    if (dev !== 'board') {
      setDevice(viaCell ? 'cell' : 'alpha');
      const parts = [...new Set(its.flatMap(i => viaCell ? ITEMS[i].dparts : ITEMS[i].parts))];
      if (parts.length) showBox(parts[0], parts); else clearBox();
      setZoom(null);
    }
    if (b.filter) { view = b.view; if (b.show) Object.assign(shown, b.show); if (id === 'sw_comb') cur = 'usb'; }
    else view = 'raw';
    markBlocks([id]);
    syncTabs(); draw(); renderBlock(id);
  }
  function setView(v) { view = v; syncTabs(); draw(); if (v === 'qc') { cur = null; if (dev !== 'board') { setDevice('alpha'); clearBox(); } markBlocks(['sw_cic']); renderQC(); } else if (!cur) reset(); }
  function reset() { cur = null; clearBox(); setZoom(null); markBlocks(dev === 'cell' ? ['cell'] : []); view = 'raw'; syncTabs(); draw(); info.innerHTML = intro(); bindLinks(); }
  root.querySelectorAll('[data-v]').forEach(b => b.onclick = () => setView(b.dataset.v));
  root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (shown[b.dataset.c] && Object.values(shown).filter(Boolean).length === 1) return; shown[b.dataset.c] = !shown[b.dataset.c]; syncTabs(); draw(); });

  info.innerHTML = INTRO;
  syncTabs(); draw();
  window.NZ = { select, selectPart, selectBlock, setView, reset, setDevice, dev: () => dev, zoom: () => zoom, X, flow: { draw: drawFlow, t: () => T, playing: () => playing, running: () => !!raf } };

  const qs = new URLSearchParams(location.search);
  if (DEVS[qs.get('nzdev')]) devs.querySelector(`[data-dev="${qs.get('nzdev')}"]`).click();
  if (ITEMS[qs.get('nzsel')]) select(qs.get('nzsel'));

  if (X() && qs.has('nzf')) { X().preload(); X().set(+qs.get('nzf')); }
  if (qs.has('nzzoom')) zm.querySelector('[data-z="in"]').click();
  if (P_()[qs.get('nzpart')]) selectPart(qs.get('nzpart'));
})();

}
