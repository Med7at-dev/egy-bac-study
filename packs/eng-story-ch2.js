/* eng-story-ch2 — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   القصة: Chapter 2 — Professor Challenger's Secret.
   المحتوى من عمل التطبيق، بصياغة أصلية، مبني على أحداث الفصل كما وردت في كتاب القصة (Story-En-EB-L1).
   مفيش نقل لنصوص القصة ولا لأسئلتها، ومفيش أرقام صفحات أو اسم كتاب في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: الفصل ٢ (المقابلة والمشاجرة واعتذار Malone وقبول Challenger،
   دفتر Maple White والصورة التالفة وقطعة الجناح، نظرية الهضبة المعزولة، والسر عن الموقع)،
   وChapter Summative وJRE في آخر الفصل كأهداف تدريب. */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 1,
  id: 'eng-story-ch2',
  lesson: {
    id: 'eng-story-ch2',
    t: 'القصة — Chapter 2: Professor Challenger’s Secret',
    ch: 2,
    sub: 'القصة — الفصل الثاني: المقابلة والمشاجرة وأدلة Challenger',
    sharh: [
      {
        h: 'إيه اللي بيحصل في الفصل',
        body: 'Challenger بيبدأ يسأل Malone عن المقال العلمي اللي Malone ادّعى إنه يعرفه، والأسئلة بتصعب لحد ما Malone يعترف إنه صحفي.\nChallenger بيثور ويطرده، ويحصل بينهم اشتباك لحد الشارع. الشرطة بتيجي، وMalone بيقرر إنه ما يقدمش شكوى، لأنه هو اللي دخل البيت باسم مش اسمه وخدع صاحبه.\nوالموقف ده بالظبط هو اللي بيغيّر رأي Challenger فيه: الراجل اللي كان ممكن ينتقم، اعترف بغلطه. فبيرجعه جوه تاني، وبيبدأ يوريه الدليل.',
      },
      {
        h: 'الأدلة: كل واحدة لوحدها ضعيفة',
        body: 'Challenger بيعرض تلات حاجات: دفتر رسم لـ Maple White، وصورة تالفة، وقطعة من جناح.\nكل واحدة لوحدها ممكن حد يشكك فيها: رسم ممكن يكون خيال، وصورة تالفة ممكن تكون مغشوشة، وقطعة جناح ممكن تكون لطير عادي.\nلكن التلاتة مع بعض بيروّحوا لنفس النتيجة: فيه حيوان ضخم مجنّح اتصوّر في مكان معين. ده اسمه تجميع الأدلة، وهو أهم مهارة في الفصل.',
      },
      {
        h: 'النظرية والسر',
        body: 'نظرية Challenger إن حيوانات ما قبل التاريخ عاشت على هضبة معزولة، والعزلة هي اللي حمتها من الانقراض.\nوهو بيرفض يقول المكان بالظبط، وده قرار بيتناقش: السر بيحمي الموقع من النهب والزحام، وفي نفس الوقت بيمنع العلم إنه يتحقق من الادعاء.\nوالفصل بيخلي القارئ يوازن بين الاتنين، وده سؤال JRE متكرر.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'التدريب بيغطي أحداث الفصل الثاني والأدلة وشخصية Challenger.',
      tasks: [
        'اقرأ الفصل مرة كاملة، وبعدها ارجع للأدلة الثلاثة واحد واحد.',
        'في سؤال الأدلة: اسأل كل دليل لوحده: يقنع مين؟ وليه مش كافي؟',
        'في أسئلة الشخصية: افصل بين سلوك Challenger وبين قيمة دليله.',
        'في JRE: حكم، وسبب، ودليل من الفصل.'
      ]
    },
    qs: [
      {
        q: 'Why does Challenger invite Malone back into the house after their fight?',
        kind: 'mcq',
        o: ['Malone admits his own part and refuses to press charges', 'Malone wins the struggle', 'the policeman orders him to', 'Malone threatens to publish the story'],
        a: 0,
        k: 'app',
        w: 'Malone يعترف إنه دخل باسم مش اسمه ويرفض يقدم شكوى، والموقف ده هو اللي بيغيّر نظرة Challenger له.'
      },
      {
        q: 'Which pieces of evidence does Challenger put before Malone?',
        kind: 'mcq',
        o: ['a sketchbook, a damaged photograph and a wing fragment', 'a map and a letter from a friend', 'two witnesses and a diary', 'a fossil skull on its own'],
        a: 0,
        k: 'app',
        w: 'الأدلة التلاتة في الفصل هي دفتر الرسم والصورة التالفة وقطعة الجناح.'
      },
      {
        q: 'Why are the pieces of evidence stronger together than separately?',
        kind: 'mcq',
        o: ['each is weak alone, but they all point to the same conclusion', 'because they are all photographs', 'because Challenger is famous', 'because Malone wrote them down'],
        a: 0,
        k: 'app',
        w: 'قوة الأدلة في تجميعها: كل واحد لوحده قابل للتشكيك، لكن التلاتة بيروّحوا لنفس النتيجة.'
      },
      {
        q: 'What is Challenger’s theory?',
        kind: 'mcq',
        o: ['prehistoric animals survived on an isolated plateau', 'the animals were brought there by people', 'the sketchbook is a modern fake', 'the plateau is somewhere in Europe'],
        a: 0,
        k: 'app',
        w: 'النظرية إن العزلة حمَت الحيوانات من الانقراض، ففضلت عايشة على هضبة معزولة.'
      },
      {
        q: 'Why might Challenger’s personality make people doubt a story that may be true?',
        kind: 'mcq',
        o: ['his aggression and secrecy make him hard to trust', 'because he is not a scientist', 'because he refuses to show any evidence', 'because he lies about his name'],
        a: 0,
        k: 'app',
        w: 'المشكلة في طريقة تقديمه مش في دليله: العنف والتكتّم بيخلوا الناس تشك في الراجل، وبالتالي في كلامه.'
      },
      {
        q: 'How does Malone’s attitude change during the chapter?',
        kind: 'mcq',
        o: ['from doubt towards growing belief', 'from belief to complete rejection', 'from fear to anger', 'it does not change at all'],
        a: 0,
        k: 'app',
        w: 'Malone بيدخل skeptic، والأدلة بتغيّر موقفه تدريجيًا.'
      },
      {
        q: 'Why does Malone refuse to press charges? Answer in two sentences.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: He knows he entered the house under a false name and tricked Challenger into the meeting. Pressing charges would punish a man for reacting to a deception that Malone himself started.'
      },
      {
        q: 'Evaluate Challenger’s decision to keep the exact location secret.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It is defensible but not complete. Secrecy protects a place that hunters and collectors would strip in a season, yet it also leaves the claim untested, so the honest version is a small verified expedition rather than either open publication or total silence.'
      },
      {
        q: 'Does Challenger’s violent behaviour weaken his scientific case? Explain.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It weakens his case as a speaker, not as evidence. The sketchbook, the photograph and the wing fragment still stand or fall on their own, but a man who throws a visitor out of his house gives people a reason to stop listening before they reach the evidence.'
      },
      {
        q: 'Explain in one sentence why three pieces of evidence together are stronger than one.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: One piece can be explained away as a mistake or a fake, but three different kinds of evidence pointing the same way are hard to explain away at once.'
      },
      {
        q: 'Is Malone justified in believing Challenger by the end of the chapter? Judge, with one reason.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: He is justified in taking the claim seriously, not in accepting it as proved. The evidence is strong enough to justify an expedition and still not strong enough to announce the discovery to the world.'
      }
    ]
  }
});
