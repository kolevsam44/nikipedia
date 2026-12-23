/* nikipedia — site behaviour.  No external requests; works under http, https and file://.
   Nothing here needs a secure context (no clipboard, no service worker). */
(function () {
  'use strict';
  var root = document.documentElement.getAttribute('data-root') || '';
  var DATA = window.NIKI || { search: [], articles: [] };
  function $(s, el) { return (el || document).querySelector(s); }
  function $all(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- appearance (text size, width, colour) ---------- */
  var KEY = 'nikipedia-appearance';
  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function savePrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* storage may be unavailable */ } }
  var prefs = loadPrefs();
  $all('.appearance input[type=radio]').forEach(function (r) {
    var cur = prefs[r.name] || { size: 'standard', width: 'standard', theme: 'auto' }[r.name];
    if (r.value === cur) r.checked = true;
    r.addEventListener('change', function () {
      prefs[r.name] = r.value;
      document.documentElement.setAttribute('data-' + r.name, r.value);
      savePrefs(prefs);
      if (r.name === 'theme') syncThemeBtn();
    });
  });

  /* ---------- light / dark switch in the header (W21) ----------
     One click turns on the opposite of what is shown now; the choice is the same setting as
     "Color" in the Appearance panel ("Automatic" follows the system until the first click). */
  var themeBtn = $('.theme-btn');
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    return t === 'dark' || (t !== 'light' && !!(darkQuery && darkQuery.matches));
  }
  function syncThemeBtn() {
    if (!themeBtn) return;
    var d = isDark();
    themeBtn.setAttribute('aria-pressed', String(d));
    themeBtn.title = d ? 'Switch to light mode' : 'Switch to dark mode';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var v = isDark() ? 'light' : 'dark';
      prefs.theme = v;
      document.documentElement.setAttribute('data-theme', v);
      savePrefs(prefs);
      $all('.appearance input[name=theme]').forEach(function (r) { r.checked = (r.value === v); });
      syncThemeBtn();
    });
  }
  if (darkQuery) {
    if (darkQuery.addEventListener) darkQuery.addEventListener('change', syncThemeBtn);
    else if (darkQuery.addListener) darkQuery.addListener(syncThemeBtn);
  }
  syncThemeBtn();

  /* ---------- hide / show sidebars ---------- */
  $all('.hide-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('.sidebar-box');
      var c = box.classList.toggle('collapsed');
      b.textContent = c ? 'show' : 'hide';
      b.setAttribute('aria-expanded', String(!c));
    });
  });

  /* ---------- main menu ---------- */
  var menuBtn = $('.menu-btn'), menu = $('.main-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hasAttribute('hidden');
      if (open) menu.removeAttribute('hidden'); else menu.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target)) { menu.setAttribute('hidden', ''); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }
  $all('[data-random]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!DATA.articles.length) return;
      e.preventDefault();
      var pick = DATA.articles[Math.floor(Math.random() * DATA.articles.length)];
      location.href = root + pick.u;
    });
  });

  /* ---------- search ---------- */
  var KIND = { a: 'article', i: 'statement', c: 'concept', l: 'Lean', d: 'page' };
  var ORDER = { a: 0, c: 1, i: 2, d: 3, l: 4 };
  function search(q, limit) {
    /* long words are compared without their ending, so that "commutative" finds "commutativity" */
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean).map(function (w) {
      return w.length >= 7 && /^[a-z]+$/.test(w) ? w.slice(0, -2) : w;
    });
    if (!toks.length) return [];
    var res = [];
    for (var k = 0; k < DATA.search.length; k++) {
      var e = DATA.search[k];
      var t = e.t.toLowerCase(), hay = t + ' ' + (e.s || '').toLowerCase();
      var ok = true, score = 0;
      for (var j = 0; j < toks.length; j++) {
        var tok = toks[j], p = t.indexOf(tok);
        if (p < 0) {
          if (hay.indexOf(tok) < 0) { ok = false; break; }
          score += 40;
        } else if (p === 0) score += 0;
        else if (/[\s._(\-]/.test(t.charAt(p - 1))) score += 8;
        else score += 20;
      }
      if (!ok) continue;
      if (t === q.toLowerCase()) score -= e.k === 'l' ? 4 : 30;   /* a declaration of this very name stands first among the declarations only */
      score += ORDER[e.k] * 6 + Math.min(t.length, 60) / 12;
      res.push({ e: e, score: score });
    }
    res.sort(function (a, b) { return a.score - b.score; });
    return (limit ? res.slice(0, limit) : res).map(function (r) { return r.e; });
  }
  function row(e) {
    return '<a href="' + esc(root + e.u) + '"><span class="sr-k">' + KIND[e.k] + '</span><span class="sr-t">' + esc(e.t) +
      '</span>' + (e.s ? '<span class="sr-s">' + esc(e.s) + '</span>' : '') + '</a>';
  }
  var form = $('.search'), input = form && $('input', form), drop = form && $('.search-results', form);
  var sel = -1;
  function closeDrop() { if (drop) { drop.setAttribute('hidden', ''); drop.innerHTML = ''; sel = -1; } }
  if (input) {
    input.addEventListener('input', function () {
      var q = input.value.trim();
      if (q.length < 2) { closeDrop(); return; }
      var r = search(q, 10);
      if (!r.length) { drop.innerHTML = '<a><span class="sr-s">No results for “' + esc(q) + '”</span></a>'; drop.removeAttribute('hidden'); return; }
      drop.innerHTML = r.map(row).join('');
      drop.removeAttribute('hidden');
      sel = -1;
    });
    input.addEventListener('keydown', function (e) {
      var links = $all('a[href]', drop);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!links.length) return;
        e.preventDefault();
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length + (sel < 0 && e.key === 'ArrowUp' ? 1 : 0)) % links.length;
        links.forEach(function (a, k) { a.classList.toggle('sel', k === sel); });
      } else if (e.key === 'Enter' && sel >= 0 && links[sel]) {
        e.preventDefault();
        location.href = links[sel].href;
      } else if (e.key === 'Escape') closeDrop();
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) closeDrop(); });
  }
  /* full results page */
  var out = $('#search-output');
  if (out) {
    var m = /[?&]q=([^&]*)/.exec(location.search);
    var q = m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
    if (input) input.value = q;
    var h = $('#search-heading');
    if (!q) { out.innerHTML = '<p class="muted">Type a query in the search box above.</p>'; }
    else {
      var all = search(q, 0);
      if (h) h.textContent = 'Search results for “' + q + '”';
      if (!all.length) out.innerHTML = '<p>No results.</p>';
      else {
        var groups = { a: [], c: [], i: [], d: [], l: [] };
        all.forEach(function (e) { groups[e.k].push(e); });
        var names = { a: 'Articles', c: 'Concepts', i: 'Definitions and statements', d: 'Pages and documents', l: 'Lean declarations' };
        var htmlOut = '<p class="muted">' + all.length + ' result' + (all.length === 1 ? '' : 's') + '.</p>';
        ['a', 'c', 'i', 'd', 'l'].forEach(function (k) {
          if (!groups[k].length) return;
          htmlOut += '<h2>' + names[k] + ' <span class="count">' + groups[k].length + '</span></h2><ul>';
          groups[k].slice(0, 200).forEach(function (e) {
            htmlOut += '<li><a href="' + esc(root + e.u) + '">' + esc(e.t) + '</a>' + (e.s ? ' <span class="muted">— ' + esc(e.s) + '</span>' : '') + '</li>';
          });
          htmlOut += '</ul>';
        });
        out.innerHTML = htmlOut;
      }
    }
  }

  /* ---------- tabs (Article / Blueprint / Lean) ---------- */
  var tabs = $all('.tab[data-tab]');
  function showTab(name) {
    tabs.forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-tab') === name); });
    $all('.tab-panel').forEach(function (p) {
      if (p.id === 'panel-' + name) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
    fitMath();      /* the widths of the formulas are known only when the tab is open */
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      var name = t.getAttribute('data-tab');
      showTab(name);
      try { history.replaceState(null, '', name === 'article' ? location.pathname + location.search : '#panel-' + name); } catch (err) { /* file:// may refuse */ }
    });
  });
  /* rule W26: a target inside a closed <details> (the items of the list of preliminary basic concepts) opens it */
  function openDetails(el) {
    var d = el && el.closest ? el.closest('details') : null;
    var opened = false;
    while (d) { if (!d.open) { d.open = true; opened = true; } d = d.parentElement ? d.parentElement.closest('details') : null; }
    return opened;
  }
  function followHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    if (id.indexOf('panel-') === 0 && $('#' + id)) { showTab(id.slice(6)); return; }
    var el = document.getElementById(id);
    if (!el) return;
    if (openDetails(el)) el.scrollIntoView();
    var panel = el.closest('.tab-panel');
    if (panel && panel.hasAttribute('hidden')) { showTab(panel.id.slice(6)); el.scrollIntoView(); }
  }
  window.addEventListener('hashchange', followHash);
  followHash();
  /* a link to an id in a hidden tab (Article <-> Blueprint, rule W20) opens that tab first, also when the
     address already has the same hash */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    if (!id || id === 'top' || id.indexOf('panel-') === 0) return;
    var el = document.getElementById(id);
    if (!el) return;
    openDetails(el);
    var panel = el.closest('.tab-panel');
    if (panel && panel.hasAttribute('hidden')) showTab(panel.id.slice(6));
    if (location.hash === '#' + id) { e.preventDefault(); el.scrollIntoView(); }
  });
  /* after the formulas are drawn the target of the address may have moved */
  document.addEventListener('nikipedia:math', function () {
    if (partsSet) return;      /* the place on the screen was kept while the parts were set */
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && id.indexOf('panel-') !== 0 && document.getElementById(id);
    if (el && !el.closest('.tab-panel[hidden]')) el.scrollIntoView();
  });

  /* ---------- a very long page (rule W35): the formulas are set part by part, first those on the screen ---------- */
  var partsSet = false;
  window.nikipediaParts = function () {
    var kids = [].slice.call(document.querySelector('.content').children), n = kids.length, left = n;
    var todo = kids.map(function () { return true; });
    (function next() {
      if (!left) { partsSet = true; document.dispatchEvent(new Event('nikipedia:math')); return; }
      var i = 0;
      while (i < n - 1 && kids[i].getBoundingClientRect().bottom <= 0) i++;
      var seen = kids[i], y = seen.getBoundingClientRect().top, j = i, part = [];
      while (j < n && !todo[j]) j++;
      if (j === n) { j = 0; while (!todo[j]) j++; }
      while (j < n && todo[j] && part.length < 50) { todo[j] = false; left--; part.push(kids[j]); j++; }
      window.MathJax.typesetPromise(part).then(function () {
        document.dispatchEvent(new CustomEvent('nikipedia:part', { detail: part }));
        var d = seen.getBoundingClientRect().top - y;
        if (window.scrollY > 0 && Math.abs(d) > 1) window.scrollBy(0, d);
        setTimeout(next, 0);
      });
    })();
  };

  /* ---------- contents: highlight the section being read ---------- */
  var tocLinks = $all('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[decodeURIComponent(a.getAttribute('href').slice(1))] = a; });
    var targets = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (current) current.classList.remove('active');
          current = byId[en.target.id];
          if (current) {
            current.classList.add('active');
            var sb = current.closest('.sidebar');
            if (sb && sb.scrollHeight > sb.clientHeight) {
              var r = current.getBoundingClientRect(), s = sb.getBoundingClientRect();
              if (r.top < s.top || r.bottom > s.bottom) sb.scrollTop += r.top - s.top - s.height / 2;
            }
          }
        }
      });
    }, { rootMargin: '0px 0px -75% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- formulas wider than the column scroll instead of widening the page ---------- */
  function fitMath(ev) {
    var parts = ev && ev.type === 'nikipedia:part' ? ev.detail : [document];      /* a very long page is set part by part */
    var els = [];
    parts.forEach(function (x) { els = els.concat([].slice.call(x.querySelectorAll('.math'))); });
    els.forEach(function (el) {
      el.classList.remove('wide');
      var box = el.closest('.meta-v,p,li,td,th,dd,dt,div,h1,h2,h3');
      if (box && el.getBoundingClientRect().width > box.clientWidth + 1) el.classList.add('wide');
    });
  }
  var fitTimer = null;
  document.addEventListener('nikipedia:math', fitMath);
  document.addEventListener('nikipedia:part', fitMath);
  window.addEventListener('resize', function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitMath, 200); });

  /* ---------- on narrow screens the contents start collapsed ---------- */
  if (window.matchMedia && window.matchMedia('(max-width: 820px)').matches) {
    $all('.sidebar-left .hide-btn').forEach(function (b) { b.click(); });
  }

  /* ---------- table filters ---------- */
  $all('input.filter[data-table]').forEach(function (inp) {
    var table = document.getElementById(inp.getAttribute('data-table'));
    if (!table) return;
    var rows = $all('tbody tr', table);
    var count = document.getElementById(inp.getAttribute('data-count'));
    var texts = rows.map(function (r) { return r.textContent.toLowerCase(); });
    function apply() {
      var toks = inp.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      rows.forEach(function (r, k) {
        var ok = toks.every(function (t) { return texts[k].indexOf(t) >= 0; });
        r.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      if (count) count.textContent = shown + ' of ' + rows.length;
    }
    inp.addEventListener('input', apply);
    var m2 = /[?&]filter=([^&]*)/.exec(location.search);
    if (m2) { inp.value = decodeURIComponent(m2[1].replace(/\+/g, ' ')); }
    apply();
  });
})();
