/* Safety Compass — UI layer (loaded last). Turns each step into one-question panels,
   adds the map to the destination step, and a summary hero + collapsible sections to results. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof CD === 'undefined') return;
  var AR = /^ar/i.test(document.documentElement.lang || '');
  var tx = function (e, a) { return AR ? a : e; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  document.documentElement.classList.add('sc-wizard');

  /* ---------- geo code <-> CD name ---------- */
  var codeToName = {}; Object.keys(CD).forEach(function (n) { if (CD[n].geo) codeToName[CD[n].geo] = n; });
  function destCode() { return S.dest && CD[S.dest] ? CD[S.dest].geo : null; }

  /* ---------- panels ---------- */
  var SCREENS = ['sc0', 'sc1', 'sc2', 'sc3'];
  function isHead(el) {
    if (el.nodeType !== 1) return false;
    if (el.classList.contains('qtitle') || el.classList.contains('grp-lbl') || el.id === 'identity-consent-box') return true;
    return el.tagName === 'P' && /font-weight:\s*700/.test(el.getAttribute('style') || '') && !el.classList.contains('qsub');
  }
  function buildPanels(scr) {
    var kids = Array.prototype.slice.call(scr.children), panels = [], cur = null;
    kids.forEach(function (k) {
      if (k.classList.contains('btn-row')) return;
      if (k.classList.contains('slbl') || isHead(k) || !cur) {
        if (k.classList.contains('slbl') && cur && cur.childElementCount === 0) { cur.appendChild(k); return; }
        if (!cur || isHead(k) || k.classList.contains('slbl')) {
          if (cur && cur.childElementCount === 0) { cur.appendChild(k); return; }
          cur = document.createElement('div'); cur.setAttribute('data-panel', ''); scr.insertBefore(cur, k); panels.push(cur);
        }
      }
      cur.appendChild(k);
    });
    // merge a panel that only holds the step label into the next one
    for (var i = 0; i < panels.length - 1; i++) {
      if (panels[i].children.length === 1 && panels[i].children[0].classList.contains('slbl')) { panels[i + 1].insertBefore(panels[i].children[0], panels[i + 1].firstChild); panels[i].remove(); panels.splice(i, 1); i--; }
    }
    // a panel with nothing to answer (title/subtitle only) merges into the next one
    var ACT = 'input,select,textarea,.tile,.ls-item,.purp-item,.citem,.t-item,.cgrid,#eg-list,#out-list,#identity-consent-box,#sc-origin,.transit-input';
    for (var j = 0; j < panels.length - 1; j++) {
      if (!panels[j].querySelector(ACT)) { var frag = document.createDocumentFragment(); while (panels[j].firstChild) frag.appendChild(panels[j].firstChild); panels[j + 1].insertBefore(frag, panels[j + 1].firstChild); panels[j].remove(); panels.splice(j, 1); j--; }
    }
    // the identity section belongs with its consent box
    var cons = scr.querySelector('#identity-consent-box'), ident = scr.querySelector('#identity-section');
    if (cons && ident && cons.parentNode !== ident.parentNode) cons.parentNode.appendChild(ident);
    // keep the step label visible on every panel of the step
    panels.forEach(function (p) { var ls = p.querySelectorAll('.slbl'); for (var q = 1; q < ls.length; q++) ls[q].remove(); });
    var lbl = scr.querySelector('.slbl');
    if (lbl) panels.forEach(function (p) { if (!p.querySelector('.slbl')) p.insertBefore(lbl.cloneNode(true), p.firstChild); });
    return panels;
  }
  var P = {}, idx = {};
  SCREENS.forEach(function (id) { var s = document.getElementById(id); if (s) { P[id] = buildPanels(s); idx[id] = 0; } });

  function bar(scr) {
    var b = document.createElement('div'); b.className = 'sc-bar';
    b.innerHTML = '<button type="button" class="btn-g sc-back"><i class="ti ti-arrow-' + (AR ? 'right' : 'left') + '" style="font-size:13px"></i> ' + tx('Back', 'رجوع') + '</button><span class="sc-prog"></span><button type="button" class="btn-p sc-next"></button>';
    scr.appendChild(b); return b;
  }
  function show(id, i) {
    var ps = P[id]; if (!ps) return; i = Math.max(0, Math.min(ps.length - 1, i)); idx[id] = i;
    ps.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    var scr = document.getElementById(id), b = scr.querySelector('.sc-bar');
    b.querySelector('.sc-prog').textContent = (i + 1) + ' / ' + ps.length;
    var last = i === ps.length - 1, origNext = scr.querySelector('.btn-row .btn-p');
    b.querySelector('.sc-next').innerHTML = last ? (origNext ? origNext.innerHTML : tx('Continue', 'متابعة')) : tx('Next', 'التالي') + ' <i class="ti ti-arrow-' + (AR ? 'left' : 'right') + '" style="font-size:13px"></i>';
    if (ps[i].querySelector('#sc-map-dest')) renderDestMap();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  SCREENS.forEach(function (id) {
    var scr = document.getElementById(id); if (!scr) return;
    var b = bar(scr);
    b.querySelector('.sc-next').addEventListener('click', function () {
      if (idx[id] < P[id].length - 1) { show(id, idx[id] + 1); return; }
      var orig = scr.querySelector('.btn-row .btn-p'); if (orig) orig.click();
    });
    b.querySelector('.sc-back').addEventListener('click', function () {
      if (idx[id] > 0) { show(id, idx[id] - 1); return; }
      var orig = scr.querySelector('.btn-row .btn-g'); if (orig) orig.click(); else if (id === 'sc0') show(id, 0);
    });
  });
  var origGoTo = window.goTo;
  window.goTo = function (step) {
    var before = SCREENS.map(function (id) { return document.getElementById(id).classList.contains('active'); });
    origGoTo.apply(this, arguments);
    SCREENS.forEach(function (id, k) { var now = document.getElementById(id).classList.contains('active'); if (now && !before[k]) show(id, 0); });
  };
  show('sc0', 0);
  window.SC_showPanelOf = function (el) { if (!el) return; SCREENS.forEach(function (id) { (P[id] || []).forEach(function (p, k) { if (p.contains(el)) show(id, k); }); }); };

  /* ---------- map in destination step ---------- */
  var mapHost = document.createElement('div'); mapHost.id = 'sc-map-dest';
  var search = document.getElementById('country-search');
  if (search) search.closest('.csearch-wrap').insertAdjacentElement('beforebegin', mapHost);
  function tierOfCode(code) { var n = codeToName[code]; if (!n) return null; return typeof window.SC_tierOf === 'function' ? window.SC_tierOf(n) : CD[n].risk; }
  function selectByCode(code) {
    var n = codeToName[code]; if (!n) return;
    var el = Array.prototype.find.call(document.querySelectorAll('.citem'), function (c) { return c.querySelector('.cname').textContent.trim().endsWith(n); });
    if (!el) { var fb = document.getElementById('fb-all'); if (fb) fb.click(); el = Array.prototype.find.call(document.querySelectorAll('.citem'), function (c) { return c.querySelector('.cname').textContent.trim().endsWith(n); }); }
    if (el) { el.click(); renderDestMap(); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function renderDestMap() {
    if (!window.SCMap || !mapHost.isConnected) return;
    window.SCMap.render(mapHost, { lang: AR ? 'ar' : 'en', mode: 'risk', colorOf: tierOfCode, selected: destCode(), origin: S.origin || null,
      transit: (S.transit || []).map(function (t) { return CD[t] && CD[t].geo; }).filter(Boolean), onSelect: selectByCode, title: tx('Destination map', 'خريطة الوجهات') });
  }
  ['renderTransitList', 'buildGrid'].forEach(function (fn) { var o = window[fn]; if (typeof o === 'function') window[fn] = function () { var r = o.apply(this, arguments); renderDestMap(); return r; }; });
  var cg = document.getElementById('cgrid'); if (cg) cg.addEventListener('click', function () { setTimeout(renderDestMap, 0); });
  var osel = document.getElementById('sc-origin-sel'); if (osel) osel.addEventListener('change', function () { setTimeout(renderDestMap, 0); });

  /* ---------- results: hero + accordions ---------- */
  function ringHtml(pct, color, label) {
    var r = 48, c = 2 * Math.PI * r;
    return '<div class="sc-ring"><svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="' + r + '" fill="none" stroke="var(--bd3)" stroke-width="10"/><circle cx="56" cy="56" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - pct / 100)) + '"/></svg><div class="v"><b style="color:' + color + '">' + pct + '</b><small>' + esc(label) + '</small></div></div>';
  }
  function decorateResult() {
    var root = document.getElementById('sc4'); if (!root || root.querySelector('.sc-hero')) return;
    var pill = root.querySelector('.risk-pill'), fill = root.querySelector('.mfill'), title = root.querySelector('.res-title'), sub = root.querySelector('.res-sub');
    if (!pill) return;
    var color = (pill.getAttribute('style') || '').match(/color:\s*([^;]+)/); color = color ? color[1] : '#888';
    var pct = parseInt((fill && fill.style.width) || '50', 10) || 50;
    var warns = Array.prototype.slice.call(root.querySelectorAll('.w-item')).filter(function (w) { return !w.closest('.sblock') && !w.closest('.sc-cta'); });
    var top = warns.slice(0, 3).map(function (w) { return w.outerHTML; }).join('');
    var hero = document.createElement('div'); hero.className = 'sc-hero';
    hero.innerHTML = '<div class="sc-hero-top">' + ringHtml(pct, color, tx('risk score', 'درجة الخطر')) + '<div class="sc-hero-t"><h2>' + (title ? title.innerHTML : '') + '</h2><div class="sub">' + (sub ? sub.textContent : '') + '</div><span class="sc-hero-lvl" style="background:' + color + '">' + pill.textContent.trim() + '</span></div></div>' +
      (top ? '<div class="sc-hero-w">' + top + '</div>' + (warns.length > 3 ? '<div style="font-size:12px;color:var(--t3);margin-top:6px">' + tx('+ ' + (warns.length - 3) + ' more warnings below', '+ ' + (warns.length - 3) + ' تحذيرات أخرى أدناه') + '</div>' : '') : '') +
      '<div class="sc-hero-b"><button type="button" class="btn-p" onclick="SC_openHelp(\'help\')">🆘 ' + tx('Urgent help', 'مساعدة عاجلة') + '</button><button type="button" class="btn-g" onclick="exportPDF()">' + tx('Save PDF', 'حفظ PDF') + '</button><button type="button" class="btn-g sc-expand">' + tx('Expand all', 'عرض الكل') + '</button></div>';
    // hide original header/meter/top-level warnings (now in hero)
    var hdr = root.querySelector('.res-hdr'); if (hdr) hdr.style.display = 'none';
    var meter = root.querySelector('.risk-meter'); if (meter) meter.style.display = 'none';
    warns.forEach(function (w) { w.style.display = 'none'; });
    root.insertBefore(hero, root.firstChild);
    // accordions
    root.querySelectorAll('.sblock').forEach(function (b, i) {
      if (!b.querySelector(':scope > .sblock-title')) return;
      b.classList.add('sc-acc'); if (i < 1) b.classList.add('open');
      b.querySelector(':scope > .sblock-title').addEventListener('click', function () { b.classList.toggle('open'); });
    });
    hero.querySelector('.sc-expand').addEventListener('click', function () {
      var all = root.querySelectorAll('.sc-acc'), anyClosed = Array.prototype.some.call(all, function (b) { return !b.classList.contains('open'); });
      all.forEach(function (b) { b.classList.toggle('open', anyClosed) });
      this.textContent = anyClosed ? tx('Collapse all', 'طيّ الكل') : tx('Expand all', 'عرض الكل');
    });
  }
  var prevShow = window.showResult;
  window.showResult = function () { prevShow.apply(this, arguments); decorateResult(); setTimeout(function () { document.querySelectorAll('#sc4 .sblock').forEach(function (b) { if (!b.classList.contains('sc-acc') && b.querySelector(':scope > .sblock-title')) { b.classList.add('sc-acc'); b.querySelector(':scope > .sblock-title').addEventListener('click', function () { b.classList.toggle('open'); }); } }); }, 900); };
  var prevPdf = window.exportPDF;
  window.exportPDF = function () { document.querySelectorAll('#sc4 .sc-acc').forEach(function (b) { b.classList.add('open'); }); return prevPdf.apply(this, arguments); };
})();
