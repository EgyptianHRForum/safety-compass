/* Safety Compass — published-reports panel (reads data/ produced by the aggregator).
   Loaded after regional.js. Adds two blocks to the results page:
     1. "Cases documented by EHRF"  (data/tnr-cases.json — imported from EHRF's own database)
     2. "Latest published reports"  (data/by-country/<CODE>.json — collected automatically)
   Everything degrades gracefully: if the data has not been generated yet, a short note is shown. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof CD === 'undefined') return;
  var AR = /^ar/i.test(document.documentElement.lang || '');
  function tx(e, a) { return AR ? a : e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { try { var x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } }

  var BASE = 'data/', cache = {};
  function getJSON(p) {
    if (typeof fetch !== 'function') return Promise.resolve(null);
    if (!cache[p]) cache[p] = fetch(BASE + p, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function () { return null; });
    return cache[p];
  }

  var st = document.createElement('style');
  st.textContent = '.rep-item{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid var(--bd3)}.rep-item:last-of-type{border-bottom:none}' +
    '.rep-dot{width:8px;height:8px;border-radius:50%;background:var(--ehrf-red);opacity:.5;flex-shrink:0;margin-top:6px}' +
    '.rep-t{font-size:13px;font-weight:600;line-height:1.55}.rep-t a{color:var(--t1);text-decoration:none}.rep-t a:hover{text-decoration:underline;color:var(--ehrf-red-dark)}' +
    '.rep-m{font-size:11px;color:var(--t3);margin-top:3px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}' +
    '.rep-chip{display:inline-block;padding:1px 8px;border-radius:10px;font-size:10px;font-weight:700;background:var(--bg2);color:var(--t2)}' +
    '.rep-chip.r{background:#fdf2f1;color:#7b241c}.rep-chip.g{background:#eafaf1;color:#1a5e34}' +
    '.rep-note{font-size:11px;color:var(--t3);line-height:1.7;margin-top:8px;padding-top:8px;border-top:1px solid var(--bd3)}' +
    '.rep-empty{font-size:13px;color:var(--t2);line-height:1.7}';
  document.head.appendChild(st);

  function fmtDate(d) {
    if (!d) return '';
    var x = new Date(d); if (isNaN(x)) return String(d).slice(0, 10);
    try { return x.toLocaleDateString(AR ? 'ar-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { return x.toISOString().slice(0, 10); }
  }
  function sb(icon, title, inner) { return '<div class="sblock" data-sc-feed="1"><div class="sblock-title"><i class="ti ' + icon + '" style="font-size:16px;color:#888"></i>' + title + '</div>' + inner + '</div>'; }
  function monitorLink(code) { return '<a href="monitor.html?lang=' + (AR ? 'ar' : 'en') + (code ? '&country=' + encodeURIComponent(code) : '') + '" style="color:var(--ehrf-red-dark);font-weight:700;text-decoration:none">' + tx('Open the regional monitor', 'افتح راصد التقارير الإقليمي') + ' ↗</a>'; }

  function repItem(it, topicLabels) {
    var url = safeUrl(it.url);
    var chips = '';
    if (it.tnr) chips += '<span class="rep-chip r">' + tx('Transnational repression', 'القمع العابر للحدود') + '</span>';
    (it.topics || []).filter(function (t) { return t !== 'tnr'; }).slice(0, 3).forEach(function (t) {
      var l = topicLabels && topicLabels[t]; chips += '<span class="rep-chip">' + esc(l ? l[AR ? 'ar' : 'en'] : t) + '</span>';
    });
    if (it.kind === 'news') chips += '<span class="rep-chip">' + tx('News', 'خبر') + '</span>';
    return '<div class="rep-item"><div class="rep-dot"></div><div style="flex:1"><div class="rep-t">' +
      (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + '</a>' : esc(it.title)) + '</div>' +
      '<div class="rep-m"><span>' + esc(it.sourceName || it.source) + '</span>' + (it.published ? '<span>·</span><span>' + esc(fmtDate(it.published)) + '</span>' : '') + chips + '</div></div></div>';
  }

  function pickItems(originShard, destShard, dest, max) {
    var out = [], seen = {};
    function add(list) { (list || []).forEach(function (i) { if (out.length < max && !seen[i.id]) { seen[i.id] = 1; out.push(i); } }); }
    var pair = ((originShard && originShard.items) || []).filter(function (i) { return dest && i.countries.indexOf(dest) > -1; });
    add(pair);                                                         // reports that mention both countries
    add(((destShard && destShard.items) || []).filter(function (i) { return i.tnr; }));
    add(((originShard && originShard.items) || []).filter(function (i) { return i.tnr; }));
    add((destShard && destShard.items) || []);
    return { items: out, pairCount: pair.length };
  }

  async function renderFeeds() {
    var root = document.getElementById('sc4'); if (!root) return;
    var old = root.querySelector('[data-sc-feed-wrap]'); if (old) old.remove();
    var wrap = document.createElement('div'); wrap.setAttribute('data-sc-feed-wrap', '1');
    wrap.innerHTML = sb('ti-news', tx('Latest published reports', 'أحدث التقارير المنشورة'), '<div class="rep-empty">' + tx('Loading…', 'جارٍ التحميل…') + '</div>');
    var disc = root.querySelector('.disc');
    if (disc) disc.parentNode.insertBefore(wrap, disc); else root.appendChild(wrap);

    var isCustom = S.dest && String(S.dest).indexOf('__c__') === 0;
    var d = isCustom ? null : CD[S.dest];
    var dest = d && d.geo || null, origin = S.origin || 'EG';  /* origin is required before results */
    var meta = await getJSON('meta.json');
    var cases = await getJSON('tnr-cases.json');
    var html = '';

    if (cases && cases.items && cases.items.length) {
      var pairCases = cases.items.filter(function (c) { return c.origin === origin && c.host === dest; });
      var list = pairCases.length ? pairCases : cases.items.filter(function (c) { return dest && c.host === dest; });
      if (list.length) {
        html += sb('ti-shield-check', tx('Cases documented by EHRF', 'حالات وثّقها المنبر') + (pairCases.length ? '' : ' <span style="font-weight:400;font-size:11px;color:var(--t3)">(' + tx('this destination, any origin', 'هذه الوجهة، أي بلد أصل') + ')</span>'),
          list.slice(0, 5).map(function (c) {
            var url = safeUrl(c.url);
            return '<div class="rep-item"><div class="rep-dot" style="background:#1a5e34"></div><div style="flex:1"><div class="rep-t">' + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.title) + '</a>' : esc(c.title)) + '</div>' +
              '<div class="rep-m">' + (c.date ? '<span>' + esc(c.date) + '</span><span>·</span>' : '') + (c.type ? '<span>' + esc(c.type) + '</span>' : '') + (c.verified ? '<span class="rep-chip g">' + tx('EHRF verified', 'موثّق لدى المنبر') + '</span>' : '') + '</div></div></div>';
          }).join('') + '<div class="rep-note">' + tx('From EHRF\'s own case database.', 'من قاعدة بيانات حالات المنبر.') + '</div>');
      }
    }

    if (!meta || !meta.generatedAt) {
      html += sb('ti-news', tx('Latest published reports', 'أحدث التقارير المنشورة'), '<div class="rep-empty">' + tx('The regional reports feed has not been activated yet. Once the aggregator has run, recent reports about your route will appear here.', 'لم يُفعَّل بعد مصدر التقارير الإقليمية. بعد تشغيل أداة التجميع ستظهر هنا أحدث التقارير المتعلقة بمسارك.') + '</div>');
    } else {
      var shards = await Promise.all([getJSON('by-country/' + origin + '.json'), dest ? getJSON('by-country/' + dest + '.json') : Promise.resolve(null)]);
      var pick = pickItems(shards[0], shards[1], dest, 6);
      var inner;
      if (!pick.items.length) {
        inner = '<div class="rep-empty">' + tx('No matching reports were found in the collected sources for this route.', 'لم يُعثر على تقارير مطابقة لهذا المسار في المصادر المجمَّعة.') + '</div>';
      } else {
        inner = (pick.pairCount ? '' : '<div class="rep-note" style="margin:0 0 6px;border:none;padding:0">' + tx('No report mentions both countries; showing recent transnational-repression reports for each.', 'لا يوجد تقرير يذكر البلدين معاً؛ تُعرض أحدث تقارير القمع العابر للحدود لكلٍّ منهما.') + '</div>') +
          pick.items.map(function (i) { return repItem(i, meta.topics); }).join('');
      }
      inner += '<div class="rep-note">' + tx('Collected automatically from public sources (updated ', 'جُمعت تلقائياً من مصادر منشورة (آخر تحديث ') + esc(fmtDate(meta.generatedAt)) + tx('). Titles link to the original publisher. Not verified by EHRF — treat as leads, not confirmed facts. ', '). العناوين تؤدي إلى الناشر الأصلي. لم يتحقق منها المنبر — اعتبرها خيوطاً لا وقائع مؤكدة. ') + monitorLink(dest || origin) + '</div>';
      html += sb('ti-news', tx('Latest published reports', 'أحدث التقارير المنشورة'), inner);
    }
    wrap.innerHTML = html;
  }

  var prev = window.showResult;
  window.showResult = function () { prev.apply(this, arguments); renderFeeds(); };
})();
