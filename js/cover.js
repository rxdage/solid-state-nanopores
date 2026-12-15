(function () {
  const cv = document.getElementById('cv-trace');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seed = 11;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const N = 900;
  const y = new Float32Array(N);
  let lp = 0, left = 0, gap = 60;
  function next() {
    lp = lp * 0.6 + (rnd() - .5) * 0.34;
    let v = lp;
    if (left > 0) { v += 1; left--; } else if (--gap <= 0) { left = 6 + Math.floor(rnd() * 14); gap = 70 + Math.floor(rnd() * 150); }
    return v;
  }
  for (let i = 0; i < N; i++) y[i] = next();
  let raf = 0, on = false, acc = 0, last = 0;
  function draw() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const W = Math.max(300, Math.round(r.width * dpr)), H = Math.max(60, Math.round(r.height * dpr));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    ctx.clearRect(0, 0, W, H);
    const base = H * 0.3, dep = H * 0.46, nz = H * 0.1;
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, 'rgba(134,214,248,0)'); g.addColorStop(.08, 'rgba(134,214,248,.9)'); g.addColorStop(.92, 'rgba(134,214,248,.9)'); g.addColorStop(1, 'rgba(134,214,248,0)');
    ctx.strokeStyle = g; ctx.lineWidth = Math.max(1.2, 1.5 * dpr); ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const X = i / (N - 1) * W, v = y[i], Y = base + (v > .5 ? dep + (v - 1) * nz : v * nz);
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke();
  }
  function tick(ts) {
    if (!on) return;
    if (!last) last = ts;
    acc += (ts - last) / 1000 * 90; last = ts;
    let k = Math.floor(acc); acc -= k;
    if (k > 0) { k = Math.min(k, 30); y.copyWithin(0, k); for (let i = N - k; i < N; i++) y[i] = next(); draw(); }
    raf = requestAnimationFrame(tick);
  }
  function start() { if (on) return; on = true; last = 0; draw(); if (!still) raf = requestAnimationFrame(tick); }
  function stop() { on = false; cancelAnimationFrame(raf); }

  document.addEventListener('pageshow', e => {
    const t = e.target;
    if (!t || !t.classList || !t.classList.contains('slide')) return;
    if (t.dataset.key === 'cover') start(); else stop();
  });
  addEventListener('resize', draw);

  const here = () => { const s = cv.closest('.slide'); return !!s && s.classList.contains('on'); };
  if (here()) start(); else setTimeout(() => { if (here()) start(); else draw(); }, 60);
})();
