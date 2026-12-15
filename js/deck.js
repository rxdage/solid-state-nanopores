if (document.documentElement.lang === 'en') {
(function () {
  const pages = Array.from(document.querySelectorAll('.slide'));
  const SW = 1600, SH = 900, RAIL = 46;
  const PARTS = ['Guide', 'Devices', 'Signals', 'R&D', 'Inquiries'];
  const stage = document.getElementById('stage'), ticks = document.getElementById('ticks');
  const where = document.getElementById('where'), cnt = document.getElementById('cnt');
  const bMore = document.getElementById('b-more'), bOv = document.getElementById('b-ov'), bTheme = document.getElementById('b-theme');
  let cur = 0, typed = '';

  const QT = new URLSearchParams(location.search).get('theme');
  let themeNow = (QT === 'light' || QT === 'dark') ? QT : (() => { try { return localStorage.getItem('nanopore-wiki-theme') || 'dark'; } catch (e) { return 'dark'; } })();
  const getTheme = () => themeNow;
  function setTheme(t) {
    themeNow = t;
    if (t === 'light') document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme;
    if (!QT) try { localStorage.setItem('nanopore-wiki-theme', t); } catch (e) { }
    bTheme.firstChild.textContent = t === 'light' ? 'Dark' : 'Light';
    document.dispatchEvent(new CustomEvent('themechange'));
  }

  const byKey = {};
  pages.forEach((p, i) => { p.dataset.n = i + 1; if (p.dataset.key) byKey[p.dataset.key] = i; });

  const groups = {};
  pages.forEach((p, i) => {
    const g = p.dataset.part || '0';
    if (!groups[g]) { groups[g] = document.createElement('div'); groups[g].className = 'grp'; groups[g].title = PARTS[g] || ''; ticks.appendChild(groups[g]); }
    const b = document.createElement('button');
    b.dataset.t = `${String(i + 1).padStart(2, '0')} ${p.dataset.title || ''}`; b.setAttribute('aria-label', b.dataset.t);
    b.onclick = () => { if (document.body.classList.contains('overview')) toggleOverview(false); show(i); };
    groups[g].appendChild(b); p._tick = b;
  });

  pages.forEach(p => {
    const k = p.dataset.snr, eb = p.querySelector('.eyebrow'); if (!k || !eb) return;
    const m = document.createElement('span'); m.className = 'snrm ' + k; m.dataset.goto = 'snr'; m.title = p.dataset.snrNote || '';
    m.innerHTML = '<i class="n">ΔI</i><i class="s">/</i><i class="d">σ</i>';
    eb.insertBefore(m, eb.querySelector('.tag'));
  });
  document.querySelectorAll('[data-pg]').forEach(el => { const i = byKey[el.dataset.pg]; if (i != null) el.textContent = String(i + 1).padStart(2, '0'); });

  function fit() {
    if (document.body.classList.contains('overview')) return layoutOverview();
    const s = Math.min(innerWidth / SW, (innerHeight - RAIL) / SH);
    pages.forEach(p => { p.style.transform = `translate(-50%,-50%) scale(${s})`; });
  }
  function show(i) {
    const next = Math.max(0, Math.min(pages.length - 1, i));
    pages[cur].classList.remove('show-more');
    cur = next;
    pages.forEach((p, k) => { p.classList.toggle('on', k === cur); p._tick.classList.toggle('on', k === cur); p._tick.classList.toggle('done', k < cur); });
    const p = pages[cur];
    where.innerHTML = `<b>${PARTS[p.dataset.part] || ''}</b>${p.dataset.title || ''}`;
    cnt.innerHTML = `<b>${String(cur + 1).padStart(2, '0')}</b> / ${pages.length}`;
    pages.forEach(pg => { const a = pg.querySelector('aside.more'); if (a) a.inert = !pg.classList.contains('show-more'); });
    bMore.disabled = !p.querySelector('.more'); bMore.classList.remove('on');
    try { history.replaceState(null, '', '#' + (p.dataset.key || cur + 1)); } catch (e) { }
    p.dispatchEvent(new CustomEvent('pageshow', { bubbles: true }));
  }
  function toggleMore(on) {
    const p = pages[cur]; if (!p.querySelector('.more')) return;
    const want = on == null ? !p.classList.contains('show-more') : on;
    p.classList.toggle('show-more', want); p.querySelector('.more').inert = !want; bMore.classList.toggle('on', want);
  }
  function layoutOverview() {
    const colW = (stage.clientWidth - 26 * 2 - 20 * 3) / 4, s = colW / SW;
    pages.forEach((p, i) => {
      let box = p.parentElement;
      if (!box.classList.contains('pagebox')) {
        box = document.createElement('div'); box.className = 'pagebox';
        p.parentElement.insertBefore(box, p); box.appendChild(p);
        const tag = document.createElement('div'); tag.className = 'pn'; tag.textContent = String(i + 1).padStart(2, '0') + ' ' + (p.dataset.title || ''); box.appendChild(tag);
        box.onclick = () => { toggleOverview(false); show(i); };
      }
      box.classList.toggle('cur', i === cur);
      box.style.height = (SH * s) + 'px';
      p.style.transform = `scale(${s})`;
    });
  }
  function toggleOverview(on) {
    const want = on == null ? !document.body.classList.contains('overview') : on;
    document.body.classList.toggle('overview', want); bOv.classList.toggle('on', want);
    if (!want) document.querySelectorAll('.pagebox').forEach(b => { const p = b.querySelector('.slide'); b.parentElement.insertBefore(p, b); b.remove(); });
    fit();
    if (want) { pages[cur].classList.remove('show-more'); pages[cur].parentElement.scrollIntoView({ block: 'center' }); } else show(cur);
  }

  document.addEventListener('click', e => {
    if (document.body.classList.contains('overview')) return;
    const g = e.target.closest('[data-goto]');
    if (g) { const i = byKey[g.dataset.goto]; if (i != null && i !== cur) { try { history.pushState(null, '', '#' + g.dataset.goto); } catch (err) {} show(i); } return; }
    if (e.target.closest('.more .x')) toggleMore(false);
  });
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, ov = document.body.classList.contains('overview');
    if (k === ' ' && e.target.closest('button[data-scene]')) return;
    if (k === 'Escape') { if (ov) toggleOverview(false); else toggleMore(false); return; }
    if (k === 'o' || k === 'O') return toggleOverview();
    if (k === 't' || k === 'T') return setTheme(getTheme() === 'light' ? 'dark' : 'light');
    if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { }); else document.exitFullscreen(); return; }
    if (ov) return;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(pages.length - 1);
    else if (k === 'd' || k === 'D') toggleMore();
    else if (/^[0-9]$/.test(k)) { typed += k; clearTimeout(window.__typedT); window.__typedT = setTimeout(() => typed = '', 1200); }
    else if (k === 'Enter' && typed) { show(+typed - 1); typed = ''; }
  });
  document.getElementById('b-prev').onclick = () => show(cur - 1);
  document.getElementById('b-next').onclick = () => show(cur + 1);
  bMore.onclick = () => toggleMore();
  bOv.onclick = () => toggleOverview();
  bTheme.onclick = () => setTheme(getTheme() === 'light' ? 'dark' : 'light');

  let wheelSum = 0, wheelLock = 0, wheelIdle = 0;
  addEventListener('wheel', e => {
    if (e.ctrlKey || document.body.classList.contains('overview')) return;
    const path = e.composedPath ? e.composedPath() : [];
    if (path.some(n => n.id === 'page-comments-root' || (n.classList && n.classList.contains('more')))) return;
    const dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1);
    if (Math.abs(dy) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    const now = Date.now();
    clearTimeout(wheelIdle); wheelIdle = setTimeout(() => { wheelSum = 0; }, 220);
    if (now < wheelLock) return;
    wheelSum += dy;
    if (Math.abs(wheelSum) < 50) return;
    show(cur + (wheelSum > 0 ? 1 : -1));
    wheelSum = 0; wheelLock = now + 550;
  }, { passive: false });
  addEventListener('resize', fit);
  addEventListener('hashchange', () => { const k = decodeURIComponent(location.hash.slice(1)); const i = byKey[k] != null ? byKey[k] : (+k ? +k - 1 : -1); if (i >= 0 && i !== cur) show(i); });

  let sx = 0, sy = 0, st = 0, ok = false;
  addEventListener('touchstart', e => { ok = e.touches.length === 1 && !e.target.closest('input,button,canvas,a,.hot,.blk,.st,[data-goto],#rail,.more') && !document.body.classList.contains('overview'); sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  addEventListener('touchend', e => { if (!ok) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Date.now() - st < 800 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });

  const h = decodeURIComponent(location.hash.slice(1));
  setTheme(getTheme());
  fit(); show(h ? (byKey[h] != null ? byKey[h] : (+h ? +h - 1 : 0)) : 0);
  document.querySelectorAll('[data-goto]').forEach(link => {
    if (link.tagName === 'BUTTON') return;
    link.tabIndex = 0;
    link.setAttribute('role','link');
    link.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); link.click(); }
    });
  });
  document.getElementById('b-index').addEventListener('click', () => {
    if (document.body.classList.contains('overview')) toggleOverview(false);
    if (byKey.toc !== cur) { try { history.pushState(null, '', '#toc'); } catch (err) {} show(byKey.toc); }
  });
  window.DECK = { show, pages, byKey, toggleMore, toggleOverview, setTheme, css: n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() };
})();

