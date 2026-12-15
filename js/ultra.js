(function () {
  const s = document.querySelector('.slide.ul');
  if (!s || !window.Explode) return;
  const dev = window.Explode(s.querySelector('#ul-dev'), { dir: 'img/frames/ultra', n: 48 });
  const cell = window.Explode(s.querySelector('#ul-cell'), { dir: 'img/frames/cell', n: 48 });
  let played = false, touched = false;
  cell.bar.querySelector('input').addEventListener('input', () => { touched = true; });
  const go = () => { if (played) return; played = true; dev.play(); setTimeout(() => { if (!touched) cell.play(); }, 500); };
  document.addEventListener('pageshow', e => { if (e.target === s) go(); });
  if (s.classList.contains('on')) go();
  window.UL = { dev, cell };
})();
