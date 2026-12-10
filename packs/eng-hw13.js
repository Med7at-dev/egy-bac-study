/* English (first foreign language) — Second Secondary, Term 1, Week 13 (last week of the term)
   Source: ministry sheet, week 13. PDF pages: 2 = الأداء الصفي (Unit Five: Media Manipulation, 10 MCQ),
   3 = الواجب المنزلي (essay, about 180 words), 4 = التقييم الأسبوعي (Groups A, B, C: 5 rewrites each = 15).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: essay 1, rewrite with a bracketed word 15.
   Note: page 2 reprints items already used in weeks 11 and 12, and page 4 reprints week 12's Groups A/B/C word for word.
   Format: packs/eng-hw13.js — one IIFE, last line MZK.register. No window globals. */
(function () {
  var CP13 = 'الأداء الصفي — الأسبوع الثالث عشر · PDF صفحة ٢';
  var HW13 = 'الواجب المنزلي — الأسبوع الثالث عشر · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الثالث عشر · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الثالث عشر · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الثالث عشر · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw13',
    t: 'أوراق الأسبوع الثالث عشر (صفي + منزلي + أسبوعي) — بنود مكررة من الأسبوع ١٢',
    ch: 0,
    pg: '13',
    pdf: '13',
    sub: 'الوحدة الخامسة: Media Manipulation — الأداء الصفي + الواجب المنزلي (مقال) + التقييم الأسبوعي (إعادة صياغة) · PDF صفحات ٢ و٣ و٤ · ٦ بنود من ص٢ و١٥ بندًا من ص٤ مكررة من ورقة الأسبوع ١٢',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) The act of taking something away means …………… .',
        o: ['arrival', 'survival', 'refusal', 'removal'],
        a: 3,
        k: 'app',
        src: CP13,
        w: '"The act of taking something away" هو الإزالة أو الإبعاد، أي "removal"، وهي الاسم من الفعل "remove" أي يُزيل. و"arrival" وصول، و"survival" بقاء، و"refusal" رفض. وملاحظة: البند مطبوع كما هو في ورقة الأسبوع الحادي عشر (Group A البند ٢).',
        f: 'taking away = removal',
        nx: ['وصول، وهو نقيض الإزالة', 'بقاء، ولا يعني الإزالة', 'رفض، ولا يعني الإزالة', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) Some parents are very ………to ensure their children won\'t do something wrong.',
        o: ['district', 'strict', 'restriction', 'restricted'],
        a: 1,
        k: 'app',
        src: CP13,
        w: '"Some parents are very strict to ensure their children won\'t do something wrong" أي بعض الآباء حازمون جدًا لضمان ألا يخطئ أطفالهم. و"strict" صفة تعني حازمًا. و"district" منطقة، و"restriction" قيد، و"restricted" مقيَّد.',
        f: 'parents are strict',
        nx: ['منطقة، وهي اسم لا صفة', '', 'قيد، وهي اسم لا صفة', 'مقيَّد، ولا تصف الآباء في هذا المعنى']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) During the investigation, they refused to ……the information they mentioned before.',
        o: ['cite', 'follow', 'sting', 'pay'],
        a: 0,
        k: 'app',
        src: CP13,
        w: '"they refused to cite the information they mentioned before" أي رفضوا أن يستشهدوا بالمعلومات التي ذكروها سابقًا. و"cite" تعني يستشهد أو يذكر مصدرًا. و"follow" يتبع، و"sting" يلسع، و"pay" يدفع.',
        f: 'cite information',
        nx: ['', 'يتبع، ولا يصلح مع ذكر المصدر', 'يلسع، ولا معنى له هنا', 'يدفع، ولا معنى له هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) We should warn our children ……………the bad effects of too much screen time.',
        o: ['in', 'out', 'about', 'with'],
        a: 2,
        k: 'app',
        src: CP13,
        w: 'الفعل "warn" يأخذ حرف الجر "about": "warn our children about the bad effects" أي نحذّر أطفالنا من الآثار السيئة. وأما "warn against" فتعني ينصح بالابتعاد عن شيء.',
        f: 'warn somebody about something',
        nx: ['حرف جر غير صحيح مع warn', 'حرف جر غير صحيح مع warn', '', 'حرف جر غير صحيح مع warn']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) To be an honest journalist, it\'s necessary to ……the facts before sharing the news.',
        o: ['disappear', 'discourage', 'verify', 'modify'],
        a: 2,
        k: 'app',
        src: CP13,
        w: '"it\'s necessary to verify the facts before sharing the news" أي من الضروري التحقق من الحقائق قبل نشر الخبر. و"verify" تعني يتحقق من. و"disappear" يختفي، و"discourage" يُثبّط، و"modify" يُعدّل.',
        f: 'verify the facts',
        nx: ['يختفي، ولا يصلح مع facts', 'يُثبّط، ولا يصلح مع facts', '', 'يُعدّل، وهو تغيير للحقائق لا تحقق منها']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) I am not travelling with you tomorrow, ...............................?',
        o: ['am not I', 'are you', 'am I', 'aren\'t I'],
        a: 2,
        k: 'app',
        src: CP13,
        w: 'الجملة منفية بـ"am not"، فالمذيّل يكون مثبتًا وبضمير المتكلم: "I am not travelling with you tomorrow, am I?"',
        f: 'negative statement with am → positive tag am I',
        nx: ['صيغة غير صحيحة، والمذيّل يكون مثبتًا', 'المذيّل يعود على I لا على you', '', 'المذيّل يجب أن يكون مثبتًا بعد جملة منفية']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) He seldom sleeps after lunch, ................................. ?',
        o: ['does he', 'doesn\'t they', 'isn\'t he', 'is he'],
        a: 0,
        k: 'app',
        src: CP13,
        w: '"seldom" تجعل الجملة منفية في المعنى، فالمذيّل يكون مثبتًا وبالفعل "does" لأن "sleeps" في المضارع البسيط: "He seldom sleeps after lunch, does he?"',
        f: 'seldom → positive tag, present simple',
        nx: ['', 'المذيّل يعود على he لا على they', 'الفعل الرئيسي sleeps فيكون does', 'الجملة منفية في المعنى فالمذيّل مثبت بـdoes']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) If you won the match, you would play the final match......................?',
        o: ['did you', 'didn\'t you', 'would you', 'wouldn\'t you'],
        a: 3,
        k: 'app',
        src: CP13,
        w: 'الشرط الثاني يستخدم "would" في جواب الشرط، والجملة مثبتة فالمذيّل يكون منفيًا: "you would play the final match, wouldn\'t you?"',
        f: 'would + positive statement → wouldn\'t you',
        nx: ['الجملة في الشرط الثاني لا في الماضي البسيط', 'الجملة في الشرط الثاني لا في الماضي البسيط', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) It\'s just rained, .............................?',
        o: ['hasn\'t it', 'isn\'t it', 'has it', 'is it'],
        a: 0,
        k: 'app',
        src: CP13,
        w: '"It\'s just rained" هي "It has just rained" في المضارع التام، فالفعل المساعد "has" والمذيّل "hasn\'t it" لأن الجملة مثبتة: "It\'s just rained, hasn\'t it?"',
        f: "It's just rained = has rained → hasn't it",
        nx: ['', 'الفعل المساعد has وليس is', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', 'الفعل المساعد has وليس is']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) You\'d better stay in bed for two days, ...................................?',
        o: ['wouldn\'t you', 'hadn\'t you', 'would you', 'had you'],
        a: 1,
        k: 'app',
        src: CP13,
        w: '"You\'d better" هي "You had better"، والفعل المساعد فيها "had"، فالمذيّل "hadn\'t you": "You\'d better stay in bed for two days, hadn\'t you?"',
        f: "You'd better = had better → hadn't you",
        nx: ['you\'d هنا had وليس would', '', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', 'you\'d هنا had وليس would']
      },

      /* ===== الواجب المنزلي — صفحة ٣ (مقال) ===== */
      {
        q: 'write an essay of about one hundred and eighty (180) words on the following topic:\nWhere would you go if you had a free invitation to spend a week anywhere?',
        kind: 'written',
        k: 'app',
        src: HW13,
        ans: 'مقال نموذجي (١٧١ كلمة، والورقة تطلب نحو ١٨٠):\n\nIf I had a free invitation to spend a week anywhere, I would choose Japan. I have wanted to see it since I watched a film about its old temples and its fast trains in the same hour. If I flew there, I would start in Kyoto, where wooden temples stand beside quiet gardens, and I would walk the streets early in the morning before the visitors arrive. Then I would take the bullet train to Tokyo, because I want to see how a city of millions still runs on time. I would eat what local people eat: noodles from a small shop, fresh fish at a market, and sweets whose names I cannot pronounce. One day I would spend in the countryside near Mount Fuji, walking and taking photographs. A week would not be enough, but it would teach me something no book can: how a nation keeps its old traditions while it builds the future. If I had that invitation, I would not waste a single hour of it.\n\nملاحظة على البناء: الموضوع شرطي من النوع الثاني، فالمقال يستخدم "would + المصدر" في كل الأفكار (would choose / would start / would take)، ثم خاتمة تعيد الجملة الشرطية نفسها.',
        f: 'second conditional throughout, reasons linked, closing paragraph'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 1) Maher never shouts at his brother, does he? (always)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: Maher always shouts at his brother, doesn\'t he?\nالسبب: "always" كلمة مثبتة، فتصبح الجملة مثبتة ويصبح المذيّل منفيًا: "doesn\'t he"، والمذيّل يأخذ "does" لأن الفعل "shouts" في المضارع البسيط. وملاحظة: "always" نقيض "never"، فالمعنى ينقلب، وهذا ما تطلبه الكلمة المطبوعة بين القوسين. وبنود هذه المجموعة مطبوعة كما هي في ورقة الأسبوع الثاني عشر.',
        f: 'always → positive statement → negative tag'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (A) 2) They are fixing the car, aren\'t they? (isn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: The car is being fixed, isn\'t it?\nالسبب: المذيّل المطلوب "isn\'t it?" يعود على مفرد غائب، فيجب أن يصبح فاعل الجملة "the car" في صيغة المبني للمجهول: "is being fixed". والمعنى لم يتغيّر: ما زال الحديث عن إصلاح السيارة.',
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
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 1) Habiba never comes late to school, does she? (isn\'t she?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Habiba is always on time for school, isn\'t she?\nالسبب: المذيّل المطلوب "isn\'t she?" مذيّل منفي، ولا يأتي إلا بعد جملة مثبتة بها الفعل "is". وكلمة "never" نفي، فكانت تفرض مذيّلًا مثبتًا "does she?" كما في الجملة الأصلية. لذلك لا يمكن الإبقاء على "never" مع المذيّل المطبوع، فتُستبدل بـ"is always on time" أي إنها لا تتأخر أبدًا، وهذا نفس معنى الجملة الأصلية، فتصبح الجملة مثبتة ويصح بعدها "isn\'t she?".',
        f: 'never + does she? → always + is late + isn\'t she?'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 2) I am a kind person, aren\'t I? (am I?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: I am a kind person, am I not?\nالسبب: الجملة مثبتة، فالمذيّل يكون منفيًا، والصيغة الكاملة للمذيّل المنفي بعد "I am" هي "am I not?" وهي نفسها "aren\'t I?" في الكلام غير الرسمي. فالمذيّل المطبوع "am I" يكتمل بـ"not"، والمعنى لا يتغيّر.',
        f: "aren't I? → am I not?"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 3) The students have tidied the library, haven\'t they? (hasn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: The library has been tidied, hasn\'t it?\nالسبب: المذيّل المطلوب "hasn\'t it?" يعود على مفرد غائب، فيصبح "the library" هو الفاعل في المبني للمجهول: "has been tidied". والمعنى واحد: الطلاب رتّبوا المكتبة.',
        f: 'students have tidied the library → the library has been tidied'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 4) Rukia isn\'t a good painter, is she? (does she?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: Rukia doesn\'t paint well, does she?\nالسبب: المذيّل المطلوب "does she?" يحتاج فعلًا في المضارع البسيط، فنحوّل "isn\'t a good painter" إلى "doesn\'t paint well". والجملة تبقى منفية فيكون المذيّل مثبتًا، والمعنى واحد.',
        f: "isn't a good painter → doesn't paint well"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (B) 5) If I were you, I\'d help them, wouldn\'t I? (shouldn\'t you?)',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: You should help them, shouldn\'t you?\nالسبب: المذيّل المطلوب "shouldn\'t you?" يخاطب "you" لا "I"، فتصبح النصيحة موجهة إلى المخاطب مباشرة بـ"should": "You should help them, shouldn\'t you?" والمعنى هو النصيحة نفسها التي كان يعطيها المتكلم في "If I were you, I\'d help them".',
        f: "If I were you, I'd help → you should help, shouldn't you?"
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 1) They rarely make noise at the classroom, do they? (aren\'t they?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: They are usually quiet in the classroom, aren\'t they?\nالسبب: المذيّل المطلوب "aren\'t they?" مذيّل منفي لا يأتي إلا بعد جملة مثبتة، وكلمة "rarely" نفي تفرض مذيّلًا مثبتًا "do they?" كما في الأصل. فلا يمكن الإبقاء على "rarely" مع المذيّل المطبوع، فنستبدلها بـ"are usually quiet" أي إنهم نادرًا ما يُحدثون ضجيجًا، وهذا نفس معنى الجملة الأصلية، فتصبح الجملة مثبتة ويصح بعدها "aren\'t they?". وبنود هذه المجموعة مطبوعة كما هي في ورقة الأسبوع الثاني عشر.',
        f: 'rarely + do they? → positive statement + aren\'t they?'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 2) Selim did the English homework, didn\'t he? (wasn\'t it?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: The English homework was done by Selim, wasn\'t it?\nالسبب: المذيّل المطلوب "wasn\'t it?" يعود على مفرد غائب، فيصبح "the English homework" هو الفاعل في المبني للمجهول الماضي: "was done by Selim". والمعنى واحد.',
        f: 'Selim did the homework → the homework was done by Selim'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 3) They aren\'t bad boys, are they? (aren\'t they?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: They are good boys, aren\'t they?\nالسبب: المذيّل المطلوب "aren\'t they?" منفي، فيحتاج جملة مثبتة. و"aren\'t bad" تعني أنهم طيبون، فنستبدلها بـ"are good" فتصبح الجملة مثبتة ويصح المذيّل، والمعنى محفوظ.',
        f: "aren't bad → are good"
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 4) Parking here is banned, isn\'t it? (must you?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: You mustn\'t park here, must you?\nالسبب: المذيّل المطلوب "must you?" مذيّل مثبت، فيحتاج جملة منفية بها "must" وفاعلها "you": "You mustn\'t park here". و"mustn\'t" تعني ممنوع، وهي نفس معنى "is banned".',
        f: 'is banned → you mustn\'t park'
      },
      {
        q: 'Rewrite the following sentences using the word(s) in brackets to give the same meaning:\nGroup (C) 5) Hala has gone to the market, hasn\'t she? (didn\'t she?)',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: Hala went to the market, didn\'t she?\nالسبب: المذيّل المطلوب "didn\'t she?" يحتاج الماضي البسيط، فنحوّل "has gone" إلى "went". والمعنى واحد: هي ذهبت إلى السوق.',
        f: 'has gone → went'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 13, id: 'eng-hw13', lesson: lesson });
})();
