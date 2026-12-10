/* English (first foreign language) — Second Secondary, Term 1, Week 1
   Source: ministry class-performance / homework / weekly-assessment sheet, week 1
   PDF pages: 2 = الأداء الصفي (10 MCQ), 3 = الواجب المنزلي (essay), 4 = التقييم الأسبوعي (Groups A, B, C)
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Explanations in Arabic, quoting the English sentence each question turns on. */
(function () {
  var CP2 = 'الأداء الصفي — الأسبوع الأول · PDF صفحة ٢';
  var HW3 = 'الواجب المنزلي — الأسبوع الأول · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الأول · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الأول · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الأول · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw1',
    t: 'أوراق الأسبوع الأول (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '1',
    pdf: '1',
    sub: 'الأداء الصفي + الواجب المنزلي + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'The two companies have developed strong ...........to complete the project successfully.',
        o: ['location', 'procession', 'co-operation', 'aggression'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'الجملة تقول إن الشركتين عملتا معًا في مشروع واحد، فالكلمة المطلوبة تعني العمل المشترك: "co-operation". أما "location" فمعناها مكان ولا علاقة لها بإتمام المشروع، و"procession" موكب في احتفال، و"aggression" عدوان، وهو عكس ما تحتاجه شركتان لإتمام مشروع ناجح.',
        f: 'two companies + one project → co-operation (working together)',
        nx: ['مكان، ولا علاقة له بإتمام المشروع', 'موكب في احتفال، ولا معنى له هنا', '', 'عدوان، وهو عكس التعاون المطلوب']
      },
      {
        q: "Good roads, hospitals and schools are important parts of a country's ............. .",
        o: ['infrastructure', 'partnership', 'solidarity', 'resources'],
        a: 0,
        k: 'app',
        src: CP2,
        w: 'الطرق والمستشفيات والمدارس هي الأنظمة الأساسية التي تحتاجها الدولة، وهذا معنى "infrastructure". و"partnership" شراكة بين طرفين، و"solidarity" تضامن بين الناس، و"resources" الموارد كالماء والمعادن، وليست الطرق والمباني نفسها.',
        f: 'roads + hospitals + schools = infrastructure (basic systems)',
        nx: ['', 'شراكة بين طرفين، وليست أنظمة الدولة الأساسية', 'تضامن بين الناس', 'موارد مثل الماء والمعادن، وليست الطرق والمباني']
      },
      {
        q: 'Some countries have formed a strong ...to promote trade and investment between them.',
        o: ['aggression', 'partnership', 'isolation', 'displacement'],
        a: 1,
        k: 'app',
        src: CP2,
        w: 'كلمتا "between them" و"to promote trade and investment" تدلان على أن الدول تعمل معًا، فالكلمة هي "partnership". و"aggression" عدوان، و"isolation" انعزال وهو عكس التبادل التجاري، و"displacement" تهجير.',
        f: 'trade and investment between countries → partnership',
        nx: ['عدوان، وهو نقيض التعاون التجاري', '', 'انعزال، وهو عكس التبادل التجاري', 'تهجير، ولا علاقة له بالاتفاق التجاري']
      },
      {
        q: 'Egypt exports high-quality ...........to many countries around the world.',
        o: ['electronics', 'textiles', 'toys', 'texts'],
        a: 1,
        k: 'app',
        src: CP2,
        w: '"Textiles" تعني الأقمشة والملابس المصنوعة منها، ومصر تصدّر منها كميات كبيرة، فالتعبير هو "high-quality textiles". و"electronics" ممكنة لغويًا لكنها ليست الصناعة التي تذكرها الوحدة لمصر، و"toys" ضيقة جدًا لتكون صادرًا وطنيًا رئيسيًا، و"texts" نصوص مكتوبة وليست سلعًا تُصدَّر.',
        f: 'Egypt exports textiles (cloth and clothes)',
        nx: ['ممكنة لغويًا لكنها ليست الصادر الذي تذكره الوحدة لمصر', '', 'ضيقة جدًا لتكون صادرًا وطنيًا رئيسيًا', 'نصوص مكتوبة، وليست سلعًا تُصدَّر']
      },
      {
        q: 'The success of the project depends on ...........trust between the two sides.',
        o: ['mutual', 'unilateral', 'individual', 'independent'],
        a: 0,
        k: 'app',
        src: CP2,
        w: '"Mutual trust" تعني أن كل طرف يثق في الآخر، وهذا ما تصفه عبارة "between the two sides". و"unilateral" من جانب واحد فقط، فلا تصف شيئًا بين طرفين، و"individual" فردي، و"independent" مستقل، وليست صفة للثقة المتبادلة.',
        f: 'trust between two sides = mutual trust',
        nx: ['', 'من جانب واحد فقط، والسؤال يقول between the two sides', 'فردي، وليس بين طرفين', 'مستقل، وليست صفة للثقة المتبادلة']
      },
      {
        q: "Egypt's geographical ......... makes it an important country for international trade.",
        o: ['displacement', 'isolation', 'position', 'operation'],
        a: 2,
        k: 'app',
        src: CP2,
        w: '"Geographical position" هي التعبير الثابت لموقع الدولة على الخريطة، والجزء الثاني من الجملة يفسر أهمية هذا الموقع للتجارة. و"displacement" تهجير أو إزاحة، و"isolation" انعزال وهو عكس دور مصر التجاري، و"operation" طريقة عمل شيء.',
        f: "geographical position = where a country lies on the map",
        nx: ['تهجير أو إزاحة، وليست موقعًا جغرافيًا', 'انعزال، وهو عكس دور مصر التجاري', '', 'طريقة عمل شيء، ولا تصف موقع الدولة']
      },
      {
        q: 'The Suez Canal is an important ...........for ships travelling between different parts of the world.',
        o: ['barrier', 'obstacle', 'door', 'gateway'],
        a: 3,
        k: 'app',
        src: CP2,
        w: '"Gateway" تعني مدخلًا أو ممرًا، والقناة هي الممر الذي تعبر منه السفن من بحر إلى آخر، فالتعبير "an important gateway for ships". و"barrier" و"obstacle" تعنيان شيئًا يمنع المرور، وهو عكس وظيفة القناة، و"door" تُستخدم للأبواب والغرف لا للممرات البحرية.',
        f: 'canal = gateway for ships (a way through)',
        nx: ['حاجز يمنع المرور، وهو عكس وظيفة القناة', 'عائق يمنع المرور', 'تُستخدم للأبواب والغرف، لا للممرات البحرية', '']
      },
      {
        q: 'The government has introduced several new .....to encourage young people to start businesses.',
        o: ['failures', 'initiatives', 'limitations', 'speeches'],
        a: 1,
        k: 'app',
        src: CP2,
        w: '"Initiatives" تعني خططًا أو إجراءات جديدة تُتخذ لحل مشكلة، وهذا يناسب "several new ... to encourage young people to start businesses". و"failures" إخفاقات، و"limitations" قيود تعوق المشروعات، و"speeches" خطب لا تقدم دعمًا فعليًا.',
        f: 'new plans to encourage business = initiatives',
        nx: ['إخفاقات، ولا تشجع أحدًا', '', 'قيود، وهي تعوق المشروعات', 'خطب وكلمات، ولا تقدم دعمًا فعليًا']
      },
      {
        q: 'The agreement aims to bring peace and ........... to the region after years of conflict.',
        o: ['destruction', 'distraction', 'stability', 'resource'],
        a: 2,
        k: 'app',
        src: CP2,
        w: '"Stability" تعني الاستقرار، وهي القرين الطبيعي لكلمة "peace" وعكس "years of conflict". و"destruction" دمار و"distraction" تشتيت، وكلتاهما سلبية ولا تقترنان بالسلام، و"resource" مفردة ولا تناسب التركيب "peace and ...".',
        f: 'peace and stability (opposite of conflict)',
        nx: ['دمار، وهو نتيجة الصراع لا نقيضه', 'تشتيت، ولا يقترن بالسلام', '', 'مورد، ومفرده لا يناسب peace and ...']
      },
      {
        q: 'The price of the tour ............transportation, accommodation and breakfast.',
        o: ['consists', 'forms', 'contains', 'includes'],
        a: 3,
        k: 'app',
        src: CP2,
        w: '"Includes" تعني أن السعر يشمل هذه الأشياء كجزء من الإجمالي، وهو معنى الجملة. و"consists" يجب أن يتبعها "of" قبل القائمة: "consists of transportation..."، فلا تصح وحدها هنا، و"forms" تعني يشكّل أو يصنع، و"contains" تُستخدم للأشياء داخل وعاء مادي، والسعر لا يحتوي أشياء.',
        f: 'price + list of items → includes',
        nx: ['يحتاج of قبل القائمة: consists of transportation', 'يعني يشكّل أو يصنع', 'تُستخدم للأشياء داخل وعاء مادي', '']
      },

      /* ===== الواجب المنزلي — صفحة ٣ ===== */
      {
        q: 'Write an essay of about 180 words on the following topic :\n"Why Egypt is an important country?"',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'Egypt is one of the most important countries in the world for several reasons.\n\nFirst, it has a unique geographical position. It lies where Africa, Asia and Europe meet, and it controls the Suez Canal, one of the busiest shipping routes in the world. Ships travelling between Europe and Asia pass through the canal, so Egypt plays a big part in international trade.\n\nSecond, Egypt has a long history and a rich culture. The pyramids, the temples and the museums attract millions of tourists every year, and tourism brings foreign currency and creates jobs.\n\nThird, Egypt has a large population and a growing economy. It exports textiles, fruit and vegetables, and it is developing new projects in industry and technology. It also co-operates with African countries in trade, education and health.\n\nFinally, Egypt is a centre of education, medicine and art in the region, and many students come from other countries to study in its universities. Because of all these things, Egypt is an important country, and its role in the world will grow.\n\n(نموذج إجابة من ١٧٤ كلمة، والورقة تطلب نحو ١٨٠ كلمة. الموضوع مطبوع على الورقة كما هو مكتوب أعلاه.)',
        f: 'essay ~180 words: position and Suez Canal, history and tourism, exports and African co-operation, regional centre'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'When I lived in Alexandria, I ........... walk along the Corniche every evening.',
        o: ['used for', 'am used to', 'used', 'used to'],
        a: 3,
        k: 'app',
        src: GA,
        w: 'التعبير "I used to walk" يدل على عادة متكررة في الماضي توقفت، وعبارة "When I lived in Alexandria" تحدد تلك الفترة الماضية. و"used for" تحتاج صيغة -ing مثل "used for walking"، و"am used to" في المضارع وتحتاج أيضًا -ing، و"used" وحدها لا تعطي معنى العادة في الماضي.',
        f: 'past habit that has stopped = used to + infinitive',
        nx: ['يحتاج -ing: used for walking', 'مضارع ويحتاج -ing: am used to walking', 'لا تعطي معنى العادة في الماضي', '']
      },
      {
        q: 'She packed her suitcase and ............. a taxi to the airport.',
        o: ['took', 'had taken', 'was taking', 'taken'],
        a: 0,
        k: 'app',
        src: GA,
        w: 'فعلان منتهيان بالترتيب: "packed her suitcase and took a taxi"، والماضي البسيط يُستخدم لكل خطوة في القصة. و"had taken" تجعل الركوب قبل التجهيز، و"was taking" تدل على استمرار لا على خطوة منتهية، و"taken" اسم مفعول يحتاج فعلًا مساعدًا.',
        f: 'two finished past actions in order → past simple',
        nx: ['', 'يجعل الركوب قبل التجهيز', 'يدل على استمرار الفعل لا إتمامه', 'اسم مفعول يحتاج فعلًا مساعدًا']
      },
      {
        q: 'The famous writer ............. his first major literary award in 1954.',
        o: ['wins', 'was winning', 'won', 'has won'],
        a: 2,
        k: 'app',
        src: GA,
        w: '"in 1954" زمن ماض منته، فالمطلوب الماضي البسيط "won". و"wins" مضارع، و"was winning" تدل على استمرار حول ذلك الوقت لا على حدث منته، و"has won" مضارع تام، والمضارع التام لا يُستخدم مع زمن ماض محدد.',
        f: 'finished past time (in 1954) → past simple won',
        nx: ['مضارع، والزمن ماض منته', 'يدل على استمرار لا على حدث منته', '', 'مضارع تام، ولا يُستخدم مع زمن ماض محدد']
      },
      {
        q: 'Ahmed finished his homework, checked his answers and ............. to bed.',
        o: ['went', 'going', 'was going', 'gone'],
        a: 0,
        k: 'app',
        src: GA,
        w: 'ثلاثة أفعال منتهية بالترتيب: "finished ... checked ... and went"، والماضي البسيط يحفظ تتابع الأحداث. و"going" بلا فعل صحيح فتصبح الجملة بلا زمن، و"was going" استمراري ويقطع تتابع الخطوات المنتهية، و"gone" اسم مفعول يحتاج "have" أو "had".',
        f: 'list of finished actions → past simple went',
        nx: ['', 'لا فعل صحيح به', 'استمراري، ويقطع تتابع الأحداث المنتهية', 'اسم مفعول يحتاج فعلًا مساعدًا']
      },
      {
        q: "I'd rather you ............. this opportunity before it is too late.",
        o: ['will take', 'take', 'took', 'to take'],
        a: 2,
        k: 'app',
        src: GA,
        w: 'بعد "I\'d rather" + شخص مختلف نستخدم الماضي البسيط للحديث عن الحاضر أو المستقبل: "I\'d rather you took". و"will take" و"to take" لا تأتيان في هذا التركيب أصلًا، و"take" تصح فقط عندما يكون الفاعل واحدًا: "I\'d rather take this opportunity".',
        f: "I'd rather + person + past simple (unreal present/future)",
        nx: ['لا يأتي will بعد I\'d rather you', 'تصلح فقط عندما يكون الفاعل واحدًا: I\'d rather take', '', 'لا يأتي to بعد I\'d rather you']
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Scientists are searching for ............. ways to reduce the effects of climate change.',
        o: ['harmful', 'temporary', 'dangerous', 'sustainable'],
        a: 3,
        k: 'app',
        src: GB,
        w: 'الهدف هو "to reduce the effects of climate change"، فالصفة يجب أن تكون إيجابية: "sustainable" تعني قابلة للاستمرار دون إضرار بالبيئة. و"harmful" و"dangerous" تزيد المشكلة، و"temporary" مؤقت وليست صفة حل.',
        f: 'ways to reduce climate change → sustainable',
        nx: ['ضار، ويزيد المشكلة', 'مؤقت، وليس حلًا مستدامًا', 'خطير، ويزيد المشكلة', '']
      },
      {
        q: 'We were having dinner when the electricity ............. off.',
        o: ['goes', 'was going', 'went', 'going'],
        a: 2,
        k: 'app',
        src: GB,
        w: '"We were having dinner" هو الفعل الأطول المستمر، و"the electricity went off" هو الفعل القصير الذي قطعه، فالقاعدة: ماضٍ مستمر + ماضٍ بسيط. و"goes" مضارع، و"was going" تجعل الفعلين ممتدين معًا، و"going" بلا فعل صحيح.',
        f: 'long action (past continuous) interrupted by short action (past simple)',
        nx: ['مضارع، والجملة كلها في الماضي', 'يجعل الفعلين ممتدين معًا', '', 'لا فعل صحيح به']
      },
      {
        q: 'The new tourist project is expected to ........... thousands of jobs for local people.',
        o: ['create', 'ignore', 'waste', 'destroy'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'المشروع "creates jobs"، وهذا هو التركيب الثابت لفرص العمل الجديدة. و"ignore" يتجاهل، و"waste" يهدر، و"destroy" يدمّر، ولا واحد منها ينتج آلاف الوظائف لأهل المكان.',
        f: 'project + jobs → create jobs',
        nx: ['', 'يتجاهل، ولا ينتج وظائف', 'يهدر، ولا ينتج وظائف', 'يدمّر، وهو عكس المطلوب']
      },
      {
        q: 'The historic bridge ............. more than a century ago.',
        o: ['was built', 'is built', 'were built', 'was building'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'الجسر هو متلقي الفعل (شخص بناه)، فالمطلوب المبني للمجهول، و"more than a century ago" زمن ماض منته: "was built". و"is built" مضارع مبني للمجهول، و"were built" جمع و"the historic bridge" مفرد، و"was building" تجعل الجسر هو الذي يبني.',
        f: 'receiver of the action + finished past → was built (passive)',
        nx: ['', 'مبني للمجهول في المضارع', 'جمع، والفاعل مفرد', 'يجعل الجسر هو الذي يبني']
      },
      {
        q: 'The school has introduced a programme to ........... students to exercise regularly.',
        o: ['reduce', 'prevent', 'ignore', 'promote'],
        a: 3,
        k: 'app',
        src: GB,
        w: '"Promote" تعني تدعم وتشجع، فالبرنامج الذي "promotes exercise" يشجع الطلاب على ممارسة الرياضة بانتظام. و"reduce" و"prevent" و"ignore" كلها عكس تشجيع الطلاب على الرياضة.',
        f: 'encourage exercise → promote',
        nx: ['يقلل، وهو عكس التشجيع', 'يمنع، وهو عكس التشجيع', 'يتجاهل، وهو عكس التشجيع', '']
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'I used to be overweight, but nowadays I ............. .',
        o: ["don't", "haven't", 'am not', "won't"],
        a: 2,
        k: 'app',
        src: GC,
        w: '"Nowadays" تحتاج المضارع البسيط، والكلمة المحذوفة بعد الفراغ هي "overweight" التي تحتاج الفعل "be": "nowadays I am not [overweight]". و"don\'t" تحتاج فعلًا حركيًا بعدها، و"haven\'t" تحتاج اسم مفعول، و"won\'t" مستقبل ويتعارض مع "nowadays".',
        f: 'nowadays + adjective → be in the present: am not',
        nx: ['يحتاج فعلًا حركيًا بعده', 'يحتاج اسم مفعول بعده', '', 'مستقبل، ويتعارض مع nowadays']
      },
      {
        q: 'When I was ten, my family ............. me to visit my uncle in Alexandria.',
        o: ['took', 'take', 'were taking', 'are taking'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"When I was ten" زمن ماض منته، فالمطلوب الماضي البسيط "took". و"take" مضارع، و"were taking" جمع مستمر و"my family" تأخذ فعلًا مفردًا، و"are taking" مضارع مستمر يتعارض مع زمن الماضي.',
        f: 'finished past time → past simple took',
        nx: ['', 'مضارع، والزمن ماض', 'جمع، وmy family مفرد', 'مضارع مستمر، ويتعارض مع زمن الماضي']
      },
      {
        q: 'The man broke the law and ............. by the police a few hours later.',
        o: ['arrested', 'was arrested', 'arresting', 'be arrested'],
        a: 1,
        k: 'app',
        src: GC,
        w: 'الرجل متلقي الفعل والجملة تقول "by the police"، فالمطلوب المبني للمجهول، والزمن ماضٍ ("a few hours later" بعد "broke"): "was arrested". و"arrested" مبني للمعلوم ويعني أن الرجل هو من قبض على غيره، و"arresting" بلا فعل مساعد، و"be arrested" بلا زمن ويحتاج "was".',
        f: 'by the police + past time → was arrested (passive)',
        nx: ['مبني للمعلوم، ويعني أن الرجل هو من قبض', '', 'لا فعل مساعد معه', 'بلا زمن، ويحتاج was']
      },
      {
        q: 'Students who achieve excellent results may receive ...... to study at international universities.',
        o: ['taxes', 'salaries', 'debts', 'scholarships'],
        a: 3,
        k: 'app',
        src: GC,
        w: 'المال الذي يُمنح للطلاب المتفوقين ليدرسوا في الجامعة هو "scholarship". و"taxes" ضرائب تُدفع للحكومة، و"salaries" أجور مقابل عمل، و"debts" ديون تُسَدّ.',
        f: 'money to study at university = scholarship',
        nx: ['ضرائب تُدفع للحكومة', 'أجور مقابل عمل', 'ديون تُسَدّ', '']
      },
      {
        q: 'The new project will ........ young people to develop their skills and find better jobs.',
        o: ['limit', 'ignore', 'empower', 'weaken'],
        a: 2,
        k: 'app',
        src: GC,
        w: '"Empower" تعني تمنح الشخص القدرة والثقة على فعل شيء، وهذا يناسب "develop their skills and find better jobs". و"limit" و"ignore" و"weaken" سلبية وتناقض الهدف في الجملة. وملاحظة على الورقة: هذا البند مرقوم "5.8." مع أن Group (C) يحتوي خمسة بنود فقط.',
        f: 'give power to develop skills → empower',
        nx: ['يحدّ، ويعوق التطوير', 'يتجاهل، ولا يمنح قدرة', '', 'يضعف، وهو عكس المطلوب']
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 1, id: 'eng-hw1', lesson: lesson });
})();
