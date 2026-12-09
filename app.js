const CITIES_DATA = [
  {
    id: "tripoli",
    name: "طرابلس",
    region: "الغرب الليبي",
    image: "assets/cities/tripoli.jpg",
    article: "تُعد طرابلس العاصمة الليبية وأحد أقدم الموانئ المتوسطية؛ أسسها الفينيقيون باسم (أويا)، وتعاقبت عليها الحضارات الفينيقية والرومانية والإسلامية والحديثة، لتجمع بين المدينة القديمة والمعالم الحضرية.",
    jihad: "شهدت طرابلس محطات جهادية بارزة ضد الاستعمار الإيطالي، ومن أبرز المجاهدين والرموز المرتبطين بنضال الساحل والغرب: خليفة بن عسكر، رمضان السويحلي، أحمد المريض، ومحمد فرحات الزاوي.",
    heritage: "تنسج الروايات التراثية الطرابلسية حكايات أزقة المدينة القديمة وحماماتها وأسواقها الحرفية العتيقة، مثل حكايات الحرفيين والبحارة والصيادين الذين تناقلوا الأمثال الشعبية عبر الأجيال.",
    locationText: "الساحل الغربي لليبيا (32.8872° شمالاً، 13.1913° شرقاً)",
    lat: 32.8872,
    lon: 13.1913,
    defaultTemp: "19°C",
    defaultWeather: "معتدل وصحو جزئياً",
    extra: "أبرز المعالم: المدينة القديمة، قوس ماركوس أوريليوس، وساحة الشهداء.",
    english: "Tripoli is Libya's capital and historic coastal city founded by the Phoenicians as Oea, featuring rich Mediterranean heritage."
  },
  {
    id: "benghazi",
    name: "بنغازي",
    region: "الشرق الليبي",
    image: "assets/cities/benghazi.jpg",
    article: "تقع بنغازي على ساحل البحر المتوسط في إقليم برقة شرق ليبيا، وتُعد مركزاً تجارياً وثقافياً وميناءً رئيسياً يرتبط بتاريخ برقة القديمة وتطوراتها الحديثة.",
    jihad: "برز في تاريخ الجهاد في برقة والشرق الليبي رجال المقاومة والوطنية مثل عمر المختار، فضيل بوعمر، صالح الأطيوش، وحمد الساعدي البرعصي.",
    heritage: "تتداخل في ذاكرة بنغازي حكايات الميناء والبحيرات الساحلية والمقاهي والأمثال الشعبية البرقاوية التي توثق كرم الضيافة وحياة البحر.",
    locationText: "الساحل الشرقي لليبيا — برقة (32.1190° شمالاً، 20.0868° شرقاً)",
    lat: 32.1190,
    lon: 20.0868,
    defaultTemp: "20°C",
    defaultWeather: "نسيم بحري معتدل",
    extra: "تتميز بسواحلها وبحيراتها ومكانتها الثقافية في شرق البلاد.",
    english: "Benghazi is a major coastal city in eastern Libya with deep historical roots linked to Cyrenaica and vibrant cultural life."
  },
  {
    id: "misrata",
    name: "مصراتة",
    region: "الغرب الليبي",
    image: "assets/cities/misrata.jpg",
    article: "تُعد مصراتة من أبرز المدن الساحلية التجارية والصناعية في غرب ليبيا، وتجمع بين النشاط البحري والزراعي والحرفي عبر تاريخها الطويل.",
    jihad: "ارتبط اسم مصراتة بحركة الجهاد الوطني بقيادة رمضان السويحلي ورفاقه من المجاهدين الذين خاضوا معارك الدفاع عن الوطن في المنطقة الغربية.",
    heritage: "تحتفظ مصراتة بموروث شعبي غني يشمل الحرف اليدوية والنسيج وحكايات البحر والأسواق القديمة التي تتناقلها العائلات.",
    locationText: "الساحل الغربي لليبيا (32.3754° شمالاً، 15.0925° شرقاً)",
    lat: 32.3754,
    lon: 15.0925,
    defaultTemp: "20°C",
    defaultWeather: "معتدل مشمس",
    extra: "تشتهر بحركتها الاقتصادية والحرفية ومينائها التجاري.",
    english: "Misrata is a prominent commercial and industrial coastal city in western Libya with strong historical and economic significance."
  },
  {
    id: "sabha",
    name: "سبها",
    region: "الجنوب الليبي",
    image: "assets/cities/sabha.jpg",
    article: "تُعد سبها حاضرة الجنوب الليبي ومركزاً إدارياً واقتصادياً مهماً في إقليم فزان، حيث التقت طرق القوافل والواحات الصحراوية.",
    jihad: "شارك أبناء فزان وسبها في مقاومة الاستعمار والدفاع عن الواحات والصحراء، ومن أبرز رموز الجهاد في الجنوب: سيف النصر عبدالجليل ومحمد بن عثمان.",
    heritage: "تزخر حكايات فزان وسبها بقصص القوافل الصحراوية والواحات والنخيل والضيافة الجنوبية الأصيلة.",
    locationText: "جنوب ليبيا — إقليم فزان (27.0377° شمالاً، 14.4283° شرقاً)",
    lat: 27.0377,
    lon: 14.4283,
    defaultTemp: "23°C",
    defaultWeather: "صحراوي صافٍ",
    extra: "تتمتع بأهمية إدارية وتاريخية بوصفها بوابة فزان.",
    english: "Sabha is the principal city of southern Libya and a historic crossroads in the Fezzan region."
  },
  {
    id: "ghadames",
    name: "غدامس",
    region: "الغرب الليبي",
    image: "assets/cities/ghadames.jpg",
    article: "تُعرف غدامس بلؤلؤة الصحراء، وهي واحة تاريخية عريقة ذات عمارة طينية فريدة ونظام ري وتبريد تقليدي جعلها من أبرز المواقع التراثية.",
    jihad: "دافع أهل غدامس وواحاتها عن مدينتهم وطرق القوافل وشاركوا في مسيرة الكفاح الوطني والحفاظ على النسيج الاجتماعي والواحي.",
    heritage: "تشتهر غدامس بقصة عين الفرس وأسطورة تأسيس الواحة، إضافة إلى الأزقة المسقوفة والبيوت المترابطة والاحتفالات التراثية.",
    locationText: "أقصى الغرب الصحراوي لليبيا (30.1333° شمالاً، 9.5000° شرقاً)",
    lat: 30.1333,
    lon: 9.5000,
    defaultTemp: "21°C",
    defaultWeather: "جاف ومعتدل نهاراً",
    extra: "تشتهر بعين الفرس وأزقتها المسقوفة والعمارة الطينية.",
    english: "Ghadames, known as the Pearl of the Desert, is a historic oasis town famous for its earthen architecture and shaded alleys."
  },
  {
    id: "zawiya",
    name: "الزاوية",
    region: "الغرب الليبي",
    image: "assets/cities/zawiya.jpg",
    article: "تقع مدينة الزاوية على الساحل الغربي غرب طرابلس، وتُعد مركزاً سكانياً وتعليمياً واقتصادياً مهماً في سهل الجفارة.",
    jihad: "سجلت الزاوية صفحات بارزة في الجهاد ضد الاحتلال الإيطالي، وبرز منها مجاهدون مثل محمد فرحات الزاوي وعلي بن سعيد.",
    heritage: "تضم الزاوية موروثاً اجتماعياً وثقافياً مرتبطاً بالزوايا العلمية والزراعة والبحر وحكايات الأجداد.",
    locationText: "الساحل الغربي لليبيا — سهل الجفارة (32.7522° شمالاً، 12.7278° شرقاً)",
    lat: 32.7522,
    lon: 12.7278,
    defaultTemp: "19°C",
    defaultWeather: "معتدل",
    extra: "تقع على الساحل الغربي وتضم مراكز علمية ومرافق حيوية.",
    english: "Al-Zawiya is a coastal city west of Tripoli known for its strategic location, educational institutions, and community heritage."
  },
  {
    id: "derna",
    name: "درنة",
    region: "الشرق الليبي",
    image: "assets/cities/derna.jpg",
    article: "تقع درنة في شرق ليبيا بين سفوح الجبل الأخضر والبحر المتوسط، وتتميز بعيون المياه والوادي والطابع المعماري والثقافي والأدبي.",
    jihad: "شهدت درنة ومحيطها الجبلي معارك مقاومة ضد الغزو الإيطالي وشارك أبناؤها في صفوف المجاهدين في الجبل الأخضر.",
    heritage: "تشتهر درنة بقصص عيون المياه والحدائق والبيوت القديمة والشعر والأدب الذي تغنى بجمال الوادي والبحر.",
    locationText: "الساحل الشرقي — سفوح الجبل الأخضر (32.7634° شمالاً، 22.6367° شرقاً)",
    lat: 32.7634,
    lon: 22.6367,
    defaultTemp: "19°C",
    defaultWeather: "لطيف ومعتدل",
    extra: "تُعرف بعيون المياه والحدائق والعمارة التاريخية.",
    english: "Derna is a historic city in eastern Libya nestled between Jebel Akhdar and the sea, celebrated for its springs and heritage."
  },
  {
    id: "tobruk",
    name: "طبرق",
    region: "الشرق الليبي",
    image: "assets/cities/tobruk.jpg",
    article: "تقع طبرق في أقصى شرق ليبيا على الساحل المتوسطي، وتتميز بميناء طبيعي عميق وموقع بحري وتجاري مهم.",
    jihad: "ارتبطت المنطقة الشرقية حول طبرق بحركة المقاومة الوطنية والدفاع عن الأرض والحدود الشرقية.",
    heritage: "تتجلى حكايات طبرق في حياة الصيادين والميناء الطبيعي والبادية المحيطة التي تجمع بين البحر والصحراء.",
    locationText: "أقصى شرق الساحل الليبي (32.0769° شمالاً، 23.9586° شرقاً)",
    lat: 32.0769,
    lon: 23.9586,
    defaultTemp: "20°C",
    defaultWeather: "صحو ومعتدل",
    extra: "تتمتع بميناء طبيعي عميق وموقع ساحلي مهم شرق البلاد.",
    english: "Tobruk is a coastal port city in eastern Libya known for its natural harbor and strategic maritime setting."
  },
  {
    id: "al-bayda",
    name: "البيضاء",
    region: "الشرق الليبي",
    image: "assets/cities/al-bayda.jpg",
    article: "تقع البيضاء في قلب الجبل الأخضر على هضبة مرتفعة، وتتميز بغاباتها ومناخها المعتدل وقربها من المواقع الأثرية في برقة.",
    jihad: "يُعد الجبل الأخضر مسرحاً رئيسياً لحروب الجهاد الليبي بقيادة عمر المختار والمجاهدين الذين اتخذوا من غاباته وشعابه منطلقاً للمقاومة.",
    heritage: "تجمع حكايات البيضاء بين الموروث البدوي والجبلي في برقة وقصص الفروسية والكرم في ربوع الجبل الأخضر.",
    locationText: "هضبة الجبل الأخضر — شرق ليبيا (32.7627° شمالاً، 21.7551° شرقاً)",
    lat: 32.7627,
    lon: 21.7551,
    defaultTemp: "16°C",
    defaultWeather: "جبلي معتدل ومنعش",
    extra: "تقع على هضبة مرتفعة وتقرب من آثار شحات (قورينا).",
    english: "Al-Bayda is a highland city in Libya's Jebel Akhdar region known for its cool climate, greenery, and proximity to Cyrene."
  },
  {
    id: "gharyan",
    name: "غريان",
    region: "الغرب الليبي",
    image: "assets/cities/gharyan.jpg",
    article: "تُعد غريان من أبرز مدن جبل نفوسة جنوب طرابلس، وتتميز بمرتفعاتها ومناخها الجبلي وتنوع طرازها المعماري.",
    jihad: "لعبت غريان دوراً محورياً في الجهاد ضد الاستعمار الإيطالي وكانت من مراكز المجاهدين في الجبل الغربي.",
    heritage: "تشتهر غريان بحكايات المساكن المحفورة تحت الأرض وحرف الفخار والخزف والموروث الجبلي العريق.",
    locationText: "جبل نفوسة — غرب ليبيا (32.1667° شمالاً، 13.0167° شرقاً)",
    lat: 32.1667,
    lon: 13.0167,
    defaultTemp: "16°C",
    defaultWeather: "جبلي معتدل",
    extra: "تشتهر بالبيوت المحفورة تحت الأرض والخزف التقليدي.",
    english: "Gharyan is a prominent mountain town in the Nafusa Mountains known for traditional dwellings, pottery, and scenic hills."
  },
  {
    id: "zintan",
    name: "الزنتان",
    region: "الغرب الليبي",
    image: "assets/cities/zintan.jpg",
    article: "تقع الزنتان في جبل نفوسة جنوب غرب طرابلس، وتتميز بطبيعتها الجبلية وتاريخها الاجتماعي والثقافي الممتد.",
    jihad: "شارك أبناء الزنتان في معارك الجهاد الوطني في الجبل الغربي والمنطقة الغربية دفاعاً عن الأرض والاستقلال.",
    heritage: "تحفظ الزنتان روايات الموروث الجبلي والقصص الاجتماعية والأهازيج التقليدية المرتبطة بحياة الجبل.",
    locationText: "جبل نفوسة — جنوب غرب طرابلس (31.9319° شمالاً، 12.2519° شرقاً)",
    lat: 31.9319,
    lon: 12.2519,
    defaultTemp: "17°C",
    defaultWeather: "معتدل مع نسيم جبلي",
    extra: "تتميز بتضاريسها الجبلية وموروثها الاجتماعي والثقافي الأصيل.",
    english: "Zintan is a prominent town in the Nafusa Mountains southwest of Tripoli, known for its rich history, mountain terrain, and cultural heritage."
  },
  {
    id: "mizda",
    name: "مزدة",
    region: "الغرب الليبي",
    image: "assets/cities/mizda.jpg",
    article: "تقع مزدة جنوب جبل نفوسة وتشكل همزة وصل تاريخية بين الجبل الغربي والحمادة الحمراء وفزان.",
    jihad: "كان لمزدة ومحيطها دور في حركة المقاومة وتأمين مسارات القوافل والمجاهدين بين الشمال والجنوب.",
    heritage: "تروي حكايات مزدة قصص القوافل والواحات والآبار والالتقاء الثقافي بين أهل الجبل والصحراء.",
    locationText: "جنوب جبل نفوسة — غرب ليبيا (31.4456° شمالاً، 12.9847° شرقاً)",
    lat: 31.4456,
    lon: 12.9847,
    defaultTemp: "19°C",
    defaultWeather: "جاف ومعتدل",
    extra: "تُعد بوابة القوافل نحو الحمادة وفزان.",
    english: "Mizda is a historic town south of the Nafusa Mountains serving as a traditional caravan gateway toward Al-Hamada and Fezzan."
  },
  {
    id: "khoms",
    name: "الخمس",
    region: "الغرب الليبي",
    image: "assets/cities/khoms.jpg",
    article: "تقع الخمس على الساحل الغربي وتجاور مدينة لبدة الكبرى الأثرية التاريخية، مما يمنحها قيمة حضارية وسياحية وبحرية بارزة.",
    jihad: "شهدت الخمس وسواحلها أحداثاً تاريخية ومقاومة وطنية ضمن حركة الجهاد في المنطقة الغربية.",
    heritage: "تختلط حكايات الخمس بآثار لبدة وأشجار النخيل والزيتون والساحل المتوسطي الهادئ.",
    locationText: "الساحل الغربي لليبيا — قرب لبدة (32.6486° شمالاً، 14.2619° شرقاً)",
    lat: 32.6486,
    lon: 14.2619,
    defaultTemp: "19°C",
    defaultWeather: "ساحلي معتدل",
    extra: "تجمع بين الساحل المتوسطي وقربها من آثار لبدة الكبرى.",
    english: "Al-Khoms is a coastal city in western Libya adjacent to the ancient Roman ruins of Leptis Magna."
  },
  {
    id: "surt",
    name: "سرت",
    region: "الوسط الليبي",
    image: "assets/cities/surt.jpg",
    article: "تقع سرت على خليج سرت في وسط الساحل الليبي، وتشكل نقطة التقاء جغرافية وتاريخية بين غرب ليبيا وشرقها.",
    jihad: "ساهم أبناء سرت والقبائل المحيطة بها في مسيرة الجهاد الوطني ومقاومة الاستعمار في وسط البلاد.",
    heritage: "تتميز حكايات سرت بطابع الساحل والبادية وحياة الصيد والرعي والأمثال الشعبية المتداولة في المنطقة الوسطى.",
    locationText: "وسط الساحل الليبي — خليج سرت (31.2089° شمالاً، 16.5887° شرقاً)",
    lat: 31.2089,
    lon: 16.5887,
    defaultTemp: "20°C",
    defaultWeather: "معتدل على الخليج",
    extra: "تتمتع بموقع ساحلي وسط البلاد وإطلالة مباشرة على الخليج.",
    english: "Sirte is a coastal city on the Gulf of Sirte connecting western and eastern Libya."
  },
  {
    id: "ajdabiya",
    name: "أجدابيا",
    region: "الشرق الليبي",
    image: "assets/cities/ajdabiya.jpg",
    article: "تُعد أجدابيا مدينة تاريخية واستراتيجية تربط الساحل الشرقي بالواحات الداخلية والجنوب، وتضم معالم إسلامية وتاريخية قديمة.",
    jihad: "كان لأجدابيا والمنطقة المحيطة بها دور بارز في تحركات المجاهدين وطرق الإمداد والمقاومة في برقة.",
    heritage: "ترتبط حكايات أجدابيا بمسجدها التاريخي وطرق القوافل والبادية وموروث الضيافة والشعر الشعبي.",
    locationText: "شرق ليبيا — عقدة الساحل والواحات (30.7554° شمالاً، 20.2263° شرقاً)",
    lat: 30.7554,
    lon: 20.2263,
    defaultTemp: "21°C",
    defaultWeather: "معتدل وصافٍ",
    extra: "تُعرف بمسجدها التاريخي وموقعها كعقدة مواصلات مهمة.",
    english: "Ajdabiya is a historic crossroads city linking eastern coastal Libya with interior oases and southern routes."
  },
  {
    id: "zliten",
    name: "زليتن",
    region: "الغرب الليبي",
    image: "assets/cities/zliten.jpg",
    article: "تُعرف زليتن ببساتين النخيل والزيتون ومكانتها العلمية والدينية والتاريخية على الساحل الغربي لليبيا.",
    jihad: "برز في زليتن عدد من العلماء والمجاهدين الذين أسهموا في التوعية والمقاومة الوطنية ضد الاستعمار.",
    heritage: "تزخر زليتن بحكايات بساتين النخيل والزيتون والكتاتيب والمجالس العلمية والتراث الشعبي الأصيل.",
    locationText: "الساحل الغربي لليبيا (32.4674° شمالاً، 14.5687° شرقاً)",
    lat: 32.4674,
    lon: 14.5687,
    defaultTemp: "20°C",
    defaultWeather: "معتدل",
    extra: "تشتهر بمزارع النخيل والزيتون ومراكزها الدينية والتاريخية.",
    english: "Zliten is a coastal and agricultural city in western Libya known for olive and palm groves and scholarly heritage."
  },
  {
    id: "zuwara",
    name: "زوارة",
    region: "الغرب الليبي",
    image: "assets/cities/zuwara.jpg",
    article: "تقع زوارة في أقصى الغرب الليبي على الساحل المتوسطي، وتتميز بخصائصها البحرية والثقافية والمعمارية المميزة.",
    jihad: "شارك أهل زوارة في الدفاع عن الساحل الغربي والوطن ضمن صفوف المقاومة الوطنية.",
    heritage: "تحمل زوارة حكايات البحر والميناء والعمارة الساحلية واللغة والتقاليد المحلية الأصيلة.",
    locationText: "أقصى الغرب الساحلي لليبيا (32.9312° شمالاً، 12.0820° شرقاً)",
    lat: 32.9312,
    lon: 12.0820,
    defaultTemp: "19°C",
    defaultWeather: "نسيم متوسطي معتدل",
    extra: "تشتهر بالصيد البحري والميناء والعمارة الساحلية.",
    english: "Zuwara is a coastal city in northwestern Libya known for its maritime tradition, fishing harbor, and local heritage."
  },
  {
    id: "nalut",
    name: "نالوت",
    region: "الغرب الليبي",
    image: "assets/cities/nalut.jpg",
    article: "تقع نالوت على حافة جبل نفوسة، وتشتهر بقصرها التاريخي ومخازن الحبوب القديمة وإطلالاتها الجبلية الواسعة.",
    jihad: "دافع أبناء نالوت والجبل الغربي عن قراهم وقصورهم وشاركوا في مسيرة الجهاد الوطني.",
    heritage: "تبرز في نالوت قصة القصر الجبلي وطريقة تخزين المؤن والغلال وحكايات الجبل العريقة.",
    locationText: "حافة جبل نفوسة — غرب ليبيا (31.8685° شمالاً، 10.9819° شرقاً)",
    lat: 31.8685,
    lon: 10.9819,
    defaultTemp: "16°C",
    defaultWeather: "جبلي نقي",
    extra: "تشتهر بقصر نالوت التاريخي وإطلالاتها الجبلية.",
    english: "Nalut is a historic mountain town perched on the Nafusa escarpment, famous for its ancient fortified granary (qsar)."
  },
  {
    id: "ubari",
    name: "أوباري",
    region: "الجنوب الليبي",
    image: "assets/cities/ubari.jpg",
    article: "تقع أوباري في جنوب غرب ليبيا في قلب الصحراء، وتشتهر ببحيراتها المحاطة بالكثبان الرملية والواحات.",
    jihad: "ساهم أهل أوباري وفزان في حماية الواحات ومسالك الصحراء والوقوف في وجه الأطماع الاستعمارية.",
    heritage: "تنسج أوباري حكايات البحيرات الصحراوية مثل أم الماء وقبر عون وقصص الرحالة والواحات.",
    locationText: "جنوب غرب ليبيا — وادي الحياة / فزان (26.5903° شمالاً، 12.7751° شرقاً)",
    lat: 26.5903,
    lon: 12.7751,
    defaultTemp: "23°C",
    defaultWeather: "صحراوي صافٍ",
    extra: "تُعد من أبرز الوجهات الصحراوية بفضل بحيراتها والكثبان الرملية.",
    english: "Ubari is a desert town in southwestern Libya renowned for its scenic desert lakes amid sweeping sand dunes."
  },
  {
    id: "murzuq",
    name: "مرزق",
    region: "الجنوب الليبي",
    image: "assets/cities/murzuq.jpg",
    article: "تُعد مرزق من أقدم مدن الواحات في جنوب ليبيا، ولعبت دوراً تاريخياً بارزاً في طرق القوافل التجارية عبر الصحراء الكبرى.",
    jihad: "شهدت مرزق وفزان محطات مقاومة ودفاع عن الواحات والقلعة والتاريخ المحلي في الجنوب الليبي.",
    heritage: "تحتفظ مرزق بحكايات القوافل القديمة والقلعة وبساتين النخيل والموروث الشعبي الفزاني.",
    locationText: "جنوب ليبيا — فزان (25.9155° شمالاً، 13.9184° شرقاً)",
    lat: 25.9155,
    lon: 13.9184,
    defaultTemp: "24°C",
    defaultWeather: "صحراوي دافئ نهاراً",
    extra: "تضم قلعة تاريخية وبساتين نخيل وواحات في الصحراء.",
    english: "Murzuq is a historic oasis town in southern Libya with a long caravan-trade legacy and desert palm groves."
  },
  {
    id: "ghat",
    name: "غات",
    region: "الجنوب الليبي",
    image: "assets/cities/ghat.jpg",
    article: "تقع غات في أقصى الجنوب الغربي الليبي وسط تشكيلات صخرية وكثبان رملية وواحات نخيل ذات طابع ثقافي مميز.",
    jihad: "وقف أهل غات لحماية واحاتهم ومسالكهم الصحراوية والحفاظ على هويتهم وتراثهم الأصيل.",
    heritage: "تشتهر غات بموروثها التارقي والأصيل وحكايات الواحات والاحتفالات واللباس والحرف التقليدية.",
    locationText: "أقصى الجنوب الغربي لليبيا (24.9633° شمالاً، 10.1800° شرقاً)",
    lat: 24.9633,
    lon: 10.1800,
    defaultTemp: "24°C",
    defaultWeather: "صحراوي مشمس",
    extra: "تتميز بتراثها الصحراوي الأصيل وطبيعتها الخلابة.",
    english: "Ghat is an oasis town in southwestern Libya surrounded by dramatic desert mountains, dunes, and rich cultural traditions."
  },
  {
    id: "kufra",
    name: "الكفرة",
    region: "الجنوب الشرقي الليبي",
    image: "assets/cities/kufra.jpg",
    article: "تُعد الكفرة واحة صحراوية كبرى في جنوب شرق ليبيا، وتتميز بمياهها الجوفية الوفيرة وبساتين النخيل وواحاتها المتعددة.",
    jihad: "كان للكفرة والزوية دور تاريخي ومقاوم في الجنوب الشرقي ودعم حركة الجهاد في برقة والصحراء.",
    heritage: "تروي حكايات الكفرة قصص الواحات والعيون والنخيل وطرق القوافل التي ربطت الصحراء بالشمال والجنوب.",
    locationText: "جنوب شرق ليبيا (24.1734° شمالاً، 23.2906° شرقاً)",
    lat: 24.1734,
    lon: 23.2906,
    defaultTemp: "23°C",
    defaultWeather: "صحراوي جاف وصافٍ",
    extra: "تضم واحات الجوف والهواء وتُعد مركزاً زراعياً وتاريخياً.",
    english: "Kufra is a major desert oasis cluster in southeastern Libya known for its groundwater aquifers, palm groves, and desert history."
  }
];

