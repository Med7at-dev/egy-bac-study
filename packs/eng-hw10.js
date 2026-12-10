/* English (first foreign language) — Second Secondary, Term 1, Week 10
   Source: ministry sheet, week 10. PDF pages: 2 = الأداء الصفي (Unit (4): Natural Disasters, 10 MCQ),
   3 = الواجب المنزلي (essay, about 180 words), 4 = التقييم الأسبوعي (Groups A, B, C: 5 rewrites each = 15).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: essay 1, rewrite with a bracketed word 15.
   Format: packs/eng-hw10.js — one IIFE, last line MZK.register. No window globals. */
(function () {
  var CP10 = 'الأداء الصفي — الأسبوع العاشر · PDF صفحة ٢';
  var HW10 = 'الواجب المنزلي — الأسبوع العاشر · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع العاشر · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع العاشر · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع العاشر · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw10',
    t: 'أوراق الأسبوع العاشر (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '10',
    pdf: '10',
    sub: 'الوحدة الرابعة: Natural Disasters — الأداء الصفي + الواجب المنزلي (مقال) + التقييم الأسبوعي (إعادة صياغة) · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) The doctor will...........................the patients \' progress.',
        o: ['occur', 'damage', 'monitor', 'destroy'],
        a: 2,
        k: 'app',
        src: CP10,
        w: '"monitor the patients\' progress" أي يتابع تقدم المرضى، وهو عمل الطبيب. و"occur" يحدث، و"damage" يتلف، و"destroy" يدمر.',
        f: 'the doctor monitors progress',
        nx: ['يحدث، ولا معنى له هنا', 'يتلف، وهو نقيض المتابعة', '', 'يدمر، وهو نقيض المتابعة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) Satellites help scientists to .................... hurricanes.',
        o: ['drill', 'shift', 'track', 'forecast'],
        a: 2,
        k: 'app',
        src: CP10,
        w: 'الأقمار الصناعية تتبع مسار الأعاصير: "help scientists to track hurricanes"، أي ترصد حركتها خطوة بخطوة. و"drill" يحفر أو يتدرب، و"shift" ينقل أو يغيّر. والخيار "forecast" يتصل بالتنبؤ بالطقس، لكن الفعل الذي يصف ما تفعله الأقمار الصناعية نفسها هو "track".',
        f: 'satellites track hurricanes',
        nx: ['يحفر أو يتدرب، ولا معنى له هنا', 'ينقل أو يغيّر، ولا يعني التتبع', '', 'يتنبأ، وهو عمل العلماء لا الأقمار نفسها']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) Earthquakes usually ..........................suddenly.',
        o: ['advance', 'make', 'issue', 'occur'],
        a: 3,
        k: 'app',
        src: CP10,
        w: '"Earthquakes usually occur suddenly" أي تحدث الزلازل فجأة، و"occur" تعني يحدث. و"advance" يتقدم، و"make" يصنع، و"issue" يصدر.',
        f: 'earthquakes occur suddenly',
        nx: ['يتقدم، ولا يعني الحدوث', 'يصنع، ولا يصلح مع earthquakes', 'يصدر، ولا يصلح مع earthquakes', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) ......................cause earthquakes when they move.',
        o: ['Tectonic plates', 'Kits', 'Documents', 'Humidity'],
        a: 0,
        k: 'app',
        src: CP10,
        w: 'ما يسبب الزلازل عند حركته هو "Tectonic plates" أي الصفائح التكتونية. و"Kits" حقائب أو أطقم، و"Documents" مستندات، و"Humidity" رطوبة.',
        f: 'tectonic plates cause earthquakes',
        nx: ['', 'حقائب أو أطقم، ولا تسبب زلازل', 'مستندات، ولا تسبب زلازل', 'رطوبة، ولا تسبب زلازل']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) After days of rain, the sun came out ...................',
        o: ['eventually', 'humidity', 'friendly', 'quickly'],
        a: 0,
        k: 'app',
        src: CP10,
        w: '"After days of rain, the sun came out eventually" أي ظهرت الشمس في النهاية بعد أيام من المطر. و"humidity" رطوبة، و"friendly" ودود، و"quickly" بسرعة ولا تناسب "after days of rain".',
        f: 'eventually = in the end',
        nx: ['', 'رطوبة، وهي اسم لا ظرف', 'ودود، ولا يصف ظهور الشمس', 'بسرعة، ولا يناسب بعد أيام من المطر']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) It is important to have an emergency .....................ready.',
        o: ['prediction', 'forecast', 'kit', 'shift'],
        a: 2,
        k: 'app',
        src: CP10,
        w: 'ما يُجهَّز للطوارئ هو "emergency kit" أي حقيبة طوارئ. و"prediction" تنبؤ، و"forecast" توقعات الطقس، و"shift" تغيير أو وردية.',
        f: 'an emergency kit ready',
        nx: ['تنبؤ، ولا يُجهَّز', 'توقعات، ولا تُجهَّز', '', 'تغيير أو وردية، ولا معنى له هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) .......................study and report on the weather.',
        o: ['Meteorologists', 'Evacuations', 'Kits', 'Documents'],
        a: 0,
        k: 'app',
        src: CP10,
        w: 'من يدرس الطقس ويقدم تقارير عنه هم "Meteorologists" أي علماء الأرصاد الجوية. و"Evacuations" عمليات إخلاء، و"Kits" حقائب، و"Documents" مستندات، ولا واحدة تصف أشخاصًا.',
        f: 'meteorologists study and report the weather',
        nx: ['', 'عمليات إخلاء، وليست أشخاصًا', 'حقائب، وليست أشخاصًا', 'مستندات، وليست أشخاصًا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) Our car is .......................yours.',
        o: ['bigger than', 'bigger', 'the biggest', 'better'],
        a: 0,
        k: 'app',
        src: CP10,
        w: 'المقارنة بين سيارتين تحتاج صيغة المقارنة مع "than": "Our car is bigger than yours". و"bigger" بلا than، و"the biggest" تفضيل، و"better" بلا than.',
        f: 'bigger than (comparison between two)',
        nx: ['', 'ناقصة، وتحتاج than', 'تفضيل، ولا يصلح للمقارنة بين اثنين', 'ناقصة، وتحتاج than']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) Maths tests are ………...........English tests. I find them complicated.',
        o: ['difficult', 'more difficult', 'more difficult than', 'less difficult'],
        a: 2,
        k: 'app',
        src: CP10,
        w: 'المقارنة بين نوعين من الاختبارات تحتاج "more difficult than": "Maths tests are more difficult than English tests"، ويؤكدها "I find them complicated". و"difficult" بلا مقارنة، و"more difficult" بلا than، و"less difficult" تعني أقل صعوبة وهو نقيض المراد.',
        f: 'more difficult than',
        nx: ['صفة بلا مقارنة', 'ناقصة، وتحتاج than', '', 'تعني أقل صعوبة، وهو نقيض المراد']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) Today is ..........................hotter than yesterday.',
        o: ['a little', 'little', 'less', 'the least'],
        a: 0,
        k: 'app',
        src: CP10,
        w: 'لتحديد مقدار الزيادة قبل صيغة المقارنة نستخدم "a little": "a little hotter than yesterday". و"little" بلا أداة لا تصلح هنا، و"less" و"the least" تعنيان الأقل ولا تصلحان قبل "hotter".',
        f: 'a little hotter than',
        nx: ['', 'ناقصة، وتحتاج a', 'تعني أقل، ولا تصلح قبل hotter', 'تفضيل، ولا يصلح هنا']
      },

      /* ===== الواجب المنزلي — صفحة ٣: المقال ===== */
      {
        q: 'Unit (4): Natural Disasters\n-Write an essay of about 180 words on the following topics:\nThe importance of eating healthy food',
        kind: 'written',
        k: 'app',
        src: HW10,
        ans: 'نموذج مقال (١٧٩ كلمة، والورقة تطلب نحو ١٨٠):\n\nThe Importance of Eating Healthy Food\n\nWhat we put on our plate affects far more than our weight. Healthy food gives the body steady energy, so a student who eats a proper breakfast can follow a lesson instead of fighting sleep. It also builds strong bones and muscles, and it protects the heart and the brain over the years. Poor food works the other way: too much sugar and oil leads to weight gain, weak teeth and illnesses that cost a family a great deal of money and worry.\n\nEating well does not have to be expensive. Beans, eggs, vegetables, fruit and fresh bread cost less than packaged snacks and fizzy drinks, and water is the cheapest drink of all. The real difficulty is habit, so the change should start small: one home-cooked meal a day, a piece of fruit instead of sweets, and reading the labels before buying.\n\nFamilies, schools and the government all have a part to play. A country whose people eat well spends less on hospitals and gets more work and better study from them.\n\nملاحظة على البناء: مقدمة عن أثر الغذاء، ثم فوائد الغذاء الصحي وأضرار غيره، ثم تكلفته وحلول العادة، ثم دور الأسرة والمدرسة والدولة.',
        f: 'essay: effect on body, cost, habits, shared responsibility'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n1) Ali isn\'t as young as Ayman. (Ayman)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Ayman is older than Ali.\nالسبب: "Ali isn\'t as young as Ayman" تعني أن عليًا أكبر سنًا من أيمن، أي أن أيمن أصغر؛ فإعادة الصياغة بالبدء بأيمن تحتاج نقيض "young" وهو "older".',
        f: 'isn\'t as young as → Ayman is older than Ali'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n2) Homework is more important than watching television. (less)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Watching television is less important than homework.\nالسبب: الكلمة المطلوبة "less" تقلب طرفي المقارنة، فيصبح التلفاز أقل أهمية من الواجب، وهو المعنى نفسه.',
        f: 'more important → less important (sides swapped)'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n3) Mohamed Salah is a quick runner on the pitch. (quickly)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Mohamed Salah runs quickly on the pitch.\nالسبب: الكلمة المطلوبة "quickly" ظرف، فيُحوَّل التركيب من "is a quick runner" إلى فعل + ظرف: "runs quickly".',
        f: 'is a quick runner → runs quickly'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n4) Huda is the most beautiful girl in the village. (No girl)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: No girl in the village is as beautiful as Huda.\nالسبب: التفضيل "the most beautiful" يُعاد صياغته بنفي التساوي: "No girl ... is as beautiful as Huda". ويصح أيضًا: No girl in the village is more beautiful than Huda.',
        f: 'superlative → No girl is as beautiful as'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n5) Eman behaves politely with her classmates. (polite)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Eman is polite with her classmates.\nالسبب: الكلمة المطلوبة "polite" صفة، فتأتي بعد فعل الكينونة "is" لتصف إيمان نفسها، بدلًا من الظرف "politely" الذي يصف سلوكها.',
        f: 'behaves politely → is polite'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n1) No one is better than Ahmed in the class. (Ahmed)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Ahmed is the best in the class.\nالسبب: نفي وجود من هو أفضل منه في الفصل يعني أنه الأفضل، فيُصاغ بالتفضيل "the best".',
        f: 'No one is better than → Ahmed is the best'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n2) Nobody in our village is wealthier than my uncle. (My uncle)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: My uncle is the wealthiest man in our village.\nالسبب: نفي وجود من هو أغنى منه في القرية يعني أنه الأغنى فيها، فيُصاغ بالتفضيل "the wealthiest".',
        f: 'Nobody is wealthier than → My uncle is the wealthiest'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n3) Mona isn\'t as old as Amira. (Amira)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Amira is older than Mona.\nالسبب: "Mona isn\'t as old as Amira" تعني أن منى أصغر، أي أن أميرة أكبر، فتُصاغ بالبدء بأميرة مع نقيض "old" وهو "older".',
        f: 'isn\'t as old as → Amira is older than Mona'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n4) Eman behaves politely with her classmates. (polite)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Eman is polite with her classmates.\nالسبب: الكلمة المطلوبة "polite" صفة، فتأتي بعد فعل الكينونة "is" لتصف إيمان نفسها بدلًا من الظرف "politely".',
        f: 'behaves politely → is polite'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n5) Sarah is the oldest of the three sisters. (No girl)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: None of the three sisters is as old as Sarah.\nالسبب: التفضيل "the oldest" يُعاد صياغته بنفي التساوي: "No girl ... is as old as Sarah". ويصح أيضًا: Sarah is older than both of her sisters.',
        f: 'superlative → No girl is as old as Sarah'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n1) I\'ve never seen such a beautiful girl in the village. (most)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: She is the most beautiful girl I\'ve ever seen in the village.\nالسبب: التركيب "such a beautiful girl" مع "never" يعني أنها الأجمل في تجربة المتكلم، فتُصاغ بالتفضيل "the most beautiful" مع "I\'ve ever seen".',
        f: 'such a beautiful girl + never → the most beautiful I have ever seen'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n2) No one is taller than Hassan in the class. (the tallest)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: Hassan is the tallest in the class.\nالسبب: نفي وجود من هو أطول منه في الفصل يعني أنه الأطول، فيُصاغ بالتفضيل "the tallest".',
        f: 'No one is taller than → Hassan is the tallest'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n3) Watching television makes me happier than doing homework. (Doing homework)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: Doing homework makes me less happy than watching television.\nالسبب: البدء بـ"Doing homework" يقلب المقارنة، فيصبح الواجب أقل إسعادًا من التلفاز: "less happy than".',
        f: 'happier than → less happy than (reversed)'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n4) My car is less expensive than your car. (as……..as)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: My car is not as expensive as your car.\nالسبب: "less expensive than" تعني أن سيارتي أرخص، أي أنها ليست بغلو سيارة الطرف الآخر: "not as expensive as".',
        f: 'less expensive than → not as expensive as'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in the brackets to give the same meaning:\n5) The Nile is the longest river in the word. (longer)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: The Nile is longer than any other river in the world.\nالسبب: التفضيل "the longest river" يُعاد صياغته بـ"longer than any other" للحفاظ على المعنى نفسه. وملاحظة على الورقة: تُطبع "in the word" وفيها كلمة "word" بدل "world"، وهو خطأ طباعي واضح، والصواب "in the world".',
        f: 'the longest river → longer than any other river'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 10, id: 'eng-hw10', lesson: lesson });
})();
