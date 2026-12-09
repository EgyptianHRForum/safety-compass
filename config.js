/* ==========================================================================
   Safety Compass — configuration
   EDIT THIS FILE ONLY. You do not need to touch en.html / ar.html.

   1. Fill in the EHRF contact channels below (leave a channel as '' to hide it).
   2. Test every channel from a phone that is NOT your own.
   3. Only then set setupComplete to true.
   While setupComplete is false, users see a visible "channels not configured"
   notice, so the tool can never silently ship with no way to reach you.
   ========================================================================== */
window.SC_CONFIG = {

  setupComplete: true,

  // EHRF logo: put the official file in this folder with this name (SVG or PNG,
  // ideally a white/light version for the dark header). If the file is missing,
  // the text badge "EHRF" is shown instead.
  logoSrc: 'ehrf-logo.png',
  logoAlt: { en: 'Egyptian Human Rights Forum', ar: 'المنبر المصري لحقوق الإنسان' },

  // Where the reporting form can send a report. The tool never sends anything
  // by itself: the person chooses a channel, and the report is composed on
  // their own device.
  hotline: {
    signalPhone: '',     // international format, e.g. '+33123456789'  (recommended channel)
    whatsapp: '',        // digits only, with country code, e.g. '33123456789'
    email: 'ehrf@egyptianforum.org', // a monitored, secure mailbox (ideally end-to-end encrypted)
    phone: '',           // voice line, if EHRF runs one
    pgpUrl: '',          // link to EHRF's public PGP key, if you use one
    hours: {
      en: '',            // e.g. 'Monitored Mon–Sun 08:00–22:00 (Paris time)'
      ar: ''
    }
  },

  // Partner organisations shown under "Get help now" and in the results.
  // Add a verified phone number for Front Line Defenders' emergency line
  // yourself (check it on their website first) — it is deliberately left blank.
  partners: [
    {
      name: 'Access Now — Digital Security Helpline',
      desc: {
        en: '24/7 digital security help for civil society, including Arabic.',
        ar: 'مساعدة أمن رقمي على مدار الساعة للمجتمع المدني، تشمل العربية.'
      },
      url: 'https://www.accessnow.org/help/',
      email: 'help@accessnow.org'
    },
    {
      name: 'Front Line Defenders',
      desc: {
        en: 'Emergency support and protection grants for human rights defenders at risk.',
        ar: 'دعم طارئ ومنح حماية للمدافعين عن حقوق الإنسان المعرّضين للخطر.'
      },
      url: 'https://www.frontlinedefenders.org',
      phone: ''          // add the verified 24/7 emergency number here
    },
    {
      name: 'Fair Trials — Interpol notices',
      desc: {
        en: 'Help challenging abusive Interpol Red Notices and diffusions.',
        ar: 'مساعدة في الطعن في نشرات الإنتربول الحمراء والتعاميم التعسفية.'
      },
      url: 'https://www.fairtrials.org'
    },
    {
      name: 'Digital Defenders Partnership',
      desc: {
        en: 'Rapid response and long-term digital protection for at-risk defenders.',
        ar: 'استجابة سريعة وحماية رقمية طويلة المدى للمدافعين المعرّضين للخطر.'
      },
      url: 'https://www.digitaldefenders.org'
    },
    {
      name: 'Freedom House — Transnational Repression',
      desc: {
        en: 'Research and country data on transnational repression.',
        ar: 'أبحاث وبيانات قُطرية عن القمع العابر للحدود.'
      },
      url: 'https://freedomhouse.org/report/transnational-repression'
    },
    {
      name: 'Human Rights Watch',
      desc: {
        en: 'Country reports and documentation.',
        ar: 'تقارير قُطرية وتوثيق.'
      },
      url: 'https://www.hrw.org'
    }
  ],

  // OPTIONAL — verified incidents for non-Egyptian origins, shown in the regional
  // results. Key format: 'ORIGIN|DESTINATION' using the codes below.
  // Origin codes: EG SY LY SD YE IQ SA AE BH KW OM JO LB PS TN DZ MA QA IR TR
  // Destination codes: the 'geo' codes in the country list (AE, SA, JO, TR ...).
  // Only add cases you can source. Example:
  //   'SY|JO': [{
  //     t: { en: 'Short factual summary', ar: 'ملخص موجز' },
  //     s: 'Source name', u: 'https://source.link', d: '2024'
  //   }]
  incidents: {}
};