const CUISINE_DATA = [
  {
    id: "bazin",
    name: "بازين",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/bazin.jpg",
    summary: "من أشهر الأطباق الليبية التقليدية، يُحضّر من دقيق الشعير ويُقدّم مع مرق اللحم والبيض المسلوق.",
    extra: "يُعد طبقاً رئيسياً في المناسبات والولائم الليبية.",
    english: "Bazin is a traditional Libyan dish made from barley dough served with rich meat stew and boiled eggs."
  },
  {
    id: "couscous",
    name: "الكسكسي الليبي",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/couscous.jpg",
    summary: "كسكسي مطهو بالبخار مع الخضار واللحم أو القديد والقرع والحمص بنكهة التوابل الليبية.",
    extra: "من الأطباق العريقة الحاضرة على المائدة الليبية أسبوعياً وفي المناسبات.",
    english: "Libyan couscous is steamed semolina served with savory meat or dried meat (qadid), vegetables, chickpeas, and spiced broth."
  },
  {
    id: "asida",
    name: "العصيدة",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/asida.jpg",
    summary: "طبق تقليدي يُحضّر من الدقيق المطبوخ وتُقدّم ساخنة مع رب التمر أو العسل وزيت الزيتون.",
    extra: "تُقدّم غالباً في المناسبات السعيدة والاحتفالات العائلية.",
    english: "Asida is a traditional cooked dough dish commonly served warm with date syrup (rub) or honey and olive oil."
  },
  {
    id: "mbattan",
    name: "المبطن",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/mbattan.jpg",
    summary: "قطع بطاطس محشوة بتتبيلة اللحم المفروم والأعشاب، تُغمس في البيض والبقسماط وتُقلى.",
    extra: "من أشهر المقبلات والأطباق الجانبية المفضلة في المطبخ الليبي.",
    english: "Mbattaan consists of spiced minced-meat-stuffed potato slices coated and fried until golden crisp."
  },
  {
    id: "shorba",
    name: "الشربة الليبية",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/shorba.jpg",
    summary: "حساء ليبية غنية باللحم والطماطم والنعناع المجفف والحمص والتوابل المميزة.",
    extra: "تبرز بشكل خاص على مائدة الإفطار في شهر رمضان وطوال العام.",
    english: "Libyan shorba is a hearty tomato-based meat and herb soup seasoned with dried mint, chickpeas, and warm spices."
  },
  {
    id: "rushda",
    name: "رشدة الكسكاس",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/rushda.jpg",
    summary: "معكرونة رفيعة منزلية مطهوة بالبخار على الكسكاس وتُقدّم مع مرق اللحم أو الدجاج.",
    extra: "من الأطباق الشعبية ذات النكهة الأصيلة والمحبوبة.",
    english: "Rushdat al-kuskas features steamed thin pasta noodles served with flavorful meat or poultry broth."
  }
];

