/* eng-u3-l1 — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   الوحدة ٣ (Echoes of the Past)، القسم (أ)، الدرس ١: Sites of Memory.
   المحتوى من عمل التطبيق، بصياغة أصلية، مبني على موضوعات الدرس في الكتاب المدرسي ص ٧٧–٨٢.
   مفيش نقل لنصوص الكتاب ولا لأسئلته، ومفيش أرقام صفحات في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: ص ٧٧ (مقدمة المواقع التاريخية)، ص ٧٨ (Karnak والرأيان وسؤال
   «مين اللي بيتفكر؟»)، ص ٨٠ (prepositional phrases of place and time)، ص ٨١–٨٢ (التدريب والكتابة). */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 3,
  id: 'eng-u3-l1',
  lesson: {
    id: 'eng-u3-l1',
    t: 'الدرس ١ — Sites of Memory',
    ch: 3,
    sub: 'الوحدة ٣ — القسم (أ): Historical Landscape — الأماكن اللي بتحفظ الذاكرة',
    sharh: [
      {
        h: 'فكرة الدرس',
        body: 'فيه فرق بين مبنى قديم و«موقع ذاكرة». المبنى القديم بيفسّر عمره، لكن موقع الذاكرة بيحمل قصة جماعة بشرية بتحفظها وبتعيد حكايتها.\nوالدرس بيقول إن الآثار بتعكس إنجازات اللي بنوها، وبتساعد الناس تفهم تاريخها، وبتوصل قيم ثقافية للأجيال الجاية.\nالسؤال اللي بيدور عليه الدرس: إيه اللي بيخلي مكان «موقع ذاكرة»، وإيه الفرق بينه وبين مبنى تاريخي عادي؟',
      },
      {
        h: 'مثال Karnak والرأيان',
        body: 'الرأي الأول: Karnak اتبنى واتغير على مدى حوالي ألفين سنة، فالماضي لسه ظاهر فيه للزائر.\nالرأي التاني: Karnak مش عن الماضي بس. السؤال اللي بيثيره: «ذاكرة مين؟» — يعني مين اللي اتحفظ اسمه في النقوش، ومين اتمحى أو ما اتسجلش أصلًا، وكل عصر ضاف إيه.\nوالدرس بيطلب منك تختار رأي وتدعمه بدليل، مش توافق على الاتنين من غير سبب. الاختيار لازم يبان منه إنك فاهم إن الموقع مكان بيتناقش فيه المعنى، مش مجرد حجر.',
      },
      {
        h: 'القاعدة: حروف الجر للمكان والزمان',
        body: 'at + مكان محدد أو نقطة: at the entrance / at the top of the hill.\nin + مساحة محيطة أو منطقة: in the Hypostyle Hall / in Luxor.\non + سطح أو تاريخ: on the wall / on the 14th of October.\nfrom ... to ... + مدى زماني أو مكاني: from the 12th century to the present day.\nduring + فترة: during the reign of Ramesses II.\nfor + مدة: for more than two thousand years.\nالفرق العملي: for بتعدّ المدة، و during بتحدد الفترة اللي حصل فيها الحدث.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'التدريب بيغطي فكرة موقع الذاكرة، ومثال Karnak، وحروف الجر.',
      tasks: [
        'في أسئلة المفهوم: اسأل هل المكان بيحفظ قصة جماعة، ولا مجرد مبنى قديم.',
        'في سؤال «ذاكرة مين»: فكر في اللي اتسجل واللي ما اتسجلش.',
        'في حروف الجر: شوف نوع الاسم بعده: نقطة، مساحة، سطح، تاريخ، مدة، فترة.',
        'في الكتابة: جملة للمكان، وجملة للزمان، وجملة للمعنى.'
      ]
    },
    qs: [
      {
        q: 'What makes a place a “site of memory” rather than just an old building?',
        kind: 'mcq',
        o: ['it carries a shared story that a community keeps and re-tells', 'it is more than two hundred years old', 'it appears in a school textbook', 'it is visited by tourists'],
        a: 0,
        k: 'app',
        w: 'موقع الذاكرة مرتبط بقصة جماعة بتحفظها، مش بعمر المبنى ولا بعدد الزوار.'
      },
      {
        q: 'Why does Karnak work well as an example of a site of memory?',
        kind: 'mcq',
        o: ['it was built and changed across about two thousand years', 'it was finished in a single year', 'it is the oldest building in the world', 'it has no inscriptions'],
        a: 0,
        k: 'app',
        w: 'البناء والتغيير على مدى ألفين سنة هو اللي بيخلي طبقات الماضي ظاهرة في الموقع.'
      },
      {
        q: 'The question “Whose memory?” points to the fact that ............',
        kind: 'mcq',
        o: ['some voices are recorded in a site and others are left out', 'memory is the same for everyone', 'only tourists remember the past', 'monuments have no meaning at all'],
        a: 0,
        k: 'app',
        w: 'السؤال بيسأل عن صاحب الذاكرة: مين اللي اسمه في النقش، ومين مالوش مكان فيها.'
      },
      {
        q: 'Choose the correct preposition: The inscriptions .......... the wall date from the reign of Ramesses II.',
        kind: 'mcq',
        o: ['at', 'on', 'in', 'during'],
        a: 1,
        k: 'app',
        w: 'النقوش على سطح، فالمطلوب on the wall.'
      },
      {
        q: 'Choose the correct preposition: The temple was built .......... more than two thousand years.',
        kind: 'mcq',
        o: ['during', 'for', 'at', 'on'],
        a: 1,
        k: 'app',
        w: 'المدة بتاخد for: for more than two thousand years.'
      },
      {
        q: 'Choose the correct preposition.......... the reign of Ramesses II, the temple was expanded.',
        kind: 'mcq',
        o: ['During', 'For', 'On', 'At'],
        a: 0,
        k: 'app',
        w: 'الفترة الزمنية بتاخد during: during the reign of Ramesses II.'
      },
      {
        q: 'Explain in two sentences why a historical site matters to a country’s identity.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: A historical site gives a country a visible record of what its people built and survived, so the story stops being abstract. When people visit it, they meet that story in a place, which is why the site holds identity better than a date in a book.'
      },
      {
        q: 'Name an Egyptian historical site you know, and say one thing it tells visitors about the people who built it.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: The Pyramids tell visitors that the builders could organise thousands of workers and move enormous stones, so the achievement is as much about planning as about size.'
      },
      {
        q: 'Write two sentences about a visit to a historical place, using one prepositional phrase of place and one of time.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: We arrived at the entrance before the tour groups. We spent two hours in the main hall, and the carvings on the wall were the part I remembered.'
      },
      {
        q: 'A guide says a monument “shows exactly how people lived”. Write one question that tests that claim.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Which people does the monument record — the workers who built it, or only the king and the officials who paid for it?'
      },
      {
        q: 'Why might two historians disagree about the same site? Answer in two sentences.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: They may weigh the same evidence differently, or one may look at who built the site while the other looks at who was left out of it. The disagreement is about interpretation, not about the stones.'
      }
    ]
  }
});
