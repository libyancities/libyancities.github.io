const CITIES_DATA = [
  {
    "id": "tripoli",
    "region": "west",
    "name_ar": "طرابلس",
    "name_en": "Tripoli",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.8872,
    "lon": 13.1913,
    "temp_c": 19,
    "islamic_ar": "فُتحت طرابلس على يد القائد عمرو بن العاص سنة 22 هـ / 643 م، وأصبحت منذ العصور الإسلامية المبكرة مركزاً علمياً وتجارياً وميناءً متوسطياً بارزاً، وازدهرت فيها المساجد والمدارس والأسواق التقليدية كالمدينة القديمة.",
    "islamic_en": "Tripoli was conquered in 22 AH / 643 CE under Amr ibn al-As and became an early Islamic center of scholarship, trade, and Mediterranean maritime life, flourishing with mosques, schools, and traditional markets such as the Old City.",
    "companions_ar": "تذكر الروايات التاريخية حضور الصحابي الجليل عمرو بن العاص رضي الله عنه ومشاركته في الفتح، ومرور عدد من التابعين والولاة والعلماء الذين نشروا الفقه والعلم في ربوعها.",
    "companions_en": "Historical accounts note the presence of Companion Amr ibn al-As during the conquest, alongside followers (Tabi'un), governors, and scholars who spread jurisprudence and learning across the city.",
    "jihad_ar": "شهدت طرابلس مقاومة طويلة ضد الاحتلال الإسباني ثم الفرسان، وتصدت للتوسعات الأجنبية في العهد العثماني، ثم كانت في طليعة الجهاد ضد الاحتلال الإيطالي عام 1911م في معارك الهاني والشط والهضبة.",
    "jihad_en": "Tripoli witnessed long resistance against Spanish and Knights Hospitaller rule, confronted foreign pressures during Ottoman times, and stood at the forefront of jihad against Italian occupation in 1911 in the battles of al-Hani, al-Shatt, and al-Hadba.",
    "mujahideen_ar": "من أبرز رموز الجهاد والمقاومة في طرابلس ومحيطها: رمضان السويحلي، سليمان الباروني، محمد فرحات الزاوي، ومقاتلو محلة الهاني والشط والمنشية.",
    "mujahideen_en": "Prominent figures of jihad and resistance linked to Tripoli and its surroundings include Ramadan al-Suwayhli, Sulayman al-Baruni, Muhammad Farhat al-Zawi, and the fighters of al-Hani, al-Shatt, and al-Manshiya.",
    "story_ar": "في أزقة المدينة القديمة بطرابلس كانت الحرف والأسواق تتناغم مع صوت الأذان من جامع أحمد باشا القره مانلي وجامع الناقة، حيث يجتمع البحارة والتجار وطلبة العلم في حلقات الوعظ والذكر والمشاورة.",
    "story_en": "Through the narrow lanes of Tripoli's Old City, crafts and souks echoed with the call to prayer from Ahmad Pasha Karamanli Mosque and al-Naqa Mosque, bringing sailors, merchants, and students together in circles of learning and fellowship.",
    "foods_ar": [
      "الكسكسي الطرابلسي",
      "الرز بالخلطة",
      "المبطن",
      "العصيدة"
    ],
    "foods_en": [
      "Tripolitanian Couscous",
      "Spiced Rice (Ruz bil-Khulta)",
      "Mubattan",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "الكسكسي الطرابلسي بالقديد أو اللحم والخضار",
        "en": "Tripolitanian couscous with dried meat (qadid) or fresh meat and vegetables"
      },
      {
        "ar": "المبطن المحشو باللحم المفروم والأعشاب والمقلي",
        "en": "Mubattan stuffed with spiced minced meat and herbs, lightly fried"
      },
      {
        "ar": "الرز بالخلطة بالمكسرات والكبدة واللوز",
        "en": "Festive spiced rice (Ruz bil-Khulta) with nuts, liver, and almonds"
      },
      {
        "ar": "العصيدة برب التمر أو العسل والسمن",
        "en": "Asida served with date syrup (rub), honey, and clarified butter"
      }
    ]
  },
  {
    "id": "benghazi",
    "region": "east",
    "name_ar": "بنغازي",
    "name_en": "Benghazi",
    "region_ar": "المنطقة الشرقية",
    "region_en": "Eastern Region",
    "lat": 32.1167,
    "lon": 20.0667,
    "temp_c": 20,
    "islamic_ar": "دخل الإسلام إقليم برقة مبكراً في القرن الأول الهجري، وتطورت بنغازي حول موقعها الساحلي والبحيري لتصبح ميناءً حيوياً ومركزاً للتجارة والرحلات العلمية والاجتماعية في شرق ليبيا.",
    "islamic_en": "Islam reached the Cyrenaica region early in the first Islamic hijri century, and Benghazi grew around its coastal and lagoon setting to become a vital port and hub for trade, travel, and social life in eastern Libya.",
    "companions_ar": "ارتبط إقليم برقة بمرور عدد من الصحابة والتابعين والفتح الإسلامي المبكر لشرق ليبيا، كما اشتهرت المدينة بعلمائها وزواياها العلمية التي حفظت المتون والعلوم الشرعية.",
    "companions_en": "Cyrenaica is associated with early Islamic campaigns and the passage of Companions and followers in eastern Libya, later becoming known for scholars and religious lodges preserving Islamic learning.",
    "jihad_ar": "وقفت بنغازي في وجه الغزو الإيطالي سنة 1911م، واحتضنت النشاط الوطني والجهادي والعمل السياسي والثقافي الداعم لحركة الجهاد الليبي بقيادة عمر المختار والمجاهدين.",
    "jihad_en": "Benghazi confronted the 1911 Italian invasion and served as a center of national, jihadist, cultural, and political solidarity supporting the Libyan resistance led by Omar al-Mukhtar and his comrades.",
    "mujahideen_ar": "عمر المختار، الفضيل بوعمر، يوسف بورحيل المسماري، وأبناء برقة الذين شاركوا في أدوار الجهاد والإسناد والعمل الوطني.",
    "mujahideen_en": "Omar al-Mukhtar, al-Fudayl Bu Umar, Yusuf Burhil al-Mismari, and the people of Cyrenaica who took part in jihad, supply, and national resistance.",
    "story_ar": "اشتهرت بنغازي بمجالسها الأدبية والبحرية ومقاهيها الثقافية التي جمعت الشعراء والبحارة والأعيان، وحفظت ذاكرة المدينة البحرية والاجتماعية عبر الأجيال.",
    "story_en": "Benghazi became renowned for its literary gatherings, maritime heritage, and cultural teahouses bringing together poets, sailors, and elders across generations.",
    "foods_ar": [
      "البازين",
      "الرشدا بالقديد",
      "العصيدة",
      "المثرودة"
    ],
    "foods_en": [
      "Bazin",
      "Rishta with Qadid",
      "Asida",
      "Mathruda"
    ],
    "food_details": [
      {
        "ar": "البازين بمرق اللحم والعدس أو الحمص",
        "en": "Bazin served with rich meat, lentil, or chickpea stew"
      },
      {
        "ar": "الرشدا بالقديد والمرق التقليدي",
        "en": "Rishta (handmade pasta strips) with qadid and savory broth"
      },
      {
        "ar": "العصيدة بالسمن والعسل أو الرب",
        "en": "Asida topped with clarified butter and honey or date syrup"
      },
      {
        "ar": "المثرودة بالخبز التقليدي والمرق",
        "en": "Mathruda prepared with traditional flatbread and seasoned stew"
      }
    ]
  },
  {
    "id": "misrata",
    "region": "west",
    "name_ar": "مصراتة",
    "name_en": "Misrata",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.3754,
    "lon": 15.0925,
    "temp_c": 20,
    "islamic_ar": "عرفت مصراتة الإسلام منذ العهود الأولى للفتح في شمال أفريقيا، ونمت فيها المجتمعات الزراعية والحرفية والتجارية حول رأس الطوبة والمحلات التاريخية، وبرزت فيها الكتاتيب وحلقات القرآن.",
    "islamic_en": "Misrata has known Islam since the early eras of North African conquest, developing agricultural, craft, and trade communities around Ras al-Tubah and historic quarters alongside Quranic schools.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم طرابلس وما حوله، حيث انتشر الإسلام وتعاليمه عبر الفاتحين والعلماء والوعاظ في ربوع المنطقة.",
    "companions_en": "It belongs to the early Islamic conquests of the Tripolitanian region, where Islam spread through early Muslim commanders, scholars, and preachers across the area.",
    "jihad_ar": "تُعد مصراتة من أبرز قلاع الجهاد الليبي ضد الاستعمار الإيطالي، وبرز منها الجيش الشعبي للمجاهدين الذي خاض معارك كبرى في سرت والجنوب والوسط والغرب.",
    "jihad_en": "Misrata stands among the major strongholds of Libyan jihad against Italian colonialism, raising a notable popular force of mujahideen who fought major battles across Sirte, the south, center, and west.",
    "mujahideen_ar": "رمضان السويحلي، أحمد السويحلي، سعدون السويحلي، والعديد من المجاهدين الذين سطروا ملاحم بطولية في الدفاع عن الوطن.",
    "mujahideen_en": "Ramadan al-Suwayhli, Ahmad al-Suwayhli, Sa'dun al-Suwayhli, and many mujahideen who wrote heroic chapters defending the homeland.",
    "story_ar": "ارتبطت ذاكرة مصراتة بالعمل الجماعي والتكافل، فكان المجاهدون والمزارعون والحرفيون يتقاسمون الزاد والعدة في أوقات الشدة والرخاء بروح تضامن راسخة.",
    "story_en": "Misrata's memory is tied to collective effort and solidarity, with fighters, farmers, and artisans sharing provisions and equipment through hardship and prosperity alike.",
    "foods_ar": [
      "الكسكسي بالبصلة",
      "البازين",
      "المخضور",
      "الزميتة"
    ],
    "foods_en": [
      "Onion Couscous",
      "Bazin",
      "Makhdur",
      "Zmita"
    ],
    "food_details": [
      {
        "ar": "الكسكسي بالبصلة واللحم والبهارات التقليدية",
        "en": "Couscous with caramelized onions (bsila), meat, and traditional spices"
      },
      {
        "ar": "البازين التقليدي بالمرق",
        "en": "Traditional bazin served with rich stew"
      },
      {
        "ar": "المخضور والزميتة من الحبوب المحمصة",
        "en": "Makhdur and zmita made from roasted grains and traditional accompaniments"
      }
    ]
  },
  {
    "id": "ghadames",
    "region": "west",
    "name_ar": "غدامس",
    "name_en": "Ghadames",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 30.1333,
    "lon": 9.5,
    "temp_c": 22,
    "islamic_ar": "دخل الإسلام غدامس مبكراً في القرن الأول الهجري، وأصبحت «درة الصحراء» وملتقى القوافل التجارية بين بلاد السودان الغربي وحوض المتوسط، فانتشرت فيها المساجد والمدارس العلمية.",
    "islamic_en": "Islam reached Ghadames early in the first hijri century, and the 'Pearl of the Desert' became a caravan crossroads linking West Africa and the Mediterranean, fostering mosques and centers of learning.",
    "companions_ar": "تذكر المصادر التاريخية دخولها في سياق الفتوحات المبكرة لجنوب غرب ليبيا على يد عقبة بن نافع رضي الله عنه ومن رافقه من الفاتحين والتابعين.",
    "companions_en": "Historical sources mention its inclusion in early southwestern campaigns associated with Uqba ibn Nafi and the early conquerors and followers who accompanied him.",
    "jihad_ar": "قاومت غدامس الغزو الاستعماري وشاركت في حركة الجهاد الليبي ضد الإيطاليين، معتمدة على تضاريس الواحة وتحالفات القبائل والمجاهدين في المنطقة الغربية والجنوبية.",
    "jihad_en": "Ghadames resisted colonial invasion and took part in the Libyan jihad against Italian forces, drawing on oasis terrain and alliances across the western and southern regions.",
    "mujahideen_ar": "أبناء غدامس ومشايخها وأعيانها ومقاتلوها الذين ساندوا قوافل الجهاد والتموين والمقاومة في الصحراء والواحات.",
    "mujahideen_en": "The people, elders, notables, and fighters of Ghadames who supported jihad caravans, supplies, and resistance across the desert and oases.",
    "story_ar": "تتميز غدامس بنظامها المعماري الفريد حيث تتصل الأزقة المسقوفة والبيوت البيضاء بنظام ري قديم «العين»، وتخصص أسطح المنازل للنساء للانتقال بين البيوت بعيداً عن حرارة الشمس.",
    "story_en": "Ghadames is famous for its unique architecture of covered alleys, whitewashed homes, ancient 'Ain spring irrigation, and rooftop walkways allowing women to move between houses above the heat.",
    "foods_ar": [
      "الكسكسي الغدامسي",
      "العصيدة بالرب",
      "الفتات",
      "التمر والخبز التقليدي"
    ],
    "foods_en": [
      "Ghadamesi Couscous",
      "Asida with Date Syrup",
      "Fattat",
      "Dates & Traditional Bread"
    ],
    "food_details": [
      {
        "ar": "الكسكسي الغدامسي بنكهات الواحة واللحم أو القديد",
        "en": "Ghadamesi couscous with oasis spices, meat, or dried meat"
      },
      {
        "ar": "العصيدة برب التمر والسمن البلدي",
        "en": "Asida with date syrup and local clarified butter"
      },
      {
        "ar": "الفتات وأطباق التمور والحبوب الصحراوية",
        "en": "Fattat and traditional desert date and grain dishes"
      }
    ]
  },
  {
    "id": "gharyan",
    "region": "west",
    "name_ar": "غريان",
    "name_en": "Gharyan",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.1667,
    "lon": 13.0167,
    "temp_c": 16,
    "islamic_ar": "تقع غريان في قلب الجبل الغربي على طريق القوافل بين الساحل والداخل، وقد احتضنت الإسلام مبكراً وازدهرت فيها القرى الجبلية والمساجد والأسواق الأسبوعية وحقول الزيتون والتين.",
    "islamic_en": "Situated in the heart of the Western Mountain along caravan routes between coast and interior, Gharyan embraced Islam early and flourished with mountain villages, mosques, weekly markets, and olive and fig groves.",
    "companions_ar": "دخلت المنطقة في نطاق الفتح الإسلامي لإقليم الجبل وطرابلس، وانتشر فيها العلم الشرعي والوعظ عبر العلماء والفقهاء الذين أرسوا قيم التكافل والإصلاح.",
    "companions_en": "The mountain area came under early Islamic conquest in Tripolitania, with Islamic scholarship and preaching spreading through jurists and teachers who fostered community harmony.",
    "jihad_ar": "تُعد غريان نقطة انطلاق ومحطة مفصلية في الجهاد الليبي ضد الاحتلال الإيطالي؛ ففيها انعقد مؤتمر غريان الشهير سنة 1920م لتوحيد صفوف المجاهدين.",
    "jihad_en": "Gharyan was a pivotal center of the Libyan jihad against Italian occupation, hosting the historic 1920 Gharyan Conference to unify the ranks of the mujahideen.",
    "mujahideen_ar": "سليمان الباروني، خليفة بن عسكر، مختار كعبار، وأبطال الجبل الغربي الذين خاضوا معارك الدفاع عن الجبل والسهل.",
    "mujahideen_en": "Sulayman al-Baruni, Khalifa bin Askar, Mukhtar Ka'bar, and heroes of the Western Mountain who fought to defend both mountain and plain.",
    "story_ar": "تشتهر غريان بمساكنها الجبلية المحفورة في الصخر «حوش الغار» التي تمنح دفئاً في الشتاء وبرودة في الصيف، وبأجواء أسواقها الجبلية المفعمة بالحياة.",
    "story_en": "Gharyan is renowned for its rock-cut underground dwellings ('Hawsh al-Ghar') that stay warm in winter and cool in summer, as well as its lively mountain markets.",
    "foods_ar": [
      "البازين الجبلي",
      "الكسكسي بالقديد",
      "الزميتة",
      "زيت الزيتون الجبلي"
    ],
    "foods_en": [
      "Mountain Bazin",
      "Couscous with Qadid",
      "Zmita",
      "Mountain Olive Oil"
    ],
    "food_details": [
      {
        "ar": "البازين الجبلي بزيت الزيتون والمرق",
        "en": "Mountain bazin served with olive oil and savory stew"
      },
      {
        "ar": "الكسكسي بالقديد والخضار الجبلية",
        "en": "Couscous with qadid and mountain vegetables"
      },
      {
        "ar": "الزميتة والشعير المحمص وزيت الزيتون",
        "en": "Zmita made with roasted barley and olive oil"
      }
    ]
  },
  {
    "id": "derna",
    "region": "east",
    "name_ar": "درنة",
    "name_en": "Derna",
    "region_ar": "المنطقة الشرقية",
    "region_en": "Eastern Region",
    "lat": 32.7636,
    "lon": 22.6367,
    "temp_c": 19,
    "islamic_ar": "تتميز درنة بموقعها الفريد بين الجبل الأخضر والبحر ووادي درنة، وقد عرفت نشاطاً إسلامياً وثقافياً وتجارياً منذ العصور الإسلامية وازدهرت فيها المساجد والعيون والبساتين.",
    "islamic_en": "Derna enjoys a distinctive setting between the Green Mountain, the Mediterranean, and Wadi Derna, flourishing with mosques, springs, orchards, and cultural and commercial life.",
    "companions_ar": "تندرج ضمن إقليم برقة الذي شهد الفتح الإسلامي المبكر ومرور الفاتحين والعلماء الذين أسهموا في ترسيخ الهوية الإسلامية والعلمية في المنطقة.",
    "companions_en": "Part of Cyrenaica, which experienced early Islamic expansion and the passage of early Muslim figures and scholars who anchored its Islamic and scholarly heritage.",
    "jihad_ar": "قاومت درنة الاحتلال الإيطالي منذ عام 1911م، وشهدت معارك ومواجهات في محيطها الجبلي والساحلي، وبرز منها مناضلون ومجاهدون وأدباء ساندوا قضية الوطن.",
    "jihad_en": "Derna resisted Italian occupation from 1911 onward, witnessing clashes across its coastal and mountain approaches and producing fighters, thinkers, and writers devoted to the homeland.",
    "mujahideen_ar": "مجاهدو درنة والجبل الأخضر وأبناء المدينة الذين شاركوا في صفوف المقاومة والإسناد والدفاع عن الساحل والوادي.",
    "mujahideen_en": "The mujahideen of Derna and the Green Mountain who took part in resistance, logistics, and defending the coast and valley.",
    "story_ar": "لُقبت درنة بـ«عروس البحر» و«مدينة النخيل والعيون» لما تضمه من عيون ماء عذبة وبساتين نخيل وحمضيات ومعمار أندلسي وعثماني متفرد.",
    "story_en": "Derna earned titles such as 'Bride of the Sea' and 'City of Palms and Springs' for its fresh springs, palm and citrus groves, and distinct architectural character.",
    "foods_ar": [
      "البازين",
      "الكسكسي البحري",
      "العصيدة",
      "المثرودة"
    ],
    "foods_en": [
      "Bazin",
      "Seafood Couscous",
      "Asida",
      "Mathruda"
    ],
    "food_details": [
      {
        "ar": "البازين بمرق اللحم والعدس",
        "en": "Bazin with meat and lentil stew"
      },
      {
        "ar": "الكسكسي بالسمك أو اللحم حسب الموسم",
        "en": "Couscous with fish or meat depending on the season"
      },
      {
        "ar": "العصيدة والحلويات التقليدية",
        "en": "Asida and traditional sweets"
      }
    ]
  },
  {
    "id": "al_bayda",
    "region": "east",
    "name_ar": "البيضاء",
    "name_en": "Al-Bayda",
    "region_ar": "المنطقة الشرقية",
    "region_en": "Eastern Region",
    "lat": 32.7627,
    "lon": 21.7551,
    "temp_c": 15,
    "islamic_ar": "تقع البيضاء في قلب الجبل الأخضر الذي ارتبط تاريخياً بالزوايا السنوسية والرباطات العلمية والاجتماعية، حيث كانت مراكز لتحفيظ القرآن وتدريس الفقه وإصلاح ذات البين.",
    "islamic_en": "Located in the heart of the Green Mountain, Al-Bayda is historically tied to Sanusi lodges and scholarly centers that taught the Quran and jurisprudence and mediated community disputes.",
    "companions_ar": "تقع ضمن إقليم برقة الذي فتحه المسلمون مبكراً، وارتبطت المنطقة بعلماء ومشايخ الزوايا الذين نشروا العلم والتربية الدينية في ربوع الجبل الأخضر.",
    "companions_en": "Situated in Cyrenaica, which entered the Islamic world early, the region became closely linked to scholars and lodge teachers who spread learning and religious guidance across the Green Mountain.",
    "jihad_ar": "شكّل الجبل الأخضر والبيضاء مسرحاً رئيسياً لحرب العصابات والمقاومة الليبية ضد الاحتلال الإيطالي بفضل الغابات والوديان والمنعة الجغرافية.",
    "jihad_en": "Al-Bayda and the Green Mountain formed a major theater of Libyan guerrilla resistance against Italian occupation thanks to dense forests, wadis, and rugged terrain.",
    "mujahideen_ar": "عمر المختار ومجاهدو أدوار الجبل الأخضر الذين استندوا إلى جغرافيا الجبل وحاضنته الاجتماعية في خوض معارك الجهاد.",
    "mujahideen_en": "Omar al-Mukhtar and the mujahideen of the Green Mountain units (adwar) who relied on mountain terrain and local support during the jihad.",
    "story_ar": "تشتهر البيضاء بمناخها الجبلي المعتدل وغابات العرعر والسرو، وبكرم ضيافة أهلها وحرصهم على إكرام الضيف وعابر السبيل في مجالس الجبل.",
    "story_en": "Al-Bayda is known for its cool mountain climate, juniper and cypress woods, and the hospitality of its people welcoming guests and travelers in mountain gatherings.",
    "foods_ar": [
      "البازين",
      "العيش بالقديد",
      "العصيدة",
      "اللبن والزبدة الجبلية"
    ],
    "foods_en": [
      "Bazin",
      "Aish with Qadid",
      "Asida",
      "Mountain Laban & Butter"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي بالمرق",
        "en": "Traditional bazin served with savory broth"
      },
      {
        "ar": "العيش بالقديد والمرق",
        "en": "Aish (traditional dish) prepared with qadid and stew"
      },
      {
        "ar": "العصيدة ومنتجات الألبان الجبلية",
        "en": "Asida alongside fresh mountain dairy"
      }
    ]
  },
  {
    "id": "sabha",
    "region": "south",
    "name_ar": "سبها",
    "name_en": "Sebha",
    "region_ar": "المنطقة الجنوبية",
    "region_en": "Southern Region",
    "lat": 27.0377,
    "lon": 14.4283,
    "temp_c": 24,
    "islamic_ar": "تُعد سبها من أهم واحات فزان وحواضر الجنوب الليبي، وقد وصلها الإسلام مبكراً عبر طرق القوافل والبعوث، لتصبح مركزاً للالتقاء والتبادل التجاري والثقافي بين أقاليم ليبيا ودول الجوار.",
    "islamic_en": "Sebha is one of the key oases of Fezzan and centers of southern Libya, reached early by caravan routes and becoming a hub of trade and cultural exchange across Libya and neighboring lands.",
    "companions_ar": "تذكر كتب الفتوحات والرحلات وصول الحملات الإسلامية المبكرة إلى فزان في عهد الخلفاء الراشدين ومن تلاهم، مما رسخ الحضور الإسلامي في الواحات الجنوبية.",
    "companions_en": "Chronicles of early conquests and travel note early Islamic expeditions reaching Fezzan, grounding Islam across the southern oases.",
    "jihad_ar": "شارك أبناء سبها وفزان في مقاومة التغلغل الاستعماري والدفاع عن الواحات والطرق الصحراوية، وقدموا تضحيات في سبيل الحرية والكرامة الوطنية.",
    "jihad_en": "The people of Sebha and Fezzan took part in resisting colonial encroachment and defending oases and desert routes, making sacrifices for freedom and national dignity.",
    "mujahideen_ar": "مجاهدو فزان وسبها وأعيان الواحات الذين قاوموا الغزو وحموا القوافل والواحات الجنوبية.",
    "mujahideen_en": "The mujahideen of Fezzan and Sebha and oasis elders who resisted invasion and protected southern caravans and oases.",
    "story_ar": "تجمع سبها في نسيجها الاجتماعي تنوع الواحة الصحراوية ودفء الضيافة، حيث تتلاقى حكايات النخيل والآبار وقوافل السفر في أمسيات الجنوب.",
    "story_en": "Sebha weaves together the spirit of the desert oasis and warm hospitality, where stories of palms, wells, and desert journeys meet on southern evenings.",
    "foods_ar": [
      "الدشيشة",
      "العصيدة بالرب",
      "الكسكسي الفزاني",
      "التمر والمثرودة"
    ],
    "foods_en": [
      "Dshisha",
      "Asida with Date Syrup",
      "Fezzani Couscous",
      "Dates & Mathruda"
    ],
    "food_details": [
      {
        "ar": "الدشيشة والكسكسي الفزاني التقليدي",
        "en": "Dshisha and traditional Fezzani couscous"
      },
      {
        "ar": "العصيدة برب التمر الفاخر",
        "en": "Asida served with fine date syrup"
      },
      {
        "ar": "أطباق التمور والحبوب المحلية",
        "en": "Local date and grain specialties"
      }
    ]
  },
  {
    "id": "murzuq",
    "region": "south",
    "name_ar": "مرزق",
    "name_en": "Murzuq",
    "region_ar": "المنطقة الجنوبية",
    "region_en": "Southern Region",
    "lat": 25.9155,
    "lon": 13.9184,
    "temp_c": 25,
    "islamic_ar": "تُعد مرزق من أعرق مدن فزان التاريخية، وقد عرفت ازدهاراً كبيراً كمحطة رئيسية للقوافل التجارية والعلمية القادمة من الصحراء الكبرى، وبرز فيها القضاة والفقهاء والمدارس العلمية.",
    "islamic_en": "Murzuq is among the oldest historic towns of Fezzan, flourishing as a major caravan stop for trade and scholarship across the Sahara, with notable judges, jurists, and schools.",
    "companions_ar": "دخل الإسلام إقليم فزان في وقت مبكر من التاريخ الإسلامي، وانتشرت فيه تعاليم الدين والعلوم الشرعية عبر العلماء والرحالة والقوافل الإسلامية.",
    "companions_en": "Islam entered Fezzan early in Islamic history, spreading religious teachings and Islamic sciences via scholars, travelers, and Muslim caravans.",
    "jihad_ar": "شهدت مرزق وفزان مقاومة ضد الاحتلال الإيطالي، وشارك أهلها في الدفاع عن الجنوب الليبي والوقوف في وجه الحملات الاستعمارية.",
    "jihad_en": "Murzuq and Fezzan witnessed resistance against Italian occupation, with locals defending southern Libya against colonial campaigns.",
    "mujahideen_ar": "أبطال ومجاهدو مرزق وفزان الذين دافعوا عن قلاع الواحة وأراضيها في وجه القوات الغازية.",
    "mujahideen_en": "Heroes and mujahideen of Murzuq and Fezzan who defended the oasis fortresses and lands against invading forces.",
    "story_ar": "تشتهر مرزق بقلعتها التاريخية وبساتين نخيلها الكثيفة التي تشكل واحة خضراء وسط الكثبان الرملية، وتحفظ قصص المسافرين والتجار عبر القرون.",
    "story_en": "Murzuq is known for its historic fortress and dense palm groves forming a green oasis amid sand dunes, preserving centuries of travelers' and traders' tales.",
    "foods_ar": [
      "العصيدة بالرب",
      "الكسكسي الفزاني",
      "الفتات",
      "التمور"
    ],
    "foods_en": [
      "Asida with Date Syrup",
      "Fezzani Couscous",
      "Fattat",
      "Dates"
    ],
    "food_details": [
      {
        "ar": "العصيدة برب التمر والسمن",
        "en": "Asida with date syrup and clarified butter"
      },
      {
        "ar": "الكسكسي الفزاني التقليدي",
        "en": "Traditional Fezzani couscous"
      },
      {
        "ar": "الفتات وأصناف التمور الصحراوية",
        "en": "Fattat and desert date varieties"
      }
    ]
  },
  {
    "id": "bani_walid",
    "region": "west",
    "name_ar": "بني وليد",
    "name_en": "Bani Walid",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 31.7606,
    "lon": 13.9922,
    "temp_c": 19,
    "islamic_ar": "تقع بني وليد في وديان خصبة تربط بين الجبل الغربي والصحراء، وقد عرفت الإسلام مبكراً وازدهرت فيها الزراعة والتربية الدينية والاجتماعية وحفظ الموروث الشعبي.",
    "islamic_en": "Set in fertile valleys linking the Western Mountain and the desert, Bani Walid embraced Islam early and developed agriculture, religious life, and preserved folk traditions.",
    "companions_ar": "دخلت المنطقة ضمن الفتح الإسلامي لإقليم طرابلس وما جاوره، وانتشرت فيها القيم الإسلامية والعلماء والمشايخ عبر العصور.",
    "companions_en": "The area entered the Islamic fold during early conquests in Tripolitania and neighboring valleys, with scholars and elders nurturing Islamic values across centuries.",
    "jihad_ar": "كان لأبناء بني وليد حضور بارز في الجهاد الليبي ضد الاحتلال الإيطالي، حيث شاركوا في معارك الدفاع عن المنطقة والانضمام إلى صفوف المجاهدين.",
    "jihad_en": "The people of Bani Walid played a prominent role in the Libyan jihad against Italian occupation, taking part in regional defense and joining mujahideen ranks.",
    "mujahideen_ar": "مجاهدو وديان بني وليد الذين قاوموا الاحتلال وقدموا تضحيات كبيرة في سبيل استقلال ليبيا.",
    "mujahideen_en": "Mujahideen of Bani Walid's valleys who resisted occupation and made major sacrifices for Libya's independence.",
    "story_ar": "تشتهر بني وليد بأوديتها الخضراء وأشجار النخيل والزيتون، وبحفاظها على الشعر الشعبي والقصص البدوية الأصيلة التي تروي قيم الشهامة والوفاء.",
    "story_en": "Bani Walid is famed for its green wadis, palms, and olive trees, as well as its preservation of vernacular poetry and desert narratives celebrating chivalry and loyalty.",
    "foods_ar": [
      "البازين",
      "الكسكسي بالقديد",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous with Qadid",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي بمرق اللحم",
        "en": "Traditional bazin with meat stew"
      },
      {
        "ar": "الكسكسي بالقديد والمرق",
        "en": "Couscous with qadid and broth"
      },
      {
        "ar": "الزميتة والعصيدة",
        "en": "Zmita and asida"
      }
    ]
  },
  {
    "id": "zawiya",
    "region": "west",
    "name_ar": "الزاوية",
    "name_en": "Zawiya",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.7522,
    "lon": 12.7278,
    "temp_c": 19,
    "islamic_ar": "تقع الزاوية على الساحل الغربي لليبيا في سهل الجفارة، وقد ارتبطت بالمساجد والزوايا العلمية والقرآنية والنشاط الزراعي والتجاري منذ قرون.",
    "islamic_en": "Located on Libya's western coast in the Jifara Plain, Zawiya has long been associated with mosques, Quranic and scholarly lodges, farming, and trade.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم طرابلس، حيث انتشر الإسلام وتعاليمه عبر الفاتحين والعلماء والوعاظ.",
    "companions_en": "Part of the early Islamic conquests of Tripolitania, where Islam spread through early commanders, scholars, and teachers.",
    "jihad_ar": "شاركت الزاوية بفاعلية في حركة الجهاد الليبي ضد الاحتلال الإيطالي، وقدم أبناؤها شهداء ومجاهدين في معارك الساحل والمنطقة الغربية.",
    "jihad_en": "Zawiya actively joined the Libyan jihad against Italian occupation, with its people offering martyrs and fighters in coastal and western battles.",
    "mujahideen_ar": "مجاهدو الزاوية وأعيانها الذين ساندوا المقاومة الوطنية وشاركوا في معارك الدفاع عن الساحل الغربي.",
    "mujahideen_en": "Mujahideen and elders of Zawiya who supported national resistance and fought in battles defending the western coast.",
    "story_ar": "تجمع الزاوية بين بساتين الزيتون والنخيل في سهل الجفارة وبين الحياة الاجتماعية المتماسكة حول المساجد والأسواق والمناسبات التراثية.",
    "story_en": "Zawiya blends olive and palm groves in the Jifara Plain with close-knit community life centered around mosques, markets, and heritage occasions.",
    "foods_ar": [
      "الكسكسي الطرابلسي",
      "المبطن",
      "العصيدة",
      "الرز بالخلطة"
    ],
    "foods_en": [
      "Tripolitanian Couscous",
      "Mubattan",
      "Asida",
      "Spiced Rice"
    ],
    "food_details": [
      {
        "ar": "الكسكسي والخضار واللحم أو القديد",
        "en": "Couscous with vegetables and meat or qadid"
      },
      {
        "ar": "المبطن المحشو باللحم والتوابل",
        "en": "Mubattan stuffed with seasoned minced meat"
      },
      {
        "ar": "العصيدة والرز بالخلطة",
        "en": "Asida and spiced festive rice"
      }
    ]
  },
  {
    "id": "zintan",
    "region": "west",
    "name_ar": "الزنتان",
    "name_en": "Zintan",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 31.9314,
    "lon": 12.25,
    "temp_c": 17,
    "islamic_ar": "تقع الزنتان على مرتفعات الجبل الغربي، وقد عرفت الإسلام مبكراً وحافظت على قيمها الدينية والاجتماعية وتقاليدها الجبلية الأصيلة عبر العصور.",
    "islamic_en": "Situated on the heights of the Western Mountain, Zintan embraced Islam early and preserved its religious values, social bonds, and mountain traditions across centuries.",
    "companions_ar": "دخلت في نطاق الفتح الإسلامي لإقليم الجبل الغربي، حيث رسّخ العلماء والوعاظ تعاليم الإسلام والآداب الاجتماعية في المجتمع الجبلي.",
    "companions_en": "It entered the Islamic sphere during conquests of the Western Mountain, where scholars and teachers anchored Islamic teachings and social norms.",
    "jihad_ar": "اشتهرت الزنتان بدورها الجهادي ومقاومتها للاحتلال الإيطالي، وشارك أبناؤها في معارك الجهاد والذود عن الجبل والوطن.",
    "jihad_en": "Zintan became known for its jihadist role and resistance to Italian occupation, with its people fighting in battles to defend the mountain and homeland.",
    "mujahideen_ar": "مجاهدو الزنتان وأبطالها الذين خاضوا معارك الجهاد في الجبل الغربي والمناطق المجاورة.",
    "mujahideen_en": "Mujahideen and heroes of Zintan who fought in jihad battles across the Western Mountain and nearby areas.",
    "story_ar": "تتميز الزنتان بطبيعتها الجبلية وموروثها الشعبي الغني بالأهازيج والفروسية وحفظ الكلمة والعهود بين أهل الجبل.",
    "story_en": "Zintan is distinguished by its mountain terrain and rich folk heritage of chants, horsemanship, and honoring pledges among mountain dwellers.",
    "foods_ar": [
      "البازين",
      "الكسكسي بالقديد",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous with Qadid",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي بمرق اللحم",
        "en": "Traditional bazin with meat stew"
      },
      {
        "ar": "الكسكسي بالقديد والخضار",
        "en": "Couscous with qadid and vegetables"
      },
      {
        "ar": "الزميتة بالشعير وزيت الزيتون",
        "en": "Zmita with roasted barley and olive oil"
      }
    ]
  },
  {
    "id": "zliten",
    "region": "west",
    "name_ar": "زليتن",
    "name_en": "Zuwara & Zliten",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.4674,
    "lon": 14.5687,
    "temp_c": 20,
    "islamic_ar": "تُعد زليتن من المراكز العلمية والدينية العريقة في ليبيا، حيث اشتهرت بمساجدها وزواياها وحلقات العلم والقرآن التي تخرج فيها العلماء والفقهاء على مدى قرون.",
    "islamic_en": "Zliten is one of Libya's longstanding scholarly and religious centers, renowned for its mosques, lodges, and Quranic study circles that graduated jurists and scholars for centuries.",
    "companions_ar": "ارتبطت المنطقة بالفتح الإسلامي المبكر لشمال أفريقيا، وبجهود العلماء والفقهاء والمشايخ الذين جعلوا منها منارة للعلم الشرعي والتربية.",
    "companions_en": "The area is linked to early Islamic conquests in North Africa and the efforts of scholars, jurists, and teachers who made it a beacon of Islamic learning.",
    "jihad_ar": "كان لزليتن دور بارز في الجهاد ضد الاحتلال الإيطالي، وشارك أبناؤها في المعارك الوطنية وقدموا شهداء ومجاهدين دفاعاً عن الأرض والدين.",
    "jihad_en": "Zliten played a notable role in jihad against Italian occupation, with its people fighting in national battles and sacrificing martyrs and mujahideen.",
    "mujahideen_ar": "مجاهدو زليتن وعلماؤها الذين جمعوا بين الكلمة الصادقة والعمل الجهادي في مقاومة المستعمر.",
    "mujahideen_en": "Mujahideen and scholars of Zliten who combined steadfast guidance with active resistance against colonialism.",
    "story_ar": "تشتهر زليتن ببساتين النخيل والزيتون وحلقات العلم والذكر، وبحفاوة الاستقبال وتوارث الحرف والصناعات التقليدية.",
    "story_en": "Zliten is known for its palm and olive groves, circles of learning and remembrance, warm hospitality, and traditional crafts.",
    "foods_ar": [
      "الكسكسي",
      "البازين",
      "المخضور",
      "العصيدة"
    ],
    "foods_en": [
      "Couscous",
      "Bazin",
      "Makhdur",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "الكسكسي التقليدي باللحم والقديد",
        "en": "Traditional couscous with meat and qadid"
      },
      {
        "ar": "البازين والمخضور",
        "en": "Bazin and makhdur"
      },
      {
        "ar": "العصيدة برب التمر أو العسل",
        "en": "Asida with date syrup or honey"
      }
    ]
  },
  {
    "id": "khums",
    "region": "west",
    "name_ar": "الخمس",
    "name_en": "Al-Khums",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.6486,
    "lon": 14.2619,
    "temp_c": 19,
    "islamic_ar": "تجمع الخمس بين التاريخ العريق والبحر وبساتين النخيل والزيتون، وقد احتضنت الحياة الإسلامية والتجارية والزراعية، وبرز فيها العلماء والكتاتيب والأسواق المحلية.",
    "islamic_en": "Al-Khums brings together deep antiquity, the Mediterranean coast, and palm and olive groves, hosting Islamic, commercial, and agricultural life along with scholars and Quranic schools.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة للساحل الطرابلسي وما حوله، حيث انتشر الإسلام وازدهرت المساجد والمدارس القرآنية.",
    "companions_en": "Part of early Islamic conquests along the Tripolitanian coast, where Islam spread and mosques and Quranic schools flourished.",
    "jihad_ar": "شهدت الخمس ومحيطها مواجهات ومقاومة ضد الاحتلال الإيطالي، وشارك أبناؤها في صفوف الجهاد والعمل الوطني.",
    "jihad_en": "Al-Khums and its surroundings saw clashes and resistance against Italian occupation, with locals joining jihad ranks and national efforts.",
    "mujahideen_ar": "مجاهدو الخمس وأبناء المنطقة الذين أسهموا في الدفاع عن الساحل والمشاركة في حركة الجهاد.",
    "mujahideen_en": "Mujahideen and locals of Al-Khums who contributed to coastal defense and the jihad movement.",
    "story_ar": "تتميز الخمس بتلاقي زرقة البحر مع خضرة النخيل والزيتون وقربها من المعالم التاريخية العريقة التي تروي تعاقب الحضارات.",
    "story_en": "Al-Khums is marked by azure sea waters meeting green palms and olives, alongside historic landmarks reflecting successive civilizations.",
    "foods_ar": [
      "الكسكسي",
      "المبطن",
      "الرز بالخلطة",
      "العصيدة"
    ],
    "foods_en": [
      "Couscous",
      "Mubattan",
      "Spiced Rice",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "الكسكسي باللحم أو السمك أو القديد",
        "en": "Couscous with meat, fish, or qadid"
      },
      {
        "ar": "المبطن والعصيدة",
        "en": "Mubattan and asida"
      },
      {
        "ar": "الرز بالخلطة والأطباق الساحلية",
        "en": "Spiced rice and coastal dishes"
      }
    ]
  },
  {
    "id": "sabrata",
    "region": "west",
    "name_ar": "صبراتة",
    "name_en": "Sabratha",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.7933,
    "lon": 12.4842,
    "temp_c": 19,
    "islamic_ar": "تقع صبراتة على الساحل الغربي لليبيا، وقد دخلها الإسلام مبكراً لتتحول الحياة فيها من مدينة ساحلية قديمة إلى مجتمع إسلامي زراعي وبحري متماسك.",
    "islamic_en": "Located on Libya's western coast, Sabratha embraced Islam early, transitioning from an ancient coastal settlement into a cohesive Islamic farming and maritime community.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم طرابلس، حيث انتشرت تعاليم الإسلام والقرآن عبر الفاتحين والعلماء.",
    "companions_en": "Included in early Islamic conquests of Tripolitania, where Islamic teachings and the Quran spread via early commanders and scholars.",
    "jihad_ar": "شارك أبناء صبراتة في حركة الجهاد ضد الاحتلال الإيطالي، ووقفوا في وجه الغزو الاستعماري دفاعاً عن الساحل والوطن.",
    "jihad_en": "Sabratha's people took part in the jihad against Italian occupation, standing against colonial invasion to defend coast and homeland.",
    "mujahideen_ar": "مجاهدو صبراتة وأعيانها الذين ساندوا المجاهدين وشاركوا في معارك المقاومة في المنطقة الغربية.",
    "mujahideen_en": "Mujahideen and elders of Sabratha who backed fighters and joined resistance battles in the western region.",
    "story_ar": "تجمع صبراتة بين البحر والنخيل والشواطئ المفتوحة والحياة الهادئة التي تحفظ ذاكرة الساحل الغربي وأعرافه الأصيلة.",
    "story_en": "Sabratha combines sea, palms, open beaches, and a calm lifestyle preserving western coastal memory and customs.",
    "foods_ar": [
      "الكسكسي",
      "المبطن",
      "العصيدة",
      "السمك المقلي"
    ],
    "foods_en": [
      "Couscous",
      "Mubattan",
      "Asida",
      "Fried Fish"
    ],
    "food_details": [
      {
        "ar": "الكسكسي التقليدي بالخضار واللحم أو السمك",
        "en": "Traditional couscous with vegetables and meat or fish"
      },
      {
        "ar": "المبطن والعصيدة",
        "en": "Mubattan and asida"
      },
      {
        "ar": "أطباق البحر والساحل",
        "en": "Coastal and seafood dishes"
      }
    ]
  },
  {
    "id": "tarhuna",
    "region": "west",
    "name_ar": "ترهونة",
    "name_en": "Tarhuna",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.435,
    "lon": 13.6333,
    "temp_c": 18,
    "islamic_ar": "تُعد ترهونة منطقة زراعية ورعوية واسعة تربط بين الساحل والداخل، وقد عرفت الإسلام مبكراً وازدهرت فيها المساجد والكتاتيب والزراعة الموسمية.",
    "islamic_en": "Tarhuna is a broad agricultural and pastoral area linking coast and interior, embracing Islam early with thriving mosques, Quranic schools, and seasonal farming.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم طرابلس، حيث انتشر الإسلام وقيم التكافل والتراحم بين أهلها.",
    "companions_en": "Part of early Islamic conquests in Tripolitania, where Islam and values of solidarity spread among its people.",
    "jihad_ar": "شهدت ترهونة معارك ومواجهات بارزة ضد الاحتلال الإيطالي، وبرز منها مجاهدون قاتلوا في صفوف المقاومة الوطنية.",
    "jihad_en": "Tarhuna witnessed notable battles and clashes against Italian occupation, producing mujahideen who fought in the national resistance.",
    "mujahideen_ar": "مجاهدو ترهونة وأبطالها الذين شاركوا في معارك الجهاد والدفاع عن المنطقة الغربية.",
    "mujahideen_en": "Mujahideen and heroes of Tarhuna who took part in jihad battles defending the western region.",
    "story_ar": "تشتهر ترهونة بأراضيها الخصبة وحصاد الحبوب ومواسم الربيع، وبحفاظها على الموروث الشعبي والأهازيج والتقاليد الاجتماعية.",
    "story_en": "Tarhuna is known for fertile lands, grain harvests, spring seasons, and preserved folk chants and social traditions.",
    "foods_ar": [
      "البازين",
      "الكسكسي",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي والكسكسي بالقديد",
        "en": "Traditional bazin and couscous with qadid"
      },
      {
        "ar": "الزميتة من الشعير المحمص",
        "en": "Zmita made from roasted barley"
      },
      {
        "ar": "العصيدة برب التمر أو السمن",
        "en": "Asida with date syrup or clarified butter"
      }
    ]
  },
  {
    "id": "msallata",
    "region": "west",
    "name_ar": "مسلاتة",
    "name_en": "Msallata",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.6167,
    "lon": 14.0,
    "temp_c": 18,
    "islamic_ar": "تقع مسلاتة على مرتفعات جميلة بين الجبل والساحل، وقد عرفت الإسلام مبكراً وازدهرت فيها المساجد والكتاتيب وبساتين الزيتون والتين واللوز.",
    "islamic_en": "Situated on scenic hills between mountain and coast, Msallata embraced Islam early and flourished with mosques, Quranic schools, and olive, fig, and almond groves.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم طرابلس، حيث انتشر العلم الشرعي وحلقات القرآن في قراها ومحالها.",
    "companions_en": "Part of early Islamic conquests in Tripolitania, where Islamic learning and Quranic circles spread across its villages and quarters.",
    "jihad_ar": "شارك أبناء مسلاتة في الجهاد ضد الاحتلال الإيطالي، وقدموا تضحيات ومشاركات فاعلة في معارك الدفاع عن الوطن.",
    "jihad_en": "Msallata's people took part in jihad against Italian occupation, making active sacrifices in battles to defend the homeland.",
    "mujahideen_ar": "مجاهدو مسلاتة وأعيانها الذين وقفوا في وجه الاستعمار ودعموا قوافل الجهاد والمقاومة.",
    "mujahideen_en": "Mujahideen and elders of Msallata who stood against colonialism and supported jihad and resistance.",
    "story_ar": "تتميز مسلاتة بإطلالاتها الخضراء وهوائها العليل ومواسم جني الزيتون والتين التي تجمع العائلات في أجواء من التعاون والبهجة.",
    "story_en": "Msallata features green views, fresh breezes, and olive and fig harvests that bring families together in cooperation and joy.",
    "foods_ar": [
      "البازين",
      "الكسكسي",
      "الزميتة",
      "زيت الزيتون"
    ],
    "foods_en": [
      "Bazin",
      "Couscous",
      "Zmita",
      "Olive Oil"
    ],
    "food_details": [
      {
        "ar": "الكسكسي بالقديد والبازين التقليدي",
        "en": "Couscous with qadid and traditional bazin"
      },
      {
        "ar": "الزميتة وزيت الزيتون الطازج",
        "en": "Zmita with fresh olive oil"
      },
      {
        "ar": "العصيدة وأطباق المواسم",
        "en": "Asida and seasonal dishes"
      }
    ]
  },
  {
    "id": "mizda",
    "region": "west",
    "name_ar": "مزدة",
    "name_en": "Mizda",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 31.4456,
    "lon": 12.9839,
    "temp_c": 20,
    "islamic_ar": "تُعد مزدة بوابة الصحراء على مسار القوافل التجارية بين الجبل الغربي وفزان، وقد عرفت الإسلام مبكراً وازدهرت فيها القصور والعيون والأنشطة التجارية والزراعية.",
    "islamic_en": "Mizda serves as a desert gateway along caravan trade routes between the Western Mountain and Fezzan, embracing Islam early with fortified granaries (qsur), springs, trade, and farming.",
    "companions_ar": "مرت بها طرق القوافل والبعوث الإسلامية المبكرة المتجهة نحو الجنوب وفزان، مما رسخ الحضور الإسلامي فيها.",
    "companions_en": "Early Islamic caravan and expedition routes heading south toward Fezzan passed through the area, anchoring its Islamic heritage.",
    "jihad_ar": "كان لمزدة دور مهم في حركة الجهاد الليبي ضد الاحتلال الإيطالي، نظراً لموقعها الاستراتيجي وارتباطها بقوافل المجاهدين والتموين.",
    "jihad_en": "Mizda played an important role in the Libyan jihad against Italian occupation due to its strategic position along mujahideen and supply routes.",
    "mujahideen_ar": "مجاهدو مزدة وأعيانها الذين أسهموا في الدفاع عن المنطقة ودعم حركة الجهاد.",
    "mujahideen_en": "Mujahideen and elders of Mizda who contributed to defending the area and supporting the jihad.",
    "story_ar": "تجمع مزدة بين طابع الجبل والواحة الصحراوية، وتشتهر بقصورها الطينية والحجرية ونخيلها وذاكرة القوافل العابرة للصحراء.",
    "story_en": "Mizda blends mountain and desert oasis traits, famed for its historic qsur, palm trees, and memories of trans-Saharan caravans.",
    "foods_ar": [
      "البازين",
      "الكسكسي",
      "العصيدة بالرب",
      "الزميتة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous",
      "Asida with Date Syrup",
      "Zmita"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي والكسكسي",
        "en": "Traditional bazin and couscous"
      },
      {
        "ar": "العصيدة برب التمر والزميتة",
        "en": "Asida with date syrup and zmita"
      },
      {
        "ar": "أطباق القوافل والواحة",
        "en": "Caravan and oasis dishes"
      }
    ]
  },
  {
    "id": "al_asabaa",
    "region": "west",
    "name_ar": "الأصابعة",
    "name_en": "Al-Asabaa",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.0333,
    "lon": 12.5667,
    "temp_c": 17,
    "islamic_ar": "تقع الأصابعة في الجبل الغربي على حافة الهضبة، وقد عرفت الإسلام مبكراً وازدهرت فيها المساجد وحلقات العلم والزراعة الجبلية.",
    "islamic_en": "Located in the Western Mountain along the escarpment edge, Al-Asabaa embraced Islam early with mosques, study circles, and mountain agriculture.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية لإقليم الجبل الغربي، حيث انتشر الإسلام والعلوم الشرعية عبر العلماء والوعاظ.",
    "companions_en": "Part of Islamic conquests in the Western Mountain, where Islam and religious learning spread through scholars and teachers.",
    "jihad_ar": "شارك أبناء الأصابعة في الجهاد ضد الاحتلال الإيطالي، ووقفوا في صفوف المقاومة دفاعاً عن الجبل والوطن.",
    "jihad_en": "Al-Asabaa's people participated in jihad against Italian occupation, standing in resistance ranks to defend mountain and homeland.",
    "mujahideen_ar": "مجاهدو الأصابعة وأبناؤها الذين ساهموا في معارك الجهاد والدفاع عن المنطقة.",
    "mujahideen_en": "Mujahideen and sons of Al-Asabaa who took part in jihad battles and regional defense.",
    "story_ar": "تتميز الأصابعة بإطلالاتها الجبلية وبحفاظها على العادات والتقاليد الجبلية الأصيلة والتضامن الاجتماعي بين أهلها.",
    "story_en": "Al-Asabaa features dramatic mountain views and preserves authentic mountain customs and strong social solidarity.",
    "foods_ar": [
      "البازين",
      "الكسكسي بالقديد",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous with Qadid",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي والكسكسي بالقديد",
        "en": "Traditional bazin and couscous with qadid"
      },
      {
        "ar": "الزميتة والعصيدة",
        "en": "Zmita and asida"
      },
      {
        "ar": "الزيت والخبز التقليدي",
        "en": "Olive oil and traditional bread"
      }
    ]
  },
  {
    "id": "jadu",
    "region": "west",
    "name_ar": "جادو",
    "name_en": "Jadu",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 31.95,
    "lon": 12.0167,
    "temp_c": 16,
    "islamic_ar": "تقع جادو على قمم الجبل الغربي، وقد عرفت الإسلام مبكراً وازدهرت فيها القرى الجبلية والعيون والمساجد وحياة التكافل الاجتماعي.",
    "islamic_en": "Situated atop the Western Mountain heights, Jadu embraced Islam early and flourished with mountain villages, springs, mosques, and communal solidarity.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة لإقليم الجبل الغربي، حيث رسّخ العلماء والوعاظ تعاليم الإسلام.",
    "companions_en": "Part of early Islamic conquests in the Western Mountain, where scholars and teachers anchored Islamic teachings.",
    "jihad_ar": "كان لجادو ومحيطها الجبلي دور في حركة الجهاد ضد الاحتلال الإيطالي، وشارك أهلها في الدفاع عن الجبل والمناطق المجاورة.",
    "jihad_en": "Jadu and its mountain surroundings played a role in the jihad against Italian occupation, with locals defending the mountain and neighboring areas.",
    "mujahideen_ar": "مجاهدو جادو وأبطال الجبل الغربي الذين قاوموا الاحتلال وقدموا تضحيات جساماً.",
    "mujahideen_en": "Mujahideen of Jadu and Western Mountain heroes who resisted occupation and made great sacrifices.",
    "story_ar": "تشتهر جادو بهوائها النقي ومناظرها الجبلية الواسعة وبحفاظها على التراث الشعبي وقيم الكرم والتآخي.",
    "story_en": "Jadu is known for crisp mountain air, wide highland vistas, and preserved folk heritage and generosity.",
    "foods_ar": [
      "البازين",
      "الكسكسي",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي والكسكسي",
        "en": "Traditional bazin and couscous"
      },
      {
        "ar": "الزميتة والعصيدة",
        "en": "Zmita and asida"
      },
      {
        "ar": "أطباق الجبل التقليدية",
        "en": "Traditional mountain dishes"
      }
    ]
  },
  {
    "id": "tiji",
    "region": "west",
    "name_ar": "تيجي",
    "name_en": "Tiji",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 31.9833,
    "lon": 11.45,
    "temp_c": 18,
    "islamic_ar": "تقع تيجي في غرب الجبل الغربي قرب الحدود الصحراوية، وقد عرفت الإسلام مبكراً وازدهرت فيها الواحات والآبار والتبادل التجاري والاجتماعي.",
    "islamic_en": "Located in the western part of the Western Mountain near desert approaches, Tiji embraced Islam early with flourishing oases, wells, and trade and social ties.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية في الغرب الليبي، حيث انتشرت تعاليم الإسلام والعلوم الشرعية عبر العلماء والدعاة.",
    "companions_en": "Included in Islamic conquests in western Libya, where Islamic teachings and religious learning spread through scholars and preachers.",
    "jihad_ar": "شارك أبناء تيجي في المقاومة والجهاد ضد الاحتلال الإيطالي، ووقفوا في وجه الغزو دفاعاً عن المنطقة.",
    "jihad_en": "Tiji's people took part in resistance and jihad against Italian occupation, standing against invasion to defend the area.",
    "mujahideen_ar": "مجاهدو تيجي وأبناء المنطقة الذين شاركوا في معارك الجهاد والدفاع عن الوطن.",
    "mujahideen_en": "Mujahideen and locals of Tiji who joined jihad battles defending the homeland.",
    "story_ar": "تتميز تيجي بطابعها الحدودي والصحراوي الجبلي الممزوج بكرم الضيافة وحفظ الموروث الشعبي والاجتماعي.",
    "story_en": "Tiji features a frontier mountain-desert character marked by hospitality and preserved social and folk heritage.",
    "foods_ar": [
      "الكسكسي",
      "العصيدة",
      "الزميتة",
      "الفتات"
    ],
    "foods_en": [
      "Couscous",
      "Asida",
      "Zmita",
      "Fattat"
    ],
    "food_details": [
      {
        "ar": "الكسكسي التقليدي والفتات",
        "en": "Traditional couscous and fattat"
      },
      {
        "ar": "العصيدة والزميتة",
        "en": "Asida and zmita"
      },
      {
        "ar": "أطباق المنطقة التقليدية",
        "en": "Local traditional dishes"
      }
    ]
  },
  {
    "id": "kikla",
    "region": "west",
    "name_ar": "ككلة",
    "name_en": "Kikla",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.0667,
    "lon": 12.7167,
    "temp_c": 17,
    "islamic_ar": "تقع ككلة في الجبل الغربي، وقد عرفت الإسلام مبكراً وازدهرت فيها القرى الجبلية والمساجد وحلقات العلم والنشاط الزراعي.",
    "islamic_en": "Situated in the Western Mountain, Kikla embraced Islam early with thriving mountain villages, mosques, study circles, and farming.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية لإقليم الجبل الغربي، حيث انتشر الإسلام وتعاليمه بين الأهالي.",
    "companions_en": "Part of Islamic conquests in the Western Mountain, where Islam and its teachings spread among residents.",
    "jihad_ar": "شارك أبناء ككلة في الجهاد ضد الاحتلال الإيطالي، وقدموا تضحيات ومشاركات في معارك الدفاع عن الجبل.",
    "jihad_en": "Kikla's people joined the jihad against Italian occupation, contributing sacrifices and participation in mountain defense battles.",
    "mujahideen_ar": "مجاهدو ككلة وأبطالها الذين شاركوا في حركة الجهاد والمقاومة الوطنية.",
    "mujahideen_en": "Mujahideen and heroes of Kikla who took part in the jihad and national resistance.",
    "story_ar": "تشتهر ككلة بطبيعتها الجبلية وبحفاظها على روح التكافل والتعاون والعادات الشعبية العريقة.",
    "story_en": "Kikla is known for its mountain scenery and preserved spirit of solidarity, cooperation, and longstanding customs.",
    "foods_ar": [
      "البازين",
      "الكسكسي",
      "الزميتة",
      "العصيدة"
    ],
    "foods_en": [
      "Bazin",
      "Couscous",
      "Zmita",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "البازين التقليدي والكسكسي بالقديد",
        "en": "Traditional bazin and couscous with qadid"
      },
      {
        "ar": "الزميتة والعصيدة",
        "en": "Zmita and asida"
      },
      {
        "ar": "الأطباق الجبلية التقليدية",
        "en": "Traditional mountain fare"
      }
    ]
  },
  {
    "id": "tajoura",
    "region": "west",
    "name_ar": "تاجوراء",
    "name_en": "Tajoura",
    "region_ar": "المنطقة الغربية",
    "region_en": "Western Region",
    "lat": 32.8817,
    "lon": 13.3522,
    "temp_c": 19,
    "islamic_ar": "تقع تاجوراء شرق طرابلس على ساحل البحر المتوسط، وقد ارتبطت بتاريخ بحري وديني وعلمي عريق، وبرز فيها الجامع المراد الشهير والكتاتيب والنشاط البحري والزراعي.",
    "islamic_en": "Located east of Tripoli along the Mediterranean coast, Tajoura is tied to a rich maritime, religious, and scholarly history highlighted by the famous Murad Agha Mosque, Quranic schools, fishing, and farming.",
    "companions_ar": "تندرج ضمن الفتوحات الإسلامية المبكرة للساحل الطرابلسي، حيث انتشر الإسلام وازدهرت المساجد وحلقات العلم والعبادة.",
    "companions_en": "Part of early Islamic conquests along the Tripolitanian coast, where Islam spread and mosques and circles of learning flourished.",
    "jihad_ar": "شهدت تاجوراء معارك ومواجهات ضد الاحتلال الإيطالي سنة 1911م وما بعدها، وشارك أبناؤها في الدفاع عن الساحل الشرقي لطرابلس.",
    "jihad_en": "Tajoura saw battles and clashes against Italian occupation from 1911 onward, with locals defending Tripoli's eastern coast.",
    "mujahideen_ar": "مجاهدو تاجوراء وأبناؤها الذين قاتلوا في صفوف المقاومة وقدموا شهداء في سبيل الوطن.",
    "mujahideen_en": "Mujahideen and sons of Tajoura who fought in resistance ranks and offered martyrs for the homeland.",
    "story_ar": "تتميز تاجوراء بجامعها التاريخي العريق وبساحلها البحري وبساتينها وحفاظها على التقاليد الساحلية والاجتماعية الأصيلة.",
    "story_en": "Tajoura is distinguished by its historic mosque, coastline, groves, and preserved coastal and social traditions.",
    "foods_ar": [
      "الكسكسي بالسمك أو اللحم",
      "المبطن",
      "الرز بالخلطة",
      "العصيدة"
    ],
    "foods_en": [
      "Fish or Meat Couscous",
      "Mubattan",
      "Spiced Rice",
      "Asida"
    ],
    "food_details": [
      {
        "ar": "الكسكسي بالسمك الطازج أو اللحم",
        "en": "Couscous with fresh fish or meat"
      },
      {
        "ar": "المبطن والرز بالخلطة",
        "en": "Mubattan and spiced rice"
      },
      {
        "ar": "العصيدة والحلويات التقليدية",
        "en": "Asida and traditional sweets"
      }
    ]
  }
];

