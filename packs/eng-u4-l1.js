/* eng-u4-l1 — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   الوحدة ٤ (The Power of Choice)، القسم (أ)، الدرس ١: Food Waste.
   المحتوى من عمل التطبيق، بصياغة أصلية، مبني على موضوعات الدرس في الكتاب المدرسي ص ١٠٣–١١٠.
   مفيش نقل لنصوص الكتاب ولا لأسئلته، ومفيش أرقام صفحات في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: ص ١٠٣–١٠٤ (مقدمة الوحدة ودورة الاستهلاك)، ص ١٠٥–١٠٦ (أسباب
   الهدر وأماكنه)، ص ١٠٧–١٠٨ (فهم المقروء وbest before مقابل use by والتوصيات). */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 4,
  id: 'eng-u4-l1',
  lesson: {
    id: 'eng-u4-l1',
    t: 'الدرس ١ — Food Waste',
    ch: 4,
    sub: 'الوحدة ٤ — القسم (أ): Food Awareness — هدر الأكل',
    sharh: [
      {
        h: 'فكرة الدرس',
        body: 'كل سنة كمية كبيرة من الأكل بتترمي في العالم، والسبب مش الجوع ولا قلة الإنتاج، لكن قرارات صغيرة بتتكرر: بنشتري أكتر من احتياجنا، وبنخزن غلط، وبنفهم الملصقات على العلب غلط.\nوالهدر بيزيد في البيت وفي السوبر ماركت، وبيوصل قمته في المناسبات والأعياد.\nوالدرس بيسأل سؤال مهم: الهدر مشكلة فردية ولا اجتماعية؟',
      },
      {
        h: 'أسباب الهدر',
        body: 'الشراء الزيادة: بنشتري عشان العرض ولا عشان الخوف من النقص، مش عشان الخطة.\nالتخزين الغلط: أكل صالح بيتلف لأنه اتحط في مكان حر أو رطب.\nسوء فهم الملصقات: ناس بترمي أكل صالح لأنها فاكراه فاسد.\nوالمواسم: العزومات والأعياد فيها أكل أكتر من الاستهلاك، والباقي بيترمي.\nوالحل مش معقد: قايمة قبل الشراء، وتخزين صح، وفهم الملصق، وتقدير الكميات في العزومات.',
      },
      {
        h: 'best before مقابل use by',
        body: 'best before: عن الجودة مش السلامة. يعني الأكل ممكن يكون أقل طعمًا أو قوامًا بعد التاريخ، لكنه مش خطر.\nuse by: عن السلامة. بعد التاريخ ده الأكل ممكن يبقى خطر، خصوصًا اللحوم والألبان.\nالفرق ده هو أشهر سبب لرمي أكل صالح: ناس بتقرأ best before كإنه use by.\nولو الأكل عدّى best before، الحكم بالحواس وبطريقة التخزين، مش بالتاريخ لوحده.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'التدريب بيغطي أسباب هدر الأكل وأنواعه والفرق بين الملصقات.',
      tasks: [
        'في أسئلة الأسباب: افصل بين سلوك الشخص (شراء وتخزين) وبين نظام السوق (عروض ومواسم).',
        'في سؤال الملصقات: best before جودة، و use by سلامة.',
        'في سؤال فردي/اجتماعي: شوف مين اللي بيملك القرار في الحالة اللي في السؤال.',
        'في التوصية: اكتب إجراء واحد واضح، وبعده الأثر المتوقع.'
      ]
    },
    qs: [
      {
        q: 'Which of these is one of the main causes of food waste?',
        kind: 'mcq',
        o: ['buying more food than is needed', 'cooking at home', 'shopping in a supermarket', 'eating with the family'],
        a: 0,
        k: 'app',
        w: 'الشراء الزيادة سبب أساسي، أما التسوق نفسه أو الأكل مع الأسرة مش أسباب هدر.'
      },
      {
        q: 'What is the difference between “best before” and “use by”?',
        kind: 'mcq',
        o: ['best before is about quality, while use by is about safety', 'they mean exactly the same thing', 'best before is used for drinks only', 'use by is about the price'],
        a: 0,
        k: 'app',
        w: 'best before بيتكلم عن الجودة، و use by عن السلامة، والخلط بينهم بيرمي أكل صالح.'
      },
      {
        q: 'When does food waste increase?',
        kind: 'mcq',
        o: ['during special times and festivals', 'only in small households', 'when people cook at home', 'when shops close early'],
        a: 0,
        k: 'app',
        w: 'المناسبات والأعياد فيها أكل أكتر من الاستهلاك، والباقي بيترمي.'
      },
      {
        q: 'Why do cultural habits matter in food waste?',
        kind: 'mcq',
        o: ['large meals at gatherings mean food is prepared and then thrown away', 'because people dislike cooking', 'because shops close on holidays', 'because food is cheaper at festivals'],
        a: 0,
        k: 'app',
        w: 'العادات بتحدد الكميات: العزومة بتحضّر أكتر من اللي بيتاكل، والباقي بيترمي.'
      },
      {
        q: 'Which is an example of poor storage causing waste?',
        kind: 'mcq',
        o: ['keeping bread in a warm place until it spoils', 'freezing leftovers', 'writing a shopping list', 'checking the fridge before shopping'],
        a: 0,
        k: 'app',
        w: 'التخزين الغلط بيخلي أكل صالح يتلف. الباقي إجراءات بتقلل الهدر.'
      },
      {
        q: 'Which sentence treats food waste as a social problem rather than only a personal one?',
        kind: 'mcq',
        o: ['Supermarkets and festivals produce waste that no single family controls.', 'Only careless people waste food.', 'Every family wastes exactly the same amount.', 'Waste is a matter of personal discipline alone.'],
        a: 0,
        k: 'app',
        w: '(أ) بتحط الهدر في نظام أكبر من الفرد. الباقي بيحمّل المسؤولية للشخص بس أو بيعمّم.'
      },
      {
        q: 'Give two practical actions a family could take to reduce food waste.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Plan the week’s meals and buy from a list, and store leftovers in the freezer on the day they are cooked instead of leaving them in the fridge.'
      },
      {
        q: 'Explain in two sentences why misreading a date label leads to waste.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: A best before date is about quality, but many people read it as a safety limit and throw the food away on that day. The food was still safe, so the waste comes from the label being misunderstood rather than from the food going bad.'
      },
      {
        q: 'Is food waste more an individual or a social problem? Judge, with one reason.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It is both, but the social side is the bigger lever. A family can plan its shopping, yet the same family cannot decide how much a supermarket over-orders or how a festival is catered.'
      },
      {
        q: 'Write one recommendation for a school canteen and say what it would change.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Serve smaller portions with the option of a second helping, which reduces what is scraped off plates without leaving anyone hungry.'
      },
      {
        q: 'Why is it cheaper to prevent waste than to deal with its results?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Prevention costs a plan and a habit, while waste costs the food itself, the water and fuel used to produce it, and the money to collect and dispose of it.'
      }
    ]
  }
});
