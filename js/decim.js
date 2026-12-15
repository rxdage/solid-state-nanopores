if (document.documentElement.lang === 'en') {
(function () {
  const cv = document.getElementById('dm-cv');
  if (!cv) return;
  const FS = 100000, N = 1000000;
  const BASE = 100, SIG = 2, THR = 9, MA = 5;

  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const x = new Float32Array(N);
  let lp = 0;
  for (let i = 0; i < N; i++) { lp = lp * 0.55 + gauss() * SIG * 0.84; x[i] = BASE + lp; }
  const truth = [];
  let t = 3000;
  while (true) {
    t += Math.floor(-Math.log(rnd()) * 14000) + 600;
    const dur = Math.round(24 + 240 * rnd() * rnd());
    if (t + dur + 50 >= N) break;
    const dep = 18 + 24 * rnd();
    for (let i = 0; i < dur; i++) { const r = Math.min(1, (i + 1) / 3, (dur - i) / 3); x[t + i] -= dep * r; }
    truth.push([t, dur, dep]);
    t += dur;
  }

  const ev = [];
  let acc = 0, inE = false, s0 = 0, mn = 1e9;
  for (let i = 0; i < N; i++) {
    acc += x[i]; if (i >= MA) acc -= x[i - MA];
    const m = acc / Math.min(i + 1, MA);
    if (!inE && m < BASE - THR) { inE = true; s0 = i - MA + 1; mn = m; }
    else if (inE) { mn = Math.min(mn, m); if (m > BASE - 4) { inE = false; ev.push([Math.max(0, s0), i, BASE - mn]); } }
  }

  const ctx = cv.getContext('2d');
  let mode = 'mm', win = N, c0 = 0, evi = -1;
  function size() { const r = cv.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(300, Math.round(r.width * dpr)); cv.height = Math.max(200, Math.round(r.height * dpr)); return r; }
  function draw() {
    if (!cv.clientWidth) return;
    size();
    const W = cv.width, H = cv.height, padL = W * 0.06, padR = W * 0.015, padT = H * 0.06, padB = H * 0.12;
    const pw = Math.floor(W - padL - padR);
    const y0 = BASE + 12, y1 = BASE - 50;
    const Y = v => padT + (y0 - v) / (y0 - y1) * (H - padT - padB);
    ctx.fillStyle = '#0B1017'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#1C2530'; ctx.lineWidth = 1;
    for (let k = 0; k <= 4; k++) { const yy = padT + k * (H - padT - padB) / 4; ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke(); }
    ctx.fillStyle = '#7F8B99'; ctx.font = `${Math.round(H * 0.035)}px "Noto Sans SC", sans-serif`;
    ctx.fillText('a.u.', 6, padT + 4);
    [BASE, BASE - 25, BASE - 50].forEach(v => ctx.fillText(String(Math.round(v)), 4, Y(v) + 4));
    const a = Math.max(0, Math.min(N - win, c0)), b = a + win;
    const per = win / pw;
    let drawn = 0;
    const seen = new Uint8Array(ev.length);

    const colMin = new Float32Array(pw), colMax = new Float32Array(pw), colPick = new Float32Array(pw);
    for (let c = 0; c < pw; c++) {
      const i0 = Math.floor(a + c * per), i1 = Math.max(i0 + 1, Math.floor(a + (c + 1) * per));
      let lo = 1e9, hi = -1e9;
      for (let i = i0; i < i1 && i < N; i++) { const v = x[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      colMin[c] = lo; colMax[c] = hi; colPick[c] = x[Math.min(N - 1, i0)];
    }
    ctx.strokeStyle = '#6CCBF5'; ctx.lineWidth = Math.max(1, W / 1200);
    ctx.beginPath();
    if (mode === 'mm') {
      for (let c = 0; c < pw; c++) { const X = padL + c + .5; ctx.moveTo(X, Y(colMax[c])); ctx.lineTo(X, Y(colMin[c]) + .5); }
      drawn = Math.min(pw * 4, win);
    } else {
      for (let c = 0; c < pw; c++) { const X = padL + c + .5, v = colPick[c]; if (c === 0) ctx.moveTo(X, Y(v)); else ctx.lineTo(X, Y(v)); }
      drawn = Math.min(pw, win);
    }
    ctx.stroke();

    const disp = mode === 'mm' ? colMin : colPick;
    let vis = 0, inWin = 0;
    ev.forEach(([s, e], k) => {
      if (e < a || s > b) return;
      inWin++;
      const cs = Math.max(0, Math.floor((s - a) / per)), ce = Math.min(pw - 1, Math.floor((e - a) / per));
      for (let c = cs; c <= ce; c++) if (disp[c] < BASE - THR - 1) { seen[k] = 1; break; }
      if (seen[k]) vis++;
    });

    if (showMarks) {
      ev.forEach(([s, e], k) => {
        if (e < a || s > b) return;
        const X = padL + (s - a) / per;
        ctx.fillStyle = seen[k] ? 'rgba(242,196,90,.95)' : 'rgba(255,106,77,.95)';
        ctx.beginPath(); ctx.moveTo(X, H - padB + 4); ctx.lineTo(X - 4, H - padB + 11); ctx.lineTo(X + 4, H - padB + 11); ctx.closePath(); ctx.fill();
      });
    }
    if (evi >= 0 && ev[evi]) {
      const [s, e] = ev[evi]; const X0 = padL + (s - a) / per, X1 = padL + (e - a) / per;
      ctx.strokeStyle = 'rgba(242,196,90,.9)'; ctx.setLineDash([4, 3]); ctx.strokeRect(X0 - 3, padT, Math.max(6, X1 - X0 + 6), H - padT - padB); ctx.setLineDash([]);
    }

    ctx.fillStyle = '#7F8B99';
    const span = win / FS;
    const lab = span >= 1 ? `${span.toFixed(span >= 2 ? 0 : 1)} s` : span >= 0.001 ? `${(span * 1000).toFixed(span >= 0.01 ? 0 : 1)} ms` : `${(span * 1e6).toFixed(0)} µs`;
    ctx.fillText(`Window ${lab} · start ${(a / FS).toFixed(3)} s`, padL, H - 8);
    document.getElementById('dm-n').textContent = win.toLocaleString();
    document.getElementById('dm-per').textContent = per >= 1 ? Math.round(per).toLocaleString() : '<1';
    document.getElementById('dm-draw').textContent = drawn.toLocaleString();
    const ve = document.getElementById('dm-vis');
    ve.textContent = `${vis} / ${inWin}`;
    ve.classList.toggle('bad', vis < inWin);
    document.getElementById('dm-det').textContent = ev.length;
  }
  let showMarks = true;
  const root = document.getElementById('dm');
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  const zs = document.getElementById('dm-zoom');
  zs.oninput = () => { const f = +zs.value; const nw = Math.round(N * Math.pow(10, -f)); const ctr = evi >= 0 ? (ev[evi][0] + ev[evi][1]) / 2 : c0 + win / 2; win = Math.max(400, nw); c0 = Math.round(ctr - win / 2); draw(); };
  document.getElementById('dm-next').onclick = () => { evi = (evi + 1) % ev.length; const ctr = (ev[evi][0] + ev[evi][1]) / 2; c0 = Math.round(ctr - win / 2); draw(); };
  document.getElementById('dm-mk').onclick = (e) => { showMarks = !showMarks; e.target.classList.toggle('on', showMarks); draw(); };
  addEventListener('resize', draw);
  document.addEventListener('pageshow', e => { if (e.target.dataset && e.target.dataset.key === 'app') setTimeout(draw, 30); });
  setTimeout(draw, 50);
  window.DM = { draw, ev, truth };
})();

} else {
(function () {
  const cv = document.getElementById('dm-cv');
  if (!cv) return;
  const FS = 100000, N = 1000000;
  const BASE = 100, SIG = 2, THR = 9, MA = 5;

  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const x = new Float32Array(N);
  let lp = 0;
  for (let i = 0; i < N; i++) { lp = lp * 0.55 + gauss() * SIG * 0.84; x[i] = BASE + lp; }
  const truth = [];
  let t = 3000;
  while (true) {
    t += Math.floor(-Math.log(rnd()) * 14000) + 600;
    const dur = Math.round(24 + 240 * rnd() * rnd());
    if (t + dur + 50 >= N) break;
    const dep = 18 + 24 * rnd();
    for (let i = 0; i < dur; i++) { const r = Math.min(1, (i + 1) / 3, (dur - i) / 3); x[t + i] -= dep * r; }
    truth.push([t, dur, dep]);
    t += dur;
  }

  const ev = [];
  let acc = 0, inE = false, s0 = 0, mn = 1e9;
  for (let i = 0; i < N; i++) {
    acc += x[i]; if (i >= MA) acc -= x[i - MA];
    const m = acc / Math.min(i + 1, MA);
    if (!inE && m < BASE - THR) { inE = true; s0 = i - MA + 1; mn = m; }
    else if (inE) { mn = Math.min(mn, m); if (m > BASE - 4) { inE = false; ev.push([Math.max(0, s0), i, BASE - mn]); } }
  }

  const ctx = cv.getContext('2d');
  let mode = 'mm', win = N, c0 = 0, evi = -1;
  function size() { const r = cv.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(300, Math.round(r.width * dpr)); cv.height = Math.max(200, Math.round(r.height * dpr)); return r; }
  function draw() {
    if (!cv.clientWidth) return;
    size();
    const W = cv.width, H = cv.height, padL = W * 0.06, padR = W * 0.015, padT = H * 0.06, padB = H * 0.12;
    const pw = Math.floor(W - padL - padR);
    const y0 = BASE + 12, y1 = BASE - 50;
    const Y = v => padT + (y0 - v) / (y0 - y1) * (H - padT - padB);
    ctx.fillStyle = '#0B1017'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#1C2530'; ctx.lineWidth = 1;
    for (let k = 0; k <= 4; k++) { const yy = padT + k * (H - padT - padB) / 4; ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke(); }
    ctx.fillStyle = '#7F8B99'; ctx.font = `${Math.round(H * 0.035)}px "Noto Sans SC", sans-serif`;
    ctx.fillText('a.u.', 6, padT + 4);
    [BASE, BASE - 25, BASE - 50].forEach(v => ctx.fillText(String(Math.round(v)), 4, Y(v) + 4));
    const a = Math.max(0, Math.min(N - win, c0)), b = a + win;
    const per = win / pw;
    let drawn = 0;
    const seen = new Uint8Array(ev.length);

    const colMin = new Float32Array(pw), colMax = new Float32Array(pw), colPick = new Float32Array(pw);
    for (let c = 0; c < pw; c++) {
      const i0 = Math.floor(a + c * per), i1 = Math.max(i0 + 1, Math.floor(a + (c + 1) * per));
      let lo = 1e9, hi = -1e9;
      for (let i = i0; i < i1 && i < N; i++) { const v = x[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      colMin[c] = lo; colMax[c] = hi; colPick[c] = x[Math.min(N - 1, i0)];
    }
    ctx.strokeStyle = '#6CCBF5'; ctx.lineWidth = Math.max(1, W / 1200);
    ctx.beginPath();
    if (mode === 'mm') {
      for (let c = 0; c < pw; c++) { const X = padL + c + .5; ctx.moveTo(X, Y(colMax[c])); ctx.lineTo(X, Y(colMin[c]) + .5); }
      drawn = Math.min(pw * 4, win);
    } else {
      for (let c = 0; c < pw; c++) { const X = padL + c + .5, v = colPick[c]; if (c === 0) ctx.moveTo(X, Y(v)); else ctx.lineTo(X, Y(v)); }
      drawn = Math.min(pw, win);
    }
    ctx.stroke();

    const disp = mode === 'mm' ? colMin : colPick;
    let vis = 0, inWin = 0;
    ev.forEach(([s, e], k) => {
      if (e < a || s > b) return;
      inWin++;
      const cs = Math.max(0, Math.floor((s - a) / per)), ce = Math.min(pw - 1, Math.floor((e - a) / per));
      for (let c = cs; c <= ce; c++) if (disp[c] < BASE - THR - 1) { seen[k] = 1; break; }
      if (seen[k]) vis++;
    });

    if (showMarks) {
      ev.forEach(([s, e], k) => {
        if (e < a || s > b) return;
        const X = padL + (s - a) / per;
        ctx.fillStyle = seen[k] ? 'rgba(242,196,90,.95)' : 'rgba(255,106,77,.95)';
        ctx.beginPath(); ctx.moveTo(X, H - padB + 4); ctx.lineTo(X - 4, H - padB + 11); ctx.lineTo(X + 4, H - padB + 11); ctx.closePath(); ctx.fill();
      });
    }
    if (evi >= 0 && ev[evi]) {
      const [s, e] = ev[evi]; const X0 = padL + (s - a) / per, X1 = padL + (e - a) / per;
      ctx.strokeStyle = 'rgba(242,196,90,.9)'; ctx.setLineDash([4, 3]); ctx.strokeRect(X0 - 3, padT, Math.max(6, X1 - X0 + 6), H - padT - padB); ctx.setLineDash([]);
    }

    ctx.fillStyle = '#7F8B99';
    const span = win / FS;
    const lab = span >= 1 ? `${span.toFixed(span >= 2 ? 0 : 1)} s` : span >= 0.001 ? `${(span * 1000).toFixed(span >= 0.01 ? 0 : 1)} ms` : `${(span * 1e6).toFixed(0)} µs`;
    ctx.fillText(`窗口 ${lab} · ${(a / FS).toFixed(3)} s 起`, padL, H - 8);
    document.getElementById('dm-n').textContent = win.toLocaleString();
    document.getElementById('dm-per').textContent = per >= 1 ? Math.round(per).toLocaleString() : '<1';
    document.getElementById('dm-draw').textContent = drawn.toLocaleString();
    const ve = document.getElementById('dm-vis');
    ve.textContent = `${vis} / ${inWin}`;
    ve.classList.toggle('bad', vis < inWin);
    document.getElementById('dm-det').textContent = ev.length;
  }
  let showMarks = true;
  const root = document.getElementById('dm');
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  const zs = document.getElementById('dm-zoom');
  zs.oninput = () => { const f = +zs.value; const nw = Math.round(N * Math.pow(10, -f)); const ctr = evi >= 0 ? (ev[evi][0] + ev[evi][1]) / 2 : c0 + win / 2; win = Math.max(400, nw); c0 = Math.round(ctr - win / 2); draw(); };
  document.getElementById('dm-next').onclick = () => { evi = (evi + 1) % ev.length; const ctr = (ev[evi][0] + ev[evi][1]) / 2; c0 = Math.round(ctr - win / 2); draw(); };
  document.getElementById('dm-mk').onclick = (e) => { showMarks = !showMarks; e.target.classList.toggle('on', showMarks); draw(); };
  addEventListener('resize', draw);
  document.addEventListener('pageshow', e => { if (e.target.dataset && e.target.dataset.key === 'app') setTimeout(draw, 30); });
  setTimeout(draw, 50);
  window.DM = { draw, ev, truth };
})();

}