const GLOSSARY_DATA = [
  {
    "term_ar": "الزميتة",
    "term_en": "Zmita",
    "desc_ar": "أكلة شعبية ليبية أصيلة تُحضّر من الشعير أو القمح المحمص والمطحون مع التوابل والزيت أو السمن أو التمر، وتُعد من زاد السفر والمناسبات.",
    "desc_en": "An authentic Libyan dish made from roasted, ground barley or wheat blended with spices, olive oil, clarified butter, or dates, traditionally prized for travel and gatherings."
  },
  {
    "term_ar": "المخضور",
    "term_en": "Makhdur",
    "desc_ar": "من الأطباق الشعبية المرتبطة بالحبوب والبهارات التقليدية والموروث الغذائي في عدد من المدن الليبية.",
    "desc_en": "A traditional dish rooted in grain preparations, spices, and culinary heritage across several Libyan towns."
  },
  {
    "term_ar": "البسيسة",
    "term_en": "Bsisa",
    "desc_ar": "خليط تقليدي مغذٍ من الحبوب المحمصة والمطحونة مع الأعشاب والتوابل، يُقدّم في المناسبات والأعياد واللقاءات العائلية.",
    "desc_en": "A nourishing traditional blend of roasted, milled grains with herbs and spices, served during celebrations, holidays, and family gatherings."
  },
  {
    "term_ar": "البازين",
    "term_en": "Bazin",
    "desc_ar": "من أشهر الأكلات الليبية وأكثرها حضوراً في الولائم والمناسبات الكبرى، ويتكون من عجين الشعير المطهو بإتقان مع مرق اللحم والخضار.",
    "desc_en": "One of Libya's most famous signature dishes for feasts and major occasions, made of carefully cooked barley dough served with rich meat and vegetable stew."
  },
  {
    "term_ar": "القديد",
    "term_en": "Qadid",
    "desc_ar": "لحم متبل ومجفف بالشمس والهواء والملح وفق طريقة تقليدية لحفظه واستخدامه في الكسكسي والرشدا والأطباق الموسمية.",
    "desc_en": "Meat seasoned, salted, and sun- and air-dried using a traditional preservation method for use in couscous, rishta, and seasonal dishes."
  },
  {
    "term_ar": "الزاوية والكتّاب",
    "term_en": "Zawiya & Kuttab",
    "desc_ar": "مؤسسات تعليمية واجتماعية تقليدية لحفظ القرآن الكريم وتدريس الفقه واللغة وإصلاح ذات البين في المدن والواحات والجبال.",
    "desc_en": "Traditional educational and social institutions for memorizing the Quran, teaching jurisprudence and language, and mediating community affairs across towns, oases, and mountains."
  }
];