(function () {
  const figure = document.getElementById('op-figure');
  const choices = Array.from(document.querySelectorAll('.op [data-scene]'));
  choices.forEach(btn => btn.addEventListener('click', () => {
    figure.dataset.view = btn.dataset.scene;
    choices.forEach(option => option.setAttribute('aria-pressed', String(option === btn)));
  }));
})();

} else {
(function () {
  const pages = Array.from(document.querySelectorAll('.slide'));
  const SW = 1600, SH = 900, RAIL = 46;
  const PARTS = ['导读', '芯片与仪器', '信号质量', '研发工具', '联系'];
  const stage = document.getElementById('stage'), ticks = document.getElementById('ticks');
  const where = document.getElementById('where'), cnt = document.getElementById('cnt');
  const bMore = document.getElementById('b-more'), bOv = document.getElementById('b-ov'), bTheme = document.getElementById('b-theme');
  let cur = 0, typed = '';

  const QT = new URLSearchParams(location.search).get('theme');
  let themeNow = (QT === 'light' || QT === 'dark') ? QT : (() => { try { return localStorage.getItem('nanopore-wiki-theme') || 'dark'; } catch (e) { return 'dark'; } })();
  const getTheme = () => themeNow;
  function setTheme(t) {
    themeNow = t;
    if (t === 'light') document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme;
    if (!QT) try { localStorage.setItem('nanopore-wiki-theme', t); } catch (e) { }
    bTheme.firstChild.textContent = t === 'light' ? '深色' : '浅色';
    document.dispatchEvent(new CustomEvent('themechange'));
  }

  const byKey = {};
  pages.forEach((p, i) => { p.dataset.n = i + 1; if (p.dataset.key) byKey[p.dataset.key] = i; });

  const groups = {};
  pages.forEach((p, i) => {
    const g = p.dataset.part || '0';
    if (!groups[g]) { groups[g] = document.createElement('div'); groups[g].className = 'grp'; groups[g].title = PARTS[g] || ''; ticks.appendChild(groups[g]); }
    const b = document.createElement('button');
    b.dataset.t = `${String(i + 1).padStart(2, '0')} ${p.dataset.title || ''}`; b.setAttribute('aria-label', b.dataset.t);
    b.onclick = () => { if (document.body.classList.contains('overview')) toggleOverview(false); show(i); };
    groups[g].appendChild(b); p._tick = b;
  });

  pages.forEach(p => {
    const k = p.dataset.snr, eb = p.querySelector('.eyebrow'); if (!k || !eb) return;
    const m = document.createElement('span'); m.className = 'snrm ' + k; m.dataset.goto = 'snr'; m.title = p.dataset.snrNote || '';
    m.innerHTML = '<i class="n">ΔI</i><i class="s">/</i><i class="d">σ</i>';
    eb.insertBefore(m, eb.querySelector('.tag'));
  });
  document.querySelectorAll('[data-pg]').forEach(el => { const i = byKey[el.dataset.pg]; if (i != null) el.textContent = String(i + 1).padStart(2, '0'); });

  function fit() {
    if (document.body.classList.contains('overview')) return layoutOverview();
    const s = Math.min(innerWidth / SW, (innerHeight - RAIL) / SH);
    pages.forEach(p => { p.style.transform = `translate(-50%,-50%) scale(${s})`; });
  }
  function show(i) {
    const next = Math.max(0, Math.min(pages.length - 1, i));
    pages[cur].classList.remove('show-more');
    cur = next;
    pages.forEach((p, k) => { p.classList.toggle('on', k === cur); p._tick.classList.toggle('on', k === cur); p._tick.classList.toggle('done', k < cur); });
    const p = pages[cur];
    where.innerHTML = `<b>${PARTS[p.dataset.part] || ''}</b>${p.dataset.title || ''}`;
    cnt.innerHTML = `<b>${String(cur + 1).padStart(2, '0')}</b> / ${pages.length}`;
    pages.forEach(pg => { const a = pg.querySelector('aside.more'); if (a) a.inert = !pg.classList.contains('show-more'); });
    bMore.disabled = !p.querySelector('.more'); bMore.classList.remove('on');
    try { history.replaceState(null, '', '#' + (p.dataset.key || cur + 1)); } catch (e) { }
    p.dispatchEvent(new CustomEvent('pageshow', { bubbles: true }));
  }
  function toggleMore(on) {
    const p = pages[cur]; if (!p.querySelector('.more')) return;
    const want = on == null ? !p.classList.contains('show-more') : on;
    p.classList.toggle('show-more', want); p.querySelector('.more').inert = !want; bMore.classList.toggle('on', want);
  }
  function layoutOverview() {
    const colW = (stage.clientWidth - 26 * 2 - 20 * 3) / 4, s = colW / SW;
    pages.forEach((p, i) => {
      let box = p.parentElement;
      if (!box.classList.contains('pagebox')) {
        box = document.createElement('div'); box.className = 'pagebox';
        p.parentElement.insertBefore(box, p); box.appendChild(p);
        const tag = document.createElement('div'); tag.className = 'pn'; tag.textContent = String(i + 1).padStart(2, '0') + ' ' + (p.dataset.title || ''); box.appendChild(tag);
        box.onclick = () => { toggleOverview(false); show(i); };
      }
      box.classList.toggle('cur', i === cur);
      box.style.height = (SH * s) + 'px';
      p.style.transform = `scale(${s})`;
    });
  }
  function toggleOverview(on) {
    const want = on == null ? !document.body.classList.contains('overview') : on;
    document.body.classList.toggle('overview', want); bOv.classList.toggle('on', want);
    if (!want) document.querySelectorAll('.pagebox').forEach(b => { const p = b.querySelector('.slide'); b.parentElement.insertBefore(p, b); b.remove(); });
    fit();
    if (want) { pages[cur].classList.remove('show-more'); pages[cur].parentElement.scrollIntoView({ block: 'center' }); } else show(cur);
  }

  document.addEventListener('click', e => {
    if (document.body.classList.contains('overview')) return;
    const g = e.target.closest('[data-goto]');
    if (g) { const i = byKey[g.dataset.goto]; if (i != null && i !== cur) { try { history.pushState(null, '', '#' + g.dataset.goto); } catch (err) {} show(i); } return; }
    if (e.target.closest('.more .x')) toggleMore(false);
  });
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, ov = document.body.classList.contains('overview');
    if (k === ' ' && e.target.closest('button[data-scene]')) return;
    if (k === 'Escape') { if (ov) toggleOverview(false); else toggleMore(false); return; }
    if (k === 'o' || k === 'O') return toggleOverview();
    if (k === 't' || k === 'T') return setTheme(getTheme() === 'light' ? 'dark' : 'light');
    if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { }); else document.exitFullscreen(); return; }
    if (ov) return;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(pages.length - 1);
    else if (k === 'd' || k === 'D') toggleMore();
    else if (/^[0-9]$/.test(k)) { typed += k; clearTimeout(window.__typedT); window.__typedT = setTimeout(() => typed = '', 1200); }
    else if (k === 'Enter' && typed) { show(+typed - 1); typed = ''; }
  });
  document.getElementById('b-prev').onclick = () => show(cur - 1);
  document.getElementById('b-next').onclick = () => show(cur + 1);
  bMore.onclick = () => toggleMore();
  bOv.onclick = () => toggleOverview();
  bTheme.onclick = () => setTheme(getTheme() === 'light' ? 'dark' : 'light');

  let wheelSum = 0, wheelLock = 0, wheelIdle = 0;
  addEventListener('wheel', e => {
    if (e.ctrlKey || document.body.classList.contains('overview')) return;
    const path = e.composedPath ? e.composedPath() : [];
    if (path.some(n => n.id === 'page-comments-root' || (n.classList && n.classList.contains('more')))) return;
    const dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1);
    if (Math.abs(dy) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    const now = Date.now();
    clearTimeout(wheelIdle); wheelIdle = setTimeout(() => { wheelSum = 0; }, 220);
    if (now < wheelLock) return;
    wheelSum += dy;
    if (Math.abs(wheelSum) < 50) return;
    show(cur + (wheelSum > 0 ? 1 : -1));
    wheelSum = 0; wheelLock = now + 550;
  }, { passive: false });
  addEventListener('resize', fit);
  addEventListener('hashchange', () => { const k = decodeURIComponent(location.hash.slice(1)); const i = byKey[k] != null ? byKey[k] : (+k ? +k - 1 : -1); if (i >= 0 && i !== cur) show(i); });

  let sx = 0, sy = 0, st = 0, ok = false;
  addEventListener('touchstart', e => { ok = e.touches.length === 1 && !e.target.closest('input,button,canvas,a,.hot,.blk,.st,[data-goto],#rail,.more') && !document.body.classList.contains('overview'); sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  addEventListener('touchend', e => { if (!ok) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Date.now() - st < 800 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });

  const h = decodeURIComponent(location.hash.slice(1));
  setTheme(getTheme());
  fit(); show(h ? (byKey[h] != null ? byKey[h] : (+h ? +h - 1 : 0)) : 0);
  document.querySelectorAll('[data-goto]').forEach(link => {
    if (link.tagName === 'BUTTON') return;
    link.tabIndex = 0;
    link.setAttribute('role','link');
    link.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); link.click(); }
    });
  });
  document.getElementById('b-index').addEventListener('click', () => {
    if (document.body.classList.contains('overview')) toggleOverview(false);
    if (byKey.toc !== cur) { try { history.pushState(null, '', '#toc'); } catch (err) {} show(byKey.toc); }
  });
  window.DECK = { show, pages, byKey, toggleMore, toggleOverview, setTheme, css: n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() };
})();

(function () {
  const figure = document.getElementById('op-figure');
  const choices = Array.from(document.querySelectorAll('.op [data-scene]'));
  choices.forEach(btn => btn.addEventListener('click', () => {
    figure.dataset.view = btn.dataset.scene;
    choices.forEach(option => option.setAttribute('aria-pressed', String(option === btn)));
  }));
})();

}

document.getElementById('lang-switch').addEventListener('click', () => {
  const u = new URL(location.href);
  const toEnglish = document.documentElement.lang !== 'en';
  if (window.__ASSETS__) {
    u.searchParams.set('lang', toEnglish ? 'en' : 'zh');
  } else {
    u.pathname = u.pathname.replace(/[^/]*$/, toEnglish ? 'en.html' : 'index.html');
  }
  location.assign(u.href);
});
