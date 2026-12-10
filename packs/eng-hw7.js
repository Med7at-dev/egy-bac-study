/* English (first foreign language) — Second Secondary, Term 1, Week 7
   Source: ministry sheet, week 7. PDF pages: 2 = الأداء الصفي (Unit Three: Sustainable Development Goals,
   10 MCQ), 3 = الواجب المنزلي (translate into English, translate into Arabic, 3 rewrite items),
   4 = التقييم الأسبوعي (Groups A, B, C: 5 MCQ each = 15).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: translation 2 (written), rewrite with a given word 3 (written). */
(function () {
  var CP7 = 'الأداء الصفي — الأسبوع السابع · PDF صفحة ٢';
  var HW7 = 'الواجب المنزلي — الأسبوع السابع · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع السابع · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع السابع · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع السابع · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw7',
    t: 'أوراق الأسبوع السابع (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '7',
    pdf: '7',
    sub: 'الوحدة الثالثة: Sustainable Development Goals — الأداء الصفي + الواجب المنزلي (ترجمة وإعادة صياغة) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) The new housing project aims to provide …… housing for low-income families.',
        o: ['affordable', 'expensive', 'luxurious', 'unaffordable'],
        a: 0,
        k: 'app',
        src: CP7,
        w: '"provide affordable housing for low-income families" أي سكنًا ميسور التكلفة للأسر محدودة الدخل. و"expensive" غالي، و"luxurious" فاخر، و"unaffordable" غير ميسور، وهو نقيض ما يحتاجه مشروع للأسر محدودة الدخل.',
        nx: ['', 'غالي، وهو نقيض المطلوب', 'فاخر، ولا يناسب محدودي الدخل', 'غير ميسور، وهو نقيض المطلوب']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) The government\'s ................. policies helped to stabilize the country\'s economy.',
        o: ['economic', 'social', 'cultural', 'environmental'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'السياسات التي تستقر بها "the country\'s economy" هي "economic policies" أي السياسات الاقتصادية، والكلمتان من جذر واحد. و"social" اجتماعية، و"cultural" ثقافية، و"environmental" بيئية.',
        nx: ['', 'اجتماعية، ولا تستقر بها الاقتصاد مباشرة', 'ثقافية، ولا تستقر بها الاقتصاد', 'بيئية، ولا تستقر بها الاقتصاد']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) The new park is designed to be ……, with facilities for people of all ages and abilities.',
        o: ['inclusive', 'exclusive', 'restrictive', 'limited'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'الحديقة المصممة "with facilities for people of all ages and abilities" هي "inclusive" أي شاملة تراعي الجميع. و"exclusive" حصرية، و"restrictive" مقيّدة، و"limited" محدودة، وكلها نقيض المراد.',
        nx: ['', 'حصرية، وهي نقيض الشمول', 'مقيّدة، وهي نقيض الشمول', 'محدودة، وهي نقيض الشمول']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) The city\'s ............ is being upgraded to improve transportation and connectivity.',
        o: ['infrastructure', 'superstructure', 'architecture', 'landscape'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'ما يُطوَّر لتحسين "transportation and connectivity" هو "infrastructure" أي البنية الأساسية من طرق ومواصلات ومرافق. و"superstructure" البنية العلوية، و"architecture" العمارة، و"landscape" المنظر الطبيعي.',
        nx: ['', 'البنية العلوية، ولا تخص المواصلات', 'العمارة، ولا تخص المواصلات', 'المنظر الطبيعي، ولا يخص المواصلات']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) The company is committed to ………practices that minimize its environmental impact.',
        o: ['sustainable', 'unsustainable', 'profitable', 'inefficient'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'الممارسات التي "minimize its environmental impact" هي "sustainable practices" أي ممارسات مستدامة. و"unsustainable" غير مستدامة، و"profitable" مربحة، و"inefficient" غير كفؤة، ولا واحدة تعني الحد من الأثر البيئي.',
        nx: ['', 'غير مستدامة، وهي نقيض المراد', 'مربحة، ولا تعني الحد من الأثر البيئي', 'غير كفؤة، ولا تعني الاستدامة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) The new ……… aims to promote education and awareness about climate change.',
        o: ['initiative', 'disaster', 'stop', 'restriction'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'ما يهدف إلى "promote education and awareness about climate change" هو "initiative" أي مبادرة. و"disaster" كارثة، و"stop" توقف، و"restriction" قيد، ولا واحدة تعني عملًا يهدف إلى نشر الوعي.',
        nx: ['', 'كارثة، ولا تهدف إلى نشر الوعي', 'توقف، ولا يعني مبادرة', 'قيد، وهو نقيض نشر الوعي']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) The company\'s ............... for the future is to become a leader in its industry.',
        o: ['vision', 'emission', 'plane', 'objective'],
        a: 0,
        k: 'app',
        src: CP7,
        w: 'التركيب "The company\'s vision for the future" أي رؤية الشركة للمستقبل، وهي الصيغة الشائعة مع "for the future ... to become a leader". و"emission" انبعاثات، و"plane" طائرة، و"objective" هدف؛ و"objective" يكوّن جملة صحيحة نحويًا لكن "vision for the future" هي التركيب المقصود هنا.',
        nx: ['', 'انبعاثات، ولا معنى لها هنا', 'طائرة، ولا معنى لها هنا', 'هدف، ويصح نحويًا لكن التركيب المقصود هو vision for the future']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) The teacher spoke .......................to allow the students to understand him.',
        o: ['slow', 'slowly', 'badly', 'worse'],
        a: 1,
        k: 'app',
        src: CP7,
        w: 'المطلوب ظرف يصف الفعل "spoke"، وهو "slowly" أي ببطء، وهو ما يفسره "to allow the students to understand him". و"slow" صفة، و"badly" بشكل سيئ، و"worse" أسوأ.',
        nx: ['صفة، ولا تصف الفعل', '', 'بشكل سيئ، وهو نقيض المراد', 'أسوأ، ولا يناسب المعنى']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) I saw this shirt .......................in another shop.',
        o: ['cheap', 'cheapest', 'a cheap', 'cheaper'],
        a: 3,
        k: 'app',
        src: CP7,
        w: 'المقارنة الضمنية بين محل وآخر تحتاج صيغة المقارنة: "I saw this shirt cheaper in another shop". و"cheap" و"cheapest" و"a cheap" لا تصلح في هذا التركيب.',
        nx: ['صفة بلا مقارنة', 'التفضيل، وهو يحتاج أكثر من اثنين', 'صفة بأداة نكرة، ولا تصلح هنا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) I was..................exhausted as I didn\'t sleep well for two days.',
        o: ['very', 'quite', 'completely', 'quiet'],
        a: 2,
        k: 'app',
        src: CP7,
        w: 'الصفة القوية "exhausted" تأخذ "completely" أي مُنهك تمامًا، وهو ما يفسره "I didn\'t sleep well for two days". و"quite" تعني إلى حد ما، و"quiet" هادئ وهي كلمة مختلفة، و"very" لا تُستخدم عادة مع الصفات القوية في هذا التركيب.',
        nx: ['لا تُستخدم عادة مع الصفات القوية', 'تعني إلى حد ما، وهي أقل من المراد', '', 'كلمة مختلفة تمامًا تعني هادئ']
      },

      /* ===== الواجب المنزلي — صفحة ٣ ===== */
      {
        q: 'A) Translate into English:\nيجب على الناس استغلال أوقات فراغهم بشكل مفيد واختيار أنشطة إيجابية بدلًا من إضاعة الوقت في تصفح الإنترنت بدون هدف.',
        kind: 'written',
        k: 'app',
        src: HW7,
        ans: 'الترجمة: People should make good use of their free time and choose positive activities instead of wasting time browsing the internet aimlessly.\nملاحظات: "يجب على الناس" = People should، و"استغلال أوقات فراغهم بشكل مفيد" = make good use of their free time، و"بدلًا من" = instead of، و"إضاعة الوقت" = wasting time، و"بدون هدف" = aimlessly أو without a purpose.',
      },
      {
        q: 'B) Translate into Arabic:\nWe owe much to our parents. Our parents do many things to provide us with comfortable life in a healthy environment.',
        kind: 'written',
        k: 'app',
        src: HW7,
        ans: 'الترجمة: «نحن مدينون بالكثير لوالدينا. فوالدينا يفعلان أشياء كثيرة ليوفرا لنا حياة مريحة في بيئة صحية.»\nملاحظات: "owe much to" ندين بالكثير لـ، و"provide us with" يوفر لنا، و"comfortable life" حياة مريحة، و"healthy environment" بيئة صحية.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n1. Eman behaves politely with her classmates. (polite)',
        kind: 'written',
        k: 'app',
        src: HW7,
        ans: 'الإجابة: Eman is polite with her classmates.\nالسبب: الكلمة المطلوبة "polite" صفة، فتأتي بعد فعل الكينونة "is" لتصف إيمان نفسها، بدلًا من الظرف "politely" الذي يصف سلوكها.',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n2. Mohamed Salah is a quick runner on the pitch. (quickly)',
        kind: 'written',
        k: 'app',
        src: HW7,
        ans: 'الإجابة: Mohamed Salah runs quickly on the pitch.\nالسبب: الكلمة المطلوبة "quickly" ظرف، فيُحوَّل التركيب من "is a quick runner" إلى فعل + ظرف: "runs quickly".',
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n3. How well do you play football? (good)',
        kind: 'written',
        k: 'app',
        src: HW7,
        ans: 'الإجابة: Are you a good football player?\nالسبب: السؤال الأصلي يسأل عن المهارة بالظرف "well"، والمطلوب استخدام الصفة "good" قبل اسم يدل على اللاعب: "a good football player".\nومن الصيغ الصحيحة أيضًا: How good are you at football? (وتحفظ السؤال كما هو).',
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\n1. The organization is working towards providing ……… access to healthcare for all.',
        o: ['universal', 'limited', 'restricted', 'exclusive'],
        a: 0,
        k: 'app',
        src: GA,
        w: '"universal access to healthcare for all" أي وصول شامل للرعاية الصحية للجميع. و"limited" محدود، و"restricted" مقيّد، و"exclusive" حصري، وكلها نقيض "for all".',
        nx: ['', 'محدود، وهو نقيض for all', 'مقيّد، وهو نقيض for all', 'حصري، وهو نقيض for all']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n2. The country\'s .......of strong institutions and good governance are key to its success.',
        o: ['pillars', 'presentations', 'introductions', 'buildings'],
        a: 0,
        k: 'app',
        src: GA,
        w: 'ما يُعد أساسًا للنجاح هو "pillars" أي ركائز: "The country\'s pillars of strong institutions and good governance". و"presentations" عروض، و"introductions" مقدمات، و"buildings" مبانٍ.',
        nx: ['', 'عروض، ولا تعني الركائز', 'مقدمات، ولا تعني الركائز', 'مبانٍ، والمعنى هنا مجازي لا حرفي']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n3. Of all the players, I like Mohammad Salah…………….',
        o: ['better', 'worst', 'good', 'best'],
        a: 3,
        k: 'app',
        src: GA,
        w: 'المقارنة بين "all the players" أي أكثر من اثنين تحتاج صيغة التفضيل "best": "I like Mohammad Salah best". و"better" للمقارنة بين اثنين، و"worst" تعني الأسوأ، و"good" صفة لا تصلح بعد الفعل هنا.',
        nx: ['للمقارنة بين اثنين فقط', 'الأسوأ، وهو نقيض المراد', 'صفة، ولا تصلح هنا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n4. Nada had………….. ever done any sport before she started doing powerlifting.',
        o: ['quick', 'hardly', 'hard', 'quietly'],
        a: 1,
        k: 'app',
        src: GA,
        w: '"had hardly ever done any sport" أي لم تكن قد مارست أي رياضة تقريبًا، وهو ما يناسب "before she started doing powerlifting". و"quick" صفة، و"hard" بجد، و"quietly" بهدوء، ولا واحدة تعطي معنى النفي الجزئي.',
        nx: ['صفة، ولا تصلح هنا', '', 'بجد، ولا يعطي معنى "تقريبًا لم"', 'بهدوء، ولا يصلح هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n5. Education is key to ...........................of nations.',
        o: ['laziness.', 'poverty', 'prosperity', 'silence'],
        a: 2,
        k: 'app',
        src: GA,
        w: 'ما يؤدي إليه التعليم في الأمم هو "prosperity" أي الازدهار. و"laziness" الكسل، و"poverty" الفقر، و"silence" الصمت، ولا واحدة نتيجة للتعليم.',
        nx: ['الكسل، ولا ينتج عن التعليم', 'الفقر، وهو نقيض المراد', '', 'الصمت، ولا معنى له هنا']
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\n1. The ………… of something is how good or bad it is.',
        o: ['asthma', 'insurance', 'fairness', 'quality'],
        a: 3,
        k: 'app',
        src: GB,
        w: 'التعريف المطبوع "how good or bad it is" هو تعريف "quality" أي الجودة. و"asthma" الربو، و"insurance" التأمين، و"fairness" العدالة.',
        nx: ['الربو، ولا علاقة له بالتعريف', 'التأمين، ولا علاقة له بالتعريف', 'العدالة، ولا تعني جودة الشيء', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n2. Do you think Ahmed is …………..boy?',
        o: ['cruel', 'a cruel', 'cruelly', 'a cruelly'],
        a: 1,
        k: 'app',
        src: GB,
        w: 'الاسم المعدود المفرد "boy" يحتاج أداة نكرة قبل الصفة: "a cruel boy". و"cruel" صفة بلا أداة، و"cruelly" ظرف لا يصف الاسم، و"a cruelly" ظرف بأداة نكرة.',
        nx: ['صفة بلا أداة نكرة', '', 'ظرف، ولا يصف الاسم', 'ظرف بأداة نكرة، ولا يصح']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n3. Not all of us can work under this continuous …………. .',
        o: ['recovery', 'prosperity', 'diabetes', 'pressure'],
        a: 3,
        k: 'app',
        src: GB,
        w: '"work under this continuous pressure" أي تحت هذا الضغط المستمر، والتركيب "work under pressure" هو الصيغة الشائعة. و"recovery" التعافي، و"prosperity" الازدهار، و"diabetes" السكري.',
        nx: ['التعافي، ولا يعني الضغط', 'الازدهار، ولا يعني الضغط', 'السكري، ولا معنى له هنا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n4. At the end of the school year, some students try ……..to make up for the last time.',
        o: ['hardly', 'harden', 'hardness', 'hard'],
        a: 3,
        k: 'app',
        src: GB,
        w: '"try hard to make up for the last time" أي يجتهدون بجدية، و"hard" هنا ظرف يصف الاجتهاد. و"hardly" تعني بالكاد وهي نقيض المراد، و"harden" فعل، و"hardness" اسم.',
        nx: ['تعني بالكاد، وهي نقيض المراد', 'فعل، ولا يصلح بعد try هنا', 'اسم، ولا يصلح بعد try', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n5. When there\'s a virus, it\'s better for people of all ages to ………….vaccines.',
        o: ['receive', 'give', 'provide', 'produce'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'الناس يتلقون اللقاح: "people ... receive vaccines". و"give" و"provide" و"produce" تصف من يقدّم اللقاح أو ينتجه، لا من يأخذه.',
        nx: ['', 'يعطي، وهو دور الطبيب لا الناس', 'يوفر، وهو دور الجهة المانحة', 'ينتج، وهو دور الشركة']
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\n1. Teachers should ....................learning with activities.',
        o: ['enter', 'erase', 'empty', 'enhance'],
        a: 3,
        k: 'app',
        src: GC,
        w: '"enhance learning with activities" أي يعززون التعلم بالأنشطة. و"enter" يدخل، و"erase" يمحو، و"empty" يفرغ، ولا واحدة تعني التعزيز.',
        nx: ['يدخل، ولا يعني التعزيز', 'يمحو، وهو نقيض التعزيز', 'يفرغ، ولا معنى له هنا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n2. A .........................person understands many subjects.',
        o: ['knowledgeable', 'lazy', 'noisy', 'weak'],
        a: 0,
        k: 'app',
        src: GC,
        w: 'من "understands many subjects" هو "knowledgeable" أي واسع المعرفة. و"lazy" كسول، و"noisy" صاخب، و"weak" ضعيف.',
        nx: ['', 'كسول، ولا يفهم موضوعات كثيرة', 'صاخب، ولا علاقة له بالفهم', 'ضعيف، ولا علاقة له بالفهم']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n3. Adults must help children become……………. solving problems.',
        o: ['capable of', 'tired of', 'afraid of', 'away from'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"become capable of solving problems" أي قادرين على حل المشكلات، والتركيب "capable of + -ing" هو الصيغة الصحيحة. و"tired of" ملّ من، و"afraid of" خائف من، و"away from" بعيدًا عن.',
        nx: ['', 'ملّ من، وهو نقيض المراد', 'خائف من، وهو نقيض المراد', 'بعيدًا عن، ولا معنى له هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n4. The teacher looked……………………….with me when I came late.',
        o: ['angry', 'anger', 'angrily', 'the angriest'],
        a: 2,
        k: 'app',
        src: GC,
        w: 'المطلوب ظرف يصف هيئة النظر، وهو "angrily" أي بغضب. و"angry" صفة تحتاج فعل كينونة، و"anger" اسم، و"the angriest" تفضيل. وملاحظة على الورقة: تُطبع "with me" والصواب "at me" في هذا التركيب، ولا يتأثر به الجواب.',
        nx: ['صفة، وتحتاج فعل كينونة', 'اسم، ولا يصف الفعل', '', 'تفضيل، ولا يصلح هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\n5. The report gave a ............................picture of the problem.',
        o: ['short', 'tiny', 'broken', 'comprehensive'],
        a: 3,
        k: 'app',
        src: GC,
        w: '"a comprehensive picture of the problem" أي صورة شاملة للمشكلة، وهي الصيغة الشائعة مع "picture of the problem". و"short" قصير، و"tiny" ضئيل، و"broken" مكسور.',
        nx: ['قصير، ولا يعني الشمول', 'ضئيل، ولا يعني الشمول', 'مكسور، ولا معنى له هنا', '']
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 7, id: 'eng-hw7', lesson: lesson });
})();
