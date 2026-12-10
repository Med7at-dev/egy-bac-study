/* English (first foreign language) — Second Secondary, Term 1, Week 9
   Source: ministry sheet, week 9 (English has no week 8). PDF pages: 2 = الأداء الصفي
   (Unit four: Natural Disasters, 10 MCQ), 3 = الواجب المنزلي (5 rewrites + 1 translate into Arabic),
   4 = التقييم الأسبوعي (Groups A, B, C: one essay of about 180 words each).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: rewrite with a bracketed word 5, translation 1, essay 3.
   Format: packs/eng-hw9.js — one IIFE, last line MZK.register. No window globals. */
(function () {
  var CP9 = 'الأداء الصفي — الأسبوع التاسع · PDF صفحة ٢';
  var HW9 = 'الواجب المنزلي — الأسبوع التاسع · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع التاسع · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع التاسع · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع التاسع · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw9',
    t: 'أوراق الأسبوع التاسع (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '9',
    pdf: '9',
    sub: 'الوحدة الرابعة: Natural Disasters — الأداء الصفي + الواجب المنزلي (إعادة صياغة وترجمة) + التقييم الأسبوعي (٣ مقالات) · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) Our government tries hard to ...................quality healthcare for all the citizens.',
        o: ['close', 'provide', 'receive', 'build'],
        a: 1,
        k: 'app',
        src: CP9,
        w: 'الحكومة تقدّم الرعاية الصحية للمواطنين: "provide quality healthcare for all the citizens". و"close" يغلق، و"receive" يتلقى (وهو دور المواطن لا الحكومة)، و"build" يبني.',
        f: 'provide healthcare for citizens',
        nx: ['يغلق، وهو نقيض المراد', '', 'يتلقى، وهو دور المواطن', 'يبني، ولا يصف تقديم الرعاية']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) .................are scientists who study and predict the weather.',
        o: ['Nutritionists', 'Environmentalists', 'Anthropologist', 'Meteorologists'],
        a: 3,
        k: 'app',
        src: CP9,
        w: 'التعريف المطبوع "scientists who study and predict the weather" هو تعريف "Meteorologists" أي علماء الأرصاد الجوية. و"Nutritionists" أخصائيو تغذية، و"Environmentalists" مهتمون بالبيئة، و"Anthropologist" عالم أنثروبولوجيا.',
        f: 'meteorologists study and predict the weather',
        nx: ['أخصائيو تغذية، ولا يدرسون الطقس', 'مهتمون بالبيئة، ولا يتنبؤون بالطقس', 'عالم أنثروبولوجيا، ولا يدرس الطقس', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) The Grand Egyptian Museum is one of the.................... places to visit in Egypt.',
        o: ['most popular', 'least popular', 'less popular', 'more popular'],
        a: 0,
        k: 'app',
        src: CP9,
        w: 'التركيب "one of the + تفضيل + جمع" يحتاج صيغة التفضيل: "one of the most popular places to visit in Egypt". و"least popular" تعني الأقل شعبية، و"less popular" و"more popular" للمقارنة بين اثنين لا داخل مجموعة.',
        f: 'one of the most popular places',
        nx: ['', 'الأقل شعبية، وهو نقيض المراد', 'مقارنة بين اثنين، ولا تصلح بعد one of the', 'مقارنة بين اثنين، ولا تصلح بعد one of the']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) Going by plane is ..................more expensive than going by train.',
        o: ['a lot', 'a lot of', 'lots of', 'many'],
        a: 0,
        k: 'app',
        src: CP9,
        w: 'لتقوية صيغة المقارنة نستخدم "a lot" قبلها: "a lot more expensive than". و"a lot of" و"lots of" و"many" تُستخدم قبل الأسماء لا قبل المقارنة.',
        f: 'a lot more expensive than',
        nx: ['', 'تُستخدم قبل الأسماء لا قبل المقارنة', 'تُستخدم قبل الأسماء لا قبل المقارنة', 'تُستخدم قبل الأسماء لا قبل المقارنة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) Perhaps I looked bad this morning, but my friend, Ali looked ..........',
        o: ['worse', 'the worst', 'worst', 'badly'],
        a: 0,
        k: 'app',
        src: CP9,
        w: 'المقارنة بين شخصين ("I" و"Ali") تحتاج صيغة المقارنة: "Ali looked worse". و"the worst" و"worst" تفضيل، و"badly" ظرف لا يصلح بعد "looked" بمعنى الظهور.',
        f: 'Ali looked worse (comparing two people)',
        nx: ['', 'تفضيل، والمقارنة بين اثنين فقط', 'تفضيل، والمقارنة بين اثنين فقط', 'ظرف، ولا يصلح بعد looked هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) No one can .......... exactly what will happen tomorrow, even with modern technology.',
        o: ['prevent', 'foretell', 'carry', 'copy'],
        a: 1,
        k: 'app',
        src: CP9,
        w: 'معرفة ما سيحدث في الغد مسبقًا هي "foretell" أي يتنبأ. و"prevent" يمنع، و"carry" يحمل، و"copy" ينسخ، ولا واحدة تعني التنبؤ.',
        f: 'foretell what will happen',
        nx: ['يمنع، ولا يعني التنبؤ', '', 'يحمل، ولا معنى له هنا', 'ينسخ، ولا معنى له هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) Teachers often ................. students\' progress to help them improve their learning',
        o: ['ignore', 'monitor', 'disturb', 'repeat'],
        a: 1,
        k: 'app',
        src: CP9,
        w: '"monitor students\' progress" أي يتابعون تقدم الطلاب، وهو ما يفسره "to help them improve their learning". و"ignore" يتجاهل، و"disturb" يزعج، و"repeat" يكرر.',
        f: 'monitor students\' progress',
        nx: ['يتجاهل، وهو نقيض المراد', '', 'يزعج، ولا يحسّن التعلم', 'يكرر، ولا يعني المتابعة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) The new housing project aims to provide …… housing for low-income families.',
        o: ['affordable', 'expensive', 'luxurious', 'unaffordable'],
        a: 0,
        k: 'app',
        src: CP9,
        w: '"provide affordable housing for low-income families" أي سكنًا ميسور التكلفة للأسر محدودة الدخل. و"expensive" غالي، و"luxurious" فاخر، و"unaffordable" غير ميسور، وهو نقيض المطلوب.',
        f: 'affordable housing for low-income families',
        nx: ['', 'غالي، وهو نقيض المطلوب', 'فاخر، ولا يناسب محدودي الدخل', 'غير ميسور، وهو نقيض المطلوب']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) Technology has become very ........................in the recent age.',
        o: ['document', 'perishable', 'seismic', 'advanced'],
        a: 3,
        k: 'app',
        src: CP9,
        w: '"Technology has become very advanced" أي أصبحت التكنولوجيا متقدمة جدًا، وهي الصفة المناسبة للتكنولوجيا. و"document" مستند، و"perishable" سريع التلف، و"seismic" زلزالي.',
        f: 'technology has become advanced',
        nx: ['مستند، ولا يصف التكنولوجيا', 'سريع التلف، ولا يصف التكنولوجيا', 'زلزالي، ولا يصف التكنولوجيا', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) Cairo is ........................than many other African cities.',
        o: ['busy', 'busier', 'busiest', 'the busier'],
        a: 1,
        k: 'app',
        src: CP9,
        w: 'وجود "than" يفرض صيغة المقارنة: "Cairo is busier than many other African cities". و"busy" صفة بلا مقارنة، و"busiest" تفضيل، و"the busier" لا تصلح هنا.',
        f: 'busier than (comparative)',
        nx: ['صفة بلا مقارنة، ولا تصلح مع than', '', 'تفضيل، ولا يصلح مع than', 'تفضيل بأداة تعريف، ولا يصلح هنا']
      },

      /* ===== الواجب المنزلي — صفحة ٣: إعادة الصياغة ===== */
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n1 Homework is more important than watching television. (less)',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الإجابة: Watching television is less important than homework.\nالسبب: الكلمة المطلوبة "less" تقلب طرفي المقارنة، فيصبح التلفاز أقل أهمية من الواجب، وهو المعنى نفسه.',
        f: 'more important → less important (swap the two sides)'
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n2 Ghada is the most beautiful girl in the class. (No girl)',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الإجابة: No girl in the class is as beautiful as Ghada.\nالسبب: التفضيل "the most beautiful" يُعاد صياغته بنفي التساوي: "No girl ... is as beautiful as Ghada". ويصح أيضًا: No girl in the class is more beautiful than Ghada.',
        f: 'superlative → No girl is as beautiful as'
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n3 My car is less expensive than your car. (as……..as)',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الإجابة: My car is not as expensive as your car.\nالسبب: "less expensive than" تعني أن سيارتي أرخص، أي أنها ليست بغلو سيارة الطرف الآخر: "not as expensive as".',
        f: 'less expensive than → not as expensive as'
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n4 Nobody in our village is wealthier than my uncle. (My uncle)',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الإجابة: My uncle is the wealthiest man in our village.\nالسبب: نفي وجود من هو أغنى منه في القرية يعني أنه الأغنى فيها، فيُصاغ بالتفضيل "the wealthiest". ويصح أيضًا: My uncle is wealthier than anybody else in our village.',
        f: 'Nobody is wealthier than → My uncle is the wealthiest'
      },
      {
        q: 'Rewrite the following sentence using the word(s) in the brackets to give the same meaning:\n5 Watching television makes me happier than doing homework. (Doing homework)',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الإجابة: Doing homework makes me less happy than watching television.\nالسبب: البدء بـ"Doing homework" يقلب المقارنة، فيصبح الواجب أقل إسعادًا من التلفاز: "less happy than".',
        f: 'happier than → less happy than (reversed)'
      },

      /* ===== الواجب المنزلي — صفحة ٣: الترجمة ===== */
      {
        q: 'Translate into Arabic:\nA lot of people suffer from shortage of food. So, we should have sustainable agricultural projects to feed everyone.',
        kind: 'written',
        k: 'app',
        src: HW9,
        ans: 'الترجمة: «يعاني كثير من الناس من نقص الغذاء. لذلك يجب أن تكون لدينا مشروعات زراعية مستدامة لإطعام الجميع.»\nملاحظات: "suffer from" يعانون من، و"shortage of food" نقص الغذاء، و"sustainable agricultural projects" مشروعات زراعية مستدامة، و"feed everyone" إطعام الجميع.',
        f: 'shortage of food = نقص الغذاء; sustainable agricultural projects = مشروعات زراعية مستدامة'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Write an essay of about (180) words on the following topic:\nThe importance of eating healthy food',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'نموذج مقال (١٧١ كلمة، والورقة تطلب نحو ١٨٠):\n\nThe Importance of Eating Healthy Food\n\nFood is the fuel that keeps the body working, so what we eat decides how we feel and how well we think. A balanced diet gives the body what it cannot make itself: proteins to build muscle, vitamins and minerals to protect it from illness, and fibre to keep digestion healthy. People who eat well sleep better, concentrate longer and miss fewer days of school or work. Healthy food also protects against serious diseases such as diabetes and heart problems, which are expensive to treat and hard to live with. Eating well does not mean giving up taste. Fresh vegetables, fruit, fish, bread and water can make a satisfying meal, while sugary drinks and fried snacks should stay occasional. Good habits start early, so families and schools should teach children to cook simple meals and to read what is written on a packet. In short, healthy eating is cheaper than medicine, and it is the easiest way to look after the only body we have.\n\nملاحظة على البناء: مقدمة تحدد الفكرة، ثم فوائد الغذاء الصحي (الجسم والصحة والوقاية)، ثم كيف نأكل جيدًا دون حرمان، ثم الخاتمة.',
        f: 'essay: balanced diet, health benefits, habits, conclusion'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Write an essay of about (180) words on the following topic:\n"Working hard leads to success."',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'نموذج مقال (١٦٠ كلمة، والورقة تطلب نحو ١٨٠):\n\nWorking Hard Leads to Success\n\nSuccess rarely arrives by luck. Behind almost every achievement there is a long period of work that nobody sees. Hard work builds skill, and skill builds confidence, because a person who practises every day learns faster than one who waits for a good idea. Effort also teaches patience, since progress is slow and full of setbacks. When a student revises regularly, or an athlete trains in the rain, the result is not only a better mark or a faster time: it is the habit of finishing what was started. Hard work attracts help as well. Teachers and employers notice the person who tries, and they open doors that stay closed to the lazy. Of course, work must have a direction, because effort spent on the wrong plan is wasted; that is why planning and asking for advice matter. But between two people with the same ability, the one who works harder will almost always succeed.\n\nملاحظة على البناء: فكرة واضحة في المقدمة، ثم مبررات (المهارة، الثقة، الصبر، الفرص)، ثم استدراك عن أهمية التخطيط، ثم خاتمة.',
        f: 'essay: effort builds skill and habit, attracts help, needs a plan'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Write an essay of about (180) words on the following topic:\n"Ways to protect Natural "',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'ملاحظة على الورقة: عنوان الموضوع مطبوع ناقصًا، فيظهر "Ways to protect Natural " ثم تُغلق علامة التنصيص دون كلمة تُتم المعنى (الأرجح "البيئة الطبيعية" أو "الموارد الطبيعية"). نُقل العنوان كما هو، وكُتب المقال على حماية البيئة الطبيعية، وهو ما تدل عليه الكلمات المطبوعة ووحدة Natural Disasters.\n\nنموذج مقال (١٨٢ كلمة، والورقة تطلب نحو ١٨٠):\n\nWays to Protect the Natural Environment\n\nNature gives us the air we breathe, the water we drink and the food we eat, yet we often treat it as if it were endless. Protecting it begins with small daily habits. We can use less water, switch off lights we do not need and carry a cloth bag instead of taking plastic ones that end up in rivers and in the sea. Trees should be planted and protected, because they clean the air and hold the soil in place when rain falls heavily. Waste must be sorted so that paper, glass and metal can be used again instead of being buried in the ground. Governments have a duty too: they should protect nature reserves, control the factories that pour smoke into the sky and punish those who cut forests illegally. Schools can teach children why the environment matters. None of this is difficult, but it needs everyone. If each of us does a little, the country keeps its beaches, its air and its farmland for the next generation.\n\nملاحظة على البناء: مقدمة عن فضل الطبيعة، ثم وسائل الحماية الفردية، ثم دور الحكومات والمدارس، ثم خاتمة.',
        f: 'essay: daily habits, planting trees, sorting waste, government role'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 9, id: 'eng-hw9', lesson: lesson });
})();