function weatherCodeToArabic(code) {
  if (code === 0) return "سماء صافية";
  if ([1, 2].includes(code)) return "غائم جزئياً";
  if (code === 3) return "غائم";
  if ([45, 48].includes(code)) return "ضباب خفيف";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "أمطار خفيفة إلى متوسطة";
  if ([95, 96, 99].includes(code)) return "عواصف رعدية";
  return "طقس متقلب";
}

async function fetchLiveCityWeather(city, tempEl, statusEl) {
  tempEl.textContent = city.defaultTemp || "—";
  statusEl.textContent = `${city.defaultWeather || "معتدل"} (جاري التحديث...)`;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather request failed");
    const data = await res.json();
    if (data && data.current_weather) {
      const temp = Math.round(data.current_weather.temperature);
      const code = data.current_weather.weathercode;
      tempEl.textContent = `${temp}°C`;
      statusEl.textContent = `${weatherCodeToArabic(code)} — بيانات حية`;
    }
  } catch (_) {
    statusEl.textContent = `${city.defaultWeather || "معتدل"} — تقدير محلي`;
  }
}

function applyPlaceholderStyle(wrapEl, label, fallbackColor) {
  wrapEl.style.background = `linear-gradient(135deg, ${fallbackColor} 0%, #0f172a 100%)`;
  wrapEl.textContent = label;
}

