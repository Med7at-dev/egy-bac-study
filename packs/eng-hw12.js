/* English (first foreign language) — Second Secondary, Term 1, Week 12
   Source: ministry sheet, week 12. PDF pages: 2 = الأداء الصفي (Unit Five: Media Manipulation, 10 MCQ),
   3 = الواجب المنزلي (essay, about 180 words), 4 = التقييم الأسبوعي (Groups A, B, C: 5 rewrites each = 15).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: essay 1, rewrite with a bracketed word 15.
   Format: packs/eng-hw12.js — one IIFE, last line MZK.register. No window globals. */
(function () {
  var CP12 = 'الأداء الصفي — الأسبوع الثاني عشر · PDF صفحة ٢';
  var HW12 = 'الواجب المنزلي — الأسبوع الثاني عشر · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الثاني عشر · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الثاني عشر · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الثاني عشر · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw12',
    t: 'أوراق الأسبوع الثاني عشر (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '12',
    pdf: '12',
    sub: 'الوحدة الخامسة: Media Manipulation — الأداء الصفي + الواجب المنزلي (مقال) + التقييم الأسبوعي (إعادة صياغة) · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) Dangerous posts may need ....................from the internet.',
        o: ['shift', 'strike', 'removal', 'supplies'],
        a: 2,
        k: 'app',
        src: CP12,
        w: '"Dangerous posts may need removal from the internet" أي قد تحتاج المنشورات الخطرة إلى إزالة من الإنترنت. و"removal" الاسم من "remove" أي يُزيل. و"shift" تغيّر أو وردية، و"strike" إضراب أو ضربة، و"supplies" إمدادات.',
        f: 'posts need removal',
        nx: ['تغيّر أو وردية، ولا معنى لها هنا', 'إضراب أو ضربة، ولا معنى لها هنا', '', 'إمدادات، ولا معنى لها هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) The news channel follows strict ............',
        o: ['regulations', 'spreads', 'misprints', 'emotions'],
        a: 0,
        k: 'app',
        src: CP12,
        w: '"The news channel follows strict regulations" أي تتبع القناة الإخبارية لوائح صارمة. و"regulations" جمع "regulation" أي لائحة أو تنظيم. و"spreads" انتشار، و"misprints" أخطاء مطبعية، و"emotions" مشاعر.',
        f: 'follows strict regulations',
        nx: ['', 'انتشار، ولا تُتبع', 'أخطاء مطبعية، ولا تُتبع', 'مشاعر، ولا تُتبع']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) Honest reporting requires ........................and accuracy.',
        o: ['misprints', 'transparency', 'supplies', 'strikes'],
        a: 1,
        k: 'app',
        src: CP12,
        w: '"Honest reporting requires transparency and accuracy" أي يحتاج التقرير الصادق إلى شفافية ودقة. و"transparency" تعني شفافية، وهي من مفردات الوحدة. و"misprints" أخطاء مطبعية، و"supplies" إمدادات، و"strikes" إضرابات.',
        f: 'transparency and accuracy',
        nx: ['أخطاء مطبعية، وهي نقيض الصدق', '', 'إمدادات، ولا علاقة لها بالتقارير', 'إضرابات، ولا علاقة لها بالتقارير']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) We should warn our children ……………the bad effects of too much screen time.',
        o: ['in', 'out', 'about', 'with'],
        a: 2,
        k: 'app',
        src: CP12,
        w: 'الفعل "warn" يأخذ حرف الجر "about": "warn our children about the bad effects" أي نحذّر أطفالنا من الآثار السيئة. ويأتي أيضًا "warn somebody of something"، وأما "warn against" فتعني ينصح بالابتعاد عن شيء.',
        f: 'warn somebody about something',
        nx: ['حرف جر غير صحيح مع warn', 'حرف جر غير صحيح مع warn', '', 'حرف جر غير صحيح مع warn']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) To be an honest journalist, it\'s necessary to ……the facts before sharing the news.',
        o: ['disappear', 'discourage', 'verify', 'modify'],
        a: 2,
        k: 'app',
        src: CP12,
        w: '"it\'s necessary to verify the facts before sharing the news" أي من الضروري التحقق من الحقائق قبل نشر الخبر. و"verify" تعني يتحقق من. و"disappear" يختفي، و"discourage" يُثبّط، و"modify" يُعدّل.',
        f: 'verify the facts',
        nx: ['يختفي، ولا يصلح مع facts', 'يُثبّط، ولا يصلح مع facts', '', 'يُعدّل، وهو تغيير للحقائق لا تحقق منها']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) I am not pleased with the latest news, ...............................?',
        o: ['am not I', 'are you', 'am I', 'aren\'t I'],
        a: 2,
        k: 'app',
        src: CP12,
        w: 'الجملة منفية بـ"am not"، فالمذيّل يكون مثبتًا وبضمير المتكلم: "I am not pleased with the latest news, am I?"',
        f: 'negative statement with am → positive tag am I',
        nx: ['صيغة غير صحيحة، والمذيّل يكون مثبتًا', 'المذيّل يعود على I لا على you', '', 'المذيّل يجب أن يكون مثبتًا بعد جملة منفية']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) He seldom sleeps after lunch, ................................. ?',
        o: ['does he', 'doesn\'t they', 'isn\'t he', 'is he'],
        a: 0,
        k: 'app',
        src: CP12,
        w: '"seldom" تجعل الجملة منفية في المعنى، فالمذيّل يكون مثبتًا وبالفعل "does" لأن "sleeps" في المضارع البسيط: "He seldom sleeps after lunch, does he?" وملاحظة: هذا البند مطبوع كما هو في ورقة الأسبوع الحادي عشر (Group C البند ٣)، أي تكرار من الوزارة لا خطأ.',
        f: 'seldom → positive tag, present simple',
        nx: ['', 'المذيّل يعود على he لا على they', 'الفعل الرئيسي sleeps فيكون does', 'الجملة منفية في المعنى فالمذيّل مثبت بـdoes']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) If you won the match, you would play the final match......................?',
        o: ['did you', 'didn\'t you', 'would you', 'wouldn\'t you'],
        a: 3,
        k: 'app',
        src: CP12,
        w: 'الشرط الثاني يستخدم "would" في جواب الشرط، والجملة مثبتة فالمذيّل يكون منفيًا: "you would play the final match, wouldn\'t you?"',
        f: 'would + positive statement → wouldn\'t you',
        nx: ['الجملة في الشرط الثاني لا في الماضي البسيط', 'الجملة في الشرط الثاني لا في الماضي البسيط', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) It\'s just rained, .............................?',
        o: ['hasn\'t it', 'isn\'t it', 'has it', 'is it'],
        a: 0,
        k: 'app',
        src: CP12,
        w: '"It\'s just rained" هي "It has just rained" في المضارع التام، فالفعل المساعد "has" والمذيّل "hasn\'t it" لأن الجملة مثبتة: "It\'s just rained, hasn\'t it?"',
        f: "It's just rained = has rained → hasn't it",
        nx: ['', 'الفعل المساعد has وليس is', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', 'الفعل المساعد has وليس is']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) You\'d better stay in bed for two days, ...................................?',
        o: ['wouldn\'t you', 'hadn\'t you', 'would you', 'had you'],
        a: 1,
        k: 'app',
        src: CP12,
        w: '"You\'d better" هي "You had better"، والفعل المساعد فيها "had"، فالمذيّل "hadn\'t you": "You\'d better stay in bed for two days, hadn\'t you?"',
        f: "You'd better = had better → hadn't you",
        nx: ['you\'d هنا had وليس would', '', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', 'you\'d هنا had وليس would']
      },

      /* ===== الواجب المنزلي — صفحة ٣ (مقال) ===== */
      {
        q: 'Write an essay of about ONE HUNDRED AND EIGHTY (180) words on the following topic:\n"Why do you think Egypt plays an important role in the Arab world?"',
        kind: 'written',
        k: 'app',
        src: HW12,
        ans: 'مقال نموذجي (١٦٨ كلمة، والورقة تطلب نحو ١٨٠):\n\nEgypt has always been at the heart of the Arab world, and I think three things explain why. First, its position. Egypt sits between Africa and Asia, and the Suez Canal carries a large share of world trade, so what happens in Egypt is felt far beyond its borders. Second, its culture. Al-Azhar has taught students from every Arab country for more than a thousand years, and Egyptian films, songs and books have shaped the way Arabs speak and think for generations. Third, its diplomacy. The Arab League has its headquarters in Cairo, and Egypt has often helped Arab countries settle their differences and speak to the world with one voice. Egypt also sends teachers, doctors and engineers to work across the region, and their work builds strong ties between ordinary people. Finally, the Egyptian army has taken part in peacekeeping and has stood by Arab causes in hard times. For all these reasons, I believe Egypt will remain a leading Arab country for many years to come.\n\nملاحظة على البناء: مقدمة تحدد الموضوع، ثم أسباب مرتبة (الموقع، الثقافة، الدبلوماسية، الكوادر، الجيش) بروابط واضحة First / Second / Third / Finally، ثم خاتمة تعيد الفكرة نفسها.',
        f: 'position + culture + diplomacy, linked and concluded'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 1) Maher never shouts at his brother, does he? (always)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Maher always shouts at his brother, doesn\'t he?\nالسبب: "always" كلمة مثبتة، فتصبح الجملة مثبتة ويصبح المذيّل منفيًا: "doesn\'t he". والمذيّل يأخذ الفعل المساعد "does" لأن الفعل "shouts" في المضارع البسيط. والملاحظة التي يفرضها البند نفسه: "always" نقيض "never"، فالمعنى ينقلب، وهذا ما تطلبه الكلمة المطبوعة بين القوسين.',
        f: 'always → positive statement → negative tag'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 2) They are fixing the car, aren\'t they? (isn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: The car is being fixed, isn\'t it?\nالسبب: المذيّل المطلوب "isn\'t it?" يعود على مفرد غائب، فيجب أن يصبح فاعل الجملة "the car" في صيغة المبني للمجهول: "is being fixed". والمعنى لم يتغيّر: ما زال الحديث عن إصلاح السيارة، لكن السيارة صارت هي الفاعل.',
        f: 'they are fixing the car → the car is being fixed'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 3) Let\'s visit our friend in the hospital, shall we? (We suggest)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: We suggest visiting our friend in the hospital.\nالسبب: "Let\'s ... , shall we?" عرض أو اقتراح، ويُعاد صياغته بـ"We suggest + الفعل + ing" لأن "suggest" يأخذ المصدر بـing. ويمكن أيضًا: "We suggest that we (should) visit our friend in the hospital."',
        f: "Let's ... shall we? → We suggest + verb-ing"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 4) Hamza is a good English speaker, isn\'t he? (doesn\'t he?)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Hamza speaks English well, doesn\'t he?\nالسبب: المذيّل المطلوب "doesn\'t he?" يحتاج فعلًا في المضارع البسيط، فنحوّل "is a good English speaker" إلى "speaks English well"، والمعنى واحد.',
        f: 'is a good speaker → speaks well'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 5) We all were at school yesterday, weren\'t we? (Everyone…)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Everyone was at school yesterday, weren\'t they?\nالسبب: "Everyone" فاعل مفرد فيأخذ فعلًا مفردًا "was"، لكن المذيّل يعود عليه بضمير الجمع "they": "weren\'t they?" والمعنى لم يتغيّر.',
        f: 'everyone + singular verb, plural tag'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 1) Habiba never comes late to school, does she? (………., isn\'t she?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Habiba is always on time for school, isn\'t she?\nالسبب: المذيّل المطلوب "isn\'t she?" مذيّل منفي، ولا يأتي إلا بعد جملة مثبتة بها الفعل "is". وكلمة "never" نفي، فكانت تفرض مذيّلًا مثبتًا "does she?" كما في الجملة الأصلية. لذلك لا يمكن الإبقاء على "never" مع المذيّل المطبوع، فتُستبدل بـ"is always on time" أي إنها لا تتأخر أبدًا، وهذا نفس معنى الجملة الأصلية، فتصبح الجملة مثبتة ويصح بعدها "isn\'t she?".',
        f: 'never + does she? → always + is late + isn\'t she?'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 2) I am a kind person, aren\'t I? (………., am I?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: I am a kind person, am I not?\nالسبب: الجملة مثبتة، فالمذيّل يكون منفيًا، والصيغة الكاملة للمذيّل المنفي بعد "I am" هي "am I not?" وهي نفسها "aren\'t I?" في الكلام غير الرسمي. فالمذيّل المطبوع "am I" يكتمل بـ"not"، والمعنى لا يتغيّر.',
        f: "aren't I? → am I not?"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 3) The students have tidied the library, haven\'t they? (……., hasn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: The library has been tidied, hasn\'t it?\nالسبب: المذيّل المطلوب "hasn\'t it?" يعود على مفرد غائب، فيصبح "the library" هو الفاعل في المبني للمجهول: "has been tidied". والمعنى واحد: الطلاب رتّبوا المكتبة.',
        f: 'students have tidied the library → the library has been tidied'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 4) Rukia isn\'t a good painter, is she? (……., does she?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Rukia doesn\'t paint well, does she?\nالسبب: المذيّل المطلوب "does she?" يحتاج فعلًا في المضارع البسيط، فنحوّل "isn\'t a good painter" إلى "doesn\'t paint well". والجملة تبقى منفية فيكون المذيّل مثبتًا، والمعنى واحد.',
        f: "isn't a good painter → doesn't paint well"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 5) If I were you, I\'d help them, wouldn\'t I? (………., shouldn\'t you?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: You should help them, shouldn\'t you?\nالسبب: المذيّل المطلوب "shouldn\'t you?" يخاطب "you" لا "I"، فتصبح النصيحة موجهة إلى المخاطب مباشرة بـ"should": "You should help them, shouldn\'t you?" والمعنى هو النصيحة نفسها التي كان يعطيها المتكلم في "If I were you, I\'d help them".',
        f: "If I were you, I'd help → you should help, shouldn't you?"
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 1) They rarely make noise at the classroom, do they? (…………., aren\'t they?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: They are usually quiet in the classroom, aren\'t they?\nالسبب: المذيّل المطلوب "aren\'t they?" مذيّل منفي لا يأتي إلا بعد جملة مثبتة، وكلمة "rarely" نفي تفرض مذيّلًا مثبتًا "do they?" كما في الأصل. فلا يمكن الإبقاء على "rarely" مع المذيّل المطبوع، فنستبدلها بـ"are usually quiet" أي إنهم نادرًا ما يُحدثون ضجيجًا، وهذا نفس معنى الجملة الأصلية، فتصبح الجملة مثبتة ويصح بعدها "aren\'t they?".',
        f: 'rarely + do they? → positive statement + aren\'t they?'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 2) Selim did the English homework, didn\'t he? (………….., wasn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: The English homework was done by Selim, wasn\'t it?\nالسبب: المذيّل المطلوب "wasn\'t it?" يعود على مفرد غائب، فيصبح "the English homework" هو الفاعل في المبني للمجهول الماضي: "was done by Selim". والمعنى واحد.',
        f: 'Selim did the homework → the homework was done by Selim'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 3) They aren\'t bad boys, are they? (……….., aren\'t they?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: They are good boys, aren\'t they?\nالسبب: المذيّل المطلوب "aren\'t they?" منفي، فيحتاج جملة مثبتة. و"aren\'t bad" تعني أنهم طيبون، فنستبدلها بـ"are good" فتصبح الجملة مثبتة ويصح المذيّل، والمعنى محفوظ.',
        f: "aren't bad → are good"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 4) Parking here is banned, isn\'t it? (……………., must you?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: You mustn\'t park here, must you?\nالسبب: المذيّل المطلوب "must you?" مذيّل مثبت، فيحتاج جملة منفية بها "must" وفاعلها "you": "You mustn\'t park here". و"mustn\'t" تعني ممنوع، وهي نفس معنى "is banned".',
        f: 'is banned → you mustn\'t park'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 5) Hala has gone to the market, hasn\'t she? (…………., didn\'t she?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: Hala went to the market, didn\'t she?\nالسبب: المذيّل المطلوب "didn\'t she?" يحتاج الماضي البسيط، فنحوّل "has gone" إلى "went". والمعنى واحد: هي ذهبت إلى السوق.',
        f: 'has gone → went'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 12, id: 'eng-hw12', lesson: lesson });
})();
