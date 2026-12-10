/* English (first foreign language) — Second Secondary, Term 1, Week 6
   Source: ministry sheet, week 6. PDF pages: 2 = الأداء الصفي (Unit 3 Development Goals (SDG):
   2 "choose the TWO of the FIVE" + 8 MCQ), 3 = الواجب المنزلي ("Find the mistakes ... and correct them", 10 items),
   4 = التقييم الأسبوعي (Groups A, B, C: word list / word box, 5 gaps each = 15 items).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: two-of-five 2, error correction 10, fill-in-from-box 15. */
(function () {
  var CP6 = 'الأداء الصفي — الأسبوع السادس · PDF صفحة ٢';
  var HW6 = 'الواجب المنزلي — الأسبوع السادس · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع السادس · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع السادس · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع السادس · PDF صفحة ٤';

  var BOXA = 'Complete the text with words from the list:\nHaving – struggle – Before – adventure – inspire\n';
  var BOXB = 'Complete the following sentences using the words in the box:\nbuild – doing – prove – been – recommendation\n';
  var BOXC = 'Complete the following sentences using the words in the box:\nhardly – develop – until – target – to\n';

  var lesson = {
    id: 'eng-hw6',
    t: 'أوراق الأسبوع السادس (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '6',
    pdf: '6',
    sub: 'الوحدة الثالثة: Development Goals (SDG) — الأداء الصفي + الواجب المنزلي (تصحيح الأخطاء) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢: اختر إجابتين من خمس ===== */
      {
        q: 'A) Choose the TWO correct answers out of the FIVE options given:\n1) He faced some setbacks with his project. The synonyms of the word "setbacks" are…. .\na) obstacles   b) aims   c) goals   d) difficulties   e) organizations',
        kind: 'written',
        k: 'app',
        src: CP6,
        ans: 'الإجابتان الصحيحتان: a) obstacles و d) difficulties.\n"Setbacks" تعني العقبات أو النكسات التي تعطّل التقدم، كما في "He faced some setbacks with his project". ومرادفها "obstacles" أي عقبات و"difficulties" أي صعوبات.\nأما b) aims وc) goals فمعناها الأهداف، وe) organizations المنظمات، وكلها ليست مرادفات لـ"setbacks".',
        f: 'setbacks = obstacles, difficulties'
      },
      {
        q: 'A) Choose the TWO correct answers out of the FIVE options given:\n2) Ali used to assist Mona when she was in need. The antonyms of the verb "assist" are ….\na) obstruct   b) hinder   c) improve   d) pushy   e) emphasize',
        kind: 'written',
        k: 'app',
        src: CP6,
        ans: 'الإجابتان الصحيحتان: a) obstruct و b) hinder.\n"Assist" تعني يساعد، كما في "Ali used to assist Mona when she was in need". ونقيضها ما يعني الإعاقة أو المنع: "obstruct" يعرقل، و"hinder" يعوق.\nأما c) improve فيحسّن وهو قريب من المساعدة لا نقيضها، وd) pushy صفة تعني مُلحًّا، وe) emphasize يؤكد، وليستا أضدادًا للفعل.',
        f: 'antonyms of assist = obstruct, hinder'
      },

      /* ===== الأداء الصفي — صفحة ٢: اختر الإجابة الصحيحة ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) He was angry and left his home without a specific ................ .',
        o: ['examination', 'destination', 'introduction', 'automation'],
        a: 1,
        k: 'app',
        src: CP6,
        w: 'من يترك بيته دون مكان محدد يتركه دون "destination" أي وجهة. و"examination" امتحان، و"introduction" مقدمة، و"automation" أتمتة، ولا واحدة تعني المكان المقصود.',
        f: 'left without a specific destination',
        nx: ['امتحان، ولا معنى له هنا', '', 'مقدمة، ولا تعني الوجهة', 'أتمتة، ولا تعني الوجهة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) Many people sometimes go ............anything new as they don\'t like taking a risk.',
        o: ['by', 'for', 'with', 'against'],
        a: 3,
        k: 'app',
        src: CP6,
        w: 'التركيب "go against anything new" يعني يقفون ضد كل جديد، وهو ما يفسره "as they don\'t like taking a risk". و"go by" يعني يمر بجانب، و"go for" يختار، و"go with" يرافق أو يناسب.',
        f: 'go against anything new = oppose it',
        nx: ['يمر بجانب، ولا يعني الرفض', 'يختار، وهو نقيض المعنى', 'يرافق أو يناسب، ولا يعني الرفض', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) When she was a little kid, she ........ happy with my toys. I never chose them myself.',
        o: ['didn\'t', 'don\'t', 'doesn\'t', 'wasn\'t'],
        a: 3,
        k: 'app',
        src: CP6,
        w: 'الجملة في الماضي ("When she was a little kid") وتصف حالة لا فعلًا، فالمطلوب "wasn\'t happy". و"didn\'t" و"don\'t" و"doesn\'t" كلها نفي لفعل ولا تصلح قبل الصفة "happy". وملاحظة على الورقة: الجملة تنتقل من الغائبة "she" إلى المتكلم في "my toys" و"I never chose them myself"، وهو اضطراب في الطباعة لا يتأثر به الجواب.',
        f: 'past state: wasn\'t happy',
        nx: ['نفي فعل، ولا يصلح قبل happy', 'مضارع، والجملة في الماضي', 'مضارع، والجملة في الماضي', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) Nada was over the moon after .............her final exam.',
        o: ['passing', 'had passed', 'was passing', 'is passing'],
        a: 0,
        k: 'app',
        src: CP6,
        w: 'حرف الجر "after" يليه مصدر بـ-ing: "after passing her final exam". و"had passed" لا يأتي بعد حرف الجر بلا فاعل، و"was passing" و"is passing" فعلان كاملان لا يصلحان بعد "after" هنا.',
        f: 'after + -ing: after passing her exam',
        nx: ['', 'فعل كامل بعد حرف جر، ولا يصح', 'فعل كامل بعد حرف جر، ولا يصح', 'فعل كامل بعد حرف جر، ولا يصح']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) Coming first is my ............. this year.',
        o: ['tutoring', 'outfit', 'pitch', 'target'],
        a: 3,
        k: 'app',
        src: CP6,
        w: 'ما يسعى إليه الشخص ويأمل تحقيقه هو "target" أي هدف. و"tutoring" تدريس خصوصي، و"outfit" طقم ملابس، و"pitch" عرض بيعي، ولا واحدة تعني ما يطمح إليه.',
        f: 'coming first is my target',
        nx: ['تدريس خصوصي، ولا تعني الهدف', 'طقم ملابس، ولا تعني الهدف', 'عرض بيعي، ولا تعني الهدف', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) Owing to his uncle\'s help, he managed to get a job in this great ............. .',
        o: ['foundation', 'fame', 'mobilization', 'competition'],
        a: 0,
        k: 'app',
        src: CP6,
        w: 'الجهة التي يُعمل فيها هي "foundation" أي مؤسسة، وهو ما يناسب "get a job in this great foundation". و"fame" الشهرة، و"mobilization" التعبئة، و"competition" المنافسة، ولا واحدة جهة عمل.',
        f: 'get a job in a great foundation',
        nx: ['', 'الشهرة، ولا يعمل فيها أحد', 'التعبئة، وليست جهة عمل', 'المنافسة، وليست جهة عمل']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) Do you think it was easy for his company to ...........the Egyptian market after two years only?',
        o: ['evacuate', 'neglect', 'dominate', 'avoid'],
        a: 2,
        k: 'app',
        src: CP6,
        w: 'سيطرة الشركة على السوق في سنتين هي "dominate the Egyptian market". و"evacuate" يُخلي، و"neglect" يُهمل، و"avoid" يتجنب، ولا واحدة تعني السيطرة.',
        f: 'dominate the market',
        nx: ['يُخلي، ولا يعني السيطرة', 'يُهمل، وهو نقيض السيطرة', '', 'يتجنب، وهو نقيض السيطرة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) It was only when Eman ..........to her brother that she found out that he would buy a new flat.',
        o: ['had talked', 'talked', 'was talked', 'was talking'],
        a: 1,
        k: 'app',
        src: CP6,
        w: 'التركيب "It was only when ... that ..." يجعل الفعلين في الماضي البسيط في تسلسل واحد: "It was only when Eman talked to her brother that she found out". و"had talked" لا تُستخدم هنا لأن الحدثين يُعرضان متتابعين لا أحدهما مكتمل قبل الآخر، و"was talked" مبني للمجهول، و"was talking" ماضٍ مستمر لا يناسب التركيب.',
        f: 'It was only when ... talked ... that she found out',
        nx: ['الماضي التام لا يناسب تسلسل الحدثين هنا', '', 'مبني للمجهول، وإيمان هي التي تحدثت', 'ماضٍ مستمر، ولا يناسب التركيب']
      },

      /* ===== الواجب المنزلي — صفحة ٣: صحّح الخطأ ===== */
      {
        q: 'Find the mistake in the following sentence and correct it:\n1- The place that someone or something is going to is called a motivation.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: motivation.\nالتصحيح: The place that someone or something is going to is called a destination.\nالسبب: التعريف المطبوع هو تعريف "destination" أي الوجهة، أما "motivation" فمعناها الدافع، ولا يوصف بها المكان الذي نتجه إليه.',
        f: 'motivation → destination'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n2- After I have my breakfast, I drank a cup of tea.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: have.\nالتصحيح: After I had had my breakfast, I drank a cup of tea.\nالسبب: الحدثان في الماضي، والإفطار سبق شرب الشاي، فيُصاغ الأسبق بالماضي التام "had had".',
        f: 'have → had had (past perfect for the earlier action)'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n3- To do their jobs properly, firemen often leave some risks.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: leave.\nالتصحيح: To do their jobs properly, firemen often take some risks.\nالسبب: التركيب الصحيح هو "take risks" أي يخاطرون، ولا يُستخدم "leave" بهذا المعنى.',
        f: 'leave → take (take risks)'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n4- Hardly had they played football then they drank some juice.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: then.\nالتصحيح: Hardly had they played football when they drank some juice.\nالسبب: "Hardly" في بداية الجملة تُتبع بـ"when" في الجزء الثاني، لا بـ"then".',
        f: 'Hardly ... then → Hardly ... when'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n5- A member of your family who lived a long time ago is a descendant.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: descendant.\nالتصحيح: A member of your family who lived a long time ago is an ancestor.\nالسبب: "ancestor" هو الجد أو السلف الذي عاش قديمًا، أما "descendant" فهو السليل الذي يأتي بعد غيره.',
        f: 'descendant → ancestor'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n6- No sooner he had opened the door of the flat than he saw his father.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: ترتيب الكلمات بعد "No sooner".\nالتصحيح: No sooner had he opened the door of the flat than he saw his father.\nالسبب: "No sooner" في بداية الجملة تُقلب الفعل المساعد والفاعل، فيأتي "had" قبل "he".',
        f: 'No sooner he had → No sooner had he'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n7- The novel didn\'t publish till the author had died.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: didn\'t publish.\nالتصحيح: The novel wasn\'t published till the author had died.\nالسبب: الرواية لا تنشر غيرها، فالمطلوب المبني للمجهول في الماضي: "wasn\'t published".',
        f: 'didn\'t publish → wasn\'t published'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n8- Having arrested, the thief was taken to hospital.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: Having arrested.\nالتصحيح: Having been arrested, the thief was taken to hospital.\nالسبب: اللص هو من أُلقي القبض عليه لا من قبض على غيره، فالمطلوب المبني للمجهول "having been arrested".',
        f: 'Having arrested → Having been arrested'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n9- Huda had thought for a long time before accepted the job offer.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: accepted.\nالتصحيح: Huda had thought for a long time before accepting the job offer.\nالسبب: حرف الجر "before" يليه مصدر بـ-ing، لا فعل في الماضي.',
        f: 'before accepted → before accepting'
      },
      {
        q: 'Find the mistake in the following sentence and correct it:\n10- Our school built in 2002 after we had moved to this neighborhood.',
        kind: 'written',
        k: 'app',
        src: HW6,
        ans: 'الخطأ: built.\nالتصحيح: Our school was built in 2002 after we had moved to this neighborhood.\nالسبب: المدرسة لا تبني غيرها، فالمطلوب المبني للمجهول في الماضي: "was built".',
        f: 'built → was built (passive)'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: BOXA + '1- To provide their children with a good standard of living, parents usually………. in their lives.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: struggle.\n"parents usually struggle in their lives" أي يكافحون في حياتهم لتوفير مستوى معيشة جيد لأبنائهم، وهو ما يفسره "To provide their children with a good standard of living".',
        f: 'parents struggle to provide a good standard of living'
      },
      {
        q: BOXA + '2- Nader likes watching …………movies.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: adventure.\n"adventure movies" أي أفلام المغامرات، وهي النوع الذي يُشاهد ويُحب. والكلمات الباقية في القائمة لا تصف نوعًا من الأفلام.',
        f: 'adventure movies'
      },
      {
        q: BOXA + '3- Good teachers often …………. their students to do better in exams.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: inspire.\n"inspire their students to do better" أي يلهمون طلابهم لبذل أفضل ما لديهم، والتركيب "inspire someone to do" هو الصيغة الصحيحة.',
        f: 'inspire students to do better'
      },
      {
        q: BOXA + '4- ……………. building the factory, they had designed it.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Before.\n"Before building the factory, they had designed it" أي صمموه قبل بنائه، وهو الترتيب المنطقي الذي يؤكده الماضي التام "had designed".',
        f: 'Before building the factory, they had designed it'
      },
      {
        q: BOXA + '5- ……………...been cleaned, the floor looked spotless.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Having.\n"Having been cleaned, the floor looked spotless" أي بعد أن نُظّف، بدا الأرضية نظيفًا تمامًا، والتركيب "having been + التصريف الثالث" يدل على حدث سبق الحدث الرئيسي.',
        f: 'Having been cleaned, the floor looked spotless'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: BOXB + '1- They managed to buy their beautiful new house thanks to their uncle\'s valuable….',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: recommendation.\n"their uncle\'s valuable recommendation" أي توصية عمهم القيّمة، وهي السبب في تمكنهم من شراء البيت. والتركيب "thanks to" يحتاج اسمًا لا فعلًا.',
        f: 'thanks to their uncle\'s recommendation'
      },
      {
        q: BOXB + '2- Due to losing the gold medal, they decided to ………. a new team of young players.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: build.\n"build a new team" أي يبنون فريقًا جديدًا من اللاعبين الشباب، وهو ما يفسره "Due to losing the gold medal".',
        f: 'build a new team'
      },
      {
        q: BOXB + '3- It wasn\'t easy for the convict to …………. his innocence.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: prove.\n"to prove his innocence" أي يثبت براءته، وهو ما يفسره وصفه بالمدان "the convict" وصعوبة المهمة "wasn\'t easy".',
        f: 'prove his innocence'
      },
      {
        q: BOXB + '4- The technician didn\'t fix the machine until the spare parts he asked for had …...bought.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: been.\n"until the spare parts he asked for had been bought" أي حتى تم شراء قطع الغيار التي طلبها، والتركيب "had been + التصريف الثالث" مبني للمجهول في الماضي التام.',
        f: 'had been bought (past perfect passive)'
      },
      {
        q: BOXB + '5- After …………… the exam, the students handed it to the teacher.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: doing.\n"After doing the exam, the students handed it to the teacher" أي بعد أداء الامتحان، وحرف الجر "after" يليه مصدر بـ-ing.',
        f: 'after doing the exam'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: BOXC + '1- You should ………. some resilience if you want to find a solution to this problem.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: develop.\n"develop some resilience" أي تنمّي قدرًا من الصمود، وهو ما يطلبه الموقف "if you want to find a solution to this problem".',
        f: 'develop resilience'
      },
      {
        q: BOXC + '2- Something that you are trying to achieve such as a total, an amount or a time is a/an………',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: target.\nالتعريف المطبوع "Something that you are trying to achieve such as a total, an amount or a time" هو تعريف "target" أي الهدف المحدد رقمًا أو وقتًا.',
        f: 'target = something you try to achieve'
      },
      {
        q: BOXC + '3- It\'s celebrities\' duty to contribute …………. the development of their communities.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: to.\nالفعل "contribute" يأخذ حرف الجر "to": "contribute to the development of their communities" أي يساهمون في تنمية مجتمعاتهم.',
        f: 'contribute to'
      },
      {
        q: BOXC + '4- They had …………. begun the meeting when they discussed some urgent issues.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: hardly.\n"had hardly begun ... when" أي لم يكونوا قد بدأوا إلا قليلًا حتى ناقشوا أمورًا عاجلة، والتركيب "hardly ... when" هو الصيغة الصحيحة.',
        f: 'had hardly begun ... when'
      },
      {
        q: BOXC + '5- It wasn\'t ……………my mother had cooked lunch that I set the table.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: until.\nالتركيب "It wasn\'t until ... that ..." أي لم أفعل شيئًا حتى حدث كذا: "It wasn\'t until my mother had cooked lunch that I set the table".',
        f: 'It wasn\'t until ... that ...'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 6, id: 'eng-hw6', lesson: lesson });
})();