function renderCards(items, containerId, typeLabel, fallbackColor) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "interactive-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.name} - ${typeLabel}`);

    const imgWrap = document.createElement("div");
    imgWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      applyPlaceholderStyle(imgWrap, item.name, fallbackColor);
    });

    imgWrap.appendChild(img);

    const content = document.createElement("div");
    content.className = "card-content";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;

    const hint = document.createElement("span");
    hint.className = "card-hint";
    hint.textContent = "اضغط لعرض التفاصيل";

    content.appendChild(title);
    content.appendChild(hint);

    card.appendChild(imgWrap);
    card.appendChild(content);

    const openHandler = () => openDetailModal(item, typeLabel, fallbackColor);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    container.appendChild(card);
  });
}

function openDetailModal(item, typeLabel, fallbackColor) {
  const modal = document.getElementById("detail-modal");
  const modalImgWrap = document.getElementById("modal-image-wrap");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalDesc = document.getElementById("modal-description");

  const jihadBox = document.getElementById("modal-jihad-box");
  const jihadText = document.getElementById("modal-jihad");
  const heritageBox = document.getElementById("modal-heritage-box");
  const heritageText = document.getElementById("modal-heritage");
  const geoWeatherCard = document.getElementById("modal-geo-weather-card");
  const locationEl = document.getElementById("modal-location");
  const mapLinkEl = document.getElementById("modal-map-link");
  const tempEl = document.getElementById("modal-temp");
  const statusEl = document.getElementById("modal-weather-status");

  const modalExtra = document.getElementById("modal-extra");
  const modalEnglish = document.getElementById("modal-english");

  modalImgWrap.innerHTML = "";
  modalImgWrap.style.background = "";
  modalImgWrap.textContent = "";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  img.className = "modal-image";
  img.addEventListener("error", () => {
    img.remove();
    applyPlaceholderStyle(modalImgWrap, item.name, fallbackColor);
  });
  modalImgWrap.appendChild(img);

  const isCity = Boolean(item.region);

  modalBadge.textContent = typeLabel;
  modalTitle.textContent = item.name;
  modalSubtitle.textContent = item.region || item.category || "";
  modalDesc.textContent = isCity ? (item.article || item.summary) : item.summary;

  if (isCity) {
    jihadBox.classList.remove("hidden-block");
    heritageBox.classList.remove("hidden-block");
    geoWeatherCard.classList.remove("hidden-block");

    jihadText.textContent = item.jihad || "";
    heritageText.textContent = item.heritage || "";
    locationEl.textContent = item.locationText || item.region;
    mapLinkEl.href = `https://www.google.com/maps?q=${item.lat},${item.lon}`;

    fetchLiveCityWeather(item, tempEl, statusEl);
  } else {
    jihadBox.classList.add("hidden-block");
    heritageBox.classList.add("hidden-block");
    geoWeatherCard.classList.add("hidden-block");
  }

  modalExtra.textContent = item.extra || "";
  modalEnglish.textContent = item.english || "";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function initWelcomeScreen() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const enterBtn = document.getElementById("enter-encyclopedia-btn");
  if (!welcomeScreen || !enterBtn) return;

  enterBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
  });
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("light-mode", !isDark);
    if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
    if (labelEl) labelEl.textContent = isDark ? "الوضع النهاري" : "الوضع الداكن";
    localStorage.setItem("libyaEncyclopediaDarkMode", isDark ? "1" : "0");
  };

  const savedTheme = localStorage.getItem("libyaEncyclopediaDarkMode") === "1";
  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextDark);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initWelcomeScreen();
  initThemeToggle();

  renderCards(CITIES_DATA, "cities-grid", "مدينة ليبية", "#1d4ed8");
  renderCards(CUISINE_DATA, "cuisine-grid", "أكلة شعبية", "#b91c1c");

  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalBackdrop = document.getElementById("detail-modal");

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeDetailModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeDetailModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetailModal();
  });
});
