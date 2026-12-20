const CITIES_DATA = [
  {
    id: "tripoli",
    name: "طرابلس",
    nameEn: "Tripoli",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/tripoli.jpg",
    articleAr: "تُعد طرابلس العاصمة الليبية وأحد أقدم الموانئ المتوسطية؛ أسسها الفينيقيون باسم (أويا)، وتعاقبت عليها الحضارات الفينيقية والرومانية والإسلامية والحديثة، لتجمع بين المدينة القديمة والمعالم الحضرية.",
    articleEn: "Tripoli is Libya's capital and one of the oldest Mediterranean ports; founded by the Phoenicians as Oea, it blends its historic Old City with vibrant modern urban landmarks.",
    jihadIslamicAr: "دخلت طرابلس الفتح الإسلامي سنة 22هـ بقيادة عمرو بن العاص رضي الله عنه، وأصبحت ثغراً بحرياً ومركزاً لنشر الإسلام والعلوم العربية في شمال إفريقيا.",
    jihadIslamicEn: "Tripoli entered the Islamic conquests in 22 AH under Amr ibn al-As, becoming a key coastal frontier and center of Islamic learning in North Africa.",
    jihadOttomanAr: "شهدت طرابلس في العهد العثماني دفاعات بحرية متواصلة لحماية الساحل الليبي والميناء من الحملات الأوروبية وصون السيادة البحرية.",
    jihadOttomanEn: "During the Ottoman era, Tripoli maintained continuous naval defenses protecting the Libyan coast and harbor from European expeditions.",
    jihadLibyanAr: "تصدرت طرابلس مقاومة الغزو الإيطالي منذ عام 1911م في معارك الشط والهاني والمرقب، وقدمت تضحيات جسيمة حتى نيل الاستقلال.",
    jihadLibyanEn: "Tripoli stood at the forefront of resisting the Italian invasion starting in 1911 in the battles of Al-Shatt, Al-Hani, and Al-Marqab until independence.",
    companionsAr: "الصحابي الجليل رويفع بن ثابت الأنصاري رضي الله عنه، والصحابي عبد الله بن عمرو بن العاص رضي الله عنه في مرويات الفتح والعبور.",
    companionsEn: "Companions Ruwayfi' ibn Thabit al-Ansari and Abdullah ibn Amr ibn al-As (may Allah be pleased with them) according to early conquest accounts.",
    mujahideenAr: "خليفة بن عسكر، رمضان السويحلي، أحمد المريض، محمد فرحات الزاوي، وبشير السعداوي.",
    mujahideenEn: "Khalifa ibn Askar, Ramadan al-Suwayhli, Ahmad al-Murayyid, Muhammad Farhat al-Zawawi, and Bashir al-Sa'dawi.",
    heritageAr: "تنسج الروايات التراثية الطرابلسية حكايات أزقة المدينة القديمة وحماماتها وأسواقها الحرفية العتيقة، مثل حكايات الحرفيين والبحارة والصيادين الذين تناقلوا الأمثال الشعبية عبر الأجيال.",
    heritageEn: "Tripolitan folklore weaves tales of the Old City's alleys, traditional bathhouses, and artisan markets where craftsmen and sailors passed down proverbs across generations.",
    foods: [
      { nameAr: "الكسكسي الطرابلسي باللحم", nameEn: "Tripolitan Couscous", descAr: "كسكسي مطهو على البخار مع مرق اللحم والحمص والقرع والبطاطا.", descEn: "Steamed semolina served with spiced meat broth, chickpeas, pumpkin, and potatoes." },
      { nameAr: "الرشدة المكسرة بالقديد", nameEn: "Broken Rishda with Qadid", descAr: "عجينة رشدة تقليدية مطهوة مع القديد المجفف والبقوليات.", descEn: "Traditional rishda pasta cooked with sun-dried qadid meat and legumes." }
    ],
    lat: 32.8872,
    lon: 13.1913,
    defaultTemp: "19°C"
  },
  {
    id: "benghazi",
    name: "بنغازي",
    nameEn: "Benghazi",
    region: "الشرق الليبي",
    regionEn: "Eastern Libya",
    image: "assets/cities/benghazi.jpg",
    articleAr: "تقع بنغازي على ساحل البحر المتوسط في إقليم برقة شرق ليبيا، وتُعد مركزاً تجارياً وثقافياً وميناءً رئيسياً يرتبط بتاريخ برقة القديمة وتطوراتها الحديثة.",
    articleEn: "Benghazi sits on the Mediterranean coast in Cyrenaica, eastern Libya, serving as a major commercial, cultural, and maritime hub rooted in ancient Berenice.",
    jihadIslamicAr: "ارتبطت برقة وبنغازي بالفتوحات الإسلامية المبكرة ونشر القرآن الكريم والعلوم الشرعية عبر المساجد والزوايا والرباط الساحلي.",
    jihadIslamicEn: "Cyrenaica and Benghazi were linked to early Islamic conquests and the spread of Quranic and religious scholarship through mosques and coastal ribats.",
    jihadOttomanAr: "شكلت بنغازي خلال العهد العثماني قاعدة إدارية وبحرية مهمة لتأمين الساحل الشرقي وطرق القوافل بالتعاون مع الزوايا السنوسية.",
    jihadOttomanEn: "During the Ottoman era, Benghazi served as a key administrative and naval base securing the eastern coast and caravan routes.",
    jihadLibyanAr: "لعبت بنغازي دوراً محورياً في الجهاد الوطني ضد الاستعمار الإيطالي وإمداد ميادين القتال في برقة والجبل الأخضر.",
    jihadLibyanEn: "Benghazi played a pivotal role in the national jihad against Italian colonialism, supporting battlefronts across Cyrenaica and the Green Mountain.",
    companionsAr: "الصحابي الجليل رويفع بن ثابت الأنصاري رضي الله عنه (دفين البيضاء/برقة)، والصحابي زهير بن قيس البلوي رضي الله عنه.",
    companionsEn: "Companions Ruwayfi' ibn Thabit al-Ansari and Zuhayr ibn Qays al-Balawi (may Allah be pleased with them).",
    mujahideenAr: "عمر المختار، فضيل بوعمر، صالح الأطيوش، وحمد الساعدي البرعصي.",
    mujahideenEn: "Omar al-Mukhtar, Fudayl Bu Umar, Saleh al-Atiush, and Hamad al-Sa'idi al-Bar'asi.",
    heritageAr: "تتداخل في ذاكرة بنغازي حكايات الميناء والبحيرات الساحلية والمقاهي والأمثال الشعبية البرقاوية التي توثق كرم الضيافة وحياة البحر.",
    heritageEn: "Benghazi's memory blends tales of the harbor, coastal lagoons, historic cafes, and Cyrenaican proverbs celebrating hospitality and sea life.",
    foods: [
      { nameAr: "العصيدة الليبية بالرب", nameEn: "Libyan Asida", descAr: "عصيدة الدقيق المطبوخة وتُقدّم ساخنة مع رب التمر وزيت الزيتون.", descEn: "Cooked flour dough served warm with date syrup (rubb) and olive oil." },
      { nameAr: "المبطن الليبي", nameEn: "Mubattan", descAr: "شرائح بطاطس محشوة باللحم المفروم المتبل ومقلية حتى الذهبي.", descEn: "Spiced minced-meat-stuffed potato slices coated and fried golden crisp." }
    ],
    lat: 32.1190,
    lon: 20.0868,
    defaultTemp: "20°C"
  },
  {
    id: "misrata",
    name: "مصراتة",
    nameEn: "Misrata",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/misrata.jpg",
    articleAr: "تُعد مصراتة من أبرز المدن الساحلية التجارية والصناعية في غرب ليبيا، وتجمع بين النشاط البحري والزراعي والحرفي عبر تاريخها الطويل.",
    articleEn: "Misrata is a prominent commercial and industrial coastal city in western Libya, uniting maritime, agricultural, and artisan traditions.",
    jihadIslamicAr: "دخلت مصراتة في نطاق الفتوحات الإسلامية الأولى بشمال إفريقيا، وأسهم أهلها في حماية الثغور البحرية ونشر العلم الشرعي.",
    jihadIslamicEn: "Misrata joined the early Islamic conquests of North Africa, with its people defending coastal frontiers and spreading religious learning.",
    jihadOttomanAr: "شارك أبناء مصراتة خلال العهد العثماني في الدفاع عن السواحل والموانئ وتأمين حركة التجارة البرية والبحرية.",
    jihadOttomanEn: "During the Ottoman era, Misrata's residents helped defend ports and coasts while securing land and maritime trade.",
    jihadLibyanAr: "سطّرت مصراتة ملاحم بطولية ضد الغزو الإيطالي بقيادة رمضان السويحلي ورفاقه في معارك القرضابية وغيرها.",
    jihadLibyanEn: "Misrata wrote heroic chapters against the Italian invasion led by Ramadan al-Suwayhli and his companions, including the Battle of Qardabiya.",
    companionsAr: "مرويات مرور الصحابة والتابعين بالساحل الليبي أثناء الفتح المبكر، ومنهم الصحابي رويفع بن ثابت الأنصاري رضي الله عنه.",
    companionsEn: "Historical accounts of Companions passing along the Libyan coast during early conquests, including Ruwayfi' ibn Thabit al-Ansari.",
    mujahideenAr: "رمضان السويحلي، أحمد السويحلي، سعدون السويحلي، ومحمد فاضل السويحلي.",
    mujahideenEn: "Ramadan al-Suwayhli, Ahmad al-Suwayhli, Sa'dun al-Suwayhli, and Muhammad Fadil al-Suwayhli.",
    heritageAr: "تحتفظ مصراتة بموروث شعبي غني يشمل الحرف اليدوية والنسيج وحكايات البحر والأسواق القديمة التي تتناقلها العائلات.",
    heritageEn: "Misrata preserves a rich heritage of handicrafts, weaving, maritime stories, and historic markets passed down through families.",
    foods: [
      { nameAr: "البازين المصراتي", nameEn: "Misratan Bazin", descAr: "عجينة الشعير المتماسكة مع مرق اللحم والبيض المسلوق.", descEn: "Firm barley dough served with rich meat stew and boiled eggs." },
      { nameAr: "الرز بالخلطة", nameEn: "Spiced Rice with Nuts", descAr: "أرز متبل بالبهارات الليبية مع اللحم والمكسرات والزبيب.", descEn: "Spiced rice topped with tender meat, roasted nuts, and raisins." }
    ],
    lat: 32.3754,
    lon: 15.0925,
    defaultTemp: "20°C"
  },
  {
    id: "sabha",
    name: "سبها",
    nameEn: "Sabha",
    region: "الجنوب الليبي",
    regionEn: "Southern Libya",
    image: "assets/cities/sabha.jpg",
    articleAr: "تُعد سبها حاضرة الجنوب الليبي ومركزاً إدارياً واقتصادياً مهماً في إقليم فزان، حيث التقت طرق القوافل والواحات الصحراوية.",
    articleEn: "Sabha is the capital of southern Libya and a vital administrative and economic hub in Fezzan where caravan routes and desert oases meet.",
    jihadIslamicAr: "وصلت الفتوحات الإسلامية إلى فزان في القرن الأول الهجري بقيادة عقبة بن نافع الفهري رضي الله عنه، فانتشر الإسلام واللغة العربية في الواحات.",
    jihadIslamicEn: "Islamic conquests reached Fezzan in the 1st century AH under Uqba ibn Nafi al-Fihri, spreading Islam and Arabic across the oases.",
    jihadOttomanAr: "مثّلت سبها وفزان في العهد العثماني نقطة ارتكاز لتأمين مسالك القوافل الصحراوية وحفظ الأمن في الجنوب الليبي.",
    jihadOttomanEn: "In the Ottoman era, Sabha and Fezzan anchored security along trans-Saharan caravan routes across southern Libya.",
    jihadLibyanAr: "شارك أبناء فزان وسبها في مقاومة الاستعمار والدفاع عن الواحات والصحراء ببسالة حتى التحرير.",
    jihadLibyanEn: "The people of Fezzan and Sabha bravely resisted colonialism and defended the southern oases until liberation.",
    companionsAr: "الصحابي الجليل عقبة بن نافع الفهري رضي الله عنه، والصحابي نافع بن عبد القيس الفهري رضي الله عنه في فتوحات فزان.",
    companionsEn: "Companions Uqba ibn Nafi al-Fihri and Nafi ibn Abd al-Qays al-Fihri (may Allah be pleased with them) in the conquests of Fezzan.",
    mujahideenAr: "سيف النصر عبدالجليل، محمد بن عثمان، وعبدالسلام سيف النصر.",
    mujahideenEn: "Sayf al-Nasr Abd al-Jalil, Muhammad ibn Uthman, and Abd al-Salam Sayf al-Nasr.",
    heritageAr: "تزخر حكايات فزان وسبها بقصص القوافل الصحراوية والواحات والنخيل والضيافة الجنوبية الأصيلة.",
    heritageEn: "Tales of Fezzan and Sabha abound with desert caravan stories, palm oases, and authentic southern hospitality.",
    foods: [
      { nameAr: "الفتات الجنوبي", nameEn: "Southern Futtat", descAr: "خبز تقليدي مفتت يُسقى بمرق اللحم المتبل بالبهارات الصحراوية.", descEn: "Crumbled traditional bread soaked in richly spiced desert meat broth." },
      { nameAr: "المردومة الصحراوية", nameEn: "Marduma Bread", descAr: "خبز يُطهى تحت الرمل الساخن والجمر ويُقدّم مع السمن أو المرق.", descEn: "Traditional bread baked under hot sand and embers served with ghee or broth." }
    ],
    lat: 27.0377,
    lon: 14.4283,
    defaultTemp: "23°C"
  },
  {
    id: "ghadames",
    name: "غدامس",
    nameEn: "Ghadames",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/ghadames.jpg",
    articleAr: "تُعرف غدامس بلؤلؤة الصحراء، وهي واحة تاريخية عريقة ذات عمارة طينية فريدة ونظام ري وتبريد تقليدي جعلها من أبرز المواقع التراثية.",
    articleEn: "Known as the Pearl of the Desert, Ghadames is an ancient oasis famed for its mud-brick architecture and traditional cooling and irrigation systems.",
    jihadIslamicAr: "دخل الإسلام غدامس مبكراً وأسهم أهلها في نشر الدعوة الإسلامية عبر طرق التجارة الصحراوية نحو إفريقيا.",
    jihadIslamicEn: "Islam reached Ghadames early, and its people helped spread the faith along trans-Saharan trade routes into Africa.",
    jihadOttomanAr: "حافظت غدامس في العهد العثماني على دورها كمركز حدودي وتجاري آمن للقوافل بين الشمال والجنوب.",
    jihadOttomanEn: "During the Ottoman era, Ghadames maintained its role as a secure frontier and trade center for north-south caravans.",
    jihadLibyanAr: "دافع أهل غدامس وواحاتها عن مدينتهم وطرق القوافل وشاركوا في مسيرة الكفاح الوطني.",
    jihadLibyanEn: "The people of Ghadames defended their oasis and caravan routes and took part in the national struggle.",
    companionsAr: "مرويات الفتح المبكر في الشمال الإفريقي بقيادة الصحابي عقبة بن نافع الفهري رضي الله عنه.",
    companionsEn: "Accounts of early North African expeditions led by Companion Uqba ibn Nafi al-Fihri (may Allah be pleased with him).",
    mujahideenAr: "عبدالله بن يحيى، ومحمد بن عبدالله الغدامسي وأعيان الواحة.",
    mujahideenEn: "Abdullah ibn Yahya, Muhammad ibn Abdullah al-Ghadamisi, and oasis elders.",
    heritageAr: "تشتهر غدامس بقصة عين الفرس وأسطورة تأسيس الواحة، إضافة إلى الأزقة المسقوفة والبيوت المترابطة والاحتفالات التراثية.",
    heritageEn: "Ghadames is famous for the legend of Ain al-Faras spring, covered alleys, interconnected houses, and traditional festivals.",
    foods: [
      { nameAr: "كسكسي غدامس", nameEn: "Ghadamesi Couscous", descAr: "كسكسي ناعم بالقديد والكمون والتوابل الصحراوية.", descEn: "Fine couscous prepared with dried meat (qadid), cumin, and desert spices." },
      { nameAr: "الرفيسة الغدامسية", nameEn: "Ghadamesi Rafisa", descAr: "أكلة تراثية من العجين والتمر والسمن البلدي.", descEn: "Traditional dish made from flatbread, dates, and local ghee." }
    ],
    lat: 30.1333,
    lon: 9.5000,
    defaultTemp: "21°C"
  },
  {
    id: "zawiya",
    name: "الزاوية",
    nameEn: "Al-Zawiya",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/zawiya.jpg",
    articleAr: "تقع مدينة الزاوية على الساحل الغربي غرب طرابلس، وتُعد مركزاً سكانياً وتعليمياً واقتصادياً مهماً في سهل الجفارة.",
    articleEn: "Al-Zawiya lies on the western coast west of Tripoli, serving as a vital residential, educational, and economic hub in the Jefara Plain.",
    jihadIslamicAr: "شاركت الزاوية وسهل الجفارة منذ الفتح الإسلامي في نشر القرآن والعلوم الشرعية عبر الزوايا العلمية.",
    jihadIslamicEn: "Since the Islamic conquest, Al-Zawiya and the Jefara Plain fostered Quranic and religious learning through scholarly zawiyas.",
    jihadOttomanAr: "أسهمت الزاوية في العهد العثماني في حماية الساحل الغربي ودعم الاستقرار الزراعي والتجاري.",
    jihadOttomanEn: "During the Ottoman era, Al-Zawiya helped protect the western coast and sustain agricultural and commercial stability.",
    jihadLibyanAr: "سجلت الزاوية صفحات بارزة في الجهاد ضد الاحتلال الإيطالي بقيادة علمائها ومجاهديها.",
    jihadLibyanEn: "Al-Zawiya recorded distinguished chapters in the jihad against Italian occupation led by its scholars and fighters.",
    companionsAr: "مرويات مرور الصحابة والتابعين بالساحل الغربي أثناء فتح طرابلس وإفريقية.",
    companionsEn: "Accounts of Companions and Followers passing along the western coast during the conquests of Tripoli and Ifriqiya.",
    mujahideenAr: "محمد فرحات الزاوي، وعلي بن سعيد.",
    mujahideenEn: "Muhammad Farhat al-Zawawi and Ali ibn Sa'id.",
    heritageAr: "تضم الزاوية موروثاً اجتماعياً وثقافياً مرتبطاً بالزوايا العلمية والزراعة والبحر وحكايات الأجداد.",
    heritageEn: "Al-Zawiya holds a social and cultural heritage rooted in scholarly zawiyas, farming, sea traditions, and ancestral tales.",
    foods: [
      { nameAr: "الكسكسي بالخضار والقديد", nameEn: "Couscous with Vegetables & Qadid", descAr: "طبق تقليدي غني بالخضار الموسمية واللحم المجفف.", descEn: "Traditional couscous cooked with seasonal vegetables and dried meat." },
      { nameAr: "الشربة الليبية", nameEn: "Libyan Shorba", descAr: "حساء اللحم والطماطم والنعناع المجفف والحمص.", descEn: "Hearty meat and tomato soup seasoned with dried mint and chickpeas." }
    ],
    lat: 32.7522,
    lon: 12.7278,
    defaultTemp: "19°C"
  },
  {
    id: "derna",
    name: "درنة",
    nameEn: "Derna",
    region: "الشرق الليبي",
    regionEn: "Eastern Libya",
    image: "assets/cities/derna.jpg",
    articleAr: "تقع درنة في شرق ليبيا بين سفوح الجبل الأخضر والبحر المتوسط، وتتميز بعيون المياه والوادي والطابع المعماري والثقافي والأدبي.",
    articleEn: "Derna sits in eastern Libya between the Green Mountain slopes and the Mediterranean, famed for its freshwater springs, valley, and literary heritage.",
    jihadIslamicAr: "شهدت درنة والجبل الأخضر منذ فجر الإسلام حركة رباط وعلم ونشر للدعوة الإسلامية.",
    jihadIslamicEn: "Since early Islam, Derna and the Green Mountain were centers of frontier defense, scholarship, and Islamic propagation.",
    jihadOttomanAr: "مثّلت درنة ميناءً ومحطة بحرية مهمة في العهد العثماني لحماية الساحل الشرقي.",
    jihadOttomanEn: "Derna served as a key port and maritime station during the Ottoman era protecting the eastern coast.",
    jihadLibyanAr: "شهدت درنة ومحيطها الجبلي معارك مقاومة باسلة ضد الغزو الإيطالي في الجبل الأخضر.",
    jihadLibyanEn: "Derna and its surrounding mountains witnessed fierce resistance battles against the Italian invasion in Jebel Akhdar.",
    companionsAr: "الصحابي رويفع بن ثابت الأنصاري رضي الله عنه، والصحابي زهير بن قيس البلوي رضي الله عنه في إقليم برقة.",
    companionsEn: "Companions Ruwayfi' ibn Thabit al-Ansari and Zuhayr ibn Qays al-Balawi (may Allah be pleased with them) in Cyrenaica.",
    mujahideenAr: "عمر المختار، حسين بن طاهر، وعبدالحميد العبار.",
    mujahideenEn: "Omar al-Mukhtar, Hussain ibn Tahir, and Abd al-Hamid al-Abbar.",
    heritageAr: "تشتهر درنة بقصص عيون المياه والحدائق والبيوت القديمة والشعر والأدب الذي تغنى بجمال الوادي والبحر.",
    heritageEn: "Derna is celebrated for stories of its springs, gardens, historic homes, and poetry praising its valley and sea.",
    foods: [
      { nameAr: "الكسكسي بالسمك الدرناوي", nameEn: "Darnawi Fish Couscous", descAr: "كسكسي مطهو بمرق السمك المتبل بالثوم والكمون والفلفل.", descEn: "Couscous served with coastal fish broth seasoned with garlic, cumin, and chili." },
      { nameAr: "البوريك الدرناوي", nameEn: "Darnawi Burek", descAr: "رقائق عجين مقرمشة محشوة باللحم المفروم والبقدونس.", descEn: "Crispy pastry rolls filled with spiced minced meat and parsley." }
    ],
    lat: 32.7634,
    lon: 22.6367,
    defaultTemp: "19°C"
  },
  {
    id: "tobruk",
    name: "طبرق",
    nameEn: "Tobruk",
    region: "الشرق الليبي",
    regionEn: "Eastern Libya",
    image: "assets/cities/tobruk.jpg",
    articleAr: "تقع طبرق في أقصى شرق ليبيا على الساحل المتوسطي، وتتميز بميناء طبيعي عميق وموقع بحري وتجاري مهم.",
    articleEn: "Tobruk is situated in far eastern Libya on the Mediterranean coast, distinguished by its deep natural harbor and strategic maritime setting.",
    jihadIslamicAr: "كانت سواحل طبرق بوابة لعبور جيوش الفتح الإسلامي ورباط المجاهدين في المشرق الليبي.",
    jihadIslamicEn: "Tobruk's shores served as a gateway for early Islamic conquest forces and coastal defenders in eastern Libya.",
    jihadOttomanAr: "حظيت طبرق بأهمية بحرية في العهد العثماني بفضل مرساها الطبيعي العميق وموقعها الحدودي.",
    jihadOttomanEn: "Tobruk held maritime significance in the Ottoman period due to its deep natural anchorage and border position.",
    jihadLibyanAr: "ارتبطت المنطقة الشرقية حول طبرق بحركة المقاومة الوطنية والدفاع عن الأرض والحدود الشرقية.",
    jihadLibyanEn: "The eastern region around Tobruk was closely tied to national resistance defending the land and eastern frontiers.",
    companionsAr: "مرويات عبور الصحابة والتابعين في فتوحات برقة والساحل الشرقي.",
    companionsEn: "Accounts of Companions and Followers passing through during the conquests of Cyrenaica and the eastern coast.",
    mujahideenAr: "عمر المختار ورفاقه من مجاهدي البادية الشرقية والبطنان.",
    mujahideenEn: "Omar al-Mukhtar and mujahideen from the eastern desert and Al-Butnan.",
    heritageAr: "تتجلى حكايات طبرق في حياة الصيادين والميناء الطبيعي والبادية المحيطة التي تجمع بين البحر والصحراء.",
    heritageEn: "Tobruk's stories reflect fishermen's lives, its natural harbor, and the surrounding steppe uniting sea and desert.",
    foods: [
      { nameAr: "المكرونة المبكبكة باللحم", nameEn: "Libyan Mbakbaka", descAr: "مكرونة مطهوة في صلصة الطماطم الغنية وقطع اللحم والتوابل.", descEn: "Pasta simmered in a rich spiced tomato sauce with tender meat pieces." },
      { nameAr: "الرز البخاري الليبي", nameEn: "Libyan Spiced Rice", descAr: "أرز مطهو مع اللحم الضاني والبهارات الشرقية.", descEn: "Fragrant rice cooked with lamb and eastern Libyan spices." }
    ],
    lat: 32.0769,
    lon: 23.9586,
    defaultTemp: "20°C"
  },
  {
    id: "al-bayda",
    name: "البيضاء",
    nameEn: "Al-Bayda",
    region: "الشرق الليبي",
    regionEn: "Eastern Libya",
    image: "assets/cities/al-bayda.jpg",
    articleAr: "تقع البيضاء في قلب الجبل الأخضر على هضبة مرتفعة، وتتميز بغاباتها ومناخها المعتدل وقربها من المواقع الأثرية في برقة.",
    articleEn: "Al-Bayda sits in the heart of Jebel Akhdar on a high plateau, noted for its forests, cool climate, and proximity to ancient Cyrene.",
    jihadIslamicAr: "تحتضن البيضاء ضريح الصحابي الجليل رويفع بن ثابت الأنصاري رضي الله عنه، وتُعد منارة للعلم الشرعي في الجبل الأخضر.",
    jihadIslamicEn: "Al-Bayda houses the tomb of Companion Ruwayfi' ibn Thabit al-Ansari (may Allah be pleased with him) and is a beacon of Islamic learning.",
    jihadOttomanAr: "احتضنت البيضاء الزاوية السنوسية الأم في العهد العثماني وكانت مركزاً للتربية والإصلاح وتأمين الجبل الأخضر.",
    jihadOttomanEn: "During the Ottoman era, Al-Bayda hosted the mother Sanusi zawiya, serving as a center of education and stability in Jebel Akhdar.",
    jihadLibyanAr: "يُعد الجبل الأخضر والبيضاء مسرحاً رئيسياً لحروب الجهاد الليبي بقيادة شيخ الشهداء عمر المختار.",
    jihadLibyanEn: "Jebel Akhdar and Al-Bayda formed the main theater of the Libyan jihad led by Omar al-Mukhtar.",
    companionsAr: "الصحابي الجليل رويفع بن ثابت الأنصاري رضي الله عنه (مدفون في مدينة البيضاء).",
    companionsEn: "Companion Ruwayfi' ibn Thabit al-Ansari (may Allah be pleased with him), buried in Al-Bayda.",
    mujahideenAr: "عمر المختار، حسين الجويفي، والفضيل بوعمر.",
    mujahideenEn: "Omar al-Mukhtar, Hussain al-Juwayfi, and Al-Fudayl Bu Umar.",
    heritageAr: "تجمع حكايات البيضاء بين الموروث البدوي والجبلي في برقة وقصص الفروسية والكرم في ربوع الجبل الأخضر.",
    heritageEn: "Al-Bayda's tales unite Bedouin and mountain traditions of Cyrenaica with stories of chivalry and hospitality.",
    foods: [
      { nameAr: "العصيدة الجبلية بالعسل", nameEn: "Mountain Asida with Honey", descAr: "عصيدة ساخنة تُقدّم مع عسل الجبل الأخضر والسمن البلدي.", descEn: "Warm asida served with Green Mountain honey and local ghee." },
      { nameAr: "الفتات البرقاوي", nameEn: "Cyrenaican Futtat", descAr: "رقائق خبز الصاج مع مرق اللحم والحلبة والتوابل.", descEn: "Flatbread pieces served with spiced meat broth and fenugreek." }
    ],
    lat: 32.7627,
    lon: 21.7551,
    defaultTemp: "16°C"
  },
  {
    id: "gharyan",
    name: "غريان",
    nameEn: "Gharyan",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/gharyan.jpg",
    articleAr: "تُعد غريان من أبرز مدن جبل نفوسة جنوب طرابلس، وتتميز بمرتفعاتها ومناخها الجبلي وتنوع طرازها المعماري.",
    articleEn: "Gharyan is a prominent mountain city in the Nafusa Mountains south of Tripoli, known for its highlands and unique architecture.",
    jihadIslamicAr: "دخلت غريان وجبل نفوسة في الإسلام مبكراً، وأسهم أهلها في ترسيخ العلوم الإسلامية والعربية في الجبل الغربي.",
    jihadIslamicEn: "Gharyan and the Nafusa Mountains embraced Islam early, fostering Islamic and Arabic scholarship across the western highlands.",
    jihadOttomanAr: "كانت غريان مركزاً إدارياً وعسكرياً مهماً في جبل نفوسة خلال العهد العثماني.",
    jihadOttomanEn: "Gharyan served as an important administrative and military hub in the Nafusa Mountains during the Ottoman era.",
    jihadLibyanAr: "لعبت غريان دوراً محورياً في الجهاد ضد الاستعمار الإيطالي وكانت من أبرز معاقل المجاهدين في الجبل الغربي.",
    jihadLibyanEn: "Gharyan played a central role in resisting Italian colonialism as a stronghold of mujahideen in the Western Mountain.",
    companionsAr: "مرويات وصول طلائع الفتح الإسلامي إلى جبل نفوسة والغرب الليبي.",
    companionsEn: "Accounts of early Islamic conquest vanguards reaching the Nafusa Mountains and western Libya.",
    mujahideenAr: "الهادي كعبار، محمد فرحات الزاوي، ومجاهدو معركة جندوبة.",
    mujahideenEn: "Al-Hadi Ka'bar, Muhammad Farhat al-Zawawi, and fighters of the Battle of Janduba.",
    heritageAr: "تشتهر غريان بحكايات المساكن المحفورة تحت الأرض وحرف الفخار والخزف والموروث الجبلي العريق.",
    heritageEn: "Gharyan is famous for its subterranean troglodyte dwellings, traditional pottery crafts, and mountain folklore.",
    foods: [
      { nameAr: "البازين الغرياني", nameEn: "Gharyani Bazin", descAr: "بازين الشعير التقليدي مع مرق اللحم والبطاطا والبيض.", descEn: "Traditional barley bazin served with meat gravy, potatoes, and boiled eggs." },
      { nameAr: "الزميتة الجبلية", nameEn: "Mountain Zammita", descAr: "دقيق الشعير المحمص الممزوج بزيت الزيتون والماء والتمر.", descEn: "Roasted barley flour mixed with olive oil, water, and dates." }
    ],
    lat: 32.1667,
    lon: 13.0167,
    defaultTemp: "16°C"
  },
  {
    id: "zintan",
    name: "الزنتان",
    nameEn: "Zintan",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/zintan.jpg",
    articleAr: "تقع الزنتان في جبل نفوسة جنوب غرب طرابلس، وتتميز بطبيعتها الجبلية وتاريخها الاجتماعي والثقافي الممتد.",
    articleEn: "Zintan is located in the Nafusa Mountains southwest of Tripoli, noted for its rugged mountain terrain and deep social heritage.",
    jihadIslamicAr: "أسهمت الزنتان ومحيطها الجبلي منذ الفتوحات الإسلامية في حفظ القرآن والعلوم الشرعية.",
    jihadIslamicEn: "Since the Islamic conquests, Zintan and its mountain surroundings preserved Quranic and religious learning.",
    jihadOttomanAr: "شارك أهل الزنتان في العهد العثماني في تأمين المسالك الجبلية وطرق القوافل نحو الحمادة وفزان.",
    jihadOttomanEn: "During the Ottoman era, Zintan's people helped secure mountain passes and caravan trails toward Al-Hamada and Fezzan.",
    jihadLibyanAr: "شارك أبناء الزنتان في معارك الجهاد الوطني في الجبل الغربي والمنطقة الغربية دفاعاً عن الأرض والاستقلال.",
    jihadLibyanEn: "Zintan's fighters joined national jihad battles across the Western Mountain and western region for independence.",
    companionsAr: "مرويات الفتح المبكر في جبل نفوسة والغرب الليبي.",
    companionsEn: "Early Islamic conquest narratives in the Nafusa Mountains and western Libya.",
    mujahideenAr: "مجاهدو الزنتان في معارك الجبل الغربي والشط والهاني.",
    mujahideenEn: "Zintani mujahideen in the battles of the Western Mountain, Al-Shatt, and Al-Hani.",
    heritageAr: "تحفظ الزنتان روايات الموروث الجبلي والقصص الاجتماعية والأهازيج التقليدية المرتبطة بحياة الجبل.",
    heritageEn: "Zintan preserves mountain folklore, social stories, and traditional chants tied to highland life.",
    foods: [
      { nameAr: "الكسكسي الجبلي بالقديد", nameEn: "Highland Couscous with Qadid", descAr: "كسكسي مطهو بالبخار مع اللحم المجفف والحمص.", descEn: "Steamed couscous prepared with dried qadid meat and chickpeas." },
      { nameAr: "خبز التنور الجبلي", nameEn: "Mountain Tannour Bread", descAr: "خبز تقليدي يُخبز في التنور ويُقدّم مع زيت الزيتون.", descEn: "Traditional clay-oven bread served with pure olive oil." }
    ],
    lat: 31.9319,
    lon: 12.2519,
    defaultTemp: "17°C"
  },
  {
    id: "mizda",
    name: "مزدة",
    nameEn: "Mizda",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/mizda.jpg",
    articleAr: "تقع مزدة جنوب جبل نفوسة وتشكل همزة وصل تاريخية بين الجبل الغربي والحمادة الحمراء وفزان.",
    articleEn: "Mizda lies south of the Nafusa Mountains, acting as a historic bridge between the Western Mountain, Al-Hamada al-Hamra, and Fezzan.",
    jihadIslamicAr: "شكلت مزدة ممراً لقوافل الدعوة والفتح الإسلامي المتجهة من الساحل نحو فزان والصحراء.",
    jihadIslamicEn: "Mizda served as a corridor for Islamic expeditions and envoys traveling from the coast toward Fezzan and the Sahara.",
    jihadOttomanAr: "أدّت مزدة دوراً محورياً في العهد العثماني كمحطة لتأمين القوافل بين طرابلس وفزان.",
    jihadOttomanEn: "Mizda played a key role in the Ottoman period as a station securing caravans between Tripoli and Fezzan.",
    jihadLibyanAr: "كان لمزدة ومحيطها دور بارز في حركة المقاومة وتأمين مسارات القوافل والمجاهدين بين الشمال والجنوب.",
    jihadLibyanEn: "Mizda and its surroundings played a vital role in resistance and securing supply routes between north and south.",
    companionsAr: "مرويات عبور حملات الفتح المبكر نحو فزان بقيادة عقبة بن نافع الفهري رضي الله عنه.",
    companionsEn: "Accounts of early conquest expeditions passing toward Fezzan under Uqba ibn Nafi al-Fihri.",
    mujahideenAr: "مجاهدو مزدة والحمادة الحمراء في دعم جبهات الجهاد.",
    mujahideenEn: "Mujahideen of Mizda and Al-Hamada al-Hamra supporting resistance fronts.",
    heritageAr: "تروي حكايات مزدة قصص القوافل والواحات والآبار والالتقاء الثقافي بين أهل الجبل والصحراء.",
    heritageEn: "Mizda's tales recount caravans, oases, desert wells, and cultural encounters between mountain and desert peoples.",
    foods: [
      { nameAr: "الفتات بالقديد", nameEn: "Futtat with Qadid", descAr: "خبز مقطع يُطهى بمرق القديد والتوابل المحلية.", descEn: "Flatbread pieces simmered in spiced dried-meat broth." },
      { nameAr: "العصيدة بالسمن البلدي", nameEn: "Asida with Local Ghee", descAr: "عصيدة تقليدية تُقدّم مع السمن والرب.", descEn: "Traditional asida served with local ghee and date syrup." }
    ],
    lat: 31.4456,
    lon: 12.9847,
    defaultTemp: "19°C"
  },
  {
    id: "khoms",
    name: "الخمس",
    nameEn: "Al-Khoms",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/khoms.jpg",
    articleAr: "تقع الخمس على الساحل الغربي وتجاور مدينة لبدة الكبرى الأثرية التاريخية، مما يمنحها قيمة حضارية وسياحية وبحرية بارزة.",
    articleEn: "Al-Khoms sits on the western coast adjacent to the ancient ruins of Leptis Magna, giving it remarkable archaeological and maritime heritage.",
    jihadIslamicAr: "دخلت الخمس ولبدة ضمن الفتوحات الإسلامية الأولى في إقليم طرابلس وأسهم أهلها في حماية الثغور.",
    jihadIslamicEn: "Al-Khoms and Leptis entered the early Islamic conquests of Tripolitania, with residents guarding the coastal frontiers.",
    jihadOttomanAr: "شهدت الخمس والمرقب في العهد العثماني تحصينات ساحلية لحماية الموانئ من الاعتداءات البحرية.",
    jihadOttomanEn: "During the Ottoman era, Al-Khoms and Al-Marqab saw coastal fortifications protecting ports from naval raids.",
    jihadLibyanAr: "شهدت الخمس ومعركة المرقب بطولات خالدة في مقاومة الغزو الإيطالي عام 1911م.",
    jihadLibyanEn: "Al-Khoms and the Battle of Al-Marqab witnessed immortal heroism resisting the Italian invasion in 1911.",
    companionsAr: "مرويات مرور الصحابة والتابعين بالساحل الطرابلسي أثناء الفتح الإسلامي.",
    companionsEn: "Accounts of Companions and Followers passing along the Tripolitanian coast during the Islamic conquest.",
    mujahideenAr: "مجاهدو معركة المرقب والخمس ومسلاتة.",
    mujahideenEn: "Mujahideen of the Battle of Al-Marqab, Al-Khoms, and Msallata.",
    heritageAr: "تختلط حكايات الخمس بآثار لبدة وأشجار النخيل والزيتون والساحل المتوسطي الهادئ.",
    heritageEn: "Al-Khoms's stories intertwine with Leptis Magna's ruins, palm and olive groves, and the calm Mediterranean shore.",
    foods: [
      { nameAr: "الكسكسي بالسمك", nameEn: "Coastal Fish Couscous", descAr: "كسكسي الساحل الغربي مع مرق السمك الطازج والتوابل.", descEn: "Western coastal couscous served with fresh spiced fish broth." },
      { nameAr: "البازين بزيت الزيتون", nameEn: "Bazin with Olive Oil", descAr: "بازين تقليدي مع مرق اللحم وزيت الزيتون البكر.", descEn: "Traditional bazin served with meat stew and virgin olive oil." }
    ],
    lat: 32.6486,
    lon: 14.2619,
    defaultTemp: "19°C"
  },
  {
    id: "surt",
    name: "سرت",
    nameEn: "Sirte",
    region: "الوسط الليبي",
    regionEn: "Central Libya",
    image: "assets/cities/surt.jpg",
    articleAr: "تقع سرت على خليج سرت في وسط الساحل الليبي، وتشكل نقطة التقاء جغرافية وتاريخية بين غرب ليبيا وشرقها.",
    articleEn: "Sirte sits on the Gulf of Sirte in central Libya, forming a geographic and historic meeting point between western and eastern Libya.",
    jihadIslamicAr: "مثّلت سرت محطة رئيسية على طريق الفتوحات الإسلامية الرابط بين برقة وطرابلس منذ القرن الأول الهجري.",
    jihadIslamicEn: "Sirte served as a major station along the Islamic conquest route linking Cyrenaica and Tripolitania since the 1st century AH.",
    jihadOttomanAr: "حافظت سرت في العهد العثماني على تأمين الطريق الساحلي الرابط بين شرق البلاد وغربها.",
    jihadOttomanEn: "During the Ottoman era, Sirte secured the coastal corridor linking the eastern and western regions.",
    jihadLibyanAr: "ساهم أبناء سرت والقبائل المحيطة بها في مسيرة الجهاد الوطني ومقاومة الاستعمار في معركة القرضابية التاريخية.",
    jihadLibyanEn: "Sirte's residents and surrounding tribes contributed to the national jihad, notably in the historic Battle of Qardabiya.",
    companionsAr: "مرويات عبور الصحابة والتابعين بين برقة وطرابلس في الفتوحات المبكرة.",
    companionsEn: "Accounts of Companions and Followers traversing between Cyrenaica and Tripoli during early conquests.",
    mujahideenAr: "صفوت بيك، رمضان السويحلي، ومجاهدو معركة القرضابية الكبرى.",
    mujahideenEn: "Safwat Bey, Ramadan al-Suwayhli, and mujahideen of the Great Battle of Qardabiya.",
    heritageAr: "تتميز حكايات سرت بطابع الساحل والبادية وحياة الصيد والرعي والأمثال الشعبية المتداولة في المنطقة الوسطى.",
    heritageEn: "Sirte's stories blend coastal and Bedouin traditions, fishing, herding, and proverbs of central Libya.",
    foods: [
      { nameAr: "المكرونة الجارية باللحم", nameEn: "Brothy Meat Pasta", descAr: "مكرونة مطهوة بمرق اللحم الضاني والطماطم والفلفل.", descEn: "Pasta simmered in lamb, tomato, and chili broth." },
      { nameAr: "الرز بالخلطة والقديد", nameEn: "Spiced Rice with Qadid", descAr: "أرز متبل بالبهارات مع اللحم المجفف.", descEn: "Spiced rice cooked with traditional dried meat." }
    ],
    lat: 31.2089,
    lon: 16.5887,
    defaultTemp: "20°C"
  },
  {
    id: "ajdabiya",
    name: "أجدابيا",
    nameEn: "Ajdabiya",
    region: "الشرق الليبي",
    regionEn: "Eastern Libya",
    image: "assets/cities/ajdabiya.jpg",
    articleAr: "تُعد أجدابيا مدينة تاريخية واستراتيجية تربط الساحل الشرقي بالواحات الداخلية والجنوب، وتضم معالم إسلامية وتاريخية قديمة.",
    articleEn: "Ajdabiya is a historic strategic city linking the eastern coast with interior oases and the south, home to ancient Islamic monuments.",
    jihadIslamicAr: "ازدهرت أجدابيا في العصور الإسلامية المبكرة وبُني فيها مسجدها العتيق، وكانت منطلقاً للقوافل والدعاة نحو الواحات.",
    jihadIslamicEn: "Ajdabiya flourished in early Islamic eras with its historic mosque, serving as a hub for caravans and scholars heading to the oases.",
    jihadOttomanAr: "مثّلت أجدابيا عقدة مواصلات مهمة في العهد العثماني لربط برقة بالواحات الجنوبية.",
    jihadOttomanEn: "Ajdabiya acted as a key transport junction in the Ottoman era linking Cyrenaica with southern oases.",
    jihadLibyanAr: "كان لأجدابيا والمنطقة المحيطة بها دور بارز في تحركات المجاهدين وطرق الإمداد والمقاومة في برقة.",
    jihadLibyanEn: "Ajdabiya and its surroundings played a prominent role in mujahideen movements and supply routes in Cyrenaica.",
    companionsAr: "مرويات الفتح الإسلامي لإقليم برقة والواحات الشرقية في القرن الأول الهجري.",
    companionsEn: "Accounts of the Islamic conquest of Cyrenaica and eastern oases in the 1st century AH.",
    mujahideenAr: "صالح الأطيوش، وعمر المختار ورفاقه في جبهات برقة.",
    mujahideenEn: "Saleh al-Atiush, Omar al-Mukhtar, and their companions on Cyrenaican fronts.",
    heritageAr: "ترتبط حكايات أجدابيا بمسجدها التاريخي وطرق القوافل والبادية وموروث الضيافة والشعر الشعبي.",
    heritageEn: "Ajdabiya's lore centers on its historic mosque, caravan routes, desert hospitality, and folk poetry.",
    foods: [
      { nameAr: "المفروكة البرقاوية", nameEn: "Cyrenaican Mafruka", descAr: "خبز مقطع يُمزج بالمرق واللحم والتوابل البدوية.", descEn: "Chopped flatbread blended with meat broth and Bedouin spices." },
      { nameAr: "العصيدة بالرب", nameEn: "Asida with Date Rubb", descAr: "عصيدة الدقيق التقليدية مع رب التمر والزيت.", descEn: "Traditional flour asida served with date syrup and oil." }
    ],
    lat: 30.7554,
    lon: 20.2263,
    defaultTemp: "21°C"
  },
  {
    id: "zliten",
    name: "زليتن",
    nameEn: "Zliten",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/zliten.jpg",
    articleAr: "تُعرف زليتن ببساتين النخيل والزيتون ومكانتها العلمية والدينية والتاريخية على الساحل الغربي لليبيا.",
    articleEn: "Zliten is renowned for its palm and olive groves and its scholarly, religious, and historic stature on Libya's western coast.",
    jihadIslamicAr: "اشتهرت زليتن بالمدارس القرآنية والزوايا العلمية التي خرّجت حفظة القرآن والعلماء عبر القرون.",
    jihadIslamicEn: "Zliten became famous for Quranic schools and scholarly zawiyas that graduated Quran memorizers and scholars for centuries.",
    jihadOttomanAr: "أسهمت زليتن في العهد العثماني في دعم الاستقرار العلمي والزراعي وحماية الساحل.",
    jihadOttomanEn: "During the Ottoman era, Zliten contributed to scholarly and agricultural stability and coastal defense.",
    jihadLibyanAr: "برز في زليتن عدد من العلماء والمجاهدين الذين أسهموا في التوعية والمقاومة الوطنية ضد الاستعمار.",
    jihadLibyanEn: "Zliten produced scholars and mujahideen who led national awareness and resistance against colonialism.",
    companionsAr: "مرويات مرور الصحابة والتابعين بالساحل الغربي في الفتح الإسلامي.",
    companionsEn: "Accounts of Companions and Followers passing along the western coast during the Islamic conquest.",
    mujahideenAr: "علماء ومجاهدو زليتن في معارك الساحل الغربي والقرضابية.",
    mujahideenEn: "Scholars and mujahideen of Zliten in the battles of the western coast and Qardabiya.",
    heritageAr: "تزخر زليتن بحكايات بساتين النخيل والزيتون والكتاتيب والمجالس العلمية والتراث الشعبي الأصيل.",
    heritageEn: "Zliten is rich in stories of palm and olive orchards, Quranic kuttabs, scholarly councils, and authentic folklore.",
    foods: [
      { nameAr: "البازين الزليتني", nameEn: "Zliteni Bazin", descAr: "بازين الشعير المطبوخ مع مرق اللحم والتوابل الليبية.", descEn: "Cooked barley bazin served with spiced Libyan meat stew." },
      { nameAr: "الكسكسي بالبصلة", nameEn: "Couscous with Caramelized Onions", descAr: "كسكسي باللحم والحمص والبصل المتبل بالقرفة.", descEn: "Couscous topped with meat, chickpeas, and cinnamon-spiced onions." }
    ],
    lat: 32.4674,
    lon: 14.5687,
    defaultTemp: "20°C"
  },
  {
    id: "zuwara",
    name: "زوارة",
    nameEn: "Zuwara",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/zuwara.jpg",
    articleAr: "تقع زوارة في أقصى الغرب الليبي على الساحل المتوسطي، وتتميز بخصائصها البحرية والثقافية والمعمارية المميزة.",
    articleEn: "Zuwara lies in far northwestern Libya on the Mediterranean coast, noted for its maritime traditions, culture, and coastal architecture.",
    jihadIslamicAr: "دخلت زوارة في الإسلام مع الفتوحات الأولى وأسهم أهلها في الرباط البحري وحفظ الثغور الغربية.",
    jihadIslamicEn: "Zuwara embraced Islam during the early conquests, with its people guarding the western maritime frontiers.",
    jihadOttomanAr: "مثّلت زوارة ميناءً وثغراً غربياً مهماً في العهد العثماني لحماية السواحل.",
    jihadOttomanEn: "Zuwara served as an important western port and frontier post protecting coasts in the Ottoman period.",
    jihadLibyanAr: "شارك أهل زوارة في الدفاع عن الساحل الغربي والوطن ضمن صفوف المقاومة الوطنية.",
    jihadLibyanEn: "Zuwara's people defended the western coast and homeland within national resistance ranks.",
    companionsAr: "مرويات الفتح المبكر في أقصى الغرب الليبي والساحل المتوسطي.",
    companionsEn: "Early Islamic conquest accounts in far western Libya and the Mediterranean coast.",
    mujahideenAr: "مجاهدو زوارة والساحل الغربي في مقاومة الغزو الإيطالي.",
    mujahideenEn: "Mujahideen of Zuwara and the western coast resisting the Italian invasion.",
    heritageAr: "تحمل زوارة حكايات البحر والميناء والعمارة الساحلية واللغة والتقاليد المحلية الأصيلة.",
    heritageEn: "Zuwara carries tales of the sea, fishing harbor, coastal architecture, and authentic local traditions.",
    foods: [
      { nameAr: "الكسكسي بالسمك الزواري", nameEn: "Zuwara Fish Couscous", descAr: "كسكسي بحري يُعدّ بالسمك الطازج والكمون والثوم.", descEn: "Seafood couscous prepared with fresh catch, cumin, and garlic." },
      { nameAr: "الرشدة البحرية", nameEn: "Seafood Rishda", descAr: "معكرونة تقليدية بصلصة السمك والتوابل الساحلية.", descEn: "Traditional noodles served with coastal spiced fish sauce." }
    ],
    lat: 32.9312,
    lon: 12.0820,
    defaultTemp: "19°C"
  },
  {
    id: "nalut",
    name: "نالوت",
    nameEn: "Nalut",
    region: "الغرب الليبي",
    regionEn: "Western Libya",
    image: "assets/cities/nalut.jpg",
    articleAr: "تقع نالوت على حافة جبل نفوسة، وتشتهر بقصرها التاريخي ومخازن الحبوب القديمة وإطلالاتها الجبلية الواسعة.",
    articleEn: "Nalut sits on the edge of the Nafusa escarpment, famous for its ancient fortified granary (qsar) and sweeping mountain views.",
    jihadIslamicAr: "ارتبطت نالوت منذ الفتوحات الإسلامية بنشر العلم الشرعي وحفظ القرآن الكريم في قصور الجبل.",
    jihadIslamicEn: "Since the Islamic conquests, Nalut fostered religious scholarship and Quran preservation in its mountain qsars.",
    jihadOttomanAr: "مثّلت نالوت حصناً حدودياً غربياً مهماً في جبل نفوسة خلال العهد العثماني.",
    jihadOttomanEn: "Nalut served as a strategic western frontier fortress in the Nafusa Mountains during the Ottoman era.",
    jihadLibyanAr: "دافع أبناء نالوت والجبل الغربي عن قراهم وقصورهم وشاركوا بقيادة خليفة بن عسكر في الجهاد الوطني.",
    jihadLibyanEn: "The people of Nalut defended their mountain towns and fought under Khalifa ibn Askar in the national jihad.",
    companionsAr: "مرويات الفتح المبكر في جبل نفوسة والحدود الغربية.",
    companionsEn: "Accounts of early Islamic conquests in the Nafusa Mountains and western frontier.",
    mujahideenAr: "خليفة بن عسكر ومجاهدو نالوت والجبل الغربي.",
    mujahideenEn: "Khalifa ibn Askar and mujahideen of Nalut and the Western Mountain.",
    heritageAr: "تبرز في نالوت قصة القصر الجبلي وطريقة تخزين المؤن والغلال وحكايات الجبل العريقة.",
    heritageEn: "Nalut highlights the story of its fortified granary, traditional grain storage, and ancient highland lore.",
    foods: [
      { nameAr: "الكسكسي الجبلي بزيت الزيتون", nameEn: "Nalut Olive Oil Couscous", descAr: "كسكسي الشعير والقمح مع الخضار وزيت الزيتون الجبلي.", descEn: "Barley and wheat couscous with vegetables and mountain olive oil." },
      { nameAr: "البازين الجبلي", nameEn: "Highland Bazin", descAr: "بازين الشعير التقليدي مع مرق اللحم.", descEn: "Traditional barley bazin served with rich meat gravy." }
    ],
    lat: 31.8685,
    lon: 10.9819,
    defaultTemp: "16°C"
  },
  {
    id: "ubari",
    name: "أوباري",
    nameEn: "Ubari",
    region: "الجنوب الليبي",
    regionEn: "Southern Libya",
    image: "assets/cities/ubari.jpg",
    articleAr: "تقع أوباري في جنوب غرب ليبيا في قلب الصحراء، وتشتهر ببحيراتها المحاطة بالكثبان الرملية والواحات.",
    articleEn: "Ubari lies in southwestern Libya in the heart of the Sahara, famous for its oasis lakes surrounded by towering sand dunes.",
    jihadIslamicAr: "وصلت طلائع الفتح الإسلامي إلى وادي الحياة وفزان في القرن الأول الهجري فعمّ الإسلام ربوع الواحات.",
    jihadIslamicEn: "Early Islamic conquest vanguards reached Wadi al-Hayat and Fezzan in the 1st century AH, spreading Islam across the oases.",
    jihadOttomanAr: "ساهمت واحات أوباري في العهد العثماني في تأمين القوافل الصحراوية العابرة لوادي الحياة.",
    jihadOttomanEn: "During the Ottoman period, Ubari's oases helped secure trans-Saharan caravans crossing Wadi al-Hayat.",
    jihadLibyanAr: "ساهم أهل أوباري وفزان في حماية الواحات ومسالك الصحراء والوقوف في وجه الأطماع الاستعمارية.",
    jihadLibyanEn: "The people of Ubari and Fezzan protected the oases and desert routes against colonial ambitions.",
    companionsAr: "الصحابي عقبة بن نافع الفهري رضي الله عنه في فتوحات فزان ووادي الحياة.",
    companionsEn: "Companion Uqba ibn Nafi al-Fihri (may Allah be pleased with him) in the conquests of Fezzan and Wadi al-Hayat.",
    mujahideenAr: "مجاهدو وادي الحياة وفزان في مقاومة الاحتلال.",
    mujahideenEn: "Mujahideen of Wadi al-Hayat and Fezzan resisting occupation.",
    heritageAr: "تنسج أوباري حكايات البحيرات الصحراوية مثل أم الماء وقبر عون وقصص الرحالة والواحات.",
    heritageEn: "Ubari weaves stories of desert lakes like Umm al-Maa and Gaberoun alongside tales of travelers and oases.",
    foods: [
      { nameAr: "التاغلا (خبز الملة الصحراوي)", nameEn: "Taguella Desert Bread", descAr: "خبز صحراوي يُطهى في الرمل والجمر ويُقدّم مع صلصة اللحم والخضار.", descEn: "Saharan bread baked in hot sand and embers served with meat and vegetable sauce." },
      { nameAr: "العصيدة بالتمر الفزاني", nameEn: "Fezzani Date Asida", descAr: "عصيدة تقليدية تُقدّم مع معجون التمر والسمن.", descEn: "Traditional asida served with rich date paste and ghee." }
    ],
    lat: 26.5903,
    lon: 12.7751,
    defaultTemp: "23°C"
  },
  {
    id: "murzuq",
    name: "مرزق",
    nameEn: "Murzuq",
    region: "الجنوب الليبي",
    regionEn: "Southern Libya",
    image: "assets/cities/murzuq.jpg",
    articleAr: "تُعد مرزق من أقدم مدن الواحات في جنوب ليبيا، ولعبت دوراً تاريخياً بارزاً في طرق القوافل التجارية عبر الصحراء الكبرى.",
    articleEn: "Murzuq is one of southern Libya's oldest oasis cities, playing a major historic role in trans-Saharan caravan trade routes.",
    jihadIslamicAr: "تُعد مرزق وفزان من أوائل مناطق الجنوب التي دخلها الفتح الإسلامي بقيادة عقبة بن نافع الفهري رضي الله عنه.",
    jihadIslamicEn: "Murzuq and Fezzan were among the earliest southern regions entered by Islamic conquests under Uqba ibn Nafi al-Fihri.",
    jihadOttomanAr: "كانت مرزق عاصمة إقليم فزان في العهد العثماني وقلعة حصينة لتأمين الجنوب الليبي.",
    jihadOttomanEn: "Murzuq served as the capital of Fezzan in the Ottoman era and a fortified stronghold securing southern Libya.",
    jihadLibyanAr: "شهدت مرزق وفزان محطات مقاومة باسلة ودفاعاً عن القلعة والواحات في الجنوب الليبي.",
    jihadLibyanEn: "Murzuq and Fezzan witnessed heroic resistance defending the citadel and oases of southern Libya.",
    companionsAr: "الصحابي الجليل عقبة بن نافع الفهري رضي الله عنه في فتح فزان.",
    companionsEn: "Companion Uqba ibn Nafi al-Fihri (may Allah be pleased with him) in the conquest of Fezzan.",
    mujahideenAr: "مجاهدو مرزق وفزان وعائلة سيف النصر.",
    mujahideenEn: "Mujahideen of Murzuq, Fezzan, and the Sayf al-Nasr leadership.",
    heritageAr: "تحتفظ مرزق بحكايات القوافل القديمة والقلعة وبساتين النخيل والموروث الشعبي الفزاني.",
    heritageEn: "Murzuq preserves stories of ancient caravans, its historic fortress, palm groves, and Fezzani folklore.",
    foods: [
      { nameAr: "الفتات الفزاني", nameEn: "Fezzani Futtat", descAr: "رقائق خبز تقليدية مع مرق اللحم والتمر والتوابل.", descEn: "Traditional flatbread pieces with spiced meat broth and dates." },
      { nameAr: "المردومة باللحم", nameEn: "Meat Marduma", descAr: "خبز مطهو على الجمر يُقدّم مع مرق اللحم الضاني.", descEn: "Ember-baked bread served with savory lamb stew." }
    ],
    lat: 25.9155,
    lon: 13.9184,
    defaultTemp: "24°C"
  },
  {
    id: "ghat",
    name: "غات",
    nameEn: "Ghat",
    region: "الجنوب الليبي",
    regionEn: "Southern Libya",
    image: "assets/cities/ghat.jpg",
    articleAr: "تقع غات في أقصى الجنوب الغربي الليبي وسط تشكيلات صخرية وكثبان رملية وواحات نخيل ذات طابع ثقافي مميز.",
    articleEn: "Ghat lies in far southwestern Libya amid dramatic rock formations, sand dunes, and palm oases of distinct cultural character.",
    jihadIslamicAr: "وصلت الدعوة الإسلامية إلى غات وجبال أكاكوس عبر قوافل التجارة والعلماء في القرون الإسلامية الأولى.",
    jihadIslamicEn: "Islam reached Ghat and the Acacus mountains through early Muslim scholars and trans-Saharan caravans.",
    jihadOttomanAr: "مثّلت غات في العهد العثماني نقطة حدودية وحصناً صحراوياً لحماية طرق القوافل الجنوبية الغربية.",
    jihadOttomanEn: "During the Ottoman era, Ghat stood as a desert outpost protecting southwestern caravan routes.",
    jihadLibyanAr: "وقف أهل غات لحماية واحاتهم ومسالكهم الصحراوية والحفاظ على هويتهم وتراثهم الأصيل.",
    jihadLibyanEn: "The people of Ghat stood firm to protect their oases, desert passes, and authentic heritage.",
    companionsAr: "مرويات وصول الدعوة الإسلامية إلى أقصى الجنوب الليبي بعد فتح فزان.",
    companionsEn: "Accounts of Islam reaching far southern Libya following the conquest of Fezzan.",
    mujahideenAr: "أعيان ومجاهدو غات في حماية الحدود والواحات الجنوبية.",
    mujahideenEn: "Elders and mujahideen of Ghat defending the southern borders and oases.",
    heritageAr: "تشتهر غات بموروثها التارقي والأصيل وحكايات الواحات والاحتفالات واللباس والحرف التقليدية.",
    heritageEn: "Ghat is renowned for its Tuareg and desert heritage, oasis lore, festivals, attire, and traditional crafts.",
    foods: [
      { nameAr: "التاغلا بالمرق الصحراوي", nameEn: "Taguella with Desert Stew", descAr: "خبز الرمل التقليدي مع صلصة الطماطم واللحم المجفف.", descEn: "Sand-baked bread served with tomato and dried-meat stew." },
      { nameAr: "الكسكسي الصحراوي", nameEn: "Saharan Couscous", descAr: "كسكسي مطهو على البخار مع الخضار والتوابل الجنوبية.", descEn: "Steamed couscous cooked with vegetables and southern spices." }
    ],
    lat: 24.9633,
    lon: 10.1800,
    defaultTemp: "24°C"
  },
  {
    id: "kufra",
    name: "الكفرة",
    nameEn: "Kufra",
    region: "الجنوب الشرقي الليبي",
    regionEn: "Southeastern Libya",
    image: "assets/cities/kufra.jpg",
    articleAr: "تُعد الكفرة واحة صحراوية كبرى في جنوب شرق ليبيا، وتتميز بمياهها الجوفية الوفيرة وبساتين النخيل وواحاتها المتعددة.",
    articleEn: "Kufra is a major desert oasis cluster in southeastern Libya, known for abundant groundwater, palm groves, and historic oases.",
    jihadIslamicAr: "شكلت الكفرة جسراً لنشر الإسلام والقرآن الكريم عبر الصحراء الكبرى نحو وسط إفريقيا.",
    jihadIslamicEn: "Kufra served as a bridge spreading Islam and the Quran across the Sahara into central Africa.",
    jihadOttomanAr: "احتضنت الكفرة مركزاً علمياً ودعوياً بارزاً في العهد العثماني لنشر التعليم وتأمين القوافل.",
    jihadOttomanEn: "During the Ottoman era, Kufra hosted a major scholarly center promoting education and securing caravans.",
    jihadLibyanAr: "كان للكفرة والزوية والتبو دور تاريخي ومقاوم في الجنوب الشرقي ودعم حركة الجهاد في برقة والصحراء.",
    jihadLibyanEn: "Kufra and its communities played a historic role in southeastern resistance and supporting jihad across Cyrenaica and the Sahara.",
    companionsAr: "مرويات انتشار الإسلام في الواحات الشرقية والجنوبية بعد فتوحات برقة وفزان.",
    companionsEn: "Accounts of Islam spreading through eastern and southern oases after the conquests of Cyrenaica and Fezzan.",
    mujahideenAr: "مجاهدو الكفرة والجنوب الشرقي في معارك الدفاع عن الواحات.",
    mujahideenEn: "Mujahideen of Kufra and the southeast in battles defending the oases.",
    heritageAr: "تروي حكايات الكفرة قصص الواحات والعيون والنخيل وطرق القوافل التي ربطت الصحراء بالشمال والجنوب.",
    heritageEn: "Kufra's stories recount oases, freshwater springs, date palms, and caravan trails linking north and south.",
    foods: [
      { nameAr: "الفتات الصحراوي بالكفرة", nameEn: "Kufra Desert Futtat", descAr: "خبز تقليدي مع مرق اللحم والتمر والتوابل.", descEn: "Traditional flatbread served with spiced meat broth and dates." },
      { nameAr: "العصيدة بالتمر والزيت", nameEn: "Date & Olive Oil Asida", descAr: "عصيدة ساخنة تُقدّم مع التمر المحلي وزيت الزيتون.", descEn: "Warm asida served with local dates and olive oil." }
    ],
    lat: 24.1734,
    lon: 23.2906,
    defaultTemp: "23°C"
  }
];

