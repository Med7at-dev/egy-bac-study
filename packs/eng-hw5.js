/* English (first foreign language) — Second Secondary, Term 1, Week 5
   Source: ministry sheet, week 5. PDF pages: 2 = الأداء الصفي (Unit 2, 10 MCQ),
   3 = الواجب المنزلي (essay: "How to attract tourists", about 180 words, carried as one written entry),
   4 = التقييم الأسبوعي (Groups A, B, C: 3 MCQ + 1 "Translate into Arabic" each).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: essay 1 (written). Two-of-five: 0. */
(function () {
  var CP5 = 'الأداء الصفي — الأسبوع الخامس · PDF صفحة ٢';
  var HW5 = 'الواجب المنزلي — الأسبوع الخامس · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الخامس · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الخامس · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الخامس · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw5',
    t: 'أوراق الأسبوع الخامس (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '5',
    pdf: '5',
    sub: 'الوحدة الثانية: Startups & Young Entrepreneurs + الفصل الثاني من القصة — الأداء الصفي + الواجب المنزلي (مقال) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) ............ often face challenges like market competition, financial risks, and managing innovation.',
        o: ['tour guides', 'entrepreneurs', 'librarians', 'gardeners'],
        a: 1,
        k: 'app',
        src: CP5,
        w: 'من يواجه "market competition, financial risks, and managing innovation" هم رواد الأعمال "entrepreneurs". و"tour guides" مرشدون سياحيون، و"librarians" أمناء مكتبات، و"gardeners" بستانيون، ولا واحدة من هذه المهن تواجه هذه التحديات.',
        f: 'entrepreneurs face competition, risk, innovation',
        nx: ['مرشدون سياحيون، ولا يواجهون هذه التحديات', '', 'أمناء مكتبات، ولا يواجهون هذه التحديات', 'بستانيون، ولا يواجهون هذه التحديات']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) To ........... is to make someone feel that they want to do something and can do it.',
        o: ['rent', 'assist', 'inspire', 'depend'],
        a: 2,
        k: 'app',
        src: CP5,
        w: 'التعريف المطبوع "to make someone feel that they want to do something and can do it" هو تعريف الفعل "inspire" أي يُلهم الشخص ويمنحه الرغبة والقدرة. و"rent" يستأجر، و"assist" يساعد، و"depend" يعتمد.',
        f: 'inspire = make someone want to do something',
        nx: ['يستأجر، ولا علاقة له بالتعريف', 'يساعد، وهو أقل من الإلهام', '', 'يعتمد، ولا علاقة له بالتعريف']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) Hard work and smart planning do not always ........... success, but they greatly improve your chances.',
        o: ['ignore', 'guarantee', 'delay', 'prevent'],
        a: 1,
        k: 'app',
        src: CP5,
        w: '"do not always guarantee success" أي لا تضمن النجاح دائمًا، ويؤكدها الاستدراك "but they greatly improve your chances". و"ignore" يتجاهل، و"delay" يؤخر، و"prevent" يمنع، وكلها لا تناسب الاستدراك بعدها.',
        f: 'do not always guarantee success, but improve chances',
        nx: ['يتجاهل، ولا معنى له هنا', '', 'يؤخر، ولا يناسب الاستدراك', 'يمنع، وهو نقيض تحسين الفرص']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) Technology continues to evolve the way we live, work, and communicate every day. The synonym of evolve is.............',
        o: ['decline', 'oppose', 'encourage', 'develop'],
        a: 3,
        k: 'app',
        src: CP5,
        w: 'مرادف "evolve" هو "develop" أي يتطور، وهو ما يناسب تغيّر طريقة حياتنا وعملنا. و"decline" يتراجع، و"oppose" يعارض، و"encourage" يشجع.',
        f: 'evolve = develop',
        nx: ['يتراجع، وهو نقيض التطور', 'يعارض، وليس مرادفًا', 'يشجع، وليس مرادفًا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) ............means giving a persuasive, short talk for investors, partners, or customers.',
        o: ['Pitching', 'Tutoring', 'Inspiring', 'Founding'],
        a: 0,
        k: 'app',
        src: CP5,
        w: 'التعريف "giving a persuasive, short talk for investors, partners, or customers" هو "Pitching" أي عرض الفكرة أو المشروع بإيجاز أمام المستثمرين. و"Tutoring" التدريس الخصوصي، و"Inspiring" الإلهام، و"Founding" التأسيس.',
        f: 'pitching = short persuasive talk to investors',
        nx: ['', 'تدريس خصوصي، وليس عرضًا للمستثمرين', 'إلهام، وليس عرضًا شفهيًا', 'تأسيس، وليس عرضًا شفهيًا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) Before launching the holiday sale, the team reviewed the ............. to ensure all items were in stock.',
        o: ['calendar', 'inventory', 'schedule', 'receipt'],
        a: 1,
        k: 'app',
        src: CP5,
        w: 'معرفة ما إذا كانت "all items were in stock" تحتاج مراجعة "inventory" أي جرد المخزون. و"calendar" تقويم، و"schedule" جدول مواعيد، و"receipt" إيصال.',
        f: 'reviewed the inventory to check stock',
        nx: ['تقويم، ولا يُظهر المخزون', '', 'جدول مواعيد، ولا يُظهر المخزون', 'إيصال، ولا يُظهر المخزون']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) The teacher used a new .........to help students understand complex math concepts more easily.',
        o: ['approach', 'mistake', 'excuse', 'delay'],
        a: 0,
        k: 'app',
        src: CP5,
        w: 'الطريقة أو الأسلوب الجديد الذي يساعد الطلاب على الفهم هو "approach". و"mistake" خطأ، و"excuse" عذر، و"delay" تأخير، ولا واحدة منها وسيلة تعليم.',
        f: 'a new approach to teaching',
        nx: ['', 'خطأ، ولا يساعد على الفهم', 'عذر، ولا يساعد على الفهم', 'تأخير، ولا يساعد على الفهم']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) After I ................. my friend I realised that I forgot to give him the address.',
        o: ['will invite', 'invite', 'have invited', 'had invited'],
        a: 3,
        k: 'app',
        src: CP5,
        w: 'الدعوة سبقت الإدراك ("realised")، فالمطلوب الماضي التام: "After I had invited my friend". و"will invite" مستقبل، و"invite" مضارع، و"have invited" مضارع تام لا يناسب حدثًا أسبق في الماضي.',
        f: 'after + past perfect (earlier action)',
        nx: ['مستقبل، والجملة في الماضي', 'مضارع، والجملة في الماضي', 'مضارع تام، ولا يناسب الحدث الأسبق', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) My mother offered me another cup of tea, but I refused as I............. enough.',
        o: ['have', 'have had', 'was having', 'had had'],
        a: 3,
        k: 'app',
        src: CP5,
        w: 'الشرب سبق الرفض، فالمطلوب الماضي التام: "I had had enough" أي كنت قد شربت ما يكفي. و"have" مضارع، و"have had" مضارع تام، و"was having" ماضٍ مستمر يدل على الاستمرار لا على الاكتمال.',
        f: 'refused because I had had enough',
        nx: ['مضارع، والرفض في الماضي', 'مضارع تام، ولا يناسب حدثًا أسبق', 'ماضٍ مستمر، ولا يعني الاكتمال', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) As soon as the criminal ..........., he was sent to prison.',
        o: ['arrested', 'has been arrested', 'had been arrested', 'was being arrested'],
        a: 2,
        k: 'app',
        src: CP5,
        w: 'القبض سبق الإرسال إلى السجن، والمبني للمجهول في الماضي التام هو "had been arrested". و"arrested" بلا فعل مساعد، و"has been arrested" مضارع تام، و"was being arrested" ماضٍ مستمر لا يدل على الاكتمال.',
        f: 'as soon as + past perfect passive: had been arrested',
        nx: ['بلا فعل مساعد، ولا يصح مبنيًا للمجهول', 'مضارع تام، والجملة في الماضي', '', 'ماضٍ مستمر، ولا يدل على اكتمال القبض']
      },

      /* ===== الواجب المنزلي — صفحة ٣: المقال ===== */
      {
        q: 'Chapter (2) AROUND THE WORLD IN EIGHTY DAYS\nWrite an essay of about (180) words on the following topic:\nHow to attract tourists',
        kind: 'written',
        k: 'app',
        src: HW5,
        ans: 'نموذج مقال (١٧٧ كلمة، والورقة تطلب نحو ١٨٠):\n\nHow to Attract Tourists\n\nTourism is one of the most important sources of income for any country, and attracting visitors needs planning rather than luck. First, a country should make travelling easy. Good airports, clean trains and clear signs help tourists move without stress, and simple visa rules encourage them to come. Second, safety matters more than anything else. Visitors who feel secure walk in the streets at night and stay longer. Third, advertising should show what is special about the place: its history, its food, its beaches and its people. Short films on social media reach millions of people at a low cost, and happy visitors who share their photos are the best advertisement of all. Prices also count, so hotels and museums should offer fair prices for families. Finally, trained guides who speak foreign languages turn a good trip into an unforgettable one, because they explain what a visitor is looking at. A country that keeps its cities clean, treats tourists kindly and protects its monuments will always find people ready to visit it again.\n\nملاحظة على البناء: مقدمة تحدد الفكرة، ثم أفكار مرتبة (التسهيلات، الأمان، الدعاية، الأسعار، المرشدون)، ثم خاتمة تلخص. والورقة تطلب نحو ١٨٠ كلمة، وهذا النموذج في هذا الحدود.',
        f: 'essay: introduction + facilities, safety, advertising, prices, guides + conclusion'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n1. After graduating and finding a job, my brother finally felt a sense of .... in his life.',
        o: ['independence', 'confusion', 'boredom', 'weakness'],
        a: 0,
        k: 'app',
        src: GA,
        w: 'بعد التخرج وإيجاد عمل يشعر الشخص بـ"independence" أي الاستقلال، وهو ما يناسب "After graduating and finding a job". و"confusion" ارتباك، و"boredom" ملل، و"weakness" ضعف.',
        f: 'graduating and working → a sense of independence',
        nx: ['', 'ارتباك، ولا يناسب التخرج والعمل', 'ملل، ولا يناسب السياق', 'ضعف، ولا يناسب السياق']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n2. The ........... of the Red Crescent worked hard to provide medical help in disasters.',
        o: ['neighbors', 'tourists', 'founders', 'entertainers'],
        a: 2,
        k: 'app',
        src: GA,
        w: 'المعنى المطلوب هو القائمون على الهلال الأحمر الذين يعملون على تقديم المساعدة الطبية في الكوارث، و"founders" أي المؤسسون هي الخيار المناسب الوحيد من بين المطبوع. و"neighbors" الجيران، و"tourists" السياح، و"entertainers" الفنانون.',
        f: 'founders of the Red Crescent',
        nx: ['الجيران، ولا علاقة لهم بالهلال الأحمر', 'السياح، ولا يقدمون المساعدة الطبية', '', 'الفنانون، ولا علاقة لهم بالهلال الأحمر']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n3. The book ................ until the writer had revised it.',
        o: ['published', 'wasn\'t published', 'didn\'t publish', 'will publish'],
        a: 1,
        k: 'app',
        src: GA,
        w: 'الكتاب لم يُنشر حتى راجعه المؤلف، فالمطلوب المبني للمجهول المنفي في الماضي: "wasn\'t published". و"published" مبني للمعلوم بلا نفي، و"didn\'t publish" مبني للمعلوم (الكتاب لا ينشر غيره)، و"will publish" مستقبل.',
        f: 'the book wasn\'t published until he had revised it',
        nx: ['مبني للمعلوم وبلا نفي', '', 'مبني للمعلوم، والكتاب لا ينشر', 'مستقبل، والجملة في الماضي']
      },
      {
        q: 'Translate into Arabic:\n4- The interactive smart screens installed in most schools have replaced pens, notebooks and course books.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الترجمة: «لقد حلّت الشاشات الذكية التفاعلية المثبَّتة في معظم المدارس محل الأقلام والدفاتر (الكشاكيل) والكتب الدراسية.»\nملاحظات: "interactive" تفاعلية، و"installed" مثبَّتة، و"have replaced" حلّت محل، و"course books" الكتب الدراسية.',
        f: 'have replaced = have taken the place of'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n1. The school held a science ............. to encourage students to showcase their innovative projects.',
        o: ['competition', 'vacation', 'celebration', 'assignment'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'الحدث الذي يعرض فيه الطلاب مشاريعهم المبتكرة هو "competition" أي مسابقة، ويؤكده "to showcase their innovative projects". و"vacation" إجازة، و"celebration" احتفال، و"assignment" واجب.',
        f: 'a science competition to showcase projects',
        nx: ['', 'إجازة، ولا يُعرض فيها مشروع', 'احتفال، ولا يعرض المشاريع', 'واجب، ولا يعرض المشاريع']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n2. The government ordered the ................. of troops to defend the country.',
        o: ['decoration', 'decoration', 'hesitation', 'mobilization'],
        a: 3,
        k: 'app',
        src: GB,
        w: 'تجميع القوات للدفاع عن البلاد هو "mobilization" أي تعبئة. و"hesitation" تردد، و"decoration" زينة، ولا معنى لها هنا. وملاحظة على الورقة: الخياران a) وb) مطبوعان بالكلمة نفسها "decoration" (تكرار في الطباعة)، ولا يتأثر به الجواب لأن المطلوب "mobilization".',
        f: 'mobilization of troops',
        nx: ['زينة، ولا معنى لها مع القوات', 'مكررة بالخطأ في الطباعة، ولا معنى لها', 'تردد، وهو نقيض المطلوب', '']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n3- After the house ................. painted, we furnished it.',
        o: ['had', 'had been', 'has been', 'was being'],
        a: 1,
        k: 'app',
        src: GB,
        w: 'الدهان سبق التأثيث، والمبني للمجهول في الماضي التام يحتاج "had been painted". و"had" وحدها لا تكوّن المبني للمجهول، و"has been" مضارع تام، و"was being" ماضٍ مستمر لا يدل على الاكتمال.',
        f: 'had been painted (past perfect passive)',
        nx: ['ناقصة، ولا تكوّن المبني للمجهول', '', 'مضارع تام، والجملة في الماضي', 'ماضٍ مستمر، ولا يدل على الاكتمال']
      },
      {
        q: 'Translate into Arabic:\n4) Starting at a new school feels so hard because you don\'t have any friends there to help you. It\'s very easy to feel stressed, but things will get easier.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الترجمة: «يبدو الانتقال إلى مدرسة جديدة أمرًا صعبًا جدًا لأنك لا تجد فيها أصدقاء يساعدونك. ومن السهل جدًا أن تشعر بالتوتر، لكن الأمور ستصبح أسهل.»\nملاحظات: "Starting at a new school" البدء في مدرسة جديدة، و"feel stressed" تشعر بالتوتر أو الضغط، و"things will get easier" الأمور ستتحسن.',
        f: 'feel stressed = feel under pressure; get easier = improve'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n1. The organization plans to .............a campaign against smoking.',
        o: ['prevent', 'control', 'launch', 'destroy'],
        a: 2,
        k: 'app',
        src: GC,
        w: 'التركيب الصحيح هو "launch a campaign" أي تطلق حملة. و"prevent" يمنع، و"control" يسيطر، و"destroy" يدمر، ولا واحدة منها تُستخدم مع "campaign" بهذا المعنى.',
        f: 'launch a campaign against smoking',
        nx: ['يمنع، ولا يُستخدم مع campaign هنا', 'يسيطر، ولا يعني إطلاق حملة', '', 'يدمر، ولا يصح مع campaign']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n2. Entrepreneurs often need to take .................. if they want to discover new opportunities and grow their businesses.',
        o: ['risks', 'orders', 'change', 'device'],
        a: 0,
        k: 'app',
        src: GC,
        w: 'التركيب "take risks" أي يخاطرون، وهو ما يفسره "if they want to discover new opportunities". و"orders" أوامر، و"change" تغيير، و"device" جهاز، ولا واحدة تُستخدم مع "take" بهذا المعنى.',
        f: 'take risks to find opportunities',
        nx: ['', 'أوامر، ولا تعني المخاطرة', 'تغيير، ولا تُستخدم مع take هنا', 'جهاز، ولا معنى لها هنا']
      },
      {
        q: 'A-Choose the correct answer from a, b, c or d:\n3.............the manual, I understood how to use the washing machine easily.',
        o: ['To read', 'Having read', 'Had read', 'After being read'],
        a: 1,
        k: 'app',
        src: GC,
        w: 'التركيب "Having read the manual" يدل على حدث سبق الحدث الرئيسي (الفهم)، وهو المطلوب هنا. و"To read" تدل على الهدف، و"Had read" لا تبدأ بها الجملة بهذه الصورة، و"After being read" مبني للمجهول ولا يصح لأن الذي قرأ هو المتكلم.',
        f: 'Having read the manual, I understood ...',
        nx: ['تدل على الهدف لا على السبب', '', 'صيغة غير صحيحة في بداية الجملة', 'مبني للمجهول، والفاعل هو من قرأ']
      },
      {
        q: 'Translate into Arabic:\n4) Egypt has all the elements of eco-tourism such as nature reserves, wonderful oases and beaches far from populated areas.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الترجمة: «تمتلك مصر كل مقومات السياحة البيئية، مثل المحميات الطبيعية والواحات الرائعة والشواطئ البعيدة عن المناطق المأهولة بالسكان.»\nملاحظات: "elements" مقومات أو عناصر، و"eco-tourism" السياحة البيئية، و"nature reserves" المحميات الطبيعية، و"populated areas" المناطق المأهولة بالسكان.',
        f: 'eco-tourism = السياحة البيئية; nature reserves = المحميات الطبيعية'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 5, id: 'eng-hw5', lesson: lesson });
})();
