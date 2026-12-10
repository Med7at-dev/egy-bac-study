/* English (first foreign language) — Second Secondary, Term 1, Week 2
   Source: ministry sheet, week 2. PDF pages: 2 = الأداء الصفي, 3-4 = الواجب المنزلي (reading passage),
   5 = التقييم الأسبوعي (Groups A, B, C: rewrite using the words in brackets).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Two "choose the TWO correct answers out of FIVE" items are carried as written entries:
   the four-option shape cannot hold two keys. Count this week: 2. */
(function () {
  var CP2 = 'الأداء الصفي — الأسبوع الثاني · PDF صفحة ٢';
  var HW = 'الواجب المنزلي (قطعة القراءة) — الأسبوع الثاني · PDF صفحتان ٣ و٤';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الثاني · PDF صفحة ٥';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الثاني · PDF صفحة ٥';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الثاني · PDF صفحة ٥';

  var lesson = {
    id: 'eng-hw2',
    t: 'أوراق الأسبوع الثاني (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '2',
    pdf: '2',
    sub: 'الأداء الصفي + الواجب المنزلي (قطعة قراءة) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤ و٥',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢: اختر إجابتين من خمس ===== */
      {
        q: 'Choose the TWO correct answers out of the FIVE options given:\n1) Successful teamwork requires cooperation between all members. The synonyms of the word "cooperation" are ............. and ............. .\na) teamwork   b) conflict   c) collaboration   d) disagreement   e) competition',
        kind: 'written',
        k: 'app',
        src: CP2,
        ans: 'الإجابتان الصحيحتان: a) teamwork و c) collaboration.\nالكلمتان تعنيان العمل المشترك مع الآخرين، وهو معنى "cooperation" في الجملة: "Successful teamwork requires cooperation between all members".\nأما b) conflict فمعناها صراع، وd) disagreement خلاف، وe) competition منافسة، وكلها تدل على التعارض أو التنافس لا على العمل معًا، فهي أضداد وليست مرادفات.',
      },
      {
        q: 'Choose the TWO correct answers out of the FIVE options given:\n2) The two students have a mutual interest in learning foreign languages. The antonyms of the word "mutual" are ............. and ............. .\na) shared   b) individual   c) common   d) personal   e) joint',
        kind: 'written',
        k: 'app',
        src: CP2,
        ans: 'الإجابتان الصحيحتان: b) individual و d) personal.\n"Mutual" تعني مشتركًا بين طرفين، كما في الجملة: "The two students have a mutual interest in learning foreign languages". ونقيض المشترك ما يدل على فرد واحد، وهو معنى "individual" و"personal".\nأما a) shared وc) common وe) joint فكلها تعني مشتركًا، أي أنها مرادفات للكلمة لا أضداد لها.',
      },

      /* ===== الأداء الصفي — صفحة ٢: اختر الإجابة الصحيحة ===== */
      {
        q: 'Economic ............ is necessary for a country to attract investors and create new jobs.',
        o: ['mission', 'gateway', 'stability', 'experience'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'التعبير الثابت هو "economic stability"، أي الاستقرار الاقتصادي، وهو ما يجذب المستثمرين ويخلق وظائف جديدة كما تقول الجملة: "is necessary for a country to attract investors and create new jobs". و"mission" مهمة، و"gateway" مدخل أو ممر، و"experience" خبرة، ولا واحدة منها سببًا لجذب المستثمرين.',
        nx: ['مهمة، ولا تجذب المستثمرين', 'مدخل أو ممر، ولا تعني الاستقرار', '', 'خبرة، وليست صفة للاقتصاد هنا']
      },
      {
        q: 'The two companies formed a/an .............. to develop a new educational application.',
        o: ['partnership', 'target', 'launch', 'infrastructure'],
        a: 0,
        k: 'app',
        src: CP2,
        w: 'الفعل "formed" يقترن بكلمة "partnership": كوّنت الشركتان شراكة لتطوير تطبيق تعليمي جديد. و"target" هدف، و"launch" إطلاق، و"infrastructure" بنية أساسية، ولا يصح أي منها بعد "formed a/an" بهذا المعنى.',
        nx: ['', 'هدف، ولا يُقال formed a target بمعنى الشراكة', 'إطلاق، ويأتي مع launch لا formed', 'بنية أساسية، ولا تعني الشراكة بين شركتين']
      },
      {
        q: 'Cultural ...........can help people from different backgrounds understand and respect each other.',
        o: ['mission', 'integration', 'violence', 'gateway'],
        a: 1,
        k: 'app',
        src: CP2,
        w: '"Cultural integration" تعني الاندماج الثقافي، وهو ما يجعل الناس من خلفيات مختلفة يتفهمون ويحترمون بعضهم، كما تقول الجملة: "understand and respect each other". و"mission" مهمة، و"violence" عنف وهو نقيض الاحترام، و"gateway" مدخل.',
        nx: ['مهمة، ولا تعني الاندماج', '', 'عنف، وهو نقيض الاحترام المذكور', 'مدخل، ولا علاقة له بالثقافات']
      },
      {
        q: "The doctor said that the patient's condition was .............. after receiving treatment.",
        o: ['targeted', 'competed', 'launched', 'stable'],
        a: 3,
        k: 'app',
        src: CP2,
        w: 'حالة المريض بعد العلاج توصف بأنها "stable"، أي مستقرة، وهذا ما يوضحه "after receiving treatment". و"targeted" مستهدف، و"competed" متنافس، و"launched" مُطلَق، ولا واحدة منها تصف حالة مريض.',
        nx: ['مستهدف، ولا تصف حالة المريض', 'متنافس، ولا معنى لها هنا', 'مُطلَق، وتُستخدم للمنتجات لا للحالة الصحية', '']
      },
      {
        q: 'Regular exercise can .............. your physical and mental health.',
        o: ['dismiss', 'target', 'enhance', 'boast'],
        a: 2,
        k: 'app',
        src: CP2,
        w: '"Enhance" تعني تحسّن أو تزيد قيمة شيء، والرياضة المنتظمة "enhance your physical and mental health". و"dismiss" يستبعد أو يصرف، و"target" يستهدف، و"boast" يفخر، ولا واحدة تعني التحسين.',
        nx: ['يستبعد أو يصرف، وهو عكس التحسين', 'يستهدف، ولا يعني التحسين', '', 'يفخر، ولا علاقة له بالصحة']
      },
      {
        q: 'The campaign is .............. at encouraging young people to read more books.',
        o: ['supported', 'targeted', 'integrated', 'limited'],
        a: 1,
        k: 'app',
        src: CP2,
        w: 'التركيب الثابت هو "is targeted at + -ing": الحملة موجَّهة إلى تشجيع الشباب على القراءة، كما في "at encouraging young people to read more books". و"supported" مدعومة، و"integrated" مندمجة، و"limited" محدودة، ولا يصلح أي منها مع "at encouraging".',
        nx: ['مدعومة، ولا تأتي مع at encouraging', '', 'مندمجة، ولا تأتي مع at encouraging', 'محدودة، ولا تعطي معنى التوجيه']
      },
      {
        q: 'The company plans to .............. a new product next month.',
        o: ['announce', 'integrate', 'launch', 'destroy'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'الشركة تطلق منتجًا جديدًا: "launch a new product"، وهو التركيب الشائع لإطلاق منتج في السوق، ويؤكده "next month". و"announce" تعلن فقط ولا تعني الطرح نفسه، و"integrate" تدمج، و"destroy" تدمر.',
        nx: ['تعلن، ولا تعني طرح المنتج في السوق', 'تدمج، ولا معنى لها مع منتج جديد', '', 'تدمر، وهو نقيض الإطلاق']
      },
      {
        q: 'The Internet has become a ......... to knowledge and information from around the world.',
        o: ['mission', 'stability', 'target', 'gateway'],
        a: 3,
        k: 'app',
        src: CP2,
        w: 'التركيب "a gateway to" يعني مدخلًا أو طريقًا إلى شيء، والإنترنت أصبح مدخلًا إلى المعرفة والمعلومات: "a gateway to knowledge and information from around the world". و"mission" مهمة، و"stability" استقرار، و"target" هدف، ولا تأتي أي منها بمعنى المدخل.',
        nx: ['مهمة، ولا تعني المدخل إلى شيء', 'استقرار، ولا علاقة له بالمعرفة', 'هدف، ولا تعني المدخل', '']
      },

      /* ===== الواجب المنزلي — قطعة القراءة، أسئلة الاختيار ===== */
      {
        q: 'Read the passage, then choose the correct answer:\n«Water is one of the most valuable resources on Earth. People, animals, and plants all need water to survive, but many countries are facing serious water problems.\nIn the past, people depended mainly on rivers, lakes, and rainfall to obtain fresh water. As populations grew and cities became larger, the demand for water increased.\nAgriculture also uses a large amount of water because crops need regular irrigation.\nIn some areas, climate change has made the situation more difficult by causing longer periods of drought and changing rainfall patterns.\nScientists and governments are therefore looking for new ways to save and manage water. Modern technologies can help farmers use water more efficiently through systems such as drip irrigation.\nThis method delivers small amounts of water directly to the roots of plants, reducing waste.\nPeople can also help by repairing leaking taps, using less water at home, and avoiding unnecessary waste.\nIn addition, some countries have built desalination plants that remove salt from seawater and make it suitable for human use. However, these solutions can be expensive and require large amounts of energy.\nProtecting rivers and lakes from pollution is also essential because polluted water can harm humans, animals, and the environment.\nSchools and communities can play an important role by teaching people about the value of water and encouraging responsible use.\nSaving water is not only the responsibility of governments; every individual can make a difference. If people use water carefully today, future generations will have a better chance of finding enough clean water for their needs.\nProtecting this precious resource requires cooperation, awareness, and responsible action from everyone.»\n1. Why has the demand for water increased?',
        o: ['Because populations have grown and cities have become larger.', 'Because people have stopped using water.', 'Because rainfall has increased everywhere.', 'Because agriculture no longer needs water.'],
        a: 0,
        k: 'app',
        src: HW,
        w: 'القطعة تقول: "As populations grew and cities became larger, the demand for water increased"، فالإجابة (a). و(b) خطأ لأن الناس لم يتوقفوا عن استخدام الماء بل زاد استخدامهم، و(c) خطأ لأن القطعة تقول إن تغير المناخ سبب فترات جفاف أطول وغيّر أنماط المطر، و(d) خطأ لأن الزراعة "uses a large amount of water".',
        nx: ['', 'الناس لم يتوقفوا عن استخدام الماء', 'القطعة تقول إن المطر تغيرت أنماطه ولم يزد في كل مكان', 'الزراعة تستهلك كميات كبيرة من الماء']
      },
      {
        q: 'Read the passage, then choose the correct answer:\n«Water is one of the most valuable resources on Earth. People, animals, and plants all need water to survive, but many countries are facing serious water problems.\nIn the past, people depended mainly on rivers, lakes, and rainfall to obtain fresh water. As populations grew and cities became larger, the demand for water increased.\nAgriculture also uses a large amount of water because crops need regular irrigation.\nIn some areas, climate change has made the situation more difficult by causing longer periods of drought and changing rainfall patterns.\nScientists and governments are therefore looking for new ways to save and manage water. Modern technologies can help farmers use water more efficiently through systems such as drip irrigation.\nThis method delivers small amounts of water directly to the roots of plants, reducing waste.\nPeople can also help by repairing leaking taps, using less water at home, and avoiding unnecessary waste.\nIn addition, some countries have built desalination plants that remove salt from seawater and make it suitable for human use. However, these solutions can be expensive and require large amounts of energy.\nProtecting rivers and lakes from pollution is also essential because polluted water can harm humans, animals, and the environment.\nSchools and communities can play an important role by teaching people about the value of water and encouraging responsible use.\nSaving water is not only the responsibility of governments; every individual can make a difference. If people use water carefully today, future generations will have a better chance of finding enough clean water for their needs.\nProtecting this precious resource requires cooperation, awareness, and responsible action from everyone.»\n2. Drip irrigation helps farmers to ................. .',
        o: ['increase water waste', 'use water more efficiently', 'pollute rivers', 'stop growing crops'],
        a: 1,
        k: 'app',
        src: HW,
        w: 'القطعة تقول: "Modern technologies can help farmers use water more efficiently through systems such as drip irrigation"، فالإجابة (b). و(a) خطأ لأن الطريقة "reducing waste"، و(c) خطأ لأن تلويث الأنهار مذكور كخطر يجب منعه، و(d) خطأ لأن الري بالتنقيط يوصل الماء إلى الجذور ولا يوقف الزراعة.',
        nx: ['القطعة تقول reducing waste، أي تقليل الهدر لا زيادته', '', 'التلويث خطر تذكره القطعة لا فائدة للري', 'الري بالتنقيط يخدم الزراعة ولا يوقفها']
      },
      {
        q: 'Read the passage, then choose the correct answer:\n«Water is one of the most valuable resources on Earth. People, animals, and plants all need water to survive, but many countries are facing serious water problems.\nIn the past, people depended mainly on rivers, lakes, and rainfall to obtain fresh water. As populations grew and cities became larger, the demand for water increased.\nAgriculture also uses a large amount of water because crops need regular irrigation.\nIn some areas, climate change has made the situation more difficult by causing longer periods of drought and changing rainfall patterns.\nScientists and governments are therefore looking for new ways to save and manage water. Modern technologies can help farmers use water more efficiently through systems such as drip irrigation.\nThis method delivers small amounts of water directly to the roots of plants, reducing waste.\nPeople can also help by repairing leaking taps, using less water at home, and avoiding unnecessary waste.\nIn addition, some countries have built desalination plants that remove salt from seawater and make it suitable for human use. However, these solutions can be expensive and require large amounts of energy.\nProtecting rivers and lakes from pollution is also essential because polluted water can harm humans, animals, and the environment.\nSchools and communities can play an important role by teaching people about the value of water and encouraging responsible use.\nSaving water is not only the responsibility of governments; every individual can make a difference. If people use water carefully today, future generations will have a better chance of finding enough clean water for their needs.\nProtecting this precious resource requires cooperation, awareness, and responsible action from everyone.»\n3. What do desalination plants do?',
        o: ['They clean polluted rivers only.', 'They produce rainfall.', 'They remove salt from seawater.', 'They increase water pollution.'],
        a: 2,
        k: 'app',
        src: HW,
        w: 'القطعة تقول: "some countries have built desalination plants that remove salt from seawater and make it suitable for human use"، فالإجابة (c). و(a) خطأ لأن المحطات لا تنظف الأنهار، و(b) خطأ لأنها لا تنتج مطرًا، و(d) خطأ لأنها حل لمشكلة الماء لا سبب لزيادة التلوث.',
        nx: ['تنظيف الأنهار ليس من عمل محطات التحلية', 'إنتاج المطر ليس من عملها', '', 'التحلية حل للماء ولا تزيد التلوث']
      },
      {
        q: 'Read the passage, then choose the correct answer:\n«Water is one of the most valuable resources on Earth. People, animals, and plants all need water to survive, but many countries are facing serious water problems.\nIn the past, people depended mainly on rivers, lakes, and rainfall to obtain fresh water. As populations grew and cities became larger, the demand for water increased.\nAgriculture also uses a large amount of water because crops need regular irrigation.\nIn some areas, climate change has made the situation more difficult by causing longer periods of drought and changing rainfall patterns.\nScientists and governments are therefore looking for new ways to save and manage water. Modern technologies can help farmers use water more efficiently through systems such as drip irrigation.\nThis method delivers small amounts of water directly to the roots of plants, reducing waste.\nPeople can also help by repairing leaking taps, using less water at home, and avoiding unnecessary waste.\nIn addition, some countries have built desalination plants that remove salt from seawater and make it suitable for human use. However, these solutions can be expensive and require large amounts of energy.\nProtecting rivers and lakes from pollution is also essential because polluted water can harm humans, animals, and the environment.\nSchools and communities can play an important role by teaching people about the value of water and encouraging responsible use.\nSaving water is not only the responsibility of governments; every individual can make a difference. If people use water carefully today, future generations will have a better chance of finding enough clean water for their needs.\nProtecting this precious resource requires cooperation, awareness, and responsible action from everyone.»\n4. Which of the following is mentioned as a way to save water at home?',
        o: ['Leaving taps running', 'Using more water than necessary', 'Repairing leaking taps', 'Polluting lakes'],
        a: 2,
        k: 'app',
        src: HW,
        w: 'القطعة تقول: "People can also help by repairing leaking taps, using less water at home, and avoiding unnecessary waste"، فالإجابة (c). و(a) و(b) و(d) كلها إهدار أو تلويث، وهي عكس ما تطلبه القطعة.',
        nx: ['ترك الصنابير مفتوحة إهدار', 'استخدام ماء أكثر من اللازم إهدار', '', 'تلويث البحيرات خطر لا وسيلة توفير']
      },

      /* ===== الواجب المنزلي — الأسئلة المفتوحة ===== */
      {
        q: 'Answer the following question:\n5. Why is protecting rivers and lakes from pollution important?',
        kind: 'written',
        k: 'app',
        src: HW,
        ans: 'Because polluted water can harm humans, animals and the environment.\nالقطعة: "Protecting rivers and lakes from pollution is also essential because polluted water can harm humans, animals, and the environment."',
      },
      {
        q: 'Answer the following question:\n6. How can schools and communities help solve water problems?',
        kind: 'written',
        k: 'app',
        src: HW,
        ans: 'By teaching people about the value of water and encouraging responsible use.\nالقطعة: "Schools and communities can play an important role by teaching people about the value of water and encouraging responsible use."',
      },
      {
        q: 'Answer the following question:\n7. What might happen to future generations if people continue to waste water?',
        kind: 'written',
        k: 'app',
        src: HW,
        ans: 'They might not find enough clean water for their needs.\nالقطعة: "If people use water carefully today, future generations will have a better chance of finding enough clean water for their needs"؛ فإهدار الماء يقلل هذه الفرصة، ويصبح من الصعب على الأجيال القادمة أن تجد ما يكفيها من الماء النظيف.',
      },
      {
        q: 'Answer the following question:\n8. Do you think individuals can make a real difference in saving water? Justify your answer.',
        kind: 'written',
        k: 'app',
        src: HW,
        ans: 'Yes, they can. The passage says: "Saving water is not only the responsibility of governments; every individual can make a difference", and it gives practical examples: repairing leaking taps, using less water at home and avoiding unnecessary waste. These small actions, repeated by many people, reduce the demand on rivers, lakes and other water sources.\n(السؤال رأي، فيُقبل أي رأي مؤيد بتبرير من القطعة، وهذا نموذج.)',
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٥ ===== */
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n1. My mother is cleaning the house right now. (being)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'The house is being cleaned by my mother right now.\nالجملة أصلها مبني للمعلوم في المضارع المستمر، فنحوّلها إلى المبني للمجهول: is being + cleaned، ونضيف الفاعل بعد by.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n2. We have arranged to travel to Sharm next month. (travelling)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'We are travelling to Sharm next month.\nالترتيب المستقبلي المتفق عليه يُعبَّر عنه بالمضارع المستمر: are travelling + ظرف الزمن المستقبلي.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n3. Are the students being examined today? (examining)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'Are they examining the students today?\nالمطلوب تحويل المبني للمجهول إلى المبني للمعلوم بالفعل examining؛ والفاعل غير مذكور في الأصل، فنستخدم they للفاعل غير المحدد.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n4. The government has arranged to build a new hospital in our village next year. (built)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'A new hospital is going to be built in our village next year.\nالترتيب المستقبلي مع المبني للمجهول: is going to be + built. ويصح أيضًا: A new hospital is to be built in our village next year.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n5. The new sports centre is scheduled to open next Saturday. (opening)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'The new sports centre is opening next Saturday.\nالحدث المستقبلي المقرر في جدول يُعبَّر عنه بالمضارع المستمر: is opening.',
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٥ ===== */
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n1. The teacher is preparing the students for the exam now. (prepared)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'The students are being prepared for the exam now.\nمبني للمجهول في المضارع المستمر: are being + prepared، والمفعول به في الأصل يصبح فاعل الجملة الجديدة.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n2. What is being built by the company? (building)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'What is the company building?\nتحويل سؤال مبني للمجهول إلى المبني للمعلوم: الفاعل (the company) يأتي بعد الفعل المساعد is، ثم الفعل building في صيغة -ing.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n3. We have arranged to have my sister\'s wedding party next week. (We...)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: "We are having my sister's wedding party next week.\nالترتيب المستقبلي يُعبَّر عنه بالمضارع المستمر: are having، والبداية المطلوبة هي We.",
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n4. Who is helping you today? (helped)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'Who are you being helped by today?\nسؤال مبني للمجهول في المضارع المستمر: are you being helped، ويأتي الفاعل بعد by في نهاية السؤال. ويصح أيضًا: By whom are you being helped today?',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n5. The doctor is in the hospital, examining the patients. (examining)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'The doctor is examining the patients in the hospital.\nعبارة -ing كانت وصفًا لحال الطبيب، فنجعلها الفعل الأساسي في المضارع المستمر، وننقل مكان الفعل إلى آخر الجملة.',
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٥ ===== */
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n1. What is being done by Yumna? (doing)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'What is Yumna doing?\nتحويل سؤال المبني للمجهول إلى المبني للمعلوم: Yumna تصبح الفاعل بعد is، والفعل doing في صيغة -ing.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n2-She often disturbs me, and this annoys me. (always)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'She is always disturbing me.\nالمضارع المستمر مع always يعبّر عن عادة مزعجة متكررة، وهو المعنى المقصود من "and this annoys me".',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n3. Nada has arranged to meet her cousins next Friday. (meeting)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'Nada is meeting her cousins next Friday.\nالترتيب المستقبلي يُعبَّر عنه بالمضارع المستمر: is meeting.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n4. Ahmed hasn\'t finished doing his homework yet. (still)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'Ahmed is still doing his homework.\n"still" مع المضارع المستمر تعني أن العمل ما زال جاريًا، وهي نفس دلالة "hasn\'t finished ... yet".',
      },
      {
        q: "Rewrite the following sentence using the word(s) in brackets to give the same meaning:\n2- The teacher is in the classroom, checking the students' homework. (checking))",
        kind: 'written',
        k: 'app',
        src: GC,
        ans: "The teacher is checking the students' homework in the classroom.\nعبارة -ing كانت وصفًا للحال، فنجعلها الفعل الأساسي في المضارع المستمر وننقل المكان إلى آخر الجملة. وملاحظة على الورقة: هذا البند مطبوع برقم «2-» بدل «5-»، وبقوسين مغلقين بعد (checking))، وهي أخطاء طبع تُركت كما هي.",
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 2, id: 'eng-hw2', lesson: lesson });
})();