let currentLang = "ar";

function applyPlaceholderStyle(wrapEl, label) {
  wrapEl.style.background = "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)";
  wrapEl.textContent = label;
}

function getCityTitle(city) {
  return currentLang === "ar" ? city.name : `${city.nameEn} (${city.name})`;
}

function renderCityCards() {
  const grid = document.getElementById("cities-grid");
  const dropdown = document.getElementById("city-index-dropdown");
  if (!grid) return;

  grid.innerHTML = "";
  if (dropdown) dropdown.innerHTML = "";

  CITIES_DATA.forEach((city, idx) => {
    const card = document.createElement("article");
    card.className = "interactive-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", getCityTitle(city));

    const imgWrap = document.createElement("div");
    imgWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.src = city.image;
    img.alt = getCityTitle(city);
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      applyPlaceholderStyle(imgWrap, getCityTitle(city));
    });

    imgWrap.appendChild(img);

    const content = document.createElement("div");
    content.className = "card-content";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = getCityTitle(city);

    const hint = document.createElement("span");
    hint.className = "card-hint";
    hint.textContent = currentLang === "ar" ? "اضغط لعرض بطاقة المدينة الكاملة" : "Click to open full city card";

    content.appendChild(title);
    content.appendChild(hint);
    card.appendChild(imgWrap);
    card.appendChild(content);

    const openHandler = () => openCityModal(city);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    grid.appendChild(card);

    if (dropdown) {
      const idxBtn = document.createElement("button");
      idxBtn.type = "button";
      idxBtn.className = "city-index-item";
      idxBtn.textContent = `${idx + 1}. ${getCityTitle(city)}`;
      idxBtn.addEventListener("click", () => {
        dropdown.classList.remove("open");
        document.getElementById("city-index-btn").setAttribute("aria-expanded", "false");
        openCityModal(city);
      });
      dropdown.appendChild(idxBtn);
    }
  });
}

