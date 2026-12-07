/* Safety Compass — regional layer.
   Loaded AFTER the main script in en.html / ar.html. It adds a country-of-origin
   selector. Egypt keeps the original, fully detailed assessment. Every other
   origin gets a STRUCTURAL assessment (Arab League / AIMC obligations, asylum
   protection, judicial review of Interpol notices, identity-based laws) and shows
   verified incidents only if partners add them in config.js. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof CD === 'undefined') return;

  var CFG = window.SC_CONFIG || {};
  var AR = /^ar/i.test(document.documentElement.lang || '');
  function tx(e, a) { return AR ? a : e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- origin countries ---------- */
  function O(id, flag, en, a, pl, arN, m, f, apl, de, da, verify) {
    return { id: id, code: id, flag: flag, en: { n: en, a: a, p: pl }, ar: { n: arN, m: m, f: f, p: apl }, destEn: de, destAr: da, verify: !!verify, arab: true };
  }
  var ORIGINS = [
    O('EG', '🇪🇬', 'Egypt', 'Egyptian', 'Egyptians', 'مصر', 'المصري', 'المصرية', 'المصريين'),
    O('SY', '🇸🇾', 'Syria', 'Syrian', 'Syrians', 'سوريا', 'السوري', 'السورية', 'السوريين', null, null, true),
    O('LY', '🇱🇾', 'Libya', 'Libyan', 'Libyans', 'ليبيا', 'الليبي', 'الليبية', 'الليبيين', 'Libya', 'ليبيا'),
    O('SD', '🇸🇩', 'Sudan', 'Sudanese', 'Sudanese', 'السودان', 'السوداني', 'السودانية', 'السودانيين', 'Sudan', 'السودان'),
    O('YE', '🇾🇪', 'Yemen', 'Yemeni', 'Yemenis', 'اليمن', 'اليمني', 'اليمنية', 'اليمنيين', 'Yemen', 'اليمن'),
    O('IQ', '🇮🇶', 'Iraq', 'Iraqi', 'Iraqis', 'العراق', 'العراقي', 'العراقية', 'العراقيين'),
    O('SA', '🇸🇦', 'Saudi Arabia', 'Saudi', 'Saudis', 'السعودية', 'السعودي', 'السعودية', 'السعوديين', 'Saudi Arabia', 'المملكة العربية السعودية'),
    O('AE', '🇦🇪', 'UAE', 'Emirati', 'Emiratis', 'الإمارات', 'الإماراتي', 'الإماراتية', 'الإماراتيين', 'UAE', 'الإمارات'),
    O('BH', '🇧🇭', 'Bahrain', 'Bahraini', 'Bahrainis', 'البحرين', 'البحريني', 'البحرينية', 'البحرينيين', 'Bahrain', 'البحرين'),
    O('KW', '🇰🇼', 'Kuwait', 'Kuwaiti', 'Kuwaitis', 'الكويت', 'الكويتي', 'الكويتية', 'الكويتيين', 'Kuwait', 'الكويت'),
    O('OM', '🇴🇲', 'Oman', 'Omani', 'Omanis', 'عُمان', 'العُماني', 'العُمانية', 'العُمانيين', 'Oman', 'عُمان'),
    O('QA', '🇶🇦', 'Qatar', 'Qatari', 'Qataris', 'قطر', 'القطري', 'القطرية', 'القطريين', 'Qatar', 'قطر'),
    O('JO', '🇯🇴', 'Jordan', 'Jordanian', 'Jordanians', 'الأردن', 'الأردني', 'الأردنية', 'الأردنيين', 'Jordan', 'الأردن'),
    O('LB', '🇱🇧', 'Lebanon', 'Lebanese', 'Lebanese', 'لبنان', 'اللبناني', 'اللبنانية', 'اللبنانيين', 'Lebanon', 'لبنان'),
    O('PS', '🇵🇸', 'Palestine', 'Palestinian', 'Palestinians', 'فلسطين', 'الفلسطيني', 'الفلسطينية', 'الفلسطينيين'),
    O('TN', '🇹🇳', 'Tunisia', 'Tunisian', 'Tunisians', 'تونس', 'التونسي', 'التونسية', 'التونسيين', 'Tunisia', 'تونس'),
    O('DZ', '🇩🇿', 'Algeria', 'Algerian', 'Algerians', 'الجزائر', 'الجزائري', 'الجزائرية', 'الجزائريين', 'Algeria', 'الجزائر'),
    O('IR', '🇮🇷', 'Iran', 'Iranian', 'Iranians', 'إيران', 'الإيراني', 'الإيرانية', 'الإيرانيين'),
    O('TR', '🇹🇷', 'Turkey', 'Turkish', 'Turks', 'تركيا', 'التركي', 'التركية', 'الأتراك', 'Turkey', 'تركيا'),
    O('MA', '🇲🇦', 'Morocco', 'Moroccan', 'Moroccans', 'المغرب', 'المغربي', 'المغربية', 'المغاربة', 'Morocco', 'المغرب'),
    { id: 'OTHER', code: null, flag: '🌍', en: { n: 'your country of origin', a: 'your country\'s', p: 'nationals' }, ar: { n: 'بلد الأصل', m: 'من بلدك', f: 'من بلدك', p: 'مواطني بلدك' }, destEn: null, destAr: null, verify: false, arab: false }
  ];
  byId('IR').arab = false; byId('TR').arab = false;   // not Arab League states
  function byId(id) { for (var i = 0; i < ORIGINS.length; i++) if (ORIGINS[i].id === id) return ORIGINS[i]; return ORIGINS[0]; }
  function cur() { return byId(S.origin || 'OTHER'); }
  function isEG() { return cur().id === 'EG'; }
  function oName(o) { return AR ? o.ar.n : o.en.n; }
  S.origin = null;   // must be chosen by the user (no Egypt default)

  /* ---------- text adaptation (Egypt -> chosen origin) ---------- */
  function adapt(str) {
    var o = cur();
    if (!str || o.id === 'EG') return str;
    if (AR) {
      var strip = function (s) { return s.replace(/^ال/, ''); };
      var plN = /ين$/.test(o.ar.p) ? o.ar.p.slice(0, -2) + 'ون' : o.ar.p;
      return str
        .replace(/المصريين/g, o.ar.p).replace(/المصريون/g, plN)
        .replace(/المصرية/g, o.ar.f).replace(/المصري/g, o.ar.m)
        .replace(/مصريين/g, strip(o.ar.p)).replace(/مصريون/g, strip(plN))
        .replace(/مصرية/g, strip(o.ar.f)).replace(/مصري/g, strip(o.ar.m))
        .replace(/مصر(?![\u0621-\u064A])/g, o.ar.n);
    }
    return str.replace(/Egyptians/g, o.en.p).replace(/Egyptian/g, o.en.a).replace(/Egypt/g, o.en.n).replace(/\(EG\)/g, '(' + (o.code || '—') + ')');
  }

  var origText = new WeakMap();
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), out = [], n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  var copticSubOrig = null;
  function adaptDom() {
    ['sc0', 'sc1', 'sc2', 'sc3'].forEach(function (id) {
      var root = document.getElementById(id); if (!root) return;
      textNodes(root).forEach(function (n) {
        var p = n.parentElement;
        if (p && p.closest('#identity-section,#identity-consent-box,#sc-origin,.sc-static,style,script')) return;
        if (!origText.has(n)) origText.set(n, n.data);
        n.data = adapt(origText.get(n));
      });
    });
    var cop = document.querySelector('#ethnic-grid .ls-item[onclick*="coptic"] .ls-sub');
    if (cop) {
      if (copticSubOrig === null) copticSubOrig = cop.textContent;
      cop.textContent = isEG() ? copticSubOrig : tx('Christian minority communities', 'الأقليات المسيحية');
    }
    var tag = document.querySelector('.tool-tag');
    if (tag) {
      if (!tag.dataset.orig) tag.dataset.orig = tag.textContent;
      tag.textContent = tag.dataset.orig;
    }
  }

  function wrapWarn(fn, spanId) {
    var orig = window[fn]; if (typeof orig !== 'function') return;
    window[fn] = function () {
      var r = orig.apply(this, arguments);
      var e = document.getElementById(spanId);
      if (e && e.innerHTML) e.innerHTML = adapt(e.innerHTML);
      return r;
    };
  }
  wrapWarn('updatePPWarn', 'pp-warn-text');
  wrapWarn('updateVisaWarn', 'visa-warn-text');
  wrapWarn('updateIdentityWarn', 'identity-warn-text');

  /* ---------- threat lists ---------- */
  var TEG_EG = TEG.map(function (x) { return Object.assign({}, x); });
  var TOUT_EG = TOUT.map(function (x) { return Object.assign({}, x); });
  function genericTEG(o) {
    var n = oName(o);
    return AR ? [
      { id: 'terrorism', l: 'تهم الإرهاب أو الأمن الوطني', s: 'تُفعّل إشعارات الإنتربول وطلبات التسليم عبر القنوات الثنائية والعربية', sev: 'd' },
      { id: 'brotherhood', l: 'الانتماء إلى منظمة محظورة أو مصنّفة من السلطات', s: 'التصنيفات قد تُشارَك بين الدول الحليفة وتُفعّل التعاون في الاعتقال والترحيل', sev: 'd' },
      { id: 'red_notice', l: 'نشرة الإنتربول الحمراء أو التعميم', s: 'مؤكدة أو مشتبه بها — قد تُفعّل الاعتقال عند أي حدود في العالم', sev: 'd' },
      { id: 'natsec', l: 'استدعاء أو ترهيب من أجهزة الأمن', s: 'استدعاء أو تحذير أو مراقبة أو ضغط دون توجيه اتهام رسمي', sev: 'd' },
      { id: 'travel_ban', l: 'حظر السفر / تجميد الأصول', s: 'إجراء إداري قد يُشارَك مع الدول الحليفة', sev: 'w' },
      { id: 'cybercrime', l: 'تهم الجرائم الإلكترونية أو «الأخبار الكاذبة» أو «إهانة السلطات»', s: 'تُستخدم عادةً ضد الصحفيين والباحثين والناشطين على الإنترنت', sev: 'w' },
      { id: 'protest', l: 'تهم متعلقة بالتظاهر أو التجمع', s: 'إدانة جنائية أو قضايا معلقة', sev: 'w' },
      { id: 'none_eg', l: 'لا توجد اتهامات أو تهديدات معروفة داخل ' + n, s: '', sev: 'ok' }
    ] : [
      { id: 'terrorism', l: 'Terrorism or national-security charges', s: 'Trigger Interpol notices and extradition requests through bilateral and Arab League channels', sev: 'd' },
      { id: 'brotherhood', l: 'Membership of an organisation banned or designated by the authorities', s: 'Designations can be shared among allied states and trigger cooperation on arrests and deportations', sev: 'd' },
      { id: 'red_notice', l: 'Interpol Red Notice or Diffusion', s: 'Confirmed or suspected — can trigger arrest at any border worldwide', sev: 'd' },
      { id: 'natsec', l: 'Security-service summons or intimidation', s: 'Summoned, warned, surveilled or pressured without a formal charge', sev: 'd' },
      { id: 'travel_ban', l: 'Travel ban / asset freeze', s: 'Administrative measure that may be shared with allied states', sev: 'w' },
      { id: 'cybercrime', l: "Cybercrime, 'false news' or 'insulting the authorities' charges", s: 'Commonly used against journalists, researchers and online activists', sev: 'w' },
      { id: 'protest', l: 'Protest or assembly-related charges', s: 'Criminal conviction or pending charges', sev: 'w' },
      { id: 'none_eg', l: 'No known charges or threats inside ' + n, s: '', sev: 'ok' }
    ];
  }
  function applyThreats() {
    var o = cur();
    if (o.id === 'EG') {
      TEG.splice.apply(TEG, [0, TEG.length].concat(TEG_EG));
      TOUT.splice.apply(TOUT, [0, TOUT.length].concat(TOUT_EG));
    } else {
      TEG.splice.apply(TEG, [0, TEG.length].concat(genericTEG(o)));
      TOUT.splice.apply(TOUT, [0, TOUT.length].concat(TOUT_EG.map(function (t) { return Object.assign({}, t, { l: adapt(t.l), s: adapt(t.s) }); })));
    }
    S.tEg = []; S.tOut = [];
  }

  /* ---------- destination tiers ---------- */
  // Asylum strings in the country list sometimes carry Egypt-specific evidence
  // ("... good track record for Egyptian cases"). For other origins keep only the
  // neutral rating before the dash.
  function neutralAsylum(s) {
    s = String(s == null ? '' : s);
    if (isEG() || !/Egyptian|المصري|المصرية|مصر/.test(s)) return s;
    return s.split(' — ')[0];
  }

  var AIMC_DEST = ['UAE', 'Saudi Arabia', 'Jordan', 'Kuwait', 'Bahrain', 'Morocco', 'Tunisia', 'Algeria', 'Qatar', 'Libya', 'Sudan', 'Yemen', 'Oman', 'Lebanon',
    'الإمارات', 'المملكة العربية السعودية', 'الأردن', 'الكويت', 'البحرين', 'المغرب', 'تونس', 'الجزائر', 'قطر', 'ليبيا', 'السودان', 'اليمن', 'عُمان', 'لبنان'];
  var CONFLICT = ['Libya', 'Sudan', 'Yemen', 'ليبيا', 'السودان', 'اليمن'];
  var TURKEY = ['Turkey', 'تركيا'];
  var OTHER_KEY = AR ? 'أخرى' : 'Other';
  function isAimcDest(n) { return AIMC_DEST.indexOf(n) > -1; }
  var LV = ['low', 'low-medium', 'medium', 'high', 'critical'];
  function evBump(oid, geo, t) {
    var EV = window.SC_EVIDENCE; if (!EV || !geo) return { t: t, raised: false };
    var hit = EV.cases.some(function (c) { return c.o === oid && c.h === geo && c.bump !== false && +c.d.slice(0, 4) >= 2021; });
    var i = LV.indexOf(t);
    return (hit && i > -1 && i < 3) ? { t: LV[i + 1], raised: true } : { t: t, raised: false };
  }
  function tierOf(name, d) { var t = baseTier(name, d); return d ? evBump(cur().id, d.geo, t).t : t; }
  function baseTier(name, d) {
    var o = cur();
    if (o.id === 'EG') return d.risk;
    if (name === o.destEn || name === o.destAr) return 'critical';
    if (CONFLICT.indexOf(name) > -1) return 'critical';
    if (TURKEY.indexOf(name) > -1) return 'medium';
    if (!o.arab && isAimcDest(name)) return 'medium';   // non-Arab-League origin: no AIMC/Arab League obligation assumed
    if (d.risk === 'critical') return 'high';
    return d.risk;
  }

  window.buildGrid = function (filter, search) {
    if (filter) curF = filter;
    var q = (search || '').toLowerCase().trim();
    var g = document.getElementById('cgrid'); if (!g) return;
    g.innerHTML = '';
    var ord = { critical: 0, high: 1, medium: 2, 'low-medium': 3, low: 4, unknown: 5 };
    Object.keys(CD).map(function (k) { return [k, CD[k], tierOf(k, CD[k])]; })
      .sort(function (a, b) { return ord[a[2]] - ord[b[2]]; })
      .forEach(function (row) {
        var name = row[0], d = row[1], tier = row[2];
        if (curF !== 'all' && tier !== curF) return;
        if (q && name.toLowerCase().indexOf(q) < 0) return;
        var el = document.createElement('div');
        el.className = 'citem' + (S.dest === name ? ' sel' : '');
        el.innerHTML = '<div class="cname">' + d.flag + ' ' + name + '</div><div class="crisk-row"><span class="risk-dot" style="background:' + RC[tier] + '"></span><span style="color:' + RC[tier] + ';font-weight:700;font-size:11px">' + RL[tier] + '</span></div>';
        el.onclick = function () {
          document.querySelectorAll('.citem').forEach(function (c) { c.classList.remove('sel'); });
          el.classList.add('sel'); S.dest = name;
          var cc = document.getElementById('custom-c'); if (cc) cc.value = '';
          var p = document.getElementById('cpreview'); p.style.display = 'block';
          if (isEG()) {
            p.innerHTML = '<strong>' + d.flag + ' ' + name + '</strong> — <span style="color:' + RC[tier] + ';font-weight:700">' + RL[tier] + '</span><br><span style="color:var(--t2)">' + d.coop + '</span><br><span style="font-size:12px">' + d.notes.substring(0, AR ? 160 : 150) + '...</span>';
          } else {
            p.innerHTML = '<strong>' + d.flag + ' ' + name + '</strong> — <span style="color:' + RC[tier] + ';font-weight:700">' + RL[tier] + '</span><br><span style="color:var(--t2)">' +
              tx('Asylum / protection: ', 'اللجوء / الحماية: ') + neutralAsylum(d.asylum) + '</span><br><span style="font-size:12px;color:var(--t2)">' +
              (isAimcDest(name) ? tx('Arab League / AIMC member — security-cooperation frameworks with other member states apply.', 'عضو في جامعة الدول العربية ومجلس وزراء الداخلية العرب — تنطبق أطر التعاون الأمني مع الدول الأعضاء الأخرى.') : tx('Not an Arab League / AIMC member.', 'ليست عضواً في جامعة الدول العربية ومجلس وزراء الداخلية العرب.')) + '</span>';
          }
        };
        g.appendChild(el);
      });
  };

  window.fetchEurostat = async function (geoCode) {
    var o = cur();
    if (!o.code) throw new Error('No citizenship code');
    var geos = geoCode ? [geoCode] : EU_GEOS;
    var url = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_asydcfsta?format=JSON&lang=EN&citizen=' + o.code + '&time=2023,2022&decision=TOTAL,GENCONV,HUMSTAT,REJECTED&geo=' + geos.join(',');
    var r = await fetch(url); if (!r.ok) throw new Error('Eurostat ' + r.status); return r.json();
  };

  /* ---------- labels ---------- */
  var LBL = {
    nat: tx({ single: 'Nationality of country of origin only', dual: 'Dual / multiple nationality', resident: 'Resident of another country', asylum_granted: 'Asylum/refugee status holder', stateless: 'Stateless / undetermined nationality' },
      { single: 'جنسية بلد الأصل فقط', dual: 'ازدواج / تعدد الجنسية', resident: 'مقيم في دولة أخرى', asylum_granted: 'حامل صفة لاجئ/حماية دولية', stateless: 'عديم الجنسية / جنسية غير محددة' }),
    pp: tx({ valid: 'Passport valid (>6 months)', expiring: 'Passport expiring (<6 months)', expired: 'Expired passport', no_pp: 'No passport / cancelled' },
      { valid: 'جواز ساري (أكثر من 6 أشهر)', expiring: 'جواز قريب الانتهاء (أقل من 6 أشهر)', expired: 'جواز منتهي الصلاحية', no_pp: 'لا جواز / ملغى' }),
    visa: tx({ yes: 'Valid visa', visa_free: 'No visa required', on_arrival: 'Visa on arrival / e-visa', no_visa: 'No visa', applied: 'Application pending', refused: 'Previously refused' },
      { yes: 'تأشيرة سارية', visa_free: 'دخول بدون تأشيرة', on_arrival: 'تأشيرة عند الوصول', no_visa: 'لا تأشيرة', applied: 'طلب معلّق', refused: 'تأشيرة مرفوضة سابقاً' }),
    prof: tx({ journalist: 'Journalist/media worker', lawyer: 'HR lawyer', activist: 'Activist', researcher: 'Researcher', academic: 'Academic', opposition: 'Opposition politician', family: 'Family member of activist', religious: 'Religious figure', other: 'Other' },
      { journalist: 'صحفي', lawyer: 'محامي حقوق إنسان', activist: 'ناشط', researcher: 'باحث', academic: 'أكاديمي', opposition: 'شخصية معارضة', family: 'فرد من عائلة ناشط', religious: 'شخصية دينية', other: 'أخرى' }),
    purp: tx({ conference: 'HR/advocacy conference', media: 'Media/journalism', research: 'Research/fieldwork', legal: 'Legal proceedings', asylum: 'Seeking asylum', personal: 'Personal/family visit', transit: 'Transit', business: 'Business', education: 'Education' },
      { conference: 'مؤتمر/مناصرة', media: 'إعلام/صحافة', research: 'بحث ميداني', legal: 'إجراءات قانونية', asylum: 'طلب لجوء', personal: 'شخصي/عائلي', transit: 'عبور/ترانزيت', business: 'أعمال', education: 'تعليم' })
  };

  /* ---------- nationality selects ---------- */
  // ISO codes of all states (names come from the browser in Arabic/English via Intl.DisplayNames)
  var ALL_NAT = ["AD","AE","AF","AG","AL","AM","AN","AO","AR","AT","AU","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BN","BO","BR","BS","BT","BU","BW","BY","BZ","CA","CD","CF","CG","CH","CI","CL","CM","CN","CO","CR","CS","CU","CV","CY","CZ","DD","DE","DJ","DK","DM","DO","DY","DZ","EC","EE","EG","ER","ES","ET","FI","FJ","FM","FR","FX","GA","GB","GD","GE","GH","GM","GN","GQ","GR","GT","GW","GY","HN","HR","HT","HU","HV","ID","IE","IL","IN","IQ","IR","IS","IT","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MG","MH","MK","ML","MM","MN","MR","MT","MU","MV","MW","MX","MY","MZ","NA","NE","NG","NH","NI","NL","NO","NP","NR","NZ","OM","PA","PE","PG","PH","PK","PL","PS","PT","PW","PY","QA","RH","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SI","SK","SL","SM","SN","SO","SR","SS","ST","SU","SV","SY","SZ","TD","TG","TH","TJ","TL","TM","TN","TO","TP","TR","TT","TV","TW","TZ","UA","UG","UK","US","UY","UZ","VA","VC","VD","VE","VN","VU","WS","XK","YD","YE","YU","ZA","ZM","ZR","ZW"];
  var ARAB_LEAGUE = ['EG','SY','LY','SD','YE','IQ','SA','AE','BH','KW','OM','QA','JO','LB','PS','TN','DZ','MA','MR','DJ','SO','KM'];
  var EUROPE_NA = ['FR','DE','UK','GB','NL','BE','SE','NO','DK','CH','AT','ES','IT','EL','GR','HU','IE','PT','FI','PL','CA','US'];
  var DN = null; try { DN = new Intl.DisplayNames([AR ? 'ar' : 'en'], { type: 'region' }); } catch (e) { DN = null; }
  function natName(id) {
    if (!id) return '';
    if (id === 'STATELESS') return tx('Stateless', 'عديم الجنسية');
    if (id === 'OTHER') return tx('Other', 'أخرى');
    for (var i = 0; i < ORIGINS.length; i++) if (ORIGINS[i].id === id && id !== 'OTHER') return oName(ORIGINS[i]);
    var iso = id === 'UK' ? 'GB' : id === 'EL' ? 'GR' : id;
    try { return (DN && DN.of(iso)) || id; } catch (e) { return id; }
  }
  function natFlag(id) {
    var iso = id === 'UK' ? 'GB' : id === 'EL' ? 'GR' : id;
    if (!/^[A-Z]{2}$/.test(iso)) return id === 'STATELESS' ? '🚫' : '🌍';
    return String.fromCodePoint.apply(null, iso.split('').map(function (c) { return 127397 + c.charCodeAt(0); }));
  }
  function isoOf(geo) { return geo === 'UK' ? 'GB' : geo === 'EL' ? 'GR' : geo; }
  function natOptions(includeStateless) {
    var opt = function (c) { return '<option value="' + c + '">' + natFlag(c) + ' ' + esc(natName(c)) + '</option>'; };
    var byName = function (a, b) { return natName(a).localeCompare(natName(b), AR ? 'ar' : 'en'); };
    var region = ORIGINS.filter(function (o) { return o.id !== 'OTHER'; }).map(function (o) { return o.id; }).sort(byName);
    var common = ['FR','DE','GB','NL','BE','SE','NO','DK','CH','AT','ES','IT','GR','IE','CA','US','AU'].filter(function (c) { return region.indexOf(c) < 0; }).sort(byName);
    var rest = ALL_NAT.filter(function (c) { return region.indexOf(c) < 0 && common.indexOf(c) < 0; }).sort(byName);
    return '<optgroup label="' + tx('Middle East & North Africa', 'الشرق الأوسط وشمال أفريقيا') + '">' + region.map(opt).join('') + '</optgroup>' +
      '<optgroup label="' + tx('Europe & North America', 'أوروبا وأمريكا الشمالية') + '">' + common.map(opt).join('') + '</optgroup>' +
      '<optgroup label="' + tx('All other countries', 'باقي الدول') + '">' + rest.map(opt).join('') + '</optgroup>' +
      (includeStateless ? '<option value="STATELESS">🚫 ' + tx('Stateless / no nationality', 'عديم الجنسية / بلا جنسية') + '</option>' : '');
  }
  function fillNatSelects() {
    var s1 = document.getElementById('nat-select'), s2 = document.getElementById('nat2-select');
    if (!s1 || !s2) return;
    if (!s1.dataset.filled) {
      s1.innerHTML = natOptions(true);
      s2.innerHTML = '<option value="">' + tx('— none —', '— لا يوجد —') + '</option>' + natOptions(false);
      s1.removeAttribute('onchange'); s2.removeAttribute('onchange');
      s1.addEventListener('change', function () { S.nat1 = this.value || null; if (S.nat2 === S.nat1) { S.nat2 = null; s2.value = ''; } if (S.nat1 === 'STATELESS') { S.nat2 = null; s2.value = ''; } s2.disabled = S.nat1 === 'STATELESS'; });
      s2.addEventListener('change', function () { S.nat2 = this.value || null; if (S.nat2 && S.nat2 === S.nat1) { S.nat2 = null; this.value = ''; } });
      s1.dataset.filled = '1';
    }
    var want = S.nat1 || S.origin || '';
    if (!s1.querySelector('option[value=""]')) s1.insertAdjacentHTML('afterbegin', '<option value="">' + tx('— choose —', '— اختر —') + '</option>');
    s1.value = want; if (s1.value !== want) s1.value = ''; S.nat1 = s1.value || null;
    s2.value = S.nat2 || ''; if (!s2.value || s2.value === s1.value) { s2.value = ''; S.nat2 = null; }
    s2.disabled = S.nat1 === 'STATELESS';
  }
  function natText() {
    if (!S.nat1) return '';
    var a = natFlag(S.nat1) + ' ' + natName(S.nat1);
    if (S.nat2) a += ' + ' + natFlag(S.nat2) + ' ' + natName(S.nat2);
    return a;
  }
  function natWarnings(dn, isC) {
    var W = [];
    var destCode = isC ? null : (CD[S.dest] && CD[S.dest].geo);
    var n2 = S.nat2 || null;
    if (n2 && destCode && isoOf(n2) === isoOf(destCode)) W.push({ c: 'wi', i: 'ti-world-check', t: tx('You hold the nationality of ' + dn + '. Entry cannot normally be refused to a citizen, but your country of origin may still pursue you there through Interpol or bilateral channels, and ' + dn + ' may not recognise your other nationality.', 'أنت تحمل جنسية ' + dn + '. لا يُرفض عادةً دخول المواطن، لكن بلد أصلك قد يلاحقك هناك عبر الإنتربول أو القنوات الثنائية، وقد لا تعترف ' + dn + ' بجنسيتك الأخرى.') });
    if (n2 && ARAB_LEAGUE.indexOf(n2) > -1 && destCode && isAimcDest(dn) && isoOf(n2) !== isoOf(destCode)) W.push({ c: 'wa', i: 'ti-building-community', t: tx('Your second nationality (' + natName(n2) + ') is an Arab League / AIMC state. It will not shield you in another AIMC state and may expose you to that state\'s own requests.', 'جنسيتك الثانية (' + natName(n2) + ') دولة في الجامعة العربية ومجلس وزراء الداخلية العرب. لن تحميك في دولة أخرى عضو، وقد تعرّضك لطلبات تلك الدولة نفسها.') });
    if (n2 && ARAB_LEAGUE.indexOf(n2) < 0 && n2 !== 'IR' && n2 !== 'TR') W.push({ c: 'wi', i: 'ti-passport', t: tx('Travel on your ' + natName(n2) + ' passport where possible: a non-regional nationality generally gives stronger consular protection and a clearer basis to refuse removal to your country of origin.', 'سافر بجواز ' + natName(n2) + ' حيثما أمكن: الجنسية من خارج المنطقة توفر عادةً حماية قنصلية أقوى وأساساً أوضح لرفض الإعادة إلى بلد الأصل.') });
    return W;
  }
  function natBadge() { var t = natText(); return t ? '<span class="lstat-badge" style="background:var(--bg2);color:var(--t1)"><i class="ti ti-flag" style="font-size:13px"></i>' + esc(t) + '</span>' : ''; }
  function wItem(x) { return '<div class="w-item ' + x.c + '"><i class="ti ' + x.i + '" style="font-size:16px;flex-shrink:0;margin-top:1px"></i><span>' + x.t + '</span></div>'; }

  window.SC_getSummary = function () {
    var o = cur(), lines = [];
    lines.push(tx('Country of origin: ', 'بلد الأصل: ') + oName(o));
    var dn = S.dest ? String(S.dest).replace('__c__', '') : '—';
    lines.push(tx('Destination: ', 'الوجهة: ') + dn);
    if (S.transit && S.transit.length) lines.push(tx('Transit stops: ', 'محطات العبور: ') + S.transit.join(' → '));
    if (S.purp) lines.push(tx('Purpose: ', 'الغرض: ') + (LBL.purp[S.purp] || S.purp));
    if (S.nat1) lines.push(tx('Nationality: ', 'الجنسية: ') + natText());
    if (S.nat) lines.push(tx('Citizenship / residence status: ', 'وضع المواطنة والإقامة: ') + (LBL.nat[S.nat] || S.nat));
    if (S.pp) lines.push(tx('Passport: ', 'الجواز: ') + (LBL.pp[S.pp] || S.pp));
    if (S.visa) lines.push(tx('Visa: ', 'التأشيرة: ') + (LBL.visa[S.visa] || S.visa));
    var all = TEG.concat(TOUT), picked = (S.tEg || []).concat(S.tOut || []).map(function (id) {
      for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i].l;
      return null;
    }).filter(Boolean);
    if (picked.length) lines.push(tx('Threats selected: ', 'التهديدات المحددة: ') + picked.join('; '));
    return lines.join('\n');
  };

  /* ---------- shared UI pieces ---------- */
  function ctaBlock(risk) {
    var urgent = risk === 'critical' || risk === 'high';
    return '<div class="sc-cta' + (urgent ? ' urgent' : '') + '"><div class="sc-cta-t">' +
      (urgent ? tx('This assessment shows a high level of risk. Talk to someone you trust before you travel.', 'يُظهر هذا التقييم مستوى مرتفعاً من الخطر. تحدّث مع شخص تثق به قبل السفر.')
        : tx('Did something happen, or do you need support?', 'هل حدث شيء، أو تحتاج إلى دعم؟')) +
      '</div><div class="sc-cta-b"><button class="sc-btn p" type="button" onclick="SC_openHelp(\'help\')">' + tx('Urgent help', 'مساعدة عاجلة') + '</button>' +
      '<button class="sc-btn" type="button" onclick="SC_openHelp(\'report\')">' + tx('Report an incident', 'أبلِغ عن واقعة') + '</button></div></div>';
  }
  function partnerGrid() {
    return '<div class="org-grid">' + (CFG.partners || []).map(function (p) {
      return '<div class="org-card"><div class="org-nm">' + esc(p.name) + '</div><div class="org-desc">' + esc((p.desc && p.desc[AR ? 'ar' : 'en']) || '') + '</div><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + '</a></div>';
    }).join('') + '</div>';
  }
  function sb(icon, title, inner) {
    return '<div class="sblock"><div class="sblock-title"><i class="ti ' + icon + '" style="font-size:16px;color:#888"></i>' + title + '</div>' + inner + '</div>';
  }
  function riskOf(d, tier) { return finalRisk({ risk: tier }); }


  /* ---------- destination protection profile (origin-independent, treaty/structure facts; status as of mid-2025) ---------- */
  var EU_NOTE = ['Party to the 1951 Refugee Convention, bound by the European Convention on Human Rights and EU asylum law. Courts can review removals and extradition requests.', 'طرف في اتفاقية اللاجئين لعام 1951 وملزمة بالاتفاقية الأوروبية لحقوق الإنسان وقانون اللجوء الأوروبي. يمكن للمحاكم مراجعة قرارات الترحيل وطلبات التسليم.'];
  var GCC_NOTE = ['Not party to the 1951 Refugee Convention and has no national asylum procedure. Gulf Cooperation Council member: GCC states cooperate closely on security and on handing over wanted persons. Legal stay depends on a visa or sponsor; losing it can lead to detention and deportation.', 'ليست طرفاً في اتفاقية اللاجئين لعام 1951 ولا يوجد بها نظام لجوء وطني. عضو في مجلس التعاون الخليجي: تتعاون دوله أمنياً بشكل وثيق وفي تسليم المطلوبين. الإقامة القانونية مرتبطة بتأشيرة أو كفيل، وفقدانها قد يؤدي إلى الاحتجاز والترحيل.'];
  var MAGH_NOTE = ['Party to the 1951 Refugee Convention but without a comprehensive national asylum law; UNHCR registers refugees. Arab League / AIMC member.', 'طرف في اتفاقية اللاجئين لعام 1951 لكن دون قانون لجوء وطني شامل؛ تسجّل المفوضية السامية اللاجئين. عضو في الجامعة العربية ومجلس وزراء الداخلية العرب.'];
  var PROT = {
    AE: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE }, SA: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE }, QA: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE },
    KW: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE }, BH: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE }, OM: { r: 'no', ech: 0, pact: 'gcc', n: GCC_NOTE },
    JO: { r: 'no', ech: 0, pact: 'arab', n: ['Not party to the 1951 Refugee Convention; UNHCR operates under a 1998 memorandum of understanding. Arab League / AIMC member.', 'ليست طرفاً في اتفاقية 1951؛ تعمل المفوضية السامية بموجب مذكرة تفاهم لعام 1998. عضو في الجامعة العربية ومجلس وزراء الداخلية العرب.'] },
    LB: { r: 'no', ech: 0, pact: 'arab', n: ['Not party to the 1951 Refugee Convention; UNHCR operates under a 2003 memorandum. Rights groups have documented deportations of refugees. Arab League / AIMC member.', 'ليست طرفاً في اتفاقية 1951؛ تعمل المفوضية بموجب مذكرة لعام 2003. وثّقت منظمات حقوقية ترحيل لاجئين. عضو في الجامعة العربية ومجلس وزراء الداخلية العرب.'] },
    LY: { r: 'no', ech: 0, pact: 'arab', n: ['Not party to the 1951 Refugee Convention and no asylum system. Rival authorities; migrants and refugees are routinely held in detention centres.', 'ليست طرفاً في اتفاقية 1951 ولا يوجد نظام لجوء. سلطات متنازعة؛ ويُحتجز المهاجرون واللاجئون بشكل روتيني في مراكز احتجاز.'] },
    SD: { r: 'yes', ech: 0, pact: 'arab', n: ['Party to the 1951 Refugee Convention, but the war since April 2023 has collapsed state institutions. No functioning protection.', 'طرف في اتفاقية 1951، لكن الحرب منذ أبريل 2023 أدت إلى انهيار مؤسسات الدولة. لا توجد حماية فعّالة.'] },
    YE: { r: 'yes', ech: 0, pact: 'arab', n: ['Party to the 1951 Refugee Convention, but the armed conflict means there is no functioning protection system.', 'طرف في اتفاقية 1951، لكن النزاع المسلح يعني غياب أي نظام حماية فعّال.'] },
    MA: { r: 'yes', ech: 0, pact: 'arab', n: MAGH_NOTE }, TN: { r: 'yes', ech: 0, pact: 'arab', n: MAGH_NOTE }, DZ: { r: 'yes', ech: 0, pact: 'arab', n: MAGH_NOTE },
    TR: { r: 'limited', ech: 1, pact: 'none', n: ['Party to the 1951 Refugee Convention with a geographical limitation: people from outside Europe receive conditional or temporary protection rather than full refugee status. Council of Europe member (ECHR applies). Not an Arab League member.', 'طرف في اتفاقية 1951 مع قيد جغرافي: القادمون من خارج أوروبا يحصلون على حماية مشروطة أو مؤقتة لا على صفة لاجئ كاملة. عضو في مجلس أوروبا (تسري الاتفاقية الأوروبية لحقوق الإنسان). ليست عضواً في الجامعة العربية.'] },
    EL: { r: 'yes', ech: 1, pact: 'eu', n: [EU_NOTE[0] + ' Pushbacks at sea and land borders have been documented by UNHCR and rights groups.', EU_NOTE[1] + ' وثّقت المفوضية ومنظمات حقوقية عمليات إعادة قسرية في البحر وعلى الحدود البرية.'] },
    HU: { r: 'yes', ech: 1, pact: 'eu', n: [EU_NOTE[0] + ' The EU Court of Justice has found Hungary in breach of EU asylum law.', EU_NOTE[1] + ' وقد قضت محكمة العدل الأوروبية بأن المجر انتهكت قانون اللجوء الأوروبي.'] },
    DK: { r: 'yes', ech: 1, pact: 'eu', n: [EU_NOTE[0] + ' Denmark has an opt-out from parts of EU asylum law.', EU_NOTE[1] + ' للدنمارك استثناء من أجزاء من قانون اللجوء الأوروبي.'] },
    IT: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, FR: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, DE: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, NL: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE },
    BE: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, ES: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, SE: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE }, AT: { r: 'yes', ech: 1, pact: 'eu', n: EU_NOTE },
    UK: { r: 'yes', ech: 1, pact: 'none', n: ['Party to the 1951 Refugee Convention and bound by the European Convention on Human Rights; national asylum system (outside the EU). Courts review extradition requests.', 'طرف في اتفاقية 1951 وملزمة بالاتفاقية الأوروبية لحقوق الإنسان؛ نظام لجوء وطني (خارج الاتحاد الأوروبي). تراجع المحاكم طلبات التسليم.'] },
    CH: { r: 'yes', ech: 1, pact: 'none', n: ['Party to the 1951 Refugee Convention and the ECHR; associated with the EU Dublin system. Courts review extradition requests.', 'طرف في اتفاقية 1951 والاتفاقية الأوروبية لحقوق الإنسان؛ مرتبطة بنظام دبلن الأوروبي. تراجع المحاكم طلبات التسليم.'] },
    NO: { r: 'yes', ech: 1, pact: 'none', n: ['Party to the 1951 Refugee Convention and the ECHR; associated with the EU Dublin system. Courts review extradition requests.', 'طرف في اتفاقية 1951 والاتفاقية الأوروبية لحقوق الإنسان؛ مرتبطة بنظام دبلن الأوروبي. تراجع المحاكم طلبات التسليم.'] },
    CA: { r: 'yes', ech: 0, pact: 'none', n: ['Party to the 1951 Refugee Convention; claims are decided by the independent Immigration and Refugee Board. Courts review extradition requests.', 'طرف في اتفاقية 1951؛ تبتّ في الطلبات هيئة الهجرة واللاجئين المستقلة. تراجع المحاكم طلبات التسليم.'] },
    US: { r: 'yes', ech: 0, pact: 'none', n: ['Party to the 1967 Refugee Protocol; asylum through USCIS and immigration courts. Policies change frequently — check current rules.', 'طرف في بروتوكول 1967 الخاص باللاجئين؛ اللجوء عبر دائرة الهجرة ومحاكم الهجرة. تتغير السياسات كثيراً — تحقق من القواعد الحالية.'] }
  };
  function protOf(d) { return d && d.geo && PROT[d.geo] || null; }
  function protBlock(d, dn, isC) {
    var p = isC ? null : protOf(d);
    if (!p) return '<p style="font-size:13px;color:var(--t2);line-height:1.7">' + tx('No protection profile is held for this country. Check whether it is party to the 1951 Refugee Convention and whether it has an extradition treaty with your country of origin.', 'لا يوجد ملف حماية لهذه الدولة. تحقق مما إذا كانت طرفاً في اتفاقية اللاجئين لعام 1951 ومن وجود معاهدة تسليم مع بلد أصلك.') + '</p>';
    var r51 = { yes: tx('Party', 'طرف'), no: tx('Not a party', 'ليست طرفاً'), limited: tx('Party, with geographical limitation', 'طرف مع قيد جغرافي') }[p.r];
    var col = { yes: 'tag-g', no: 'tag-r', limited: 'tag-a' }[p.r];
    var pact = { gcc: tx('GCC + Arab League / AIMC', 'مجلس التعاون الخليجي + الجامعة العربية / AIMC'), arab: tx('Arab League / AIMC', 'الجامعة العربية / AIMC'), eu: tx('European Union', 'الاتحاد الأوروبي'), none: tx('None in the region', 'لا يوجد إقليمياً') }[p.pact];
    var review = (p.ech || p.pact === 'eu' || d.geo === 'CA' || d.geo === 'US')
      ? tx('Independent courts review extradition requests; an Interpol notice can still lead to temporary detention at the border.', 'تراجع محاكم مستقلة طلبات التسليم؛ ومع ذلك قد تؤدي نشرة الإنتربول إلى احتجاز مؤقت عند الحدود.')
      : tx('Limited independent review: Interpol notices and bilateral or regional security requests can lead to arrest and quick handover.', 'مراجعة مستقلة محدودة: قد تؤدي نشرات الإنتربول والطلبات الأمنية الثنائية أو الإقليمية إلى الاعتقال والتسليم السريع.');
    return '<div style="margin-bottom:10px"><span class="tag ' + col + '">' + tx('1951 Refugee Convention: ', 'اتفاقية اللاجئين 1951: ') + r51 + '</span>' +
      (p.ech ? '<span class="tag tag-g">' + tx('European Court of Human Rights', 'المحكمة الأوروبية لحقوق الإنسان') + '</span>' : '') +
      (p.pact === 'gcc' || p.pact === 'arab' ? '<span class="tag tag-r">' + pact + '</span>' : '') + '</div>' +
      '<div class="rgrid"><div class="rcard"><div class="rc-lbl">' + tx('Refugee Convention', 'اتفاقية اللاجئين') + '</div><div class="rc-val">' + r51 + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Regional security / legal bloc', 'التكتل الأمني / القانوني الإقليمي') + '</div><div class="rc-val">' + pact + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Regional human rights court', 'محكمة إقليمية لحقوق الإنسان') + '</div><div class="rc-val">' + (p.ech ? tx('Yes — ECHR', 'نعم — المحكمة الأوروبية') : tx('None', 'لا يوجد')) + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Extradition & Interpol', 'التسليم والإنتربول') + '</div><div class="rc-val" style="font-size:12px">' + review + '</div></div></div>' +
      '<p style="font-size:13px;color:var(--t2);line-height:1.7;margin-top:.5rem">' + esc(p.n[AR ? 1 : 0]) + '</p>' +
      '<p style="font-size:11px;color:var(--t3);margin-top:.4rem">' + tx('Treaty status as of mid-2025 — verify before relying on it. Check separately whether ' + dn + ' has a bilateral extradition treaty with your country of origin.', 'وضع المعاهدات حتى منتصف 2025 — تحقق قبل الاعتماد عليه. وتحقق بشكل منفصل من وجود معاهدة تسليم ثنائية بين ' + dn + ' وبلد أصلك.') + '</p>';
  }
  function egyptBlock(d, isC) {
    if (isC || !d || !d.notes) return '';
    var list = (d.incidents || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
    return sb('ti-flag', tx('Egypt-specific record', 'سجل خاص بمصر'),
      '<div class="rgrid"><div class="rcard"><div class="rc-lbl">' + tx('Cooperation with Egyptian security services', 'التعاون مع الأجهزة الأمنية المصرية') + '</div><div class="rc-val">' + esc(d.coop) + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Extradition treaty with Egypt', 'معاهدة تسليم مع مصر') + '</div><div class="rc-val">' + (d.ext === true ? tx('Yes', 'نعم') : d.ext === false ? tx('No formal treaty', 'لا معاهدة رسمية') : tx('Unknown', 'غير معروف')) + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Response to Egyptian Interpol requests', 'الاستجابة لطلبات الإنتربول المصرية') + '</div><div class="rc-val">' + esc(d.interpol) + '</div></div></div>' +
      '<p style="font-size:13px;color:var(--t2);line-height:1.7;margin-top:.5rem">' + esc(d.notes) + '</p>' + (list ? '<ul class="inc-list">' + list + '</ul>' : '') +
      '<p style="font-size:11px;color:var(--t3);margin-top:.5rem">' + tx('Compiled from public reporting; individual incidents have not all been verified against primary sources. Cases verified by EHRF appear in the "Cases documented by EHRF" section.', 'مُجمَّع من تقارير منشورة؛ لم يُتحقق من جميع الوقائع من مصادرها الأصلية. الحالات التي تحقق منها المنبر تظهر في قسم «حالات وثّقها المنبر».') + '</p>');
  }

  /* ---------- Egypt path: keep original, add calls to action ---------- */
  var origShow = window.showResult;
  function decorateEG() {
    var root = document.getElementById('sc4'); if (!root) return;
    var isC = S.dest && String(S.dest).indexOf('__c__') === 0;
    var d = isC ? CD[OTHER_KEY] : (CD[S.dest] || CD[OTHER_KEY]);
    var risk = finalRisk(d);
    var dn = isC ? String(S.dest).replace('__c__', '') : S.dest;
    var badges = root.querySelector('.lstat-badge'); if (badges) badges.insertAdjacentHTML('beforebegin', natBadge());
    var nw = natWarnings(dn, isC); var firstW = root.querySelector('.w-item');
    if (nw.length) { var html = nw.map(wItem).join(''); if (firstW) firstW.insertAdjacentHTML('beforebegin', html); else { var b = root.querySelector('.sblock'); if (b) b.insertAdjacentHTML('afterend', '<div style="margin-bottom:1rem">' + html + '</div>'); } }
    if (risk === 'critical' || risk === 'high') root.insertAdjacentHTML('afterbegin', ctaBlock(risk));
    root.insertAdjacentHTML('beforeend', ctaBlock('low'));
  }

  /* ---------- regional (non-Egypt) path ---------- */
  function regionalResult() {
    goTo(4);
    var o = cur(), on = oName(o);
    var isC = S.dest && String(S.dest).indexOf('__c__') === 0;
    var dn = isC ? String(S.dest).replace('__c__', '') : S.dest;
    var d = isC ? CD[OTHER_KEY] : (CD[S.dest] || CD[OTHER_KEY]);
    var tier = isC ? 'unknown' : tierOf(S.dest, d);
    var risk = riskOf(d, tier);
    var EV = window.SC_EVIDENCE || { cases: [], global: [], kinds: {} };
    var geo = isC ? '' : (d.geo || '');
    var pairCases = EV.cases.filter(function (c) { return c.o === o.id && c.h === geo; });
    var hostCases = EV.cases.filter(function (c) { return c.h === geo && c.o !== o.id; });
    var evRaised = !isC && evBump(o.id, geo, baseTier(S.dest, d)).raised;
    var pct = Math.min(100, { critical: 90, high: 70, medium: 50, 'low-medium': 35, low: 20, unknown: 50 }[risk]);
    var aimcBoth = !isC && o.arab && isAimcDest(dn);
    var toOrigin = !isC && (dn === o.destEn || dn === o.destAr);

    var W = [];
    function w(c, i, t) { W.push({ c: c, i: i, t: t }); }
    if (toOrigin) w('wd', 'ti-alert-octagon', tx('You are travelling to your country of origin. If you are at risk from your state, this is the highest-risk destination possible. Do not go without protection arrangements and legal advice.', 'أنت تسافر إلى بلد الأصل. إذا كنت معرّضاً للخطر من دولتك فهذه أعلى الوجهات خطورة. لا تذهب دون ترتيبات حماية واستشارة قانونية.'));
    if (S.tEg.indexOf('terrorism') > -1) w('wd', 'ti-alert-octagon', tx('Terrorism or national-security charges can trigger Interpol notices and extradition requests through bilateral and Arab League channels.', 'تهم الإرهاب أو الأمن الوطني قد تُفعّل إشعارات الإنتربول وطلبات التسليم عبر القنوات الثنائية والعربية.'));
    if (S.tEg.indexOf('red_notice') > -1 || S.tOut.indexOf('interpol_active') > -1) w('wd', 'ti-alert-triangle', tx('An Interpol Red Notice or Diffusion means border authorities in any member country may detain you — including at airports during transit.', 'نشرة الإنتربول الحمراء أو التعميم تعني أن سلطات الحدود في أي دولة عضو قد تحتجزك — بما فيها المطارات أثناء العبور.'));
    if (S.tEg.indexOf('brotherhood') > -1) w('wd', 'ti-alert-triangle', tx('A designation as a member of a banned or terrorist organisation can be recognised by allied states. Where both countries are in Arab League security frameworks, cooperation on arrest and handover is more likely.', 'قد تعترف الدول الحليفة بتصنيفك كعضو في منظمة محظورة أو إرهابية. وحيث تكون الدولتان ضمن الأطر الأمنية العربية يزداد احتمال التعاون في الاعتقال والتسليم.'));
    if (S.tEg.indexOf('natsec') > -1) w('wd', 'ti-eye', tx('Security-service pressure indicates active monitoring of your profile and often precedes formal charges. It raises the risk of targeting abroad.', 'ضغوط أجهزة الأمن تعني رصداً فعّالاً لملفك وغالباً ما تسبق الاتهامات الرسمية. وهي ترفع خطر الاستهداف في الخارج.'));
    if (S.tOut.indexOf('prev_detained') > -1) w('wd', 'ti-history', tx('Previous detention abroad at your home state\'s request shows an established pattern of transnational targeting against you.', 'الاحتجاز السابق في الخارج بطلب من دولتك يدل على نمط راسخ من الاستهداف العابر للحدود ضدك.'));
    if (S.tOut.indexOf('family_pressure') > -1) w('wd', 'ti-users', tx('Pressure on family members is a common coercive tactic and signals that you are being actively targeted.', 'الضغط على أفراد العائلة تكتيك إكراه شائع ويدل على أنك مستهدف بشكل فعّال.'));
    if (S.pp === 'expiring') w('wa', 'ti-clock-exclamation', tx('Your passport has less than 6 months validity. Many countries and airlines will refuse entry, and renewal may require contact with your embassy — which may not be safe.', 'جواز سفرك به أقل من 6 أشهر. كثير من الدول وشركات الطيران سترفض دخولك، وقد يتطلب التجديد التواصل مع سفارتك — وقد لا يكون ذلك آمناً.'));
    if (S.pp === 'expired' || S.pp === 'no_pp') w('wd', 'ti-file-x', tx('Travelling without a valid passport risks detention and forced return. If you hold a travel document from another country or a Convention Travel Document, use that instead.', 'السفر بدون جواز ساري ينطوي على خطر الاحتجاز والإعادة القسرية. إذا كانت لديك وثيقة سفر من دولة أخرى أو وثيقة سفر اتفاقية اللاجئين فاستخدمها بدلاً من ذلك.'));
    if (S.visa === 'no_visa') w('wa', 'ti-circle-x', tx('Travelling without a visa may mean entry refusal. Refusal at the border can trigger database checks and detention.', 'السفر بدون تأشيرة قد يعني رفض الدخول. والرفض عند الحدود قد يُفعّل فحص قواعد البيانات والاحتجاز.'));
    if (S.visa === 'refused') w('wd', 'ti-ban', tx('A prior visa refusal may complicate later asylum applications and may be flagged in immigration databases. Consult a lawyer first.', 'رفض التأشيرة سابقاً قد يعقّد طلبات اللجوء لاحقاً وقد يكون مسجلاً في قواعد بيانات الهجرة. استشر محامياً أولاً.'));
    if (S.visa === 'on_arrival') w('wa', 'ti-plane-arrival', tx('With a visa on arrival, your first checkpoint is on arrival — Interpol and immigration database checks happen before entry is granted.', 'مع التأشيرة عند الوصول تكون أول نقطة تحقق عند الوصول — وتُجرى فحوصات الإنتربول وقواعد بيانات الهجرة قبل منحك الدخول.'));
    if (S.visa === 'applied') w('wa', 'ti-clock', tx('Your visa application is pending. Travelling before a decision may cancel it.', 'طلب التأشيرة لا يزال معلقاً. السفر قبل صدور القرار قد يلغيه.'));
    if (S.tOut.indexOf('online_harassment') > -1) w('wa', 'ti-mood-angry', tx('Online harassment campaigns often accompany surveillance operations — your digital footprint and location may be tracked.', 'حملات المضايقة الإلكترونية غالباً ما ترافق عمليات المراقبة — وقد تكون بصمتك الرقمية وموقعك متتبَّعين.'));
    if (S.tOut.indexOf('surveillance') > -1) w('wa', 'ti-device-mobile', tx('If spyware such as Pegasus is suspected, your location and communications may already be known to your home state, wherever you go.', 'إذا اشتُبه في برنامج تجسس مثل بيغاسوس فقد يكون موقعك واتصالاتك معروفة لدولتك أينما ذهبت.'));
    if (S.purp === 'transit') w('wa', 'ti-transfer', tx('Transit passengers face the same Interpol checks as arriving passengers. Avoid high-risk countries even in transit.', 'مسافرو العبور يخضعون لنفس فحوصات الإنتربول مثل القادمين. تجنب الدول عالية الخطورة حتى في العبور.'));
    if (S.nat === 'dual') w('wi', 'ti-world-check', tx('Dual nationality can add consular protection, but many states do not recognise it for their own citizens and may deny second-country consular access.', 'ازدواج الجنسية قد يوفر حماية قنصلية إضافية، لكن كثيراً من الدول لا تعترف به لمواطنيها وقد تمنع وصول قنصلية الدولة الثانية.'));
    if (S.nat === 'stateless') w('wd', 'ti-id-off', tx('Statelessness severely limits your options at borders: entry, onward travel and return can all be refused. Travel only with a recognised travel document and legal advice.', 'انعدام الجنسية يقيّد خياراتك بشدة عند الحدود: قد يُرفض الدخول والعبور والعودة جميعاً. لا تسافر إلا بوثيقة سفر معترف بها وباستشارة قانونية.'));
    if (evRaised) w('wd', 'ti-file-search', tx('Destination risk raised one level: there is at least one documented case since 2021 of ' + dn + ' detaining, returning or targeting someone from ' + on + '. See "Documented cases" below.', 'رُفع مستوى خطر الوجهة درجة واحدة: توجد حالة موثّقة واحدة على الأقل منذ 2021 قامت فيها ' + dn + ' باحتجاز أو إعادة أو استهداف شخص من ' + on + '. راجع «حالات موثّقة» أدناه.'));
    natWarnings(dn, isC).forEach(function (x) { W.push(x); });
    if (S.nat === 'asylum_granted') w('wi', 'ti-shield-check', tx('Your refugee or asylum status gives significant protection. Travel on your Convention Travel Document or residence-country documents — not your national passport — and avoid your home state\'s embassies.', 'صفة اللاجئ أو اللجوء توفر حماية كبيرة. سافر بوثيقة سفر اتفاقية اللاجئين أو وثائق بلد إقامتك — لا بجواز بلدك — وتجنب سفارات دولتك.'));
    if (aimcBoth) w('wa', 'ti-building-community', tx(dn + ' is an Arab League and AIMC member state, like your country of origin. Frameworks for exchanging wanted-persons information and cooperating on handovers may apply.', dn + ' عضو في جامعة الدول العربية ومجلس وزراء الداخلية العرب، مثل بلد أصلك. قد تنطبق أطر تبادل معلومات المطلوبين والتعاون في التسليم.'));
    if ((S.sogi === 'lgbtq' || S.sogi === 'trans') && !isC && typeof IDENTITY_DATA !== 'undefined') {
      var idl = IDENTITY_DATA[dn], key = S.sogi === 'trans' ? 'trans' : 'lgbtq';
      if (idl && idl[key] && (idl[key].status === 'illegal' || idl[key].status === 'illegal_de_facto'))
        w('wd', 'ti-rainbow', tx('Same-sex relations or transgender identity are criminalised in ', 'العلاقات المثلية أو الهوية العابرة جنسياً مُجرَّمة في ') + dn + '.' + (idl[key].penalty ? ' ' + idl[key].penalty + '.' : '') + ' ' + (idl[key].detail || ''));
      else if (idl && idl[key] && ['high_risk', 'legal_grey', 'legal_restricted'].indexOf(idl[key].status) > -1)
        w('wa', 'ti-rainbow', tx('LGBTQ+ people face significant legal risk or harassment in ', 'مجتمع الميم يواجه مخاطر قانونية أو مضايقات في ') + dn + '. ' + (idl[key].detail || ''));
    }
    if (S.ethnic === 'shia' && !isC && typeof IDENTITY_DATA !== 'undefined') {
      var ids = IDENTITY_DATA[dn]; if (ids && ids.shia && ids.shia.status === 'high_risk') w('wd', 'ti-star', tx('Shia Muslims face systematic discrimination and surveillance in ', 'المسلمون الشيعة يواجهون تمييزاً ممنهجاً ومراقبة في ') + dn + '. ' + (ids.shia.detail || ''));
    }

    var R = [];
    if (risk === 'critical') R = tx(['Do not travel to this destination. Seek emergency protection and contact a specialist organisation immediately.', 'Contact Front Line Defenders or Access Now\'s Digital Security Helpline for emergency support.', 'If an Interpol Red Notice is involved, seek a challenge through Fair Trials before any travel.', 'Tell a trusted organisation your location and situation now.'],
      ['لا تسافر إلى هذه الوجهة. اطلب الحماية الطارئة وتواصل فوراً مع منظمة متخصصة.', 'تواصل مع «فرونت لاين ديفندرز» أو خط الأمن الرقمي لدى «أكسس ناو» للحصول على دعم طارئ.', 'إذا كانت هناك نشرة إنتربول حمراء فاطلب الطعن فيها عبر «فير تريالز» قبل أي سفر.', 'أبلغ منظمة موثوقة بموقعك ووضعك الآن.']);
    else if (risk === 'high') R = tx(['Travel only if absolutely necessary, and consult a lawyer in the destination country first.', 'Carry proof of asylum status or any legal protection you hold.', 'Set up a check-in protocol with a support organisation before you leave.'],
      ['لا تسافر إلا للضرورة القصوى، واستشر محامياً في الدولة المقصودة أولاً.', 'احمل ما يثبت صفة اللجوء أو أي حماية قانونية لديك.', 'ضع بروتوكول تواصل دوري مع منظمة دعم قبل المغادرة.']);
    else if (risk === 'medium' || risk === 'low-medium') R = tx(['Take digital precautions: encrypted communications, a clean device, minimal sensitive material.', 'Register with UNHCR or the local asylum authority if you have not already.', 'Set up a check-in protocol with a trusted contact or organisation.'],
      ['اتخذ احتياطات رقمية: اتصالات مشفرة وجهاز نظيف وأقل قدر من المواد الحساسة.', 'سجّل لدى المفوضية السامية لشؤون اللاجئين أو سلطة اللجوء المحلية إن لم تكن قد فعلت.', 'ضع بروتوكول تواصل دوري مع شخص أو منظمة موثوقة.']);
    else R = tx(['Keep good digital security hygiene: encrypted communications, strong authentication, clean devices.', 'Keep proof of your legal status accessible in case of unexpected border issues.', 'Remember: surveillance does not stop at borders.'],
      ['حافظ على النظافة الأمنية الرقمية: اتصالات مشفرة ومصادقة قوية وأجهزة نظيفة.', 'احتفظ بما يثبت وضعك القانوني في متناول اليد تحسباً لمشكلات حدودية غير متوقعة.', 'تذكّر: المراقبة لا تتوقف عند الحدود.']);

    var tags = '';
    if (!isC) {
      tags += '<span class="tag ' + (isAimcDest(dn) ? 'tag-r' : 'tag-gr') + '">' + (isAimcDest(dn) ? 'AIMC / ' + tx('Arab League', 'الجامعة العربية') : tx('Not AIMC', 'خارج AIMC')) + '</span>';
      if (/none|لا يوجد|collapsed|منهار/i.test(neutralAsylum(d.asylum))) tags += '<span class="tag tag-r">' + tx('No asylum system', 'لا نظام لجوء') + '</span>';
      else if (/strong|قوي/i.test(neutralAsylum(d.asylum))) tags += '<span class="tag tag-g">' + tx('Strong asylum', 'لجوء قوي') + '</span>';
      else tags += '<span class="tag tag-a">' + tx('Limited asylum', 'لجوء محدود') + '</span>';
    }
    var interpolText = isC ? tx('Unknown', 'غير معروف') : isAimcDest(dn) ? tx('Limited independent review of notices is likely', 'يُرجَّح محدودية المراجعة المستقلة للنشرات') : (d.eu || d.risk === 'low' || d.risk === 'low-medium') ? tx('Judicial review of notices (EU / rule-of-law standards)', 'مراجعة قضائية للنشرات (معايير الاتحاد الأوروبي / سيادة القانون)') : tx('Varies — verify locally', 'يتفاوت — تحقق محلياً');

    var profileHTML = '<div style="margin-bottom:10px">' + tags + '</div><div class="rgrid">' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Arab League / AIMC (destination)', 'الجامعة العربية / AIMC (الوجهة)') + '</div><div class="rc-val">' + (isC ? tx('Unknown', 'غير معروف') : isAimcDest(dn) ? tx('Member', 'عضو') : tx('Not a member', 'ليست عضواً')) + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Asylum / protection', 'اللجوء / الحماية') + '</div><div class="rc-val">' + esc(neutralAsylum(d.asylum)) + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Interpol notice review', 'مراجعة نشرات الإنتربول') + '</div><div class="rc-val">' + interpolText + '</div></div>' +
      '<div class="rcard"><div class="rc-lbl">' + tx('Bilateral extradition treaty', 'معاهدة تسليم ثنائية') + '</div><div class="rc-val">' + tx('Check the treaty between ' + on + ' and ' + dn + ' — not covered here', 'تحقق من المعاهدة بين ' + on + ' و' + dn + ' — لا تغطيها هذه الأداة') + '</div></div></div>' +
      '<p style="font-size:13px;color:var(--t2);line-height:1.7;margin-top:.5rem">' + (pairCases.length ? tx('This assessment combines structural factors with ' + pairCases.length + ' documented case(s) involving ' + on + ' in ' + dn + ' (see below).', 'يجمع هذا التقييم بين العوامل البنيوية و' + pairCases.length + ' حالة موثّقة تخص ' + on + ' في ' + dn + ' (انظر أدناه).') : tx('No documented case involving ' + on + ' in ' + dn + ' is in our evidence file yet, so this rests mainly on structural factors.', 'لا توجد بعد في ملف الأدلة لدينا حالة موثّقة تخص ' + on + ' في ' + dn + '، لذا يعتمد التقييم أساساً على العوامل البنيوية.')) + '</p>';

    var aimcHTML = '<div style="padding:10px 12px;border-radius:var(--r);background:#fef9e7;border-' + (AR ? 'right' : 'left') + ':3px solid #d4ac0d;font-size:12px;color:#7d6608;line-height:1.7">' +
      tx('The Arab Interior Ministers\' Council (headquartered in Tunis) brings together Arab League interior ministries. Related instruments include the Riyadh Arab Agreement for Judicial Cooperation (1983) and the Arab Convention for the Suppression of Terrorism (1998), which provide for exchanging information and, in some cases, handing over wanted persons. Obligations depend on each state\'s ratification and reservations — verify with a lawyer.',
        'يضم مجلس وزراء الداخلية العرب (مقره تونس) وزارات الداخلية في دول الجامعة العربية. ومن الصكوك ذات الصلة اتفاقية الرياض العربية للتعاون القضائي (1983) والاتفاقية العربية لمكافحة الإرهاب (1998)، وهما تنصان على تبادل المعلومات وفي بعض الحالات تسليم المطلوبين. وتتوقف الالتزامات على تصديق كل دولة وتحفظاتها — تحقق مع محامٍ.') +
      (EV.aimc ? ' ' + esc(EV.aimc.t[AR ? 'ar' : 'en']) + ' ' + srcLinks(EV.aimc.s) : '') +
      (o.verify ? ' ' + tx('Note: ' + on + '\'s participation in Arab League bodies was suspended in 2011 and restored in 2023 — check its current status in AIMC frameworks.', 'ملاحظة: عُلّقت مشاركة ' + on + ' في هيئات الجامعة العربية عام 2011 وأُعيدت عام 2023 — تحقق من وضعها الحالي في أطر AIMC.') : '') + '</div>';

    var transitHTML = '';
    if (S.transit && S.transit.length) {
      transitHTML = sb('ti-transfer', tx('Transit stop assessments', 'تقييم محطات العبور'), S.transit.map(function (t, i) {
        var td = CD[t] || null, tt = td ? tierOf(t, td) : 'unknown';
        var danger = tt === 'critical' || tt === 'high';
        var interpol = S.tEg.indexOf('red_notice') > -1 || S.tOut.indexOf('interpol_active') > -1;
        return '<div class="transit-step"><div class="transit-node" style="background:' + RC[tt] + '">' + (i + 1) + '</div><div style="flex:1"><div style="font-size:13px;font-weight:700;margin-bottom:3px">' + (td ? td.flag : '🌍') + ' ' + esc(t) + ' — <span style="color:' + RC[tt] + '">' + RL[tt] + '</span></div>' +
          (danger ? '<div style="font-size:12px;color:' + (interpol ? '#7b241c' : '#7d6608') + ';background:' + (interpol ? '#fdf2f1' : '#fef9e7') + ';padding:5px 8px;border-radius:4px;margin-top:5px">' + (interpol ? tx('Active Interpol notice — you may be detained at this transit point. Consider rerouting.', 'نشرة إنتربول فعّالة — قد تُحتجز عند هذه المحطة. فكّر في تغيير مسارك.') : tx('Caution: security and Interpol database checks apply even in transit.', 'تحذير: فحوصات الأمن وقواعد بيانات الإنتربول تُطبَّق حتى أثناء العبور.')) + '</div>' : '') + '</div></div>';
      }).join(''));
    }

    function srcLinks(arr) { return (arr || []).map(function (x) { return '<a href="' + esc(x[1]) + '" target="_blank" rel="noopener" style="color:var(--ehrf-red-dark);font-weight:600;white-space:nowrap">' + esc(x[0]) + ' ↗</a>'; }).join(' · '); }
    function caseItem(c, showOrigin) {
      var k = (EV.kinds[c.k] || [c.k, c.k])[AR ? 1 : 0];
      var oo = showOrigin ? byId(c.o) : null;
      return '<div class="news-item"><div class="news-dot"></div><div style="flex:1"><div style="font-size:11px;font-weight:700;color:var(--t3);margin-bottom:2px">' + esc(c.d) + ' · ' + esc(k) + (oo ? ' · ' + oo.flag + ' ' + esc(oName(oo)) : '') + '</div><div style="font-size:13px;line-height:1.6;margin-bottom:4px">' + esc(c.t[AR ? 'ar' : 'en']) + '</div><div style="font-size:11px;color:var(--t3)">' + tx('Sources: ', 'المصادر: ') + srcLinks(c.s) + '</div></div></div>';
    }
    var evHTML = '';
    if (!isC) {
      evHTML += '<div style="font-size:12px;font-weight:700;margin:2px 0 6px">' + tx('Cases involving people from ' + on + ' in ' + dn, 'حالات تخص أشخاصاً من ' + on + ' في ' + dn) + '</div>';
      evHTML += pairCases.length ? pairCases.map(function (c) { return caseItem(c, false); }).join('') : '<p style="font-size:13px;color:var(--t2);line-height:1.7">' + tx('None in our evidence file yet. This does not mean the risk is absent — many cases are never reported.', 'لا توجد بعد في ملف الأدلة. وهذا لا يعني غياب الخطر — فكثير من الحالات لا يُبلَّغ عنها.') + '</p>';
      if (hostCases.length) evHTML += '<div style="font-size:12px;font-weight:700;margin:12px 0 6px">' + tx('What ' + dn + ' has done to dissidents from other countries', 'ما فعلته ' + dn + ' مع معارضين من دول أخرى') + '</div>' + hostCases.map(function (c) { return caseItem(c, true); }).join('');
    }
    evHTML += '<div style="font-size:12px;font-weight:700;margin:12px 0 6px">' + tx('Regional and global findings', 'نتائج إقليمية وعالمية') + '</div>' + EV.global.map(function (g) { return '<div class="news-item"><div class="news-dot"></div><div style="flex:1"><div style="font-size:13px;line-height:1.6;margin-bottom:4px">' + esc(g.t[AR ? 'ar' : 'en']) + '</div><div style="font-size:11px;color:var(--t3)">' + srcLinks(g.s) + '</div></div></div>'; }).join('');
    evHTML += '<p style="font-size:11px;color:var(--t3);margin-top:8px;line-height:1.6">' + tx('Evidence file last updated ' + EV.updated + '. Cases are drawn from Human Rights Watch, Amnesty International, MENA Rights Group, Freedom House and major news outlets.', 'آخر تحديث لملف الأدلة ' + EV.updated + '. الحالات مأخوذة من هيومن رايتس ووتش ومنظمة العفو الدولية ومجموعة منّا لحقوق الإنسان وفريدم هاوس ووسائل إعلام رئيسية.') + '</p>';
    var inc = (CFG.incidents || {})[o.id + '|' + (d.geo || '')];
    var incHTML = inc && inc.length
      ? inc.map(function (n) { return '<div class="news-item"><div class="news-dot"></div><div style="flex:1"><div style="font-size:13px;font-weight:500;line-height:1.5;margin-bottom:3px">' + esc(n.t[AR ? 'ar' : 'en'] || n.t.en) + '</div><div style="font-size:11px;color:var(--t3)">' + esc(n.s) + ' · ' + esc(n.d) + ' <a href="' + esc(n.u) + '" target="_blank" rel="noopener" style="color:var(--ehrf-red-dark);font-weight:600">' + tx('Source', 'المصدر') + ' ↗</a></div></div></div>'; }).join('')
      : '<p style="font-size:13px;color:var(--t2);line-height:1.7">' + tx('No verified incidents for this origin and destination have been added yet. This does not mean the risk is absent. See Freedom House\'s transnational repression data, or report an incident to help build the record.', 'لم تُضَف بعد وقائع موثّقة لهذا الزوج من بلد الأصل والوجهة. وهذا لا يعني غياب الخطر. راجع بيانات «فريدم هاوس» عن القمع العابر للحدود، أو أبلِغ عن واقعة للمساهمة في بناء السجل.') +
      ' <a href="https://freedomhouse.org/report/transnational-repression" target="_blank" rel="noopener" style="color:var(--ehrf-red-dark);font-weight:600">Freedom House ↗</a></p>';

    var estatId = 'estat-container';
    var estatHTML = sb('ti-database', (d.eu && d.geo) ? tx('Eurostat live data — asylum decisions for ' + on + ' nationals in ' + dn, 'بيانات Eurostat المباشرة — قرارات اللجوء لمواطني ' + on + ' في ' + dn) : tx('Eurostat — EU-wide asylum approval rates for ' + on + ' nationals', 'Eurostat — معدلات قبول اللجوء في الاتحاد الأوروبي لمواطني ' + on),
      ((d.eu && d.geo) ? '' : '<p style="font-size:13px;color:var(--t2);margin-bottom:.75rem;line-height:1.6">' + tx('This destination is outside the EU. For reference, approval rates across EU member states — relevant if you consider onward movement to Europe.', 'هذه الوجهة خارج الاتحاد الأوروبي. للمقارنة، معدلات القبول في دول الاتحاد الأوروبي — مفيدة إذا كنت تفكر في التوجه إلى أوروبا لاحقاً.') + '</p>') + '<div id="' + estatId + '"></div>');

    var badges = '';
    function badge(bg, col, icon, text) { return '<span class="lstat-badge" style="background:' + bg + ';color:' + col + '"><i class="ti ' + icon + '" style="font-size:13px"></i>' + esc(text) + '</span>'; }
    badges += natBadge();
    if (S.nat) badges += badge('var(--bg2)', 'var(--t1)', 'ti-user', LBL.nat[S.nat] || S.nat);
    if (S.pp) badges += badge(S.pp === 'valid' ? '#eafaf1' : S.pp === 'expiring' ? '#fef9e7' : '#fdf2f1', S.pp === 'valid' ? '#1a5e34' : S.pp === 'expiring' ? '#7d6608' : '#7b241c', 'ti-passport', LBL.pp[S.pp] || S.pp);
    if (S.visa) badges += badge(S.visa === 'yes' || S.visa === 'visa_free' ? '#eafaf1' : S.visa === 'refused' ? '#fdf2f1' : '#fef9e7', S.visa === 'yes' || S.visa === 'visa_free' ? '#1a5e34' : S.visa === 'refused' ? '#7b241c' : '#7d6608', 'ti-ticket', LBL.visa[S.visa] || S.visa);

    var arrow = AR ? '←' : '→';
    var html = '' +
      ((risk === 'critical' || risk === 'high') ? ctaBlock(risk) : '') +
      '<div class="res-hdr"><div><div class="res-title">' + o.flag + ' ' + esc(on) + ' ' + arrow + ' ' + (isC ? '🌍' : d.flag) + ' ' + esc(dn) + '</div><div class="res-sub">' + esc(LBL.prof[S.prof] || S.prof || '') + ' &nbsp;·&nbsp; ' + esc(LBL.purp[S.purp] || S.purp || '') + '</div></div>' +
      '<span class="risk-pill" style="background:' + RBG[risk] + ';color:' + RC[risk] + '"><i class="ti ti-shield" style="font-size:14px"></i>' + RL[risk] + '</span></div>' +
      '<div class="risk-meter"><div class="mbar" style="height:12px"><div class="mfill" style="width:' + pct + '%;background:' + RC[risk] + '"></div></div></div>' +
      '<div class="sblock"><div class="sblock-title"><i class="ti ti-id-badge" style="font-size:16px;color:#888"></i>' + tx('Your legal & travel document status', 'وضعك القانوني ووثائق سفرك') + '</div><div style="display:flex;flex-wrap:wrap;gap:8px">' + badges + '</div></div>' +
      (W.length ? '<div style="margin-bottom:1rem">' + W.map(function (x) { return '<div class="w-item ' + x.c + '"><i class="ti ' + x.i + '" style="font-size:16px;flex-shrink:0;margin-top:1px"></i><span>' + x.t + '</span></div>'; }).join('') + '</div>' : '') +
      sb('ti-world', tx('Protection profile — ', 'ملف الحماية — ') + esc(dn), protBlock(d, dn, isC)) +
      (isEG() ? egyptBlock(d, isC) : '') +
      sb('ti-building-community', tx('Arab security cooperation framework', 'الإطار العربي للتعاون الأمني'), aimcHTML) +
      estatHTML + transitHTML +
      ((typeof buildIdentityResultSection === 'function') ? buildIdentityResultSection(S.dest) : '') +
      sb('ti-file-search', tx('Documented cases & evidence', 'حالات موثّقة وأدلة'), evHTML) +
      ((inc && inc.length) ? sb('ti-news', tx('EHRF-verified incidents — ' + on + ' → ' + dn, 'وقائع تحقق منها المنبر — ' + on + ' ← ' + dn), incHTML) : '') +
      sb('ti-list-check', tx('Recommendations', 'التوصيات'), R.map(function (r, i) { return '<div class="rec-item"><div class="rec-num">' + (i + 1) + '</div><div class="rec-txt">' + esc(r) + '</div></div>'; }).join('')) +
      sb('ti-address-book', tx('Organisations that can help', 'منظمات يمكنها المساعدة'), partnerGrid()) +
      ctaBlock('low') +
      '<div class="disc"><strong>' + tx('Important:', 'تنبيه مهم:') + '</strong> ' + tx('This tool does not constitute legal advice. The assessment combines treaty and structural factors that apply to everyone with, where available, country-specific records. Always verify with a qualified lawyer and a specialist organisation before any travel decision.', 'هذه الأداة لا تُعدّ استشارة قانونية. يجمع التقييم بين عوامل بنيوية ومعاهداتية تنطبق على الجميع، وسجلات خاصة ببلد الأصل حيثما توفرت. تحقق دائماً مع محامٍ مؤهل ومنظمة متخصصة قبل أي قرار سفر.') + '</div>' +
      '<div class="btn-row" style="margin-top:1rem"><button class="btn-g" onclick="resetAll()"><i class="ti ti-refresh" style="font-size:13px"></i> ' + tx('New assessment', 'تقييم جديد') + '</button>' +
      '<button class="pdf-btn" onclick="exportPDF()"><i class="ti ti-file-download" style="font-size:15px"></i> ' + tx('Save as PDF', 'حفظ كـ PDF') + '</button></div>';

    document.getElementById('sc4').innerHTML = html;

    var estatEl = document.getElementById(estatId);
    if (estatEl) {
      var mo = new MutationObserver(function () {
        if (estatEl.querySelector('.estat-loading')) return;
        textNodes(estatEl).forEach(function (n) { n.data = adapt(n.data); });
        mo.disconnect();
      });
      mo.observe(estatEl, { childList: true, subtree: true });
      loadEurostat(estatEl, d.eu && d.geo ? d.geo : null);
    }
  }

  window.showResult = function () {
    regionalResult();
  };

  /* ---------- origin selector ---------- */
  function injectSelector() {
    var sc0 = document.getElementById('sc0'); if (!sc0) return;
    var first = sc0.querySelector('.slbl'); if (!first) return;
    var st = document.createElement('style');
    st.textContent = '.sc-origin{margin:0 0 1.25rem;padding:12px 14px;border:1px solid var(--bd2);border-radius:12px;background:var(--bg2)}' +
      '.sc-origin label{display:block;font-size:12px;font-weight:700;color:var(--t2);margin-bottom:6px}' +
      '.sc-origin select{width:100%;padding:9px 11px;border:1px solid var(--bd2);border-radius:8px;font-size:14px;font-family:inherit;background:var(--bg);color:var(--t1)}' +
      '.sc-origin .h{font-size:11px;color:var(--t3);line-height:1.6;margin-top:7px}';
    document.head.appendChild(st);
    var box = document.createElement('div'); box.id = 'sc-origin'; box.className = 'sc-origin';
    box.innerHTML = '<label for="sc-origin-sel">' + tx('Your country of origin', 'بلد أصلك') + '</label>' +
      '<select id="sc-origin-sel"><option value="" disabled selected>' + tx('— Choose your country of origin —', '— اختر بلد أصلك —') + '</option>' + ORIGINS.map(function (x) { return '<option value="' + x.id + '">' + x.flag + ' ' + (x.id === 'OTHER' ? tx('Other country (not listed)', 'دولة أخرى (غير مدرجة)') : oName(x)) + '</option>'; }).join('') + '</select>' +
      '<div class="h" id="sc-origin-hint"></div>';
    first.insertAdjacentElement('afterend', box);
    document.getElementById('sc-origin-sel').addEventListener('change', function () { S.origin = this.value || null; applyOrigin(); });
    updateHint();
  }
  function updateHint() {
    var h = document.getElementById('sc-origin-hint'); if (!h) return;
    h.textContent = !S.origin ? tx('Choose the country whose authorities you may face pressure from (usually your nationality). The questions and results adapt to it.', 'اختر الدولة التي قد تتعرض لضغوط من سلطاتها (عادةً جنسيتك). تتكيّف الأسئلة والنتائج معها.')
      : isEG()
      ? tx('Egypt has the most detailed data: documented incidents, cooperation by country and Egypt-specific laws.', 'مصر لديها أكثر البيانات تفصيلاً: وقائع موثّقة وتعاون كل دولة وقوانين خاصة بمصر.')
      : tx('For countries other than Egypt, the assessment uses structural factors (Arab League / AIMC frameworks, asylum protection, judicial review of Interpol notices, identity-based laws). Verified incidents appear when partners add them.', 'في غير مصر يعتمد التقييم على عوامل بنيوية (أطر الجامعة العربية ومجلس وزراء الداخلية العرب، حماية اللجوء، المراجعة القضائية لنشرات الإنتربول، القوانين المرتبطة بالهوية). وتظهر الوقائع الموثّقة عندما يضيفها الشركاء.');
  }
  function applyOrigin() {
    applyThreats(); adaptDom(); updateHint();
    if (!S.nat1 || S.nat1 === S._prevOrigin) S.nat1 = S.origin; S._prevOrigin = S.origin; fillNatSelects();
    var cp = document.getElementById('cpreview'); if (cp) cp.style.display = 'none';
    buildGrid(curF, '');
  }

  var origGoToR = window.goTo;
  window.goTo = function (step) {
    if (step >= 1 && !S.origin) {
      var box = document.getElementById('sc-origin');
      if (box) { box.style.outline = '2px solid var(--ehrf-red)'; box.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { box.style.outline = ''; }, 1800); }
      if (typeof window.SC_showPanelOf === 'function') window.SC_showPanelOf(box);
      return;
    }
    return origGoToR.apply(this, arguments);
  };
  var origReset = window.resetAll;
  window.resetAll = function () { origReset(); applyThreats(); S.nat1 = S.origin; S.nat2 = null; fillNatSelects(); };

  window.SC_tierOf = function (name) { var d = CD[name]; return d ? tierOf(name, d) : 'unknown'; };
  injectSelector();
  S._prevOrigin = S.origin; applyThreats(); adaptDom(); updateHint(); fillNatSelects();
  buildGrid(curF, '');
})();
