/* Safety Compass — geographic map (Natural Earth borders, pre-projected; works offline).
   Needs map-data.js loaded first. Same API as before: SCMap.render(el, opts). */
(function () {
  'use strict';
  var NAMES = {
    EG: ['Egypt', 'مصر'], SY: ['Syria', 'سوريا'], LY: ['Libya', 'ليبيا'], SD: ['Sudan', 'السودان'], YE: ['Yemen', 'اليمن'], IQ: ['Iraq', 'العراق'], SA: ['Saudi Arabia', 'السعودية'], AE: ['UAE', 'الإمارات'],
    BH: ['Bahrain', 'البحرين'], KW: ['Kuwait', 'الكويت'], OM: ['Oman', 'عُمان'], QA: ['Qatar', 'قطر'], JO: ['Jordan', 'الأردن'], LB: ['Lebanon', 'لبنان'], PS: ['Palestine', 'فلسطين'], IL: ['Israel', 'إسرائيل'],
    IR: ['Iran', 'إيران'], TN: ['Tunisia', 'تونس'], DZ: ['Algeria', 'الجزائر'], MA: ['Morocco', 'المغرب'], MR: ['Mauritania', 'موريتانيا'], DJ: ['Djibouti', 'جيبوتي'], TR: ['Turkey', 'تركيا'],
    EL: ['Greece', 'اليونان'], IT: ['Italy', 'إيطاليا'], HU: ['Hungary', 'المجر'], FR: ['France', 'فرنسا'], DE: ['Germany', 'ألمانيا'], NL: ['Netherlands', 'هولندا'], BE: ['Belgium', 'بلجيكا'], ES: ['Spain', 'إسبانيا'],
    SE: ['Sweden', 'السويد'], AT: ['Austria', 'النمسا'], UK: ['United Kingdom', 'المملكة المتحدة'], CH: ['Switzerland', 'سويسرا'], NO: ['Norway', 'النرويج'], DK: ['Denmark', 'الدنمارك'],
    CA: ['Canada', 'كندا'], US: ['United States', 'الولايات المتحدة']
  };
  var OFFMAP = ['CA', 'US'];
  var COLORS = { critical: '#c0392b', high: '#d68910', medium: '#c99a2e', 'low-medium': '#4f9a6b', low: '#1d9e75', unknown: '#8f8c84' };
  var ZOOMS = {
    all: { v: [0, 0, 1000, 760], en: 'Whole region', ar: 'المنطقة كلها' },
    eu: { v: [200, 50, 380, 330], en: 'Europe', ar: 'أوروبا' },
    na: { v: [90, 400, 560, 360], en: 'North Africa', ar: 'شمال أفريقيا' },
    me: { v: [560, 380, 340, 330], en: 'Levant & Gulf', ar: 'المشرق والخليج' }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function css() {
    if (document.getElementById('sc-map-css')) return;
    var s = document.createElement('style'); s.id = 'sc-map-css';
    s.textContent = '.scm{position:relative}.scm-z{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.scm-z button{padding:5px 11px;border-radius:16px;border:1px solid var(--bd2,#ccc);background:var(--bg,#fff);color:var(--t2,#555);font:600 11px/1 inherit;font-family:inherit;cursor:pointer}.scm-z button.on{background:var(--ehrf-navy,#1a2a3a);color:#fff;border-color:var(--ehrf-navy,#1a2a3a)}' +
      '.scm-box{border:1px solid var(--bd3,#ddd);border-radius:12px;overflow:hidden;background:#cfe0ea}.sc-dark .scm-box{background:#0f2333}.scm svg{display:block;width:100%;height:auto;max-height:62vh;touch-action:manipulation}' +
      '.scm .bg{fill:#e9e6df;stroke:#fff;stroke-width:.6}.sc-dark .scm .bg{fill:#26313c;stroke:#0f2333}' +
      '.scm .c{stroke:#fff;stroke-width:.8;cursor:pointer;transition:opacity .12s}.sc-dark .scm .c{stroke:#0f2333}.scm .c:hover{opacity:.82}.scm .c.nodata{fill:#d3cfc6}.sc-dark .scm .c.nodata{fill:#3a4652}' +
      '.scm .c.sel{stroke:#111;stroke-width:2.6}.sc-dark .scm .c.sel{stroke:#fff}.scm .c.origin{stroke:#d4a017;stroke-width:2.6}.scm .c.transit{stroke:#111;stroke-width:1.8;stroke-dasharray:4 3}.sc-dark .scm .c.transit{stroke:#fff}' +
      '.scm .dot{stroke:#fff;stroke-width:1.5;cursor:pointer}.scm .dot.sel{stroke:#111;stroke-width:2.5}.scm .dot.origin{stroke:#d4a017;stroke-width:2.5}' +
      '.scm .lb{pointer-events:none;font-weight:700;fill:#1a1a18}.scm .lh{pointer-events:none;font-weight:700;fill:none;stroke:rgba(255,255,255,.9);stroke-width:3px;stroke-linejoin:round}.sc-dark .scm .lb{fill:#f1eee6}.sc-dark .scm .lh{stroke:rgba(15,35,51,.92)}.scm path,.scm circle,.scm line{vector-effect:non-scaling-stroke}.scm .ll{stroke:#555;stroke-width:1}.sc-dark .scm .ll{stroke:#bbb}' +
      '.scm .pin{pointer-events:none}.scm-off{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;font-size:11px;color:var(--t3,#888)}.scm-off button{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:16px;border:1px solid var(--bd2,#ccc);background:var(--bg,#fff);color:var(--t1,#222);font:600 12px/1 inherit;font-family:inherit;cursor:pointer}.scm-off button.sel{border:2px solid var(--t1,#111)}.scm-off i{width:10px;height:10px;border-radius:3px;display:inline-block}' +
      '.scm-tip{position:absolute;pointer-events:none;background:var(--ehrf-navy,#1a2a3a);color:#fff;padding:5px 9px;border-radius:8px;font-size:12px;font-weight:600;white-space:nowrap;transform:translate(-50%,-130%);display:none;z-index:5}' +
      '.sc-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11px;color:var(--t2,#555);margin-bottom:8px}.sc-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-inline-end:5px;vertical-align:-1px}.sc-map-hint{font-size:11px;color:var(--t3,#888);margin-top:6px}';
    document.head.appendChild(s);
  }
  function label(x, y, size, text, anchor) {
    var a = ' x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="' + (anchor || 'middle') + '"';
    return '<text class="lh"' + a + '>' + text + '</text><text class="lb"' + a + '>' + text + '</text>';
  }
  // where to put labels of small states (offset from the dot, base map units) so they do not overlap
  var SMALL_OFF = { LB: [-34, -10, 'end'], IL: [-40, 4, 'end'], PS: [-26, 26, 'end'], BH: [30, -22, 'start'], QA: [-26, 22, 'end'], KW: [16, -20, 'start'], DJ: [22, 10, 'start'], CH: [-30, 14, 'end'], BE: [-30, -2, 'end'], NL: [-28, -12, 'end'] };
  window.SCMap = {
    name: function (code, lang) { var n = NAMES[code]; return n ? n[lang === 'ar' ? 1 : 0] : code; },
    codes: function () { return Object.keys(NAMES); },
    /* opts: {lang, mode:'risk'|'counts', colorOf(code)->tier|null, countOf(code)->n, selected, origin, transit:[codes], onSelect(code), legend, zoom, title} */
    render: function (el, o) {
      var M = window.SC_MAP_DATA; if (!M) { el.innerHTML = ''; return; }
      css(); o = o || {}; var AR = o.lang === 'ar', L = AR ? 1 : 0;
      var zoom = el.getAttribute('data-zoom') || o.zoom || 'all';
      var max = 1; if (o.mode === 'counts') Object.keys(NAMES).forEach(function (c) { max = Math.max(max, (o.countOf && o.countOf(c)) || 0); });
      function fillOf(code) {
        if (o.mode === 'counts') { var n = (o.countOf && o.countOf(code)) || 0; return n ? 'rgba(192,57,43,' + (0.22 + 0.78 * n / max).toFixed(2) + ')' : null; }
        var t = o.colorOf ? o.colorOf(code) : null; return t ? (COLORS[t] || COLORS.unknown) : null;
      }
      function cls(code, base) { var c = base; if (o.selected === code) c += ' sel'; if (o.origin === code) c += ' origin'; if ((o.transit || []).indexOf(code) > -1) c += ' transit'; return c; }
      var vb = ZOOMS[zoom].v, fs = Math.max(9, Math.round(vb[2] / 70)), small = [], labels = '', pins = '';
      var svg = '<svg viewBox="' + vb.join(' ') + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(o.title || '') + '">';
      M.bg.forEach(function (d) { svg += '<path class="bg" d="' + d + '"/>'; });
      Object.keys(M.countries).forEach(function (code) {
        var c = M.countries[code], f = fillOf(code);
        svg += '<path class="' + cls(code, 'c' + (f ? '' : ' nodata')) + '" data-code="' + code + '" d="' + c.d + '"' + (f ? ' fill="' + f + '"' : '') + '><title>' + esc(NAMES[code][L]) + '</title></path>';
        var sc = 1000 / vb[2], screenArea = c.area * sc * sc;
        var dotMax = zoom === 'all' ? 300 : 2600, lblMin = zoom === 'all' ? 1300 : 2600;
        if (screenArea < dotMax) small.push(code);
        else if (screenArea >= lblMin) labels += label(c.cx, c.cy + fs / 3, screenArea > 9000 ? fs : Math.round(fs * 0.82), esc(NAMES[code][L]));
      });
      small.forEach(function (code) { var c = M.countries[code], f = fillOf(code) || '#9a978e', k = vb[2] / 1000, r = Math.max(3.2, 6 * k);
        svg += '<circle class="' + cls(code, 'dot') + '" data-code="' + code + '" cx="' + c.cx + '" cy="' + c.cy + '" r="' + r + '" fill="' + f + '"><title>' + esc(NAMES[code][L]) + '</title></circle>';
        if (zoom !== 'all') { var off = SMALL_OFF[code] || [14, 0, 'start'], lx = c.cx + off[0] * k * 2.2, ly = c.cy + off[1] * k * 2.2;
          labels += '<line class="ll" x1="' + c.cx + '" y1="' + c.cy + '" x2="' + lx + '" y2="' + (ly - fs / 4) + '"/>' + label(lx + (off[2] === 'end' ? -2 : 2) * k, ly, Math.round(fs * 0.8), esc(NAMES[code][L]), off[2]); } });
      (o.transit || []).forEach(function (code, i) { var c = M.countries[code]; if (!c) return; var r = Math.max(8, vb[2] / 80);
        pins += '<g class="pin"><circle cx="' + c.cx + '" cy="' + (c.cy - r * 1.6) + '" r="' + r + '" fill="#1a1a18" stroke="#fff" stroke-width="1.5"/><text x="' + c.cx + '" y="' + (c.cy - r * 1.6 + r * 0.38) + '" text-anchor="middle" font-size="' + Math.round(r * 1.1) + '" font-weight="700" fill="#fff">' + (i + 1) + '</text></g>'; });
      svg += labels + pins + '</svg>';
      var legend = '';
      if (o.legend !== false) legend = o.mode === 'counts'
        ? '<div class="sc-legend"><span><i style="background:#d3cfc6"></i>' + (AR ? 'لا مواد' : 'No items') + '</span><span><i style="background:rgba(192,57,43,.35)"></i>' + (AR ? 'قليل' : 'Few') + '</span><span><i style="background:#c0392b"></i>' + (AR ? 'كثير' : 'Many') + '</span></div>'
        : '<div class="sc-legend">' + [['critical', 'Critical', 'بالغ'], ['high', 'High', 'مرتفع'], ['medium', 'Medium', 'متوسط'], ['low-medium', 'Lower-moderate', 'منخفض-متوسط'], ['low', 'Lower', 'منخفض']].map(function (l) { return '<span><i style="background:' + COLORS[l[0]] + '"></i>' + l[AR ? 2 : 1] + '</span>'; }).join('') +
          '<span><i style="background:#d3cfc6"></i>' + (AR ? 'لا بيانات' : 'No data') + '</span>' + (o.origin ? '<span><i style="background:transparent;outline:2.5px solid #d4a017;outline-offset:-2px"></i>' + (AR ? 'بلد الأصل' : 'Your origin') + '</span>' : '') + '</div>';
      var zb = o.legend === false ? '' : '<div class="scm-z">' + Object.keys(ZOOMS).map(function (k) { return '<button type="button" data-z="' + k + '" class="' + (k === zoom ? 'on' : '') + '">' + ZOOMS[k][AR ? 'ar' : 'en'] + '</button>'; }).join('') + '</div>';
      var off = o.legend === false ? '' : '<div class="scm-off"><span>' + (AR ? 'خارج الخريطة:' : 'Off the map:') + '</span>' + OFFMAP.map(function (code) { var f = fillOf(code) || '#d3cfc6'; return '<button type="button" data-code="' + code + '" class="' + (o.selected === code ? 'sel' : '') + '"><i style="background:' + f + '"></i>' + esc(NAMES[code][L]) + '</button>'; }).join('') + '</div>';
      el.innerHTML = legend + zb + '<div class="scm"><div class="scm-box">' + svg + '</div><div class="scm-tip"></div></div>' + off +
        (o.legend === false ? '' : '<div class="sc-map-hint">' + (AR ? 'الحدود من Natural Earth وهي تقريبية ولا تعبّر عن موقف من النزاعات الحدودية. اضغط على الدولة لاختيارها.' : 'Borders from Natural Earth; approximate and not a position on disputed boundaries. Tap a country to select it.') + '</div>');
      var self = this;
      el.querySelectorAll('[data-z]').forEach(function (b) { b.addEventListener('click', function () { el.setAttribute('data-zoom', b.getAttribute('data-z')); self.render(el, o); }); });
      var tip = el.querySelector('.scm-tip'), box = el.querySelector('.scm');
      el.querySelectorAll('[data-code]').forEach(function (g) {
        var code = g.getAttribute('data-code');
        if (o.onSelect) g.addEventListener('click', function () { o.onSelect(code); });
        if (tip && g.tagName !== 'BUTTON') {
          g.addEventListener('mousemove', function (e) { var r = box.getBoundingClientRect(); tip.style.display = 'block'; tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px';
            var extra = o.mode === 'counts' ? ' — ' + ((o.countOf && o.countOf(code)) || 0) : ''; tip.textContent = NAMES[code][L] + extra; });
          g.addEventListener('mouseleave', function () { tip.style.display = 'none'; });
        }
      });
    }
  };
})();
