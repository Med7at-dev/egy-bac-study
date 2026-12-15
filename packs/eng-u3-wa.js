/* eng-u3-wa — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   الوحدة ٣ (Echoes of the Past)، تقييم أسبوعي شامل للدرس ١–٤.
   المحتوى من عمل التطبيق: تدريب أصلي بنفس شكل تقييم الوزارة (مفردات، صيغة، حالة قراءة، JRE).
   مفيش نقل لأسئلة الكتاب، ومفيش أرقام صفحات في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: ص ٧٧–٨٢ (مواقع الذاكرة)، ص ٨٣–٨٨ (المتحف)، ص ٨٩–٩٣ (الانتشار
   والتحقق)، ص ٩٤–٩٩ (التوثيق والخبر). تقييم الوزارة للوحدة على ص ٤٨، وفيه بنود من القصة كمان. */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 3,
  id: 'eng-u3-wa',
  lesson: {
    id: 'eng-u3-wa',
    t: 'تقييم الوحدة ٣ — الدرس ١ إلى ٤ (المجموعات A وB وC)',
    ch: 3,
    sub: 'الوحدة ٣: Echoes of the Past — تقييم شامل',
    sharh: [
      {
        h: 'شكل التقييم',
        body: 'تلات مجموعات: A وB وC، وكل مجموعة بنفس الشكل.\n(أ) سؤالين على مفردات الوحدة ومفاهيمها.\n(ب) سؤالين على حروف الجر أو concession clauses.\n(ج) حالة قصيرة، وعليها سؤال تحليل.\n(د) سؤال JRE: حكم، وسبب، ومثال.',
      },
      {
        h: 'الخيط اللي بيجمع الوحدة',
        body: 'الوحدة كلها عن سؤال واحد: مين بيسجل الماضي، وإزاي؟\nالموقع بيحفظ ذاكرة جماعة، والمتحف بيرتبها في قصة، والسوشيال ميديا بتنشرها بسرعة، والتوثيق بيثبّتها.\nولما تحل، اربط كل إجابة بالسؤال ده، لأن أسئلة JRE في الوحدة كلها بتدور حواليه.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'كل مجموعة فيها أربع أسئلة اختيار من متعدد، وحالة قصيرة، وسؤال JRE.',
      tasks: [
        'في أسئلة المفاهيم: اربط الكلمة بوظيفتها في الوحدة، مش بمعناها العام.',
        'في بند القاعدة: شوف اللي بعد الفراغ: جملة ولا اسم، ونوع الاسم بعده.',
        'في الحالة: حدّد المشكلة الأول (مصدر؟ دليل؟ ترتيب؟)، وبعدها احكم.',
        'في JRE: حكم، وسبب، ومثال من الوحدة أو من حياتك.'
      ]
    },
    qs: [
      {
        q: 'Group A — A: Choosing which details to include or leave out, so as to shape how readers understand an event, is ............',
        kind: 'mcq',
        o: ['selective framing', 'conservation', 'chronology', 'excavation'],
        a: 0,
        k: 'app',
        w: 'اختيار التفاصيل اللي تظهر واللي تتخفي عشان تشكل فهم القارئ = selective framing.'
      },
      {
        q: 'Group A — A: Protecting fragile cultural objects from damage is ............',
        kind: 'mcq',
        o: ['conservation', 'framing', 'literacy', 'excavation'],
        a: 0,
        k: 'app',
        w: 'حماية القطع الهشة من التلف = conservation، وهي شغل مختبرات الترميم.'
      },
      {
        q: 'Group A — B.......... the museum is huge, the route is easy to follow.',
        kind: 'mcq',
        o: ['Although', 'Despite', 'Because', 'However'],
        a: 0,
        k: 'app',
        w: 'بعد الفراغ جملة كاملة، فالمطلوب Although. Despite بياخد اسم، و However مش بتربط جملتين في نفس المكان.'
      },
      {
        q: 'Group A — B.......... its age, the building is in good condition.',
        kind: 'mcq',
        o: ['Despite', 'Although', 'While', 'Since'],
        a: 0,
        k: 'app',
        w: 'بعد الفراغ عبارة اسمية (its age)، فالمطلوب Despite.'
      },
      {
        q: 'Group A — C: A page posts a photo of a carving with the caption: “This proves the ancients had electricity. Share before it is deleted!” What makes the post unreliable, and what would you check?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: The post supplies no source and no study, it treats one carving as proof, and it pushes readers to share before they can check. I would look for the original publication of the carving and for any Egyptologist or museum that supports the reading, and treat the claim as a question until then.'
      },
      {
        q: 'Group A — D (JRE): Is the speed of sharing a benefit or a danger for historical knowledge? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It is both, and the danger comes when speed replaces checking. A real discovery reaches the public in a day instead of a year, which is a gain, but the same speed carried a false claim about the Dendera carvings to far more people than any correction reached.'
      },
      {
        q: 'Group B — A: Museum objects arranged in the order in which events happened are in .......... order.',
        kind: 'mcq',
        o: ['chronological', 'selective', 'fragile', 'viral'],
        a: 0,
        k: 'app',
        w: 'الترتيب حسب تسلسل الأحداث = chronological.'
      },
      {
        q: 'Group B — A: A person who organises and interprets a museum collection is a ............',
        kind: 'mcq',
        o: ['curator', 'citizen journalist', 'visitor', 'guide'],
        a: 0,
        k: 'app',
        w: 'أمين المتحف اللي بيرتب المجموعة ويفسرها = curator. المرشد بيشرح للزوار، لكن مش بيرتب المجموعة.'
      },
      {
        q: 'Group B — B: The inscriptions .......... the wall are more than three thousand years old.',
        kind: 'mcq',
        o: ['at', 'on', 'in', 'during'],
        a: 1,
        k: 'app',
        w: 'النقوش على سطح، فالمطلوب on.'
      },
      {
        q: 'Group B — B: The site was used .......... the reign of Ramesses II.',
        kind: 'mcq',
        o: ['during', 'for', 'on', 'at'],
        a: 0,
        k: 'app',
        w: 'الفترة بتاخد during.'
      },
      {
        q: 'Group B — C: A student films a hole in a wall at a heritage site and posts: “New tomb discovered!” Why is the video not yet a record, and what would make it one?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: The video shows an image without a date, a place, a source or any statement from the site, so nobody can tell what was filmed or when. It becomes a record when the site or a team confirms what was found, with details that another researcher could check.'
      },
      {
        q: 'Group B — D (JRE): Should ordinary people document heritage sites, or only official teams? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Ordinary people should document, but not instead of official teams. A passer-by with a phone can catch damage or an accidental find that no team is present to see, yet only a team can record it in a way that can be checked and preserved.'
      },
      {
        q: 'Group C — A: The ability to check a claim before believing it belongs to ............',
        kind: 'mcq',
        o: ['media literacy', 'conservation', 'chronology', 'framing'],
        a: 0,
        k: 'app',
        w: 'الوعي الإعلامي هو القدرة على المراجعة قبل التصديق أو المشاركة.'
      },
      {
        q: 'Group C — A: A place that carries a shared story which a community keeps and re-tells is a ............',
        kind: 'mcq',
        o: ['site of memory', 'storage room', 'news report', 'archive'],
        a: 0,
        k: 'app',
        w: 'المكان اللي بيحمل قصة جماعة = site of memory.'
      },
      {
        q: 'Group C — B: The temple was expanded .......... more than two hundred years.',
        kind: 'mcq',
        o: ['for', 'during', 'at', 'on'],
        a: 0,
        k: 'app',
        w: 'المدة بتاخد for.'
      },
      {
        q: 'Group C — B.......... it is true that tickets cost money, school visits are free.',
        kind: 'mcq',
        o: ['While', 'Despite', 'Because', 'However'],
        a: 0,
        k: 'app',
        w: 'التركيب While it is true that + جملة هو أسلوب concession. Despite بياخد اسم، و Because بيدّي سبب مش استدراك.'
      },
      {
        q: 'Group C — C: A museum puts its most famous objects at the end of the route instead of the start. How does the order change the story the visitor gets?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: The visitor reaches the famous objects after the quieter ones, so the earlier rooms have to explain them and the visit becomes an argument that builds. If the same objects were first, the rest would feel like a footnote.'
      },
      {
        q: 'Group C — D (JRE): Do museums preserve history, or do they shape it? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: They do both, and shaping is unavoidable. The objects are preserved, but choosing what to display, in what order and with what label decides which story the visitor leaves with — as the Grand Staircase shows, where the route itself is part of the message.'
      }
    ]
  }
});
