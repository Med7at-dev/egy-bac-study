/* English (first foreign language) — Second Secondary, Term 1, Week 11
   Source: ministry sheet, week 11. PDF pages: 2 = الأداء الصفي (Unit Five: Media Manipulation, 10 MCQ),
   3 = الواجب المنزلي (translation: 2 into Arabic, 2 into English), 4 = التقييم الأسبوعي (Groups A, B, C: 5 MCQ each = 15).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: translation item 4.
   Format: packs/eng-hw11.js — one IIFE, last line MZK.register. No window globals. */
(function () {
  var CP11 = 'الأداء الصفي — الأسبوع الحادي عشر · PDF صفحة ٢';
  var HW11 = 'الواجب المنزلي — الأسبوع الحادي عشر · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الحادي عشر · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الحادي عشر · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الحادي عشر · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw11',
    t: 'أوراق الأسبوع الحادي عشر (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '11',
    pdf: '11',
    sub: 'الوحدة الخامسة: Media Manipulation — الأداء الصفي + الواجب المنزلي (ترجمة) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) Lies can ............................quickly through social media.',
        o: ['spread', 'cite', 'trigger', 'cite'],
        a: 0,
        k: 'app',
        src: CP11,
        w: '"Lies can spread quickly through social media" أي تنتشر الأكاذيب بسرعة عبر وسائل التواصل. و"spread" تعني ينتشر. وملاحظة على الورقة: الخيار "cite" مطبوع مرتين، في b وفي d، وكلاهما لا يصلح هنا لأن "cite" تعني يستشهد أو يذكر مصدرًا.',
        f: 'lies spread quickly',
        nx: ['', 'يستشهد بمصدر، ولا يصف انتشار الكذب', 'يُثير أو يُحدِث، ولا يعني الانتشار', 'مطبوع مكررًا مثل b، ولا يصلح هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) We haven\'t seen that movie, ………………..?',
        o: ['have we', 'haven\'t we', 'don\'t we', 'didn\'t we'],
        a: 0,
        k: 'app',
        src: CP11,
        w: 'الجملة منفية بـ"haven\'t seen"، والسؤال المذيّل يكون مثبتًا وبالفعل المساعد نفسه: "We haven\'t seen that movie, have we?" أي ألم نشاهد هذا الفيلم؟',
        f: 'negative statement → positive tag with the same auxiliary',
        nx: ['', 'المذيّل يجب أن يكون مثبتًا بعد جملة منفية', 'الفعل المساعد في الجملة هو have وليس do', 'الجملة في المضارع التام وليست في الماضي البسيط']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) Social media uses ............ to show posts.',
        o: ['drills', 'guidelines', 'algorithms', 'plates'],
        a: 2,
        k: 'app',
        src: CP11,
        w: '"Social media uses algorithms to show posts" أي تستخدم وسائل التواصل الخوارزميات لعرض المنشورات، وهي برامج ترتّب ما يظهر لك. و"drills" تدريبات، و"guidelines" إرشادات، و"plates" أطباق أو صفائح.',
        f: 'social media uses algorithms',
        nx: ['تدريبات، ولا تعرض المنشورات', 'إرشادات، وهي قواعد لا برامج عرض', '', 'أطباق أو صفائح، ولا معنى لها هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) The teacher held a ..........................about fake news.',
        o: ['debate', 'evacuation', 'disaster', 'forecast'],
        a: 0,
        k: 'app',
        src: CP11,
        w: '"The teacher held a debate about fake news" أي أقام المعلم مناظرة حول الأخبار المزيفة. و"held a debate" تعبير شائع. و"evacuation" إخلاء، و"disaster" كارثة، و"forecast" تنبؤ.',
        f: 'held a debate',
        nx: ['', 'إخلاء، ولا يُقام حول موضوع للنقاش', 'كارثة، ولا تعني المناقشة', 'تنبؤ، ولا يُقام حول الأخبار المزيفة']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) Media ............................is used to change people\'s opinions.',
        o: ['manipulation', 'forecast', 'humidity', 'kit'],
        a: 0,
        k: 'app',
        src: CP11,
        w: '"Media manipulation is used to change people\'s opinions" أي يُستخدم التلاعب الإعلامي لتغيير آراء الناس، وهو عنوان الوحدة الخامسة نفسها: "Media Manipulation". و"forecast" تنبؤ، و"humidity" رطوبة، و"kit" حقيبة عُدّة.',
        f: 'media manipulation changes opinions',
        nx: ['', 'تنبؤ، ولا يغيّر الآراء', 'رطوبة، ولا علاقة لها بالإعلام', 'حقيبة عُدّة، ولا معنى لها هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) Governments use ..........................to control harmful content.',
        o: ['triggers', 'perishable', 'supplies', 'regulation'],
        a: 3,
        k: 'app',
        src: CP11,
        w: '"Governments use regulation to control harmful content" أي تستخدم الحكومات اللوائح لضبط المحتوى الضار. و"regulation" تعني لائحة أو تنظيم. و"triggers" محفّزات، و"perishable" سريع التلف، و"supplies" إمدادات.',
        f: 'governments use regulation',
        nx: ['محفّزات، ولا تضبط المحتوى', 'سريع التلف، وهي صفة لا وسيلة ضبط', 'إمدادات، ولا علاقة لها بالمحتوى', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) The boy came late to class,……………………….?',
        o: ['wasn\'t he', 'didn\'t the boy', 'doesn\'t he', 'didn\'t he'],
        a: 3,
        k: 'app',
        src: CP11,
        w: 'الفعل "came" في الماضي البسيط، فالمذيّل يكون بـ"didn\'t" مع الضمير "he": "The boy came late to class, didn\'t he?"',
        f: 'past simple → didn\'t + pronoun',
        nx: ['الفعل came وليس was', 'المذيّل يستخدم ضميرًا لا اسمًا', 'الجملة في الماضي وليست في المضارع', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) He can hardly swim, .............................?',
        o: ['can\'t he', 'can he', 'won\'t he', 'couldn\'t he'],
        a: 1,
        k: 'app',
        src: CP11,
        w: '"hardly" كلمة نفي في المعنى، فتُعامل الجملة كمنفية ويكون المذيّل مثبتًا: "He can hardly swim, can he?" أي إنه بالكاد يستطيع السباحة، أليس كذلك؟',
        f: 'hardly makes the statement negative → positive tag',
        nx: ['المذيّل بعد hardly يكون مثبتًا', '', 'الفعل المساعد في الجملة هو can', 'الجملة في المضارع وليست في الماضي']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) Nobody in the family believes Carl has paid the heating bill,……………….?',
        o: ['do they', 'has he', 'doesn\'t he', 'did they'],
        a: 0,
        k: 'app',
        src: CP11,
        w: '"Nobody" نفي في المعنى، والمذيّل يعود على الفاعل بضمير الجمع "they" ويكون مثبتًا: "Nobody ... believes ..., do they?" والفعل الرئيسي في الجملة "believes" في المضارع البسيط، فالمذيّل بـ"do".',
        f: 'nobody → they, positive tag, present simple',
        nx: ['', 'المذيّل يعود على nobody بـthey لا على الفعل التابع', 'الجملة منفية في المعنى فالمذيّل مثبت', 'الفعل الرئيسي في المضارع لا في الماضي']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) One of the things I used to do was breaking ice floes in the stream, ………………?',
        o: ['didn\'t I', 'wasn\'t it', 'isn\'t it', 'wouldn\'t I'],
        a: 1,
        k: 'app',
        src: CP11,
        w: 'الفعل الرئيسي في الجملة هو "was"، والمذيّل يعود على "One of the things" بالمفرد الغائب "it": "One of the things ... was breaking ice floes ..., wasn\'t it?"',
        f: 'main verb was → wasn\'t it',
        nx: ['didn\'t I يعود على used to، وهي ليست الفعل الرئيسي هنا', '', 'الفعل was في الماضي وليس في المضارع', 'لا يوجد would في الجملة']
      },

      /* ===== الواجب المنزلي — صفحة ٣ (ترجمة) ===== */
      {
        q: 'Translate into Arabic:\n1) We should do our best to attract more and more tourists with the aim of increasing our national income.',
        kind: 'written',
        k: 'app',
        src: HW11,
        ans: 'الإجابة: ينبغي أن نبذل قصارى جهدنا لجذب المزيد والمزيد من السياح بهدف زيادة دخلنا القومي.\nالسبب: "do our best" = نبذل قصارى جهدنا، و"more and more tourists" = المزيد والمزيد من السياح، و"with the aim of increasing" = بهدف زيادة، و"our national income" = دخلنا القومي.',
        f: 'do our best / with the aim of / national income'
      },
      {
        q: 'Translate into Arabic:\n2) We should honour great writers and thinkers, especially those who have published distinguished works.',
        kind: 'written',
        k: 'app',
        src: HW11,
        ans: 'الإجابة: ينبغي أن نُكرم الكتاب والمفكرين العظماء، وخاصة الذين نشروا أعمالًا متميزة.\nالسبب: "honour" = يُكرم أو يُجِلّ، و"writers and thinkers" = الكتاب والمفكرين، و"especially those who" = وخاصة الذين، و"have published distinguished works" = نشروا أعمالًا بارزة أو متميزة.',
        f: 'honour / thinkers / distinguished works'
      },
      {
        q: 'Translate into English:\n3) ان البدء في مدرسة جديدة أمر صعب للغاية لأنك لا تملك أصدقاء هناك لمساعدتك. من السهل جدًا أن تشعر بالتوتر، لكن الأمور ستصبح أسهل.',
        kind: 'written',
        k: 'app',
        src: HW11,
        ans: 'الإجابة: Starting at a new school is very difficult because you have no friends there to help you. It is very easy to feel nervous, but things will get easier.\nالسبب: "البدء في مدرسة جديدة" تُترجم بـ"Starting at a new school" وفاعلها فعل مُصدر، و"صعب للغاية" = very difficult، و"لا تملك أصدقاء هناك لمساعدتك" = you have no friends there to help you، و"من السهل جدًا أن تشعر بالتوتر" = It is very easy to feel nervous، و"ستصبح أسهل" = will get easier.',
        f: 'starting at a new school / feel nervous / get easier'
      },
      {
        q: 'Translate into English:\n4) تمتلك مصر كل مقومات السياحة البيئية مثل المحميات الطبيعية والواحات الرائعة والشواطىء البعيدة عن المناطق المأهولة بالسكان.',
        kind: 'written',
        k: 'app',
        src: HW11,
        ans: 'الإجابة: Egypt has all the elements of eco-tourism, such as natural reserves, wonderful oases and beaches far from inhabited areas.\nالسبب: "تمتلك كل مقومات" = has all the elements of، و"السياحة البيئية" = eco-tourism، و"المحميات الطبيعية" = natural reserves، و"الواحات الرائعة" = wonderful oases، و"الشواطىء البعيدة عن المناطق المأهولة بالسكان" = beaches far from inhabited areas.',
        f: 'eco-tourism / natural reserves / inhabited areas'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (A) 1) The news is only ........................if it comes from experts.',
        o: ['perishable', 'misleading', 'reliable', 'sensational'],
        a: 2,
        k: 'app',
        src: GA,
        w: '"The news is only reliable if it comes from experts" أي الخبر موثوق فقط إذا جاء من خبراء. و"reliable" تعني موثوقًا. و"perishable" سريع التلف، و"misleading" مضلل، و"sensational" مثير أو مبالغ فيه.',
        f: 'reliable news from experts',
        nx: ['سريع التلف، وهي صفة للطعام لا للخبر', 'مضلل، وهو نقيض المعنى المقصود', '', 'مثير، ولا يعني الموثوقية']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (A) 2) The act of taking something away means …………… .',
        o: ['arrival', 'survival', 'refusal', 'removal'],
        a: 3,
        k: 'app',
        src: GA,
        w: '"The act of taking something away" هو الإزالة أو الإبعاد، أي "removal"، وهي الاسم من الفعل "remove" الذي يعني يُزيل. و"arrival" وصول، و"survival" بقاء، و"refusal" رفض.',
        f: 'taking away = removal',
        nx: ['وصول، وهو نقيض الإزالة', 'بقاء، ولا يعني الإزالة', 'رفض، ولا يعني الإزالة', '']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (A) 3) During the investigation, they refused to ……the information they mentioned before.',
        o: ['cite', 'follow', 'sting', 'pay'],
        a: 0,
        k: 'app',
        src: GA,
        w: '"they refused to cite the information they mentioned before" أي رفضوا أن يستشهدوا بالمعلومات التي ذكروها سابقًا. و"cite" تعني يستشهد أو يذكر مصدرًا، وهي من مفردات الوحدة. و"follow" يتبع، و"sting" يلسع، و"pay" يدفع.',
        f: 'cite information',
        nx: ['', 'يتبع، ولا يصلح مع ذكر المصدر', 'يلسع، ولا معنى له هنا', 'يدفع، ولا معنى له هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (A) 4) You hardly ate anything at the party, ...............................?',
        o: ['did you', 'didn\'t you', 'don\'t I', 'do you'],
        a: 0,
        k: 'app',
        src: GA,
        w: '"hardly" تجعل الجملة منفية في المعنى، فالمذيّل يكون مثبتًا وبالفعل "did" لأن "ate" في الماضي: "You hardly ate anything at the party, did you?"',
        f: 'hardly → positive tag, past simple',
        nx: ['', 'المذيّل بعد hardly يكون مثبتًا', 'المذيّل يعود على you لا على I', 'الفعل في الماضي فيكون did']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (A) 5) Yara\'s got a new laptop, ...............................?',
        o: ['didn\'t she', 'does she', 'hasn\'t she', 'isn\'t she'],
        a: 2,
        k: 'app',
        src: GA,
        w: '"Yara\'s got" هي صيغة مختصرة لـ"Yara has got"، والفعل المساعد هو "has"، فالمذيّل "hasn\'t she": "Yara\'s got a new laptop, hasn\'t she?"',
        f: "Yara's got = has got → hasn't she",
        nx: ['الفعل المساعد has وليس did', 'المذيّل يجب أن يكون منفيًا بعد جملة مثبتة', '', 'الفعل المساعد has وليس is']
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (B) 1) Some parents are very ………to ensure their children won\'t do something wrong.',
        o: ['district', 'strict', 'restriction', 'restricted'],
        a: 1,
        k: 'app',
        src: GB,
        w: '"Some parents are very strict to ensure their children won\'t do something wrong" أي بعض الآباء حازمون جدًا لضمان ألا يخطئ أطفالهم. و"strict" صفة تعني حازمًا. و"district" منطقة، و"restriction" قيد، و"restricted" مقيَّد.',
        f: 'parents are strict',
        nx: ['منطقة، وهي اسم لا صفة', '', 'قيد، وهي اسم لا صفة', 'مقيَّد، ولا تصف الآباء في هذا المعنى']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (B) 2) When you\'re obliged to do something, it\'s ………….to do it.',
        o: ['optional', 'forbidden', 'compulsory', 'unnecessary'],
        a: 2,
        k: 'app',
        src: GB,
        w: '"When you\'re obliged to do something, it\'s compulsory to do it" أي عندما تكون مُلزمًا بعمل شيء فهو إلزامي. و"compulsory" تعني إلزاميًا، وهي مقابل "obliged". و"optional" اختياري، و"forbidden" محرَّم، و"unnecessary" غير ضروري.',
        f: 'obliged = compulsory',
        nx: ['اختياري، وهو نقيض الإلزام', 'محرَّم، ولا يعني الإلزام', '', 'غير ضروري، وهو نقيض الإلزام']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (B) 3) I am not very good at painting, ................... ?',
        o: ['am I', 'am not I', 'are you', 'aren\'t I'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'الجملة منفية بـ"am not"، فالمذيّل يكون مثبتًا بنفس الفعل المساعد وبضمير المتكلم: "I am not very good at painting, am I?"',
        f: 'negative statement with am → positive tag am I',
        nx: ['', 'صيغة غير صحيحة، والمذيّل يكون مثبتًا', 'المذيّل يعود على I لا على you', 'المذيّل يجب أن يكون مثبتًا بعد جملة منفية']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (B) 4) We asked a/an ..........................about the issue.',
        o: ['expert', 'misprint', 'algorithm', 'deception'],
        a: 0,
        k: 'app',
        src: GB,
        w: '"We asked an expert about the issue" أي سألنا خبيرًا عن المسألة. و"expert" تعني خبيرًا، وهي تبدأ بحرف متحرك فتأخذ "an". و"misprint" خطأ مطبعي، و"algorithm" خوارزمية، و"deception" خداع.',
        f: 'asked an expert',
        nx: ['', 'خطأ مطبعي، ولا يُسأل عن مسألة', 'خوارزمية، ولا تُسأل', 'خداع، ولا يُسأل']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (B) 5) The new app uses .......................to recommend videos.',
        o: ['drills', 'perishable', 'algorithms', 'kits'],
        a: 2,
        k: 'app',
        src: GB,
        w: '"The new app uses algorithms to recommend videos" أي يستخدم التطبيق الجديد الخوارزميات لاقتراح الفيديوهات. و"algorithms" جمع "algorithm" أي خوارزمية. و"drills" تدريبات، و"perishable" سريع التلف، و"kits" حقائب عُدّة.',
        f: 'app uses algorithms',
        nx: ['تدريبات، ولا تقترح الفيديوهات', 'سريع التلف، وهي صفة لا وسيلة', '', 'حقائب عُدّة، ولا معنى لها هنا']
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (C) 1) People had a heated ........................about censorship.',
        o: ['debate', 'supplies', 'shift', 'intensity'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"People had a heated debate about censorship" أي دار بين الناس نقاش حاد حول الرقابة. و"a heated debate" تعبير ثابت معناه مناظرة محتدة. و"supplies" إمدادات، و"shift" تغيّر أو وردية، و"intensity" شدة.',
        f: 'a heated debate',
        nx: ['', 'إمدادات، ولا يدور حول موضوع', 'تغيّر أو وردية، ولا يدور حول موضوع', 'شدة، وهي اسم لا شيء يُدار']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (C) 2) I am not travelling with you tomorrow, ...............................?',
        o: ['am not I', 'are you', 'am I', 'aren\'t I'],
        a: 2,
        k: 'app',
        src: GC,
        w: 'الجملة منفية بـ"am not"، فالمذيّل يكون مثبتًا وبضمير المتكلم "I" مع الفعل "am": "I am not travelling with you tomorrow, am I?"',
        f: 'negative statement with am → am I',
        nx: ['صيغة غير صحيحة، والمذيّل مثبت', 'المذيّل يعود على I لا على you', '', 'المذيّل يجب أن يكون مثبتًا بعد جملة منفية']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (C) 3) He seldom sleeps after lunch, ................................. ?',
        o: ['does he', 'doesn\'t they', 'isn\'t he', 'is he'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"seldom" تجعل الجملة منفية في المعنى، فالمذيّل يكون مثبتًا وبالفعل "does" لأن "sleeps" في المضارع البسيط: "He seldom sleeps after lunch, does he?"',
        f: 'seldom → positive tag, present simple',
        nx: ['', 'المذيّل يعود على he لا على they', 'الفعل الرئيسي sleeps فيكون does', 'الجملة منفية في المعنى فالمذيّل مثبت بـdoes']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (C) 4) Always check ..........................before sharing a story.',
        o: ['sources', 'disasters', 'transparency', 'kit'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"Always check sources before sharing a story" أي تحقق من المصادر دائمًا قبل مشاركة خبر. و"sources" جمع "source" أي مصدر. و"disasters" كوارث، و"transparency" شفافية، و"kit" حقيبة عُدّة.',
        f: 'check sources',
        nx: ['', 'كوارث، ولا تُتحقق قبل النشر', 'شفافية، وهي صفة لا شيء يُتحقق منه', 'حقيبة عُدّة، ولا معنى لها هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c or d:\nGroup (C) 5) Advertisements try to affect our ............',
        o: ['emotions', 'plates', 'perishable', 'humidity'],
        a: 0,
        k: 'app',
        src: GC,
        w: '"Advertisements try to affect our emotions" أي تحاول الإعلانات التأثير في مشاعرنا. و"emotions" جمع "emotion" أي مشاعر. و"plates" أطباق، و"perishable" سريع التلف، و"humidity" رطوبة.',
        f: 'ads affect our emotions',
        nx: ['', 'أطباق، ولا تتأثر بالإعلانات', 'سريع التلف، وهي صفة لا اسم مشاعر', 'رطوبة، ولا علاقة لها بالإعلانات']
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 11, id: 'eng-hw11', lesson: lesson });
})();
