/* Safety Compass — sourced evidence layer (MENA)
 * Documented cases of transnational repression, keyed by origin state (o, who targeted the person)
 * and host state (h, where it happened). Host codes match the tool's destination geo codes
 * (UK, EL for United Kingdom and Greece).
 * Fields: d = date (YYYY-MM), k = kind, t = {en, ar}, s = sources [[label, url]],
 *         bump = false stops the case from raising the risk level (e.g. the persecuting government has since fallen).
 * Research cut-off: 6 December 2026. EHRF should review every entry before public launch.
 */
window.SC_EVIDENCE = {
  updated: '2026-12-06',

  kinds: {
    extradition: ['Extradition', 'تسليم'],
    deportation: ['Deportation / forced return', 'ترحيل / إعادة قسرية'],
    rendition: ['Abduction and forced return', 'اختطاف وإعادة قسرية'],
    attack: ['Physical attack or kidnapping', 'اعتداء جسدي أو اختطاف'],
    plot: ['Foiled plot', 'مخطط أُحبط'],
    pattern: ['Documented pattern', 'نمط موثّق']
  },

  cases: [
    { o: 'EG', h: 'LB', d: '2025-01', k: 'extradition',
      t: { en: 'Egyptian-Turkish poet Abdul Rahman Yusuf al-Qaradawi was arrested on entry to Lebanon from Syria on an Interpol red notice (28 Dec 2024). Egypt and the UAE both requested him; Lebanon\'s cabinet sent him to the UAE on 8 Jan 2025 on the basis of reciprocity, without an extradition treaty, over a video he posted.',
           ar: 'أُوقف الشاعر المصري-التركي عبد الرحمن يوسف القرضاوي عند دخوله لبنان من سوريا بموجب نشرة حمراء للإنتربول (28 ديسمبر 2024). طلبت مصر والإمارات تسليمه، وقررت الحكومة اللبنانية تسليمه للإمارات في 8 يناير 2025 على أساس المعاملة بالمثل ودون معاهدة تسليم، بسبب مقطع فيديو نشره.' },
      s: [['Al Jazeera', 'https://www.aljazeera.com/news/2025/1/7/lebanon-approves-extradition-of-egyptian-activist-al-qaradawi-to-uae'], ['PEN America', 'https://pen.org/press-release/egyptian-turkish-poet-and-a-voice-of-the-arab-spring-unlawfully-extradited-to-united-arab-emirates/'], ['MENA Rights Group', 'https://menarights.org/en/articles/one-year-arrest-abdulrahman-yusuf-al-qaradawi-year-complicity-enforced-disappearance-and']] },

    { o: 'EG', h: 'AE', d: '2025-01', k: 'extradition',
      t: { en: 'The UAE took custody of al-Qaradawi from Lebanon on a provisional arrest warrant (Jan 2025), acting on a request linked to Egypt\'s case against him. In 2025 Egypt\'s parliament also approved a prisoner-transfer agreement with the UAE.',
           ar: 'تسلّمت الإمارات القرضاوي من لبنان بموجب مذكرة توقيف مؤقتة (يناير 2025) في قضية مرتبطة بملاحقة مصر له. وفي 2025 صادق البرلمان المصري أيضاً على اتفاقية لنقل المحكوم عليهم مع الإمارات.' },
      s: [['Middle East Eye', 'https://www.middleeasteye.net/news/egyptian-poet-slated-extradition-uae-beirut-airport-say-lawyers'], ['Watan (prisoner-transfer deal)', 'https://www.watanserb.com/en/2025/03/13/egypt-uae-prisoner-exchange-deal-raises-fears-of-political-extraditions/']] },

    { o: 'EG', h: 'SA', d: '2025-03', k: 'extradition',
      t: { en: 'Ahmed Kamel, who took part in the 2011 and 2014 protests, was arrested in Saudi Arabia in Nov 2024 on an Interpol red notice requested by Cairo and returned to Egypt on 5 Mar 2025, despite warnings from rights groups. He was later acquitted in Egypt.',
           ar: 'أُوقف أحمد كامل، المشارك في احتجاجات 2011 و2014، في السعودية في نوفمبر 2024 بموجب نشرة حمراء طلبتها القاهرة، وأُعيد إلى مصر في 5 مارس 2025 رغم تحذيرات المنظمات الحقوقية. وبُرّئ لاحقاً في مصر.' },
      s: [['MENA Rights Group', 'https://menarights.org/case/ahmed-fathi-kamal-kamel/'], ['Middle East Eye', 'https://www.middleeasteye.net/news/saudi-arabia-deporting-egyptian-activist-facing-life-imprisonment']] },

    { o: 'EG', h: 'OM', d: '2026-04', k: 'deportation',
      t: { en: 'Oman deported Egyptian dissident Ahmed Mousa to Egypt on 9 April 2026, where he was imprisoned. Oman cited an Interpol red notice to try to deport his wife too; she was released after media pressure and intervention by the UN Special Rapporteur on counter-terrorism.',
           ar: 'رحّلت سلطنة عُمان المعارض المصري أحمد موسى إلى مصر في 9 أبريل 2026 حيث سُجن. واستندت عُمان إلى نشرة حمراء مزعومة لترحيل زوجته أيضاً، لكن أُفرج عنها بعد ضغط إعلامي وتدخل المقرر الخاص للأمم المتحدة المعني بمكافحة الإرهاب.' },
      s: [['Middle East Eye', 'https://www.middleeasteye.net/news/egyptian-dissident-new-born-released-oman-following-pressure']] },

    { o: 'EG', h: 'KW', d: '2019-07', k: 'deportation',
      t: { en: 'Kuwait handed eight Egyptians accused of Muslim Brotherhood links to Egypt in July 2019, citing convictions in Egypt, although Kuwait itself does not list the Brotherhood as a terrorist group. A further three were reportedly handed over in October 2020.',
           ar: 'سلّمت الكويت ثمانية مصريين متهمين بالارتباط بالإخوان المسلمين إلى مصر في يوليو 2019 استناداً إلى أحكام صادرة في مصر، رغم أن الكويت لا تصنّف الجماعة إرهابية. وأفادت تقارير بتسليم ثلاثة آخرين في أكتوبر 2020.' },
      s: [['Human Rights Watch', 'https://hrw.org/news/2019/07/15/kuwait-8-egyptian-dissidents-unlawfully-returned'], ['The New Arab (2020)', 'https://www.newarab.com/news/kuwait-renders-three-alleged-muslim-brotherhood-members-egypt']] },

    { o: 'EG', h: 'TR', d: '2025-07', k: 'deportation',
      t: { en: 'Egyptian preacher Mohamed Abdelhafiz was detained at Istanbul Airport a day after Egypt\'s Interior Ministry named him in a "sabotage cell" statement, and was deported on 24 July 2025. His lawyer said his destination was unknown.',
           ar: 'احتُجز الداعية المصري محمد عبد الحفيظ في مطار إسطنبول بعد يوم من ورود اسمه في بيان لوزارة الداخلية المصرية عن «خلية تخريب»، ورُحّل في 24 يوليو 2025. وقالت محاميته إن وجهة ترحيله غير معروفة.' },
      s: [['Türkiye Today', 'https://www.turkiyetoday.com/region/turkish-authorities-deports-muslim-brotherhood-member-to-an-unknown-country-3204616']] },

    { o: 'AE', h: 'JO', d: '2023-05', k: 'extradition',
      t: { en: 'Jordan sent Emirati-Turkish dissident Khalaf al-Romaithi (convicted in absentia in the "UAE94" mass trial) to the UAE in May 2023, even though an Amman court had rejected the UAE\'s extradition request.',
           ar: 'سلّم الأردن المعارض الإماراتي-التركي خلف الرميثي (المحكوم غيابياً في قضية «الإمارات 94») إلى الإمارات في مايو 2023، رغم رفض محكمة في عمّان طلب التسليم الإماراتي.' },
      s: [['Human Rights Watch', 'https://www.hrw.org/news/2023/05/12/jordan-emirati/turkish-man-facing-forced-return'], ['MENA Rights Group', 'https://menarights.org/en/case/khalaf-abdul-rahman-abdulla-humaid-al-romaithi']] },

    { o: 'SA', h: 'MA', d: '2023-02', k: 'extradition',
      t: { en: 'Saudi national Hassan al-Rabea was arrested at Marrakesh airport in Jan 2023 on a provisional arrest request issued through the Arab Interior Ministers\' Council (AIMC), and extradited on 6 Feb 2023 despite a UN Committee against Torture request to suspend it.',
           ar: 'أُوقف المواطن السعودي حسن الربيع في مطار مراكش في يناير 2023 بناءً على طلب توقيف مؤقت صادر عبر مجلس وزراء الداخلية العرب، وسُلّم في 6 فبراير 2023 رغم طلب لجنة الأمم المتحدة لمناهضة التعذيب تعليق التسليم.' },
      s: [['Human Rights Watch (joint statement)', 'https://www.hrw.org/news/2023/02/13/joint-statement-hassan-al-rabeas-extradition-constitutes-grave-violation-moroccos'], ['MENA Rights Group', 'https://menarights.org/en/case/hassan-muhammad-al-rabea']] },

    { o: 'SA', h: 'TR', d: '2018-10', k: 'attack',
      t: { en: 'Saudi journalist Jamal Khashoggi was killed inside the Saudi consulate in Istanbul in October 2018 while obtaining documents. Consular visits remain a key risk point.',
           ar: 'قُتل الصحفي السعودي جمال خاشقجي داخل القنصلية السعودية في إسطنبول في أكتوبر 2018 أثناء استخراج وثائق. وتبقى زيارة القنصليات نقطة خطر رئيسية.' },
      s: [['Freedom House', 'https://freedomhouse.org/report/transnational-repression']] },

    { o: 'DZ', h: 'ES', d: '2022-03', k: 'deportation',
      t: { en: 'Spain expelled Algerian whistle-blower and asylum seeker Mohamed Benhlima on 24 March 2022 on national-security grounds; he was put on a plane while his lawyers\' urgent appeal was pending. He had been sentenced to death in absentia in Algeria and was later held in solitary confinement in a military prison.',
           ar: 'طردت إسبانيا المبلّغ عن الفساد وطالب اللجوء الجزائري محمد بن حليمة في 24 مارس 2022 بدعوى الأمن الوطني، ووُضع على الطائرة بينما كان طعن محاميه العاجل قيد النظر. وكان قد صدر بحقه حكم غيابي بالإعدام في الجزائر، واحتُجز لاحقاً في الحبس الانفرادي بسجن عسكري.' },
      s: [['Amnesty International', 'https://www.amnesty.org/en/documents/mde28/5409/2022/en/'], ['Al Jazeera', 'https://www.aljazeera.com/features/2022/4/6/rights-defenders-slam-spains-deportation-of-algerian-dissident']] },

    { o: 'DZ', h: 'TN', d: '2021-08', k: 'rendition',
      t: { en: 'Algerian Amazigh activist Slimane Bouhafs, a UNHCR-recognised refugee in Tunisia, was abducted from his home in Tunis in August 2021 and reappeared in Algerian custody. In 2023 an Algiers appeal court confirmed a three-year prison sentence.',
           ar: 'اختُطف الناشط الأمازيغي الجزائري سليمان بوحفص، اللاجئ المعترف به لدى المفوضية في تونس، من منزله في تونس العاصمة في أغسطس 2021 وظهر لاحقاً لدى السلطات الجزائرية. وفي 2023 أيّدت محكمة استئناف بالجزائر حكماً بسجنه ثلاث سنوات.' },
      s: [['Amnesty International', 'https://www.amnesty.org/en/latest/news/2021/09/algerian-refugee-deported-from-tunisia-now-imprisoned-in-algeria/'], ['Human Rights Watch', 'https://www.hrw.org/news/2022/09/26/algeria-free-activist-granted-refugee-status-tunisia']] },

    { o: 'TN', h: 'DZ', d: '2026-01', k: 'deportation',
      t: { en: 'Algeria handed former Tunisian MP and government critic Seifeddine Makhlouf, a UNHCR-registered asylum seeker, to Tunisian police at the border on 18 January 2026 without informing him or his lawyers. He was detained on arrival to serve sentences passed in absentia.',
           ar: 'سلّمت الجزائر النائب التونسي السابق والمنتقد للحكومة سيف الدين مخلوف، طالب اللجوء المسجّل لدى المفوضية، إلى الشرطة التونسية على الحدود في 18 يناير 2026 دون إبلاغه أو إبلاغ محاميه، واحتُجز فور وصوله لتنفيذ أحكام غيابية.' },
      s: [['Amnesty International', 'https://www.amnesty.org/en/latest/news/2026/01/algeria-tunisia-forced-return-of-asylum-seeker-and-political-dissident-a-violation-of-international-law/']] },

    { o: 'DZ', h: 'FR', d: '2024-04', k: 'attack',
      t: { en: 'Algerian government critic Amir Boukhors ("Amir DZ"), granted asylum in France in 2023, was abducted near Paris in April 2024 and released the next day. In April 2025 French anti-terrorism prosecutors charged three men, including an Algerian consular employee. French justice acted, but the case shows exiles can be physically targeted in the EU.',
           ar: 'اختُطف المعارض الجزائري أمير بوخرص («أمير دي زد»)، الحاصل على اللجوء في فرنسا عام 2023، قرب باريس في أبريل 2024 وأُطلق سراحه في اليوم التالي. وفي أبريل 2025 وجّهت النيابة الفرنسية لمكافحة الإرهاب الاتهام لثلاثة رجال بينهم موظف قنصلي جزائري. تحرّك القضاء الفرنسي، لكن القضية تُظهر أن المنفيين قد يُستهدفون جسدياً داخل الاتحاد الأوروبي.' },
      s: [['Al Jazeera', 'https://www.aljazeera.com/news/2025/4/15/france-to-expel-12-algerian-diplomats-as-tensions-escalate'], ['RFI via inkl', 'https://www.inkl.com/news/algeria-lodges-strong-protest-after-consular-official-indicted-in-france']] },

    { o: 'IR', h: 'TR', d: '2020-10', k: 'rendition',
      t: { en: 'Swedish-Iranian Ahwazi Arab activist Habib Chaab was lured to Istanbul, drugged and smuggled across the border to Iran in October 2020; he was executed in May 2023. Turkey detained suspects. A year earlier, Iranian dissident Masoud Molavi Vardanjani was shot dead in Istanbul.',
           ar: 'استُدرج الناشط العربي الأهوازي السويدي-الإيراني حبيب شعب إلى إسطنبول وخُدّر وهُرّب عبر الحدود إلى إيران في أكتوبر 2020، وأُعدم في مايو 2023. واحتجزت تركيا مشتبهاً بهم. وقبلها بعام قُتل المعارض الإيراني مسعود مولوي وردنجاني بالرصاص في إسطنبول.' },
      s: [['Al Jazeera', 'https://www.aljazeera.com/news/2020/12/14/turkey-detains-11-over-abduction-of-iranian-dissident'], ['Al-Monitor', 'https://www.al-monitor.com/originals/2023/05/iran-executes-swedish-iranian-dual-national']] },

    { o: 'IR', h: 'AE', d: '2020-07', k: 'rendition',
      t: { en: 'German-Iranian dissident Jamshid Sharmahd was seized in Dubai in 2020 and taken to Iran via Oman, where he was sentenced to death and later executed.',
           ar: 'اختُطف المعارض الألماني-الإيراني جمشيد شارمهد في دبي عام 2020 ونُقل إلى إيران عبر عُمان، حيث حُكم عليه بالإعدام ونُفّذ الحكم لاحقاً.' },
      s: [['Iran International', 'https://www.iranintl.com/en/202507318488']] },

    { o: 'IR', h: 'NL', d: '2024-06', k: 'plot',
      t: { en: 'Dutch security services attributed a foiled 2024 attempt to assassinate an Iranian dissident in the Netherlands to Tehran. In July 2025 the US, UK and allied European states jointly condemned Iranian intelligence plots to kill, kidnap and harass people in Europe.',
           ar: 'نسبت أجهزة الأمن الهولندية إلى طهران محاولة أُحبطت عام 2024 لاغتيال معارض إيراني في هولندا. وفي يوليو 2025 أدانت الولايات المتحدة والمملكة المتحدة ودول أوروبية حليفة مخططات الاستخبارات الإيرانية للقتل والخطف والمضايقة في أوروبا.' },
      s: [['Al Jazeera', 'https://www.aljazeera.com/news/2025/7/31/uk-us-and-allies-accuse-iran-of-cross-border-assassination-plots']] },

    { o: 'IR', h: 'UK', d: '2025-10', k: 'plot',
      t: { en: 'MI5\'s director general said in October 2025 that the agency had tracked more than 20 potentially lethal Iran-backed plots in a single year. Iran increasingly uses criminal networks to target dissidents and journalists.',
           ar: 'صرّح المدير العام لجهاز MI5 في أكتوبر 2025 بأن الجهاز رصد أكثر من 20 مخططاً مدعوماً من إيران يُحتمل أن يكون قاتلاً خلال عام واحد. وتلجأ إيران بشكل متزايد إلى شبكات إجرامية لاستهداف المعارضين والصحفيين.' },
      s: [['The Jewish Chronicle', 'https://www.thejc.com/opinion/irans-war-across-europe-complacency-must-finally-end-j67hdv79'], ['The National (IISS report, Nov 2026)', 'https://thenationalnews.com/news/europe/2026/11/26/iran-sustaining-attacks-in-europe-and-despite-arrests']] },

    { o: 'IR', h: 'BE', d: '2025-07', k: 'plot',
      t: { en: 'Belgian police warned MP Darya Safai, of Iranian origin, of a plot to abduct her and take her to Iran via Turkey (reported July 2025).',
           ar: 'حذّرت الشرطة البلجيكية النائبة داريا صفائي، الإيرانية الأصل، من مخطط لاختطافها ونقلها إلى إيران عبر تركيا (أُعلن في يوليو 2025).' },
      s: [['Iran International', 'https://www.iranintl.com/en/202507318488']] },

    { o: 'SY', h: 'LB', d: '2024-04', k: 'deportation', bump: false,
      t: { en: 'Human Rights Watch documented summary deportations of thousands of Syrians by the Lebanese army in 2023–2024, including opposition activists and army defectors. These returns were to the Assad government, which fell in December 2024; risk for Syrians now depends on your profile and on who holds power in your home area.',
           ar: 'وثّقت هيومن رايتس ووتش ترحيل الجيش اللبناني آلاف السوريين بإجراءات موجزة في 2023–2024، بينهم ناشطون معارضون ومنشقون عن الجيش. كانت تلك الإعادات إلى حكومة الأسد التي سقطت في ديسمبر 2024؛ ويتوقف الخطر على السوريين الآن على ملفك وعلى الجهة المسيطرة في منطقتك.' },
      s: [['Human Rights Watch', 'https://www.hrw.org/news/2024/04/25/lebanon-stepped-repression-syrians']] },

    { o: 'SY', h: 'TR', d: '2024-03', k: 'deportation', bump: false,
      t: { en: 'Human Rights Watch documented Turkish authorities arresting and deporting hundreds of Syrian refugees in 2022, and pushing thousands towards Turkish-occupied Tel Abyad in 2024, often after coercing them to sign "voluntary return" forms.',
           ar: 'وثّقت هيومن رايتس ووتش قيام السلطات التركية باعتقال وترحيل مئات اللاجئين السوريين في 2022، ودفع الآلاف نحو تل أبيض الخاضعة للسيطرة التركية في 2024، غالباً بعد إكراههم على توقيع استمارات «عودة طوعية».' },
      s: [['Human Rights Watch (2022)', 'https://www.hrw.org/news/2022/10/24/turkey-hundreds-refugees-deported-syria'], ['Human Rights Watch (2024)', 'https://www.hrw.org/news/2024/03/28/syrians-face-dire-conditions-turkish-occupied-safe-zone']] }
  ],

  /* Cross-cutting findings shown with every result */
  global: [
    { t: { en: 'Freedom House recorded 126 new incidents of physical transnational repression in 2025 (1,375 since 2014). In at least 11 detention or deportation cases, governments used Interpol notices against exiles.',
           ar: 'سجّلت فريدم هاوس 126 واقعة جديدة من القمع الجسدي العابر للحدود في 2025 (1,375 منذ 2014). وفي 11 حالة احتجاز أو ترحيل على الأقل استخدمت الحكومات نشرات الإنتربول ضد المنفيين.' },
      s: [['Freedom House, 2026', 'https://freedomhouse.org/report/special-report/2026/collaboration-and-resistance-tracking-transnational-repression-2025']] },
    { t: { en: 'European rules are not a guarantee: Serbia extradited Bahraini dissident Ahmed Jaafar Mohamed Ali on an Interpol notice in 2022 despite an order from the European Court of Human Rights; the Court later found Serbia violated the ban on ill-treatment.',
           ar: 'المعايير الأوروبية ليست ضماناً: سلّمت صربيا المعارض البحريني أحمد جعفر محمد علي بموجب نشرة إنتربول عام 2022 رغم أمر من المحكمة الأوروبية لحقوق الإنسان، وقضت المحكمة لاحقاً بأن صربيا انتهكت حظر سوء المعاملة.' },
      s: [['Human Rights Watch', 'https://www.hrw.org/news/2022/01/27/serbia-bahraini-dissident-unlawfully-extradited'], ['Ali v. Serbia (ECtHR)', 'https://tgchambers.com/2025/03/the-strasbourg-court-finds-violations-of-articles-3-and-34-of-the-convention-in-ali-v-serbia/']] }
  ],

  /* AIMC channel evidence, shown in the Arab security cooperation section */
  aimc: { t: { en: 'This channel is used in practice: in January 2023 Morocco arrested a Saudi national on a provisional arrest request circulated through the AIMC and extradited him within weeks.',
               ar: 'هذه القناة مستخدمة فعلياً: في يناير 2023 أوقف المغرب مواطناً سعودياً بناءً على طلب توقيف مؤقت عُمّم عبر مجلس وزراء الداخلية العرب، وسلّمه خلال أسابيع.' },
          s: [['Human Rights Watch', 'https://www.hrw.org/news/2023/02/13/joint-statement-hassan-al-rabeas-extradition-constitutes-grave-violation-moroccos']] }
};
