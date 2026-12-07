/* Safety Compass — brand layer: logo, theme toggle, discreet mode. */
(function () {
  'use strict';
  var AR = /^ar/i.test(document.documentElement.lang || '');
  var tx = function (e, a) { return AR ? a : e; };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };

  window.SC_LOGO = function (size, light) {
    var fg = light ? '#ffffff' : '#1a2a3a', ring = light ? 'rgba(255,255,255,.35)' : '#1a2a3a';
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="' + ring + '" stroke-width="3"/>' +
      '<circle cx="32" cy="32" r="22" fill="none" stroke="' + ring + '" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M32 9 L38 32 L32 55 L26 32 Z" fill="' + fg + '" opacity=".35"/><path d="M32 9 L38 32 L32 32 Z" fill="#c0392b"/><path d="M32 9 L26 32 L32 32 Z" fill="#922b21"/>' +
      '<path d="M32 55 L26 32 L32 32 Z" fill="#d4a017"/><path d="M32 55 L38 32 L32 32 Z" fill="#b8860b"/><circle cx="32" cy="32" r="3.2" fill="' + fg + '"/></svg>';
  };
  function favicon(discreet) {
    var svg = discreet ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#5f5e5a"/><rect x="18" y="20" width="28" height="4" rx="2" fill="#fff"/><rect x="18" y="30" width="28" height="4" rx="2" fill="#fff"/><rect x="18" y="40" width="18" height="4" rx="2" fill="#fff"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1a2a3a"/>' + window.SC_LOGO(64, true).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/width="64" height="64"/, '') + '</svg>';
    var l = document.querySelector('link[rel="icon"]'); if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l); }
    l.type = 'image/svg+xml'; l.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  /* theme */
  var THEMES = ['auto', 'light', 'dark'];
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t === 'auto' ? '' : t);
    var dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('sc-dark', dark);
    var b = document.getElementById('sc-theme'); if (b) b.innerHTML = (t === 'dark' ? '🌙' : t === 'light' ? '☀️' : '◐') + ' ' + tx({ auto: 'Auto', light: 'Light', dark: 'Dark' }[t], { auto: 'تلقائي', light: 'فاتح', dark: 'داكن' }[t]);
  }
  function cycleTheme() { var cur = LS('sc-theme') || 'auto'; var n = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length]; LS('sc-theme', n); applyTheme(n); }

  /* discreet mode: generic title/favicon, hide branding */
  var realTitle = document.title;
  function applyDiscreet(on) {
    document.documentElement.classList.toggle('sc-discreet', on);
    document.title = on ? tx('Notes', 'ملاحظات') : realTitle;
    favicon(on);
    var b = document.getElementById('sc-discreet'); if (b) { b.classList.toggle('on', on); b.textContent = (on ? '🙈 ' : '👁 ') + tx('Discreet', 'متحفّظ'); }
  }
  function toggleDiscreet() { var on = !(LS('sc-discreet') === '1'); LS('sc-discreet', on ? '1' : '0'); applyDiscreet(on); }

  function applyOrgLogo() {
    var cfg = window.SC_CONFIG || {}; var src = cfg.logoSrc; if (!src) return;
    var alt = (cfg.logoAlt && cfg.logoAlt[AR ? 'ar' : 'en']) || 'EHRF';
    var probe = new Image();
    probe.onload = function () {
      document.querySelectorAll('.ehrf-badge, .badge').forEach(function (bd) {
        var img = document.createElement('img'); img.src = src; img.alt = alt; img.className = 'sc-org-logo';
        img.style.cssText = 'height:' + (bd.closest('.card') ? 44 : 30) + 'px;width:auto;display:block;max-width:180px;object-fit:contain';
        bd.replaceWith(img);
      });
    };
    probe.src = src;
  }
  function mount() {
    applyOrgLogo();
    var row = document.querySelector('.hdr .org-row') || document.querySelector('.hdr .top');
    if (row && !document.getElementById('sc-theme')) {
      var logo = document.createElement('span'); logo.className = 'sc-logo'; logo.innerHTML = window.SC_LOGO(34, true);
      row.insertBefore(logo, row.firstChild);
      var tools = document.createElement('div'); tools.className = 'sc-tools';
      tools.innerHTML = '<button type="button" class="sc-tool" id="sc-theme" title="' + tx('Theme', 'المظهر') + '"></button><button type="button" class="sc-tool" id="sc-discreet" title="' + tx('Hide the tool\'s name and logo', 'إخفاء اسم الأداة وشعارها') + '"></button>';
      row.appendChild(tools);
      document.getElementById('sc-theme').addEventListener('click', cycleTheme);
      document.getElementById('sc-discreet').addEventListener('click', toggleDiscreet);
    }
    applyTheme(LS('sc-theme') || 'auto');
    applyDiscreet(LS('sc-discreet') === '1');
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { applyTheme(LS('sc-theme') || 'auto'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