async function fetchLiveWeather(city, tempEl, statusEl) {
  tempEl.textContent = city.defaultTemp;
  statusEl.textContent = currentLang === "ar" ? "جاري تحديث درجة الحرارة..." : "Updating temperature...";
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather failed");
    const data = await res.json();
    if (data && data.current_weather) {
      const temp = Math.round(data.current_weather.temperature);
      tempEl.textContent = `${temp}°C`;
      statusEl.textContent = currentLang === "ar" ? "مباشر الآن" : "Live now";
    }
  } catch (_) {
    statusEl.textContent = currentLang === "ar" ? "تقدير مناخي" : "Estimated";
  }
}

function bilingualHeading(ar, en) {
  return `<h4 class="modal-block-title">${ar}<span class="modal-title-en" lang="en" dir="ltr">${en}</span></h4>`;
}

function openCityModal(city) {
  const modal = document.getElementById("detail-modal");
  const imgWrap = document.getElementById("modal-image-wrap");
  const body = document.getElementById("modal-dynamic-content");

  imgWrap.innerHTML = "";
  imgWrap.style.background = "";
  imgWrap.textContent = "";

  const img = document.createElement("img");
  img.src = city.image;
  img.alt = getCityTitle(city);
  img.className = "modal-image";
  img.addEventListener("error", () => {
    img.remove();
    applyPlaceholderStyle(imgWrap, getCityTitle(city));
  });
  imgWrap.appendChild(img);

  const googleEarthUrl = `https://earth.google.com/web/search/${city.lat},${city.lon}`;

  const foodsHtml = city.foods
    .map(
      (f) => `
      <div class="food-mini-card">
        <div class="food-mini-title">${f.nameAr} — ${f.nameEn}</div>
        <div class="food-mini-desc-ar">${f.descAr}</div>
        <div class="food-mini-desc-en">${f.descEn}</div>
      </div>
    `
    )
    .join("");

  body.innerHTML = `
    <div>
      <h3 style="font-size:1.65rem;font-weight:800;">${city.name} — ${city.nameEn}</h3>
      <p style="color:var(--text-secondary);font-size:0.95rem;">${city.region} | ${city.regionEn}</p>
    </div>

    <div class="modal-block">
      ${bilingualHeading("1. معلومة عامة عن المدينة", "1. General Information About the City")}
      <p class="text-ar">${city.articleAr}</p>
      <p class="text-en">${city.articleEn}</p>
    </div>

    <div class="modal-block">
      ${bilingualHeading("2. التاريخ الجهادي للمدينة", "2. The City's Jihad History")}
      <div class="jihad-parts-grid">
        <div class="jihad-sub-card">
          <div class="jihad-sub-title">أولاً: التاريخ الجهادي الإسلامي <span lang="en" dir="ltr">I. Islamic Jihad History</span></div>
          <p class="text-ar">${city.jihadIslamicAr}</p>
          <p class="text-en">${city.jihadIslamicEn}</p>
        </div>
        <div class="jihad-sub-card">
          <div class="jihad-sub-title">ثانياً: التاريخ الجهادي العثماني <span lang="en" dir="ltr">II. Ottoman Jihad History</span></div>
          <p class="text-ar">${city.jihadOttomanAr}</p>
          <p class="text-en">${city.jihadOttomanEn}</p>
        </div>
        <div class="jihad-sub-card">
          <div class="jihad-sub-title">ثالثاً: التاريخ الجهادي الليبي <span lang="en" dir="ltr">III. Libyan Jihad History</span></div>
          <p class="text-ar">${city.jihadLibyanAr}</p>
          <p class="text-en">${city.jihadLibyanEn}</p>
        </div>
      </div>
    </div>

    <div class="modal-block">
      ${bilingualHeading("3. أسماء الصحابة الذين زاروا المدينة أو دُفنوا فيها", "3. Companions Who Visited or Were Buried in the City")}
      <p class="text-ar">${city.companionsAr}</p>
      <p class="text-en">${city.companionsEn}</p>
    </div>

    <div class="modal-block">
      ${bilingualHeading("4. أسماء المجاهدين من المدينة", "4. Mujahideen from the City")}
      <p class="text-ar">${city.mujahideenAr}</p>
      <p class="text-en">${city.mujahideenEn}</p>
    </div>

    <div class="modal-block">
      ${bilingualHeading("5. قصة من الموروث الشعبي للمدينة", "5. A Story from the City's Folklore")}
      <p class="text-ar">${city.heritageAr}</p>
      <p class="text-en">${city.heritageEn}</p>
    </div>

    <div class="modal-block">
      ${bilingualHeading("6. أشهر الأكلات الشعبية للمدينة", "6. The City's Best-Known Traditional Foods")}
      <div class="foods-compact-grid">${foodsHtml}</div>
    </div>

    <div class="geo-weather-card">
      <div class="geo-weather-item">
        <span style="font-size:0.84rem;font-weight:700;color:var(--text-secondary);">
          ${currentLang === "ar" ? "موقع المدينة على جوجل إيرث" : "City Location on Google Earth"}
        </span>
        <strong>${city.lat}° N, ${city.lon}° E</strong>
        <a href="${googleEarthUrl}" target="_blank" rel="noopener noreferrer" class="earth-link-btn">
          ${currentLang === "ar" ? "🌍 فتح في Google Earth" : "🌍 Open in Google Earth"}
        </a>
      </div>
      <div class="geo-weather-item">
        <span style="font-size:0.84rem;font-weight:700;color:var(--text-secondary);">
          ${currentLang === "ar" ? "درجة الحرارة الآن" : "Current Temperature"}
        </span>
        <strong id="modal-live-temp" style="font-size:1.35rem;">${city.defaultTemp}</strong>
        <span id="modal-live-status" style="font-size:0.82rem;color:var(--text-secondary);"></span>
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  fetchLiveWeather(
    city,
    document.getElementById("modal-live-temp"),
    document.getElementById("modal-live-status")
  );
}

function openAboutModal() {
  const modal = document.getElementById("detail-modal");
  const imgWrap = document.getElementById("modal-image-wrap");
  const body = document.getElementById("modal-dynamic-content");

  imgWrap.innerHTML = "";
  applyPlaceholderStyle(imgWrap, "الموسوعة الشاملة للمدن الليبية");

  body.innerHTML = `
    <div class="modal-block">
      <h4 class="modal-block-title">حول الموسوعة | About the Encyclopedia</h4>
      <p class="text-ar">
        <strong>الموسوعة الشاملة للمدن الليبية</strong> هي مشروع توثيقي معرفي يهدف إلى إبراز التاريخ العريق والجغرافيا والموروث الشعبي والجهادي لـ 22 مدينة ليبية، والتعريف بالصحابة الكرام رضوان الله عليهم والمجاهدين والأكلات الشعبية الأصيلة باللغتين العربية والإنجليزية.
      </p>
      <p class="text-en">
        <strong>The Comprehensive Encyclopedia of Libyan Cities</strong> is a documentary knowledge project highlighting the history, geography, jihad heritage, Companions, mujahideen, and traditional cuisine of 22 Libyan cities in Arabic and English.
      </p>
      <p class="text-ar" style="margin-top:12px;font-weight:800;color:var(--accent-primary);">
        إشراف وتوثيق : المهندس محمد عبدالمجيد محمد حمودة
      </p>
      <p class="text-en">
        Supervision & Documentation: Eng. Mohammed Abdulmajeed Mohammed Hamouda
      </p>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.getElementById("lang-ar-btn").classList.toggle("active", lang === "ar");
  document.getElementById("lang-en-btn").classList.toggle("active", lang === "en");

  document.getElementById("city-index-label").textContent = lang === "ar" ? "فهرس المدن" : "Cities Index";
  document.getElementById("cities-heading").textContent =
    lang === "ar" ? "فهرس وبطاقات المدن الليبية (22 مدينة)" : "Libyan Cities Directory & Cards (22 Cities)";
  document.getElementById("cities-subtitle").textContent =
    lang === "ar"
      ? "اضغط على بطاقة أي مدينة لعرض المعلومة العامة والمقالة، التاريخ الجهادي بأقسامه الثلاثة، الصحابة والمجاهدين، الموروث الشعبي، الأكلات الشعبية، وموقع جوجل إيرث ودرجة الحرارة."
      : "Click any city card to view its overview, three-era jihad history, Companions & mujahideen, folklore, local cuisine, Google Earth location, and live temperature.";
  document.getElementById("about-card-title").textContent = lang === "ar" ? "حول الموسوعة" : "About the Encyclopedia";
  document.getElementById("about-card-hint").textContent =
    lang === "ar" ? "اضغط لعرض بطاقة التعريف والتوثيق" : "Click to view encyclopedia info & supervision";

  renderCityCards();
}

