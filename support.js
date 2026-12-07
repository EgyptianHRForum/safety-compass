/* Safety Compass — urgent help, incident reporting, quick exit.
   Nothing here is sent to any server. A report is composed on the person's own
   device and they choose how to send it (Signal / WhatsApp / email / copy / file). */
(function () {
  'use strict';
  var CFG = window.SC_CONFIG || {};
  var HL = CFG.hotline || {};
  var AR = /^ar/i.test(document.documentElement.lang || '');
  var DIR = AR ? 'rtl' : 'ltr';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var STR = {
    en: {
      fab: 'Urgent help', qx: 'Quick exit', qxTip: 'Leave this page immediately (or press Esc twice)',
      title: 'Urgent help & reporting',
      tabHelp: 'Get help now', tabSteps: 'If stopped or detained', tabReport: 'Report an incident',
      helpIntro: 'If you are in immediate danger, contact someone you trust and one of the channels below now. Use Signal where you can.',
      unconfigured: 'EHRF contact channels have not been set up yet in this test version. Please use the partner organisations below.',
      ehrfHead: 'Contact EHRF', partnerHead: 'Partner organisations',
      signal: 'Signal', whatsapp: 'WhatsApp', email: 'Email', phone: 'Phone', pgp: 'Public PGP key',
      tipsHead: 'Contacting us safely',
      tips: [
        'Signal with disappearing messages is the safest option. WhatsApp and email expose more metadata.',
        'If you think your phone may be compromised, contact us from a different, trusted device.',
        'Tell us if it is not safe to call or reply, and how we can reach you instead.'
      ],
      stepsHead: 'If you are stopped, questioned or detained at a border',
      steps: [
        'Stay calm and polite. Ask the reason for the stop or detention, and ask for it in writing.',
        'Ask to contact a lawyer and your emergency contact. If the authorities of the country you left could harm you, do not ask for your own embassy or consulate to be informed.',
        'If you fear being returned to a country where you could be persecuted or tortured, say so clearly and ask to claim asylum or protection. This is a legal safeguard (non-refoulement).',
        'Do not sign documents you cannot read or understand. Ask for an interpreter.',
        'Your devices: the rules on unlocking or searching phones differ by country and situation. Agree in advance with a lawyer or support organisation what you will do, and travel with as little sensitive data as possible.',
        'Agree a check-in time with your emergency contact before you travel. If you miss it, they should alert your support organisation straight away.'
      ],
      stepsNote: 'General safety information, not legal advice.',
      repHead: 'Report an incident',
      repIntro: 'Tell us what happened. Nothing is sent from this page automatically — you choose how to send it. You can leave any field blank.',
      fType: 'What happened? (select all that apply)',
      types: [
        'Detained or questioned abroad', 'Deportation or forced return (or a threat of it)',
        'Entry refused / border interrogation', 'Surveillance, spyware or hacking',
        'Online harassment or threats', 'Pressure on family members',
        'Physical threat or attack', 'Passport or consular documents denied or cancelled', 'Other'
      ],
      fCountry: 'Country where it happened', fWhen: 'When (approximate date)',
      fOngoing: 'Is the danger ongoing or urgent?', yes: 'Yes', no: 'No', unsure: 'Not sure',
      fWhat: 'What happened', fWhatPh: 'Describe what happened, who was involved, and anything that could help us verify it.',
      fRole: 'Your role (optional)', fContact: 'How can we reach you safely? (optional)',
      fContactHint: 'Only give a channel you control and consider safe.',
      fConsent: 'EHRF may use this information in anonymised form in its documentation and advocacy.',
      fSummary: 'Attach my assessment summary (origin, route, document status, selected threats). Identity answers are never attached.',
      sendHead: 'Choose how to send it',
      bSignal: 'Copy & open Signal', bWa: 'Send via WhatsApp', bMail: 'Send via email',
      bCopy: 'Copy report', bFile: 'Download as text file',
      safetyNote: 'After sending, clear your clipboard and delete any downloaded file. Nothing is stored by this page.',
      copied: 'Report copied to clipboard', longMsg: 'Report copied — paste it into the message',
      reportHeader: 'EHRF — incident report (composed on the reporter\'s own device)',
      lComposed: 'Date composed', lTypes: 'Incident type(s)', lCountry: 'Country', lWhen: 'When',
      lOngoing: 'Ongoing / urgent danger', lRole: 'Reporter role', lContact: 'Safe contact',
      lConsent: 'Consent to anonymised use', lDesc: 'Description', lSummary: 'Assessment summary (attached by reporter)',
      consentYes: 'Yes', consentNo: 'No', none: '—', close: 'Close', mailSubject: 'Incident report'
    },
    ar: {
      fab: 'مساعدة عاجلة', qx: 'خروج سريع', qxTip: 'غادر هذه الصفحة فوراً (أو اضغط Esc مرتين)',
      title: 'مساعدة عاجلة وإبلاغ',
      tabHelp: 'احصل على مساعدة الآن', tabSteps: 'إذا أُوقفت أو احتُجزت', tabReport: 'أبلِغ عن واقعة',
      helpIntro: 'إذا كنت في خطر مباشر، تواصل الآن مع شخص تثق به ومع إحدى القنوات أدناه. استخدم «سيجنال» إن أمكن.',
      unconfigured: 'لم تُهيّأ قنوات تواصل المنبر بعد في هذه النسخة التجريبية. يُرجى استخدام المنظمات الشريكة أدناه.',
      ehrfHead: 'تواصل مع المنبر', partnerHead: 'منظمات شريكة',
      signal: 'سيجنال', whatsapp: 'واتساب', email: 'البريد الإلكتروني', phone: 'الهاتف', pgp: 'مفتاح PGP العام',
      tipsHead: 'التواصل معنا بأمان',
      tips: [
        'سيجنال مع الرسائل ذاتية الاختفاء هو الخيار الأكثر أماناً. واتساب والبريد الإلكتروني يكشفان بيانات وصفية أكثر.',
        'إذا اشتبهت في اختراق هاتفك، تواصل معنا من جهاز آخر موثوق.',
        'أخبرنا إن لم يكن الاتصال أو الرد آمناً، وكيف يمكننا الوصول إليك بدلاً من ذلك.'
      ],
      stepsHead: 'إذا أُوقفت أو استُجوبت أو احتُجزت عند الحدود',
      steps: [
        'حافظ على هدوئك وأدبك. اسأل عن سبب التوقيف أو الاحتجاز، واطلب أن يكون كتابةً.',
        'اطلب الاتصال بمحامٍ وبجهة الطوارئ الخاصة بك. إذا كانت سلطات البلد الذي غادرته قد تؤذيك، فلا تطلب إبلاغ سفارتك أو قنصليتك.',
        'إذا كنت تخشى الإعادة إلى بلد قد تتعرض فيه للاضطهاد أو التعذيب، فقل ذلك بوضوح واطلب اللجوء أو الحماية. هذه ضمانة قانونية (عدم الإعادة القسرية).',
        'لا توقّع على وثائق لا تستطيع قراءتها أو فهمها. اطلب مترجماً.',
        'أجهزتك: قواعد فتح الهواتف وتفتيشها تختلف حسب البلد والموقف. اتفق مسبقاً مع محامٍ أو منظمة دعم على ما ستفعله، وسافر بأقل قدر ممكن من البيانات الحساسة.',
        'اتفق مع جهة الطوارئ على موعد للتواصل قبل السفر. إذا فاتك الموعد، فعليها إبلاغ منظمة الدعم فوراً.'
      ],
      stepsNote: 'معلومات سلامة عامة وليست استشارة قانونية.',
      repHead: 'أبلِغ عن واقعة',
      repIntro: 'أخبرنا بما حدث. لا يُرسَل شيء تلقائياً من هذه الصفحة — أنت تختار طريقة الإرسال. يمكنك ترك أي حقل فارغاً.',
      fType: 'ماذا حدث؟ (اختر كل ما ينطبق)',
      types: [
        'احتجاز أو استجواب في الخارج', 'ترحيل أو إعادة قسرية (أو تهديد بها)',
        'منع من الدخول / استجواب عند الحدود', 'مراقبة أو برامج تجسس أو اختراق',
        'مضايقات أو تهديدات عبر الإنترنت', 'ضغوط على أفراد العائلة',
        'تهديد أو اعتداء جسدي', 'رفض أو إلغاء جواز السفر أو الوثائق القنصلية', 'أخرى'
      ],
      fCountry: 'الدولة التي وقعت فيها الواقعة', fWhen: 'متى (تاريخ تقريبي)',
      fOngoing: 'هل الخطر مستمر أو عاجل؟', yes: 'نعم', no: 'لا', unsure: 'لست متأكداً',
      fWhat: 'ماذا حدث', fWhatPh: 'صِف ما حدث ومن تورّط فيه وأي معلومات تساعدنا في التحقق.',
      fRole: 'صفتك (اختياري)', fContact: 'كيف يمكننا الوصول إليك بأمان؟ (اختياري)',
      fContactHint: 'قدّم فقط قناة تتحكم بها وتعدّها آمنة.',
      fConsent: 'يجوز للمنبر استخدام هذه المعلومات بصيغة مجهولة الهوية في التوثيق والمناصرة.',
      fSummary: 'أرفق ملخص تقييمي (بلد الأصل، المسار، وضع الوثائق، التهديدات المحددة). إجابات الهوية لا تُرفق أبداً.',
      sendHead: 'اختر طريقة الإرسال',
      bSignal: 'انسخ وافتح سيجنال', bWa: 'إرسال عبر واتساب', bMail: 'إرسال عبر البريد',
      bCopy: 'نسخ البلاغ', bFile: 'تنزيل كملف نصي',
      safetyNote: 'بعد الإرسال، امسح الحافظة واحذف أي ملف نزّلته. هذه الصفحة لا تخزّن شيئاً.',
      copied: 'تم نسخ البلاغ إلى الحافظة', longMsg: 'تم نسخ البلاغ — الصقه في الرسالة',
      reportHeader: 'المنبر المصري لحقوق الإنسان — بلاغ عن واقعة (أُعدّ على جهاز المُبلِّغ نفسه)',
      lComposed: 'تاريخ الإعداد', lTypes: 'نوع الواقعة', lCountry: 'الدولة', lWhen: 'التوقيت',
      lOngoing: 'خطر مستمر / عاجل', lRole: 'صفة المُبلِّغ', lContact: 'وسيلة تواصل آمنة',
      lConsent: 'الموافقة على الاستخدام مجهول الهوية', lDesc: 'الوصف', lSummary: 'ملخص التقييم (أرفقه المُبلِّغ)',
      consentYes: 'نعم', consentNo: 'لا', none: '—', close: 'إغلاق', mailSubject: 'بلاغ عن واقعة'
    }
  };
  var T = STR[AR ? 'ar' : 'en'];

  function css() {
    var s = document.createElement('style');
    s.id = 'sc-support-css';
    s.textContent =
      '.sc-fab{position:fixed;inset-inline-end:16px;bottom:16px;z-index:9990;background:#c0392b;color:#fff;border:none;border-radius:28px;padding:12px 18px;font:700 14px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.28)}' +
      '.sc-fab:hover{background:#922b21}' +
      '.sc-qx{position:fixed;inset-inline-start:12px;top:12px;z-index:9991;background:rgba(26,42,58,.92);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:20px;padding:7px 13px;font:600 12px/1 inherit;font-family:inherit;cursor:pointer}' +
      '.sc-ov{position:fixed;inset:0;z-index:9995;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:12px}' +
      '.sc-ov.open{display:flex}' +
      '.sc-card{background:#fff;color:#1a1a18;width:100%;max-width:580px;max-height:92vh;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;font-family:inherit}' +
      '.sc-hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#1a2a3a;color:#fff}' +
      '.sc-hd b{font-size:15px}' +
      '.sc-x{background:none;border:none;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px}' +
      '.sc-tabs{display:flex;border-bottom:1px solid rgba(0,0,0,.1);background:#f7f6f4}' +
      '.sc-tab{flex:1;padding:11px 6px;border:none;background:none;font:600 12px/1.3 inherit;font-family:inherit;color:#5f5e5a;cursor:pointer;border-bottom:3px solid transparent}' +
      '.sc-tab.on{color:#c0392b;border-bottom-color:#c0392b;background:#fff}' +
      '.sc-body{padding:16px;overflow:auto}' +
      '.sc-pane{display:none}.sc-pane.on{display:block}' +
      '.sc-warn{padding:10px 12px;border-radius:8px;background:#fef9e7;border-inline-start:3px solid #d4ac0d;color:#7d6608;font-size:13px;line-height:1.6;margin-bottom:12px}' +
      '.sc-intro{font-size:13px;color:#5f5e5a;line-height:1.7;margin-bottom:12px}' +
      '.sc-h{font-size:13px;font-weight:700;margin:14px 0 8px}' +
      '.sc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid rgba(0,0,0,.1);border-radius:10px;margin-bottom:8px;background:#fff}' +
      '.sc-row a{color:#922b21;font-weight:700;font-size:13px;text-decoration:none;word-break:break-all}' +
      '.sc-row .n{font-size:13px;font-weight:700}.sc-row .d{font-size:12px;color:#5f5e5a;line-height:1.5;margin-top:2px}' +
      '.sc-list{margin:0;padding-inline-start:20px;font-size:13px;line-height:1.7;color:#1a1a18}' +
      '.sc-list li{margin-bottom:8px}' +
      '.sc-note{font-size:11px;color:#888780;margin-top:10px;line-height:1.6}' +
      '.sc-f label.l{display:block;font-size:12px;font-weight:700;color:#5f5e5a;margin:12px 0 5px}' +
      '.sc-f input[type=text],.sc-f textarea{width:100%;padding:9px 11px;border:1px solid rgba(0,0,0,.2);border-radius:8px;font:13px/1.5 inherit;font-family:inherit;background:#fff;color:#1a1a18}' +
      '.sc-f textarea{min-height:110px;resize:vertical}' +
      '.sc-f input:focus,.sc-f textarea:focus{outline:none;border-color:#c0392b}' +
      '.sc-chk{display:flex;align-items:flex-start;gap:8px;font-size:13px;line-height:1.5;margin:6px 0;cursor:pointer}' +
      '.sc-chk input{margin-top:3px}' +
      '.sc-hint{font-size:11px;color:#888780;margin-top:4px}' +
      '.sc-send{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}' +
      '.sc-btn{padding:10px 14px;border-radius:8px;border:1px solid #c0392b;background:#fdf2f1;color:#922b21;font:700 13px/1 inherit;font-family:inherit;cursor:pointer}' +
      '.sc-btn.p{background:#c0392b;color:#fff}' +
      '.sc-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:10000;background:#1a2a3a;color:#fff;padding:10px 16px;border-radius:20px;font-size:13px;display:none;max-width:90vw;text-align:center}' +
      '.sc-cta{margin:12px 0;padding:14px;border-radius:12px;border:1px solid rgba(0,0,0,.1);background:#f7f6f4}' +
      '.sc-cta.urgent{background:#fdf2f1;border-color:#c0392b}' +
      '.sc-cta-t{font-size:13px;font-weight:700;margin-bottom:10px;line-height:1.5}' +
      '.sc-cta-b{display:flex;flex-wrap:wrap;gap:8px}';
    document.head.appendChild(s);
  }

  function contactRows() {
    var rows = '';
    function row(label, href, text) {
      rows += '<div class="sc-row"><span class="n">' + esc(label) + '</span><a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(text) + '</a></div>';
    }
    if (HL.signalPhone) row(T.signal, 'https://signal.me/#p/' + HL.signalPhone.replace(/\s+/g, ''), HL.signalPhone);
    if (HL.whatsapp) row(T.whatsapp, 'https://wa.me/' + HL.whatsapp.replace(/\D/g, ''), '+' + HL.whatsapp.replace(/\D/g, ''));
    if (HL.email) row(T.email, 'mailto:' + HL.email, HL.email);
    if (HL.phone) row(T.phone, 'tel:' + HL.phone.replace(/\s+/g, ''), HL.phone);
    if (HL.pgpUrl) row(T.pgp, HL.pgpUrl, HL.pgpUrl.replace(/^https?:\/\//, ''));
    var hrs = HL.hours && HL.hours[AR ? 'ar' : 'en'];
    if (hrs) rows += '<div class="sc-note">' + esc(hrs) + '</div>';
    return rows;
  }
  function anyChannel() { return !!(HL.signalPhone || HL.whatsapp || HL.email || HL.phone); }

  function partnerRows() {
    return (CFG.partners || []).map(function (p) {
      var extra = '';
      if (p.phone) extra += '<div><a href="tel:' + esc(p.phone.replace(/\s+/g, '')) + '">' + esc(p.phone) + '</a></div>';
      if (p.email) extra += '<div><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></div>';
      return '<div class="sc-row"><div><div class="n">' + esc(p.name) + '</div><div class="d">' + esc((p.desc && p.desc[AR ? 'ar' : 'en']) || '') + '</div></div>' +
        '<div style="text-align:end"><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + (AR ? 'الموقع' : 'Website') + ' ↗</a>' + extra + '</div></div>';
    }).join('');
  }

  function helpPane() {
    var h = '<p class="sc-intro">' + esc(T.helpIntro) + '</p>';
    if (!CFG.setupComplete || !anyChannel()) h += '<div class="sc-warn">' + esc(T.unconfigured) + '</div>';
    if (anyChannel()) h += '<div class="sc-h">' + esc(T.ehrfHead) + '</div>' + contactRows();
    h += '<div class="sc-h">' + esc(T.partnerHead) + '</div>' + partnerRows();
    h += '<div class="sc-h">' + esc(T.tipsHead) + '</div><ul class="sc-list">' + T.tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    return h;
  }
  function stepsPane() {
    return '<div class="sc-h" style="margin-top:0">' + esc(T.stepsHead) + '</div><ol class="sc-list">' +
      T.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><div class="sc-note">' + esc(T.stepsNote) + '</div>';
  }
  function reportPane() {
    var types = T.types.map(function (x, i) {
      return '<label class="sc-chk"><input type="checkbox" name="scr-type" data-l="' + esc(x) + '"> <span>' + esc(x) + '</span></label>';
    }).join('');
    var hasSummary = typeof window.SC_getSummary === 'function';
    var buttons = '';
    if (HL.signalPhone) buttons += '<button class="sc-btn p" data-act="signal">' + esc(T.bSignal) + '</button>';
    if (HL.whatsapp) buttons += '<button class="sc-btn" data-act="wa">' + esc(T.bWa) + '</button>';
    if (HL.email) buttons += '<button class="sc-btn" data-act="mail">' + esc(T.bMail) + '</button>';
    buttons += '<button class="sc-btn' + (buttons ? '' : ' p') + '" data-act="copy">' + esc(T.bCopy) + '</button>';
    buttons += '<button class="sc-btn" data-act="file">' + esc(T.bFile) + '</button>';
    return '<div class="sc-f"><div class="sc-h" style="margin-top:0">' + esc(T.repHead) + '</div><p class="sc-intro">' + esc(T.repIntro) + '</p>' +
      '<label class="l">' + esc(T.fType) + '</label>' + types +
      '<label class="l" for="scr-country">' + esc(T.fCountry) + '</label><input type="text" id="scr-country" autocomplete="off">' +
      '<label class="l" for="scr-when">' + esc(T.fWhen) + '</label><input type="text" id="scr-when" autocomplete="off">' +
      '<label class="l">' + esc(T.fOngoing) + '</label>' +
      '<label class="sc-chk"><input type="radio" name="scr-ongoing" value="' + esc(T.yes) + '"> <span>' + esc(T.yes) + '</span></label>' +
      '<label class="sc-chk"><input type="radio" name="scr-ongoing" value="' + esc(T.no) + '"> <span>' + esc(T.no) + '</span></label>' +
      '<label class="sc-chk"><input type="radio" name="scr-ongoing" value="' + esc(T.unsure) + '"> <span>' + esc(T.unsure) + '</span></label>' +
      '<label class="l" for="scr-what">' + esc(T.fWhat) + '</label><textarea id="scr-what" placeholder="' + esc(T.fWhatPh) + '"></textarea>' +
      '<label class="l" for="scr-role">' + esc(T.fRole) + '</label><input type="text" id="scr-role" autocomplete="off">' +
      '<label class="l" for="scr-contact">' + esc(T.fContact) + '</label><input type="text" id="scr-contact" autocomplete="off"><div class="sc-hint">' + esc(T.fContactHint) + '</div>' +
      '<label class="sc-chk" style="margin-top:12px"><input type="checkbox" id="scr-consent"> <span>' + esc(T.fConsent) + '</span></label>' +
      (hasSummary ? '<label class="sc-chk"><input type="checkbox" id="scr-summary"> <span>' + esc(T.fSummary) + '</span></label>' : '') +
      '<div class="sc-h">' + esc(T.sendHead) + '</div><div class="sc-send" id="scr-send">' + buttons + '</div>' +
      '<div class="sc-note">' + esc(T.safetyNote) + '</div></div>';
  }

  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function compose() {
    var types = Array.prototype.map.call(document.querySelectorAll('input[name="scr-type"]:checked'), function (e) { return e.getAttribute('data-l'); });
    var og = document.querySelector('input[name="scr-ongoing"]:checked');
    var consent = document.getElementById('scr-consent');
    var sum = document.getElementById('scr-summary');
    var lines = [
      T.reportHeader, '',
      T.lComposed + ': ' + new Date().toISOString(),
      T.lTypes + ': ' + (types.length ? types.join('; ') : T.none),
      T.lCountry + ': ' + (val('scr-country') || T.none),
      T.lWhen + ': ' + (val('scr-when') || T.none),
      T.lOngoing + ': ' + (og ? og.value : T.none),
      T.lRole + ': ' + (val('scr-role') || T.none),
      T.lContact + ': ' + (val('scr-contact') || T.none),
      T.lConsent + ': ' + (consent && consent.checked ? T.consentYes : T.consentNo),
      '', T.lDesc + ':', (val('scr-what') || T.none)
    ];
    if (sum && sum.checked && typeof window.SC_getSummary === 'function') {
      lines.push('', T.lSummary + ':', window.SC_getSummary());
    }
    return lines.join('\n');
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('sc-toast'); if (!el) return;
    el.textContent = msg; el.style.display = 'block';
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.style.display = 'none'; }, 3200);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
    } catch (e) { return false; }
  }
  function act(a) {
    var text = compose();
    if (a === 'copy') { copyText(text).then(function () { toast(T.copied); }); return; }
    if (a === 'file') {
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob); var link = document.createElement('a');
      link.href = url; link.download = 'incident-report.txt'; document.body.appendChild(link); link.click();
      document.body.removeChild(link); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); return;
    }
    if (a === 'signal') {
      copyText(text).then(function () { toast(T.longMsg); });
      window.open('https://signal.me/#p/' + HL.signalPhone.replace(/\s+/g, ''), '_blank', 'noopener'); return;
    }
    if (a === 'wa') {
      var wa = 'https://wa.me/' + HL.whatsapp.replace(/\D/g, '');
      if (text.length > 1400) { copyText(text).then(function () { toast(T.longMsg); }); window.open(wa, '_blank', 'noopener'); }
      else window.open(wa + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      return;
    }
    if (a === 'mail') {
      var base = 'mailto:' + HL.email + '?subject=' + encodeURIComponent(T.mailSubject);
      var full = base + '&body=' + encodeURIComponent(text);
      if (full.length > 1900) { copyText(text).then(function () { toast(T.longMsg); }); window.open(base, '_blank', 'noopener'); }
      else window.location.href = full;
    }
  }

  function setTab(name) {
    ['help', 'steps', 'report'].forEach(function (n) {
      var p = document.getElementById('sc-p-' + n), b = document.getElementById('sc-t-' + n);
      if (p) p.classList.toggle('on', n === name);
      if (b) b.classList.toggle('on', n === name);
    });
  }
  function open(tab) {
    var ov = document.getElementById('sc-ov'); if (!ov) return;
    setTab(tab || 'help'); ov.classList.add('open');
    var body = ov.querySelector('.sc-body'); if (body) body.scrollTop = 0;
  }
  function close() { var ov = document.getElementById('sc-ov'); if (ov) ov.classList.remove('open'); }
  function quickExit() {
    try { document.body.innerHTML = ''; } catch (e) { /* ignore */ }
    try { window.top.location.replace('https://www.wikipedia.org/'); } catch (e) { window.location.replace('https://www.wikipedia.org/'); }
  }

  function build() {
    css();
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<button class="sc-fab" id="sc-fab" type="button">' + esc(T.fab) + '</button>' +
      '<button class="sc-qx" id="sc-qx" type="button" title="' + esc(T.qxTip) + '">✕ ' + esc(T.qx) + '</button>' +
      '<div class="sc-ov" id="sc-ov" role="dialog" aria-modal="true" aria-labelledby="sc-ttl" dir="' + DIR + '"><div class="sc-card">' +
      '<div class="sc-hd"><b id="sc-ttl">' + esc(T.title) + '</b><button class="sc-x" id="sc-close" type="button" aria-label="' + esc(T.close) + '">×</button></div>' +
      '<div class="sc-tabs"><button class="sc-tab" id="sc-t-help" type="button">' + esc(T.tabHelp) + '</button>' +
      '<button class="sc-tab" id="sc-t-steps" type="button">' + esc(T.tabSteps) + '</button>' +
      '<button class="sc-tab" id="sc-t-report" type="button">' + esc(T.tabReport) + '</button></div>' +
      '<div class="sc-body"><div class="sc-pane" id="sc-p-help">' + helpPane() + '</div>' +
      '<div class="sc-pane" id="sc-p-steps">' + stepsPane() + '</div>' +
      '<div class="sc-pane" id="sc-p-report">' + reportPane() + '</div></div></div></div>' +
      '<div class="sc-toast" id="sc-toast" role="status"></div>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

    document.getElementById('sc-fab').addEventListener('click', function () { open('help'); });
    document.getElementById('sc-qx').addEventListener('click', quickExit);
    document.getElementById('sc-close').addEventListener('click', close);
    document.getElementById('sc-ov').addEventListener('click', function (e) { if (e.target.id === 'sc-ov') close(); });
    ['help', 'steps', 'report'].forEach(function (n) { document.getElementById('sc-t-' + n).addEventListener('click', function () { setTab(n); }); });
    document.getElementById('scr-send').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (b) act(b.getAttribute('data-act'));
    });

    var lastEsc = 0;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var now = Date.now();
      if (now - lastEsc < 800) { quickExit(); return; }
      lastEsc = now; close();
    });

    window.SC_openHelp = open;
    if (/^#(help|report)$/.test(location.hash)) open(location.hash === '#report' ? 'report' : 'help');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
