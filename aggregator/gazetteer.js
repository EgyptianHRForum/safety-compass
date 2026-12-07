// Country gazetteer used to tag reports. Codes match the Safety Compass tool
// (note: Greece = EL and United Kingdom = UK, as in the tool / Eurostat).
// region: 'MENA' = Middle East & North Africa; 'DEST' = common destination countries.
// Latin names are matched case-sensitively (proper nouns); Arabic is matched after
// normalisation (see lib.js) with optional prefixes (و ف ب ل ك) and the article ال.
// NOTE: bare "عمان" is deliberately NOT mapped to Oman — it is also Amman (Jordan).
export const COUNTRIES = {
  EG: { region: 'MENA', iso3: 'EGY', en: 'Egypt', ar: 'مصر', names: { en: ['Egypt', 'Egyptian', 'Egyptians'], fr: ['Égypte', 'égyptien', 'égyptienne', 'égyptiens', 'égyptiennes'], ar: ['مصر', 'مصري', 'مصرية', 'مصريين', 'مصريون'] } },
  SY: { region: 'MENA', iso3: 'SYR', en: 'Syria', ar: 'سوريا', names: { en: ['Syria', 'Syrian', 'Syrians'], fr: ['Syrie', 'syrien', 'syrienne', 'syriens'], ar: ['سوريا', 'سورية', 'سوري', 'سوريين', 'سوريون'] } },
  LY: { region: 'MENA', iso3: 'LBY', en: 'Libya', ar: 'ليبيا', names: { en: ['Libya', 'Libyan', 'Libyans'], fr: ['Libye', 'libyen', 'libyenne', 'libyens'], ar: ['ليبيا', 'ليبي', 'ليبية', 'ليبيين'] } },
  SD: { region: 'MENA', iso3: 'SDN', en: 'Sudan', ar: 'السودان', names: { en: ['Sudan', 'Sudanese'], fr: ['Soudan', 'soudanais', 'soudanaise'], ar: ['سودان', 'سوداني', 'سودانية', 'سودانيين'] } },
  YE: { region: 'MENA', iso3: 'YEM', en: 'Yemen', ar: 'اليمن', names: { en: ['Yemen', 'Yemeni', 'Yemenis'], fr: ['Yémen', 'yéménite', 'yéménites'], ar: ['يمن', 'يمني', 'يمنية', 'يمنيين'] } },
  IQ: { region: 'MENA', iso3: 'IRQ', en: 'Iraq', ar: 'العراق', names: { en: ['Iraq', 'Iraqi', 'Iraqis'], fr: ['Irak', 'irakien', 'irakienne', 'irakiens'], ar: ['عراق', 'عراقي', 'عراقية', 'عراقيين'] } },
  SA: { region: 'MENA', iso3: 'SAU', en: 'Saudi Arabia', ar: 'السعودية', names: { en: ['Saudi Arabia', 'Saudi', 'Saudis'], fr: ['Arabie saoudite', 'saoudien', 'saoudienne', 'saoudiens'], ar: ['سعودية', 'المملكة العربية السعودية', 'سعودي', 'سعوديين'] } },
  AE: { region: 'MENA', iso3: 'ARE', en: 'UAE', ar: 'الإمارات', names: { en: ['UAE', 'United Arab Emirates', 'Emirati', 'Emiratis'], fr: ['Émirats arabes unis', 'émirati', 'émiratis'], ar: ['امارات', 'اماراتي', 'اماراتية', 'اماراتيين'] } },
  BH: { region: 'MENA', iso3: 'BHR', en: 'Bahrain', ar: 'البحرين', names: { en: ['Bahrain', 'Bahraini', 'Bahrainis'], fr: ['Bahreïn', 'bahreïni', 'bahreïnis'], ar: ['بحرين', 'بحريني', 'بحرينية', 'بحرينيين'] } },
  KW: { region: 'MENA', iso3: 'KWT', en: 'Kuwait', ar: 'الكويت', names: { en: ['Kuwait', 'Kuwaiti', 'Kuwaitis'], fr: ['Koweït', 'koweïtien', 'koweïtiens'], ar: ['كويت', 'كويتي', 'كويتية', 'كويتيين'] } },
  OM: { region: 'MENA', iso3: 'OMN', en: 'Oman', ar: 'عُمان', names: { en: ['Oman', 'Omani', 'Omanis'], fr: ['omanais', 'omanaise'], ar: ['سلطنة عمان', 'عماني', 'عمانية', 'عمانيين'] } },
  QA: { region: 'MENA', iso3: 'QAT', en: 'Qatar', ar: 'قطر', names: { en: ['Qatar', 'Qatari', 'Qataris'], fr: ['qatari', 'qataris', 'qatarie'], ar: ['قطر', 'قطري', 'قطرية', 'قطريين'] } },
  JO: { region: 'MENA', iso3: 'JOR', en: 'Jordan', ar: 'الأردن', names: { en: ['Jordan', 'Jordanian', 'Jordanians'], fr: ['Jordanie', 'jordanien', 'jordanienne', 'jordaniens'], ar: ['اردن', 'اردني', 'اردنية', 'اردنيين'] } },
  LB: { region: 'MENA', iso3: 'LBN', en: 'Lebanon', ar: 'لبنان', names: { en: ['Lebanon', 'Lebanese'], fr: ['Liban', 'libanais', 'libanaise'], ar: ['لبنان', 'لبناني', 'لبنانية', 'لبنانيين'] } },
  PS: { region: 'MENA', iso3: 'PSE', en: 'Palestine', ar: 'فلسطين', names: { en: ['Palestine', 'Palestinian', 'Palestinians', 'Gaza', 'West Bank'], fr: ['Palestine', 'palestinien', 'palestinienne', 'palestiniens', 'Gaza', 'Cisjordanie'], ar: ['فلسطين', 'فلسطيني', 'فلسطينية', 'فلسطينيين', 'غزة', 'الضفة الغربية'] } },
  IL: { region: 'MENA', iso3: 'ISR', en: 'Israel', ar: 'إسرائيل', names: { en: ['Israel', 'Israeli', 'Israelis'], fr: ['Israël', 'israélien', 'israélienne', 'israéliens'], ar: ['اسرائيل', 'اسرائيلي', 'اسرائيلية', 'اسرائيليين'] } },
  IR: { region: 'MENA', iso3: 'IRN', en: 'Iran', ar: 'إيران', names: { en: ['Iran', 'Iranian', 'Iranians'], fr: ['Iran', 'iranien', 'iranienne', 'iraniens'], ar: ['ايران', 'ايراني', 'ايرانية', 'ايرانيين'] } },
  TN: { region: 'MENA', iso3: 'TUN', en: 'Tunisia', ar: 'تونس', names: { en: ['Tunisia', 'Tunisian', 'Tunisians'], fr: ['Tunisie', 'tunisien', 'tunisienne', 'tunisiens'], ar: ['تونس', 'تونسي', 'تونسية', 'تونسيين'] } },
  DZ: { region: 'MENA', iso3: 'DZA', en: 'Algeria', ar: 'الجزائر', names: { en: ['Algeria', 'Algerian', 'Algerians'], fr: ['Algérie', 'algérien', 'algérienne', 'algériens'], ar: ['جزائر', 'جزائري', 'جزائرية', 'جزائريين'] } },
  MA: { region: 'MENA', iso3: 'MAR', en: 'Morocco', ar: 'المغرب', names: { en: ['Morocco', 'Moroccan', 'Moroccans'], fr: ['Maroc', 'marocain', 'marocaine', 'marocains'], ar: ['مغرب', 'مغربي', 'مغربية', 'مغاربة'] } },
  MR: { region: 'MENA', iso3: 'MRT', en: 'Mauritania', ar: 'موريتانيا', names: { en: ['Mauritania', 'Mauritanian', 'Mauritanians'], fr: ['Mauritanie', 'mauritanien', 'mauritanienne'], ar: ['موريتانيا', 'موريتاني', 'موريتانية'] } },
  DJ: { region: 'MENA', iso3: 'DJI', en: 'Djibouti', ar: 'جيبوتي', names: { en: ['Djibouti', 'Djiboutian'], fr: ['Djibouti', 'djiboutien'], ar: ['جيبوتي'] } },
  TR: { region: 'MENA', iso3: 'TUR', en: 'Turkey', ar: 'تركيا', names: { en: ['Turkey', 'Türkiye', 'Turkiye', 'Turkish'], fr: ['Turquie', 'turc', 'turque', 'turcs'], ar: ['تركيا', 'تركي', 'تركية', 'اتراك'] } },

  EL: { region: 'DEST', en: 'Greece', ar: 'اليونان', names: { en: ['Greece', 'Greek', 'Greeks'], fr: ['Grèce', 'grec', 'grecque', 'grecs'], ar: ['يونان', 'يوناني', 'يونانية', 'يونانيين'] } },
  IT: { region: 'DEST', en: 'Italy', ar: 'إيطاليا', names: { en: ['Italy', 'Italian', 'Italians'], fr: ['Italie', 'italien', 'italienne', 'italiens'], ar: ['ايطاليا', 'ايطالي', 'ايطالية', 'ايطاليين'] } },
  HU: { region: 'DEST', en: 'Hungary', ar: 'المجر', names: { en: ['Hungary', 'Hungarian', 'Hungarians'], fr: ['Hongrie', 'hongrois', 'hongroise'], ar: ['مجر', 'مجري', 'هنغاريا', 'هنغاري'] } },
  FR: { region: 'DEST', en: 'France', ar: 'فرنسا', names: { en: ['France', 'French'], fr: ['France', 'français', 'française', 'français'], ar: ['فرنسا', 'فرنسي', 'فرنسية', 'فرنسيين'] } },
  DE: { region: 'DEST', en: 'Germany', ar: 'ألمانيا', names: { en: ['Germany', 'German', 'Germans'], fr: ['Allemagne', 'allemand', 'allemande', 'allemands'], ar: ['المانيا', 'الماني', 'المانية', 'المان'] } },
  NL: { region: 'DEST', en: 'Netherlands', ar: 'هولندا', names: { en: ['Netherlands', 'Dutch'], fr: ['Pays-Bas', 'néerlandais', 'néerlandaise'], ar: ['هولندا', 'هولندي', 'هولندية'] } },
  BE: { region: 'DEST', en: 'Belgium', ar: 'بلجيكا', names: { en: ['Belgium', 'Belgian', 'Belgians'], fr: ['Belgique', 'belge', 'belges'], ar: ['بلجيكا', 'بلجيكي', 'بلجيكية'] } },
  ES: { region: 'DEST', en: 'Spain', ar: 'إسبانيا', names: { en: ['Spain', 'Spanish'], fr: ['Espagne', 'espagnol', 'espagnole', 'espagnols'], ar: ['اسبانيا', 'اسباني', 'اسبانية'] } },
  SE: { region: 'DEST', en: 'Sweden', ar: 'السويد', names: { en: ['Sweden', 'Swedish'], fr: ['Suède', 'suédois', 'suédoise'], ar: ['سويد', 'سويدي', 'سويدية'] } },
  AT: { region: 'DEST', en: 'Austria', ar: 'النمسا', names: { en: ['Austria', 'Austrian', 'Austrians'], fr: ['Autriche', 'autrichien', 'autrichienne'], ar: ['نمسا', 'نمساوي', 'نمساوية'] } },
  UK: { region: 'DEST', en: 'United Kingdom', ar: 'المملكة المتحدة', names: { en: ['United Kingdom', 'UK', 'U.K.', 'Britain', 'British'], fr: ['Royaume-Uni', 'britannique', 'britanniques'], ar: ['بريطانيا', 'بريطاني', 'بريطانية', 'المملكة المتحدة'] } },
  CA: { region: 'DEST', en: 'Canada', ar: 'كندا', names: { en: ['Canada', 'Canadian', 'Canadians'], fr: ['Canada', 'canadien', 'canadienne', 'canadiens'], ar: ['كندا', 'كندي', 'كندية'] } },
  US: { region: 'DEST', en: 'United States', ar: 'الولايات المتحدة', names: { en: ['United States', 'U.S.', 'USA', 'American', 'Americans'], fr: ['États-Unis', 'américain', 'américaine', 'américains'], ar: ['الولايات المتحدة', 'اميركا', 'امريكا', 'امريكي', 'اميركي'] } },
  CH: { region: 'DEST', en: 'Switzerland', ar: 'سويسرا', names: { en: ['Switzerland', 'Swiss'], fr: ['Suisse', 'suisses'], ar: ['سويسرا', 'سويسري', 'سويسرية'] } },
  NO: { region: 'DEST', en: 'Norway', ar: 'النرويج', names: { en: ['Norway', 'Norwegian', 'Norwegians'], fr: ['Norvège', 'norvégien', 'norvégienne'], ar: ['نرويج', 'نرويجي', 'نرويجية'] } },
  DK: { region: 'DEST', en: 'Denmark', ar: 'الدنمارك', names: { en: ['Denmark', 'Danish', 'Danes'], fr: ['Danemark', 'danois', 'danoise'], ar: ['دنمارك', 'دنماركي', 'دنماركية'] } }
};