document.addEventListener("DOMContentLoaded", () => {
  const enterBtn = document.getElementById("enter-encyclopedia-btn");
  const welcomeScreen = document.getElementById("welcome-screen");
  if (enterBtn && welcomeScreen) {
    enterBtn.addEventListener("click", () => welcomeScreen.classList.add("hidden"));
  }

  const themeBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("light-mode", !isDark);
    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeLabel.textContent = isDark ? "الوضع العادي" : "الوضع الليلي";
    localStorage.setItem("libyaEncyclopediaDarkMode", isDark ? "1" : "0");
  };

  applyTheme(localStorage.getItem("libyaEncyclopediaDarkMode") === "1");
  themeBtn.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark-mode"));
  });

  document.getElementById("lang-ar-btn").addEventListener("click", () => setLanguage("ar"));
  document.getElementById("lang-en-btn").addEventListener("click", () => setLanguage("en"));

  const indexBtn = document.getElementById("city-index-btn");
  const indexDropdown = document.getElementById("city-index-dropdown");
  indexBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = indexDropdown.classList.toggle("open");
    indexBtn.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", () => {
    indexDropdown.classList.remove("open");
    indexBtn.setAttribute("aria-expanded", "false");
  });

  document.getElementById("about-encyclopedia-card").addEventListener("click", openAboutModal);

  document.getElementById("close-modal-btn").addEventListener("click", closeDetailModal);
  document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") closeDetailModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetailModal();
  });

  renderCityCards();
});
