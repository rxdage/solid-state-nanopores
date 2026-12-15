if (document.documentElement.lang === 'en') {
window.Explode = function (box, opt) {
  const img = box.querySelector('img');
  const n = opt.n, last = n - 1;
  const url = i => `${opt.dir}/f_${String(i).padStart(2, '0')}.webp`;
  const bar = document.createElement('div');
  bar.className = 'xp';
  bar.innerHTML = `<span>Assemble</span><input type="range" min="0" max="${last}" step="1" value="${last}" aria-label="Drag to separate or assemble parts"><span>Explode</span>`;
  box.appendChild(bar);
  const range = bar.querySelector('input');
  const cache = [];
  let started = false, timer = 0;
  function preload() {
    if (started) return;
    started = true;
    for (let i = 0; i < n; i++) { const im = new Image(); im.decoding = 'async'; im.src = url(i); cache[i] = im; }
  }
  const ready = () => started && cache.every(im => im.complete && im.naturalWidth > 0);
  function set(i, silent) {
    i = Math.max(0, Math.min(last, Math.round(i)));
    range.value = i;
    const src = i === last && opt.full ? opt.full : url(i);
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    box.classList.toggle('part', i !== last);
    if (!silent && opt.onChange) opt.onChange(i, last);
  }
  function stop() { clearInterval(timer); timer = 0; }

  function play() {
    preload(); stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return set(last, true);
    let waited = 0, i = 0;
    timer = setInterval(() => {
      if (!ready()) { waited += 40; if (waited > 4000) { stop(); set(last, true); } return; }
      set(i, true);
      if (++i > last) stop();
    }, 40);
  }
  range.addEventListener('input', () => { stop(); preload(); set(+range.value); });
  if (!opt.lazy) ['pointerenter', 'touchstart', 'focusin'].forEach(e => box.addEventListener(e, preload, { passive: true, once: true }));
  bar.addEventListener('click', e => e.stopPropagation());
  return { set, play, stop, preload, bar, last, show: on => { bar.hidden = !on; } };
};

document.querySelectorAll('[data-explode]').forEach(box => {
  const x = window.Explode(box, { dir: box.dataset.explode, n: +box.dataset.n || 48 });
  const s = box.closest('.slide');
  let played = false;
  const go = () => { if (!played) { played = true; x.play(); } };
  document.addEventListener('pageshow', e => { if (e.target === s) go(); });
  if (s && s.classList.contains('on')) go();
});

} else {
window.Explode = function (box, opt) {
  const img = box.querySelector('img');
  const n = opt.n, last = n - 1;
  const url = i => `${opt.dir}/f_${String(i).padStart(2, '0')}.webp`;
  const bar = document.createElement('div');
  bar.className = 'xp';
  bar.innerHTML = `<span>合上</span><input type="range" min="0" max="${last}" step="1" value="${last}" aria-label="拖动控制拆解程度"><span>拆开</span>`;
  box.appendChild(bar);
  const range = bar.querySelector('input');
  const cache = [];
  let started = false, timer = 0;
  function preload() {
    if (started) return;
    started = true;
    for (let i = 0; i < n; i++) { const im = new Image(); im.decoding = 'async'; im.src = url(i); cache[i] = im; }
  }
  const ready = () => started && cache.every(im => im.complete && im.naturalWidth > 0);
  function set(i, silent) {
    i = Math.max(0, Math.min(last, Math.round(i)));
    range.value = i;
    const src = i === last && opt.full ? opt.full : url(i);
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    box.classList.toggle('part', i !== last);
    if (!silent && opt.onChange) opt.onChange(i, last);
  }
  function stop() { clearInterval(timer); timer = 0; }

  function play() {
    preload(); stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return set(last, true);
    let waited = 0, i = 0;
    timer = setInterval(() => {
      if (!ready()) { waited += 40; if (waited > 4000) { stop(); set(last, true); } return; }
      set(i, true);
      if (++i > last) stop();
    }, 40);
  }
  range.addEventListener('input', () => { stop(); preload(); set(+range.value); });
  if (!opt.lazy) ['pointerenter', 'touchstart', 'focusin'].forEach(e => box.addEventListener(e, preload, { passive: true, once: true }));
  bar.addEventListener('click', e => e.stopPropagation());
  return { set, play, stop, preload, bar, last, show: on => { bar.hidden = !on; } };
};

document.querySelectorAll('[data-explode]').forEach(box => {
  const x = window.Explode(box, { dir: box.dataset.explode, n: +box.dataset.n || 48 });
  const s = box.closest('.slide');
  let played = false;
  const go = () => { if (!played) { played = true; x.play(); } };
  document.addEventListener('pageshow', e => { if (e.target === s) go(); });
  if (s && s.classList.contains('on')) go();
});

}