export const MENA_CODES = Object.keys(COUNTRIES).filter(c => COUNTRIES[c].region === 'MENA');

// Topics. en / fr entries are regex fragments (case-insensitive); ar entries are plain
// words (normalised like the text before matching).
export const TOPICS = {
  tnr: { en: ['transnational repression', 'cross-border repression', 'extradit\\w*', 'rendition', 'red notice', 'interpol', 'refoulement', 'forc(?:ibly|ed) (?:returned|deported|return)', 'in exile', 'exiled?', 'diaspora'], ar: ['القمع العابر للحدود', 'عابر للحدود', 'تسليم المطلوبين', 'تسليم معارض', 'إعادة قسرية', 'ترحيل قسري', 'نشرة حمراء', 'الإنتربول', 'انتربول', 'المنفى', 'المنفيين', 'الشتات'], fr: ['répression transnationale', 'extradi\\w*', 'notice rouge', 'interpol', 'refoulement', 'renvoi forcé', 'exil\\w*', 'diaspora'] },
  deportation: { en: ['deport\\w*', 'expel\\w*', 'expulsion', 'refoulement', 'forced return'], ar: ['ترحيل', 'إبعاد', 'طرد', 'إعادة قسرية'], fr: ['expuls\\w*', 'déport\\w*', 'refoulement', 'renvoi'] },
  detention: { en: ['arbitrar\\w+ (?:detention|arrest)', 'detain\\w*', 'arrest\\w*', 'enforced disappearance', 'disappear\\w*', 'imprison\\w*', 'jail\\w*', 'sentenced', 'incommunicado', 'pretrial', 'prison'], ar: ['اعتقال', 'احتجاز', 'اختفاء قسري', 'إخفاء قسري', 'سجن', 'حبس', 'توقيف'], fr: ['détention', 'arrestation', 'arrêté', 'disparition forcée', 'emprisonn\\w*', 'condamn\\w*', 'garde à vue'] },
  surveillance: { en: ['spyware', 'pegasus', 'predator', 'surveillance', 'hack\\w*', 'phishing', 'malware', 'wiretap\\w*'], ar: ['تجسس', 'بيغاسوس', 'مراقبة', 'اختراق', 'برامج التجسس', 'التصيد'], fr: ['logiciel espion', 'surveillance', 'piratage', 'pegasus', 'hameçonnage'] },
  online: { en: ['online harassment', 'doxx\\w*', 'smear campaign', 'cyberbull\\w*', 'troll\\w*', 'disinformation', 'online abuse', 'false news', 'cybercrime law'], ar: ['تحرش إلكتروني', 'تشهير', 'حملات تشويه', 'التنمر', 'الأخبار الكاذبة', 'جرائم المعلوماتية'], fr: ['harcèlement en ligne', 'doxxing', 'campagne de dénigrement', 'cyberharcèlement', 'désinformation', 'fausses nouvelles'] },
  family: { en: ['family members', 'relatives', 'reprisals?', 'retaliat\\w*', 'wife of', 'wives', 'spouse', 'parents of', 'brother of', 'sister of', 'mother of', 'father of'], ar: ['عائلة', 'أقارب', 'أسرة', 'انتقام', 'زوجة', 'شقيق', 'والد', 'والدة'], fr: ['famille', 'proches', 'représailles', 'épouse', 'frère de', 'père de'] },
  asylum: { en: ['asylum', 'refugee\\w*', 'migrant\\w*', 'migration', 'resettlement', 'non-refoulement', 'stateless'], ar: ['لجوء', 'لاجئ', 'لاجئين', 'مهاجر', 'هجرة', 'عديمي الجنسية'], fr: ['asile', 'réfugi\\w*', 'migrant\\w*', 'apatride'] },
  expression: { en: ['journalis\\w*', 'press freedom', 'freedom of expression', 'blogger\\w*', 'media worker', 'censorship', 'free speech'], ar: ['صحفي', 'صحافة', 'حرية التعبير', 'حرية الصحافة', 'مدون', 'رقابة'], fr: ['journalist\\w*', 'liberté de la presse', "liberté d'expression", 'blogueu\\w*', 'censure'] },
  torture: { en: ['torture', 'ill-treatment', 'death penalty', 'execut\\w*', 'capital punishment'], ar: ['تعذيب', 'سوء المعاملة', 'إعدام', 'عقوبة الإعدام'], fr: ['torture', 'mauvais traitements', 'peine de mort', 'exécut\\w*'] },
  lgbtq: { en: ['lgbt\\w*', 'same-sex', 'transgender', 'sexual orientation', 'gender identity', 'queer'], ar: ['مثلي', 'المثلية', 'مجتمع الميم', 'متحول'], fr: ['lgbt\\w*', 'homosexu\\w*', 'transgenre', 'orientation sexuelle'] },
  minorities: { en: ['minorit\\w+', 'copt\\w*', 'shia', "shi'a", 'amazigh', 'berber', 'nubian', 'kurd\\w*', 'yazidi', 'druze', 'alawite', "baha'?i", 'discriminat\\w+', 'racis\\w+'], ar: ['أقلية', 'أقليات', 'قبط', 'شيعة', 'أمازيغ', 'بربر', 'نوبي', 'كرد', 'إيزيدي', 'درزي', 'علوي', 'بهائي', 'تمييز'], fr: ['minorit\\w+', 'copte\\w*', 'chiite\\w*', 'amazigh', 'berbère', 'nubien\\w*', 'kurde\\w*', 'yézidi\\w*', 'discriminat\\w+', 'racisme'] },
  defenders: { en: ['human rights defenders?', 'activists?', 'civil society', 'ngo', 'opposition', 'dissidents?', 'lawyers?', 'human rights groups?'], ar: ['مدافع عن حقوق الإنسان', 'المدافعين عن حقوق الإنسان', 'ناشط', 'المجتمع المدني', 'معارض', 'محامي', 'منظمات حقوقية', 'حقوقي'], fr: ['défenseur\\w* des droits', 'militant\\w*', 'société civile', 'opposant\\w*', 'avocat\\w*', 'ong\\b'] },
  conflict: { en: ['war crimes', 'airstrikes?', 'civilian casualties', 'armed conflict', 'siege', 'famine', 'massacre', 'humanitarian'], ar: ['جرائم حرب', 'غارات', 'قصف', 'مدنيين', 'حصار', 'مجاعة', 'مجزرة', 'إنسانية'], fr: ['crimes de guerre', 'frappes aériennes', 'civils', 'siège', 'famine', 'massacre'] }
};

export const TOPIC_LABELS = {
  tnr: { en: 'Transnational repression', ar: 'القمع العابر للحدود' },
  deportation: { en: 'Deportation / return', ar: 'الترحيل / الإعادة' },
  detention: { en: 'Arrest & detention', ar: 'الاعتقال والاحتجاز' },
  surveillance: { en: 'Surveillance & hacking', ar: 'المراقبة والاختراق' },
  online: { en: 'Online harassment', ar: 'المضايقة الإلكترونية' },
  family: { en: 'Pressure on families', ar: 'الضغط على العائلات' },
  asylum: { en: 'Asylum & migration', ar: 'اللجوء والهجرة' },
  expression: { en: 'Press & expression', ar: 'الصحافة والتعبير' },
  torture: { en: 'Torture & death penalty', ar: 'التعذيب وعقوبة الإعدام' },
  lgbtq: { en: 'LGBTQ+', ar: 'مجتمع الميم' },
  minorities: { en: 'Minorities', ar: 'الأقليات' },
  defenders: { en: 'Defenders & civil society', ar: 'المدافعون والمجتمع المدني' },
  conflict: { en: 'Conflict & humanitarian', ar: 'النزاع والوضع الإنساني' }
};
