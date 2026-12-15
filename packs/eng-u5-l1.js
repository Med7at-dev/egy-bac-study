/* eng-u5-l1 — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   الوحدة ٥ (The Greenhouse Effect)، القسم (أ)، الدرس ١: The Climate Crisis.
   المحتوى من عمل التطبيق، بصياغة أصلية، مبني على موضوعات الدرس في الكتاب المدرسي ص ١٤١–١٥٠.
   مفيش نقل لنصوص الكتاب ولا لأسئلته، ومفيش أرقام صفحات في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: ص ١٤١–١٤٢ (مقدمة الوحدة والأسئلة)، ص ١٤٣ (البيت الزجاجي
   والمسؤولية البشرية)، ص ١٤٤–١٤٦ (ذوبان الجليد وارتفاع البحر والطقس المتطرف)، ص ١٤٧–١٥٠ (التحقق
   والكتابة). */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 5,
  id: 'eng-u5-l1',
  lesson: {
    id: 'eng-u5-l1',
    t: 'الدرس ١ — The Climate Crisis',
    ch: 5,
    sub: 'الوحدة ٥ — القسم (أ): Climate Change — أزمة المناخ',
    sharh: [
      {
        h: 'فكرة الدرس',
        body: 'أشعة الشمس بتدخل الغلاف الجوي، وجزء من الحرارة بيطلع تاني للفضاء، وجزء بيتحجز بسبب غازات زي ثاني أكسيد الكربون. الحجز ده هو «البيت الزجاجي»، وهو طبيعي ومحتاجينه.\nالمشكلة إن نشاط الإنسان زوّد الغازات دي، فاتحجز حرارة أكتر، فارتفعت حرارة الأرض.\nوالدرس بيقول إن الأزمة مش مستقبل بعيد: آثارها بتحصل دلوقتي، والتأخير بيغلي التكلفة.',
      },
      {
        h: 'الآثار اللي بتحصل فعلًا',
        body: 'الجليد: صفائح الجليد في القطب الشمالي بتدوب بسرعة، والمثالج اللي عاشت آلاف السنين بتصغر.\nالبحر: مع الذوبان بيرتفع مستوى البحر، وده بيهدد المدن الساحلية والدول الجزرية المنخفضة. والعلماء بيحذروا إنه ممكن يوصل لمتر واحد بحلول ٢١٠٠ من غير تحرك فوري، وده بيهدد مئات الملايين بالسكن.\nالطقس: الحرارة الأعلى بتخلي الظواهر المتطرفة (عواصف، فيضانات، موجات حر) أكتر تكرارًا وأشد.\nوالملاحظة المهمة: اللي بيتأثر أكتر غالبًا هو اللي ساهم أقل في الانبعاثات.',
      },
      {
        h: 'إزاي تبني حجة عن المسؤولية',
        body: 'سؤال المسؤولية بيتكرر في الامتحان، والإجابة الضعيفة هي «كله مسؤول» أو «محدش مسؤول».\nالإجابة القوية بتتكتب في تلات جمل: حكم (مين المسؤول وبأي درجة)، وسبب (ليه)، ودليل (رقم أو أثر محدد من النص).\nوالدرجة الأعلى بتيجي لما تعترف بالجانب التاني: فيه عوامل طبيعية، لكن الزيادة الحالية سببها بشري.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'التدريب بيغطي البيت الزجاجي وآثار الأزمة والمسؤولية.',
      tasks: [
        'في سؤال البيت الزجاجي: اشرح بالترتيب: أشعة تدخل، حرارة تتحجز، حرارة ترتفع.',
        'في أسئلة الآثار: اربط كل أثر بسببه (ذوبان ← ارتفاع بحر، حرارة ← طقس متطرف).',
        'في أسئلة الصياغة: استبعد أي جملة فيها always أو never أو every.',
        'في JRE: حكم، وسبب، ودليل من النص.'
      ]
    },
    qs: [
      {
        q: 'What is the greenhouse effect?',
        kind: 'mcq',
        o: ['solar radiation enters the atmosphere and heat is trapped by gases', 'the earth moves closer to the sun each year', 'the atmosphere blocks all sunlight from reaching the earth', 'heat leaves the earth faster than it arrives'],
        a: 0,
        k: 'app',
        w: 'التعريف: أشعة تدخل، وغازات زي ثاني أكسيد الكربون بتحجز جزء من الحرارة. مش حركة الأرض ولا حجب كامل للشمس.'
      },
      {
        q: 'What happens as the Arctic ice sheets melt?',
        kind: 'mcq',
        o: ['sea levels rise and threaten coastal communities', 'temperatures fall everywhere', 'the oceans shrink', 'storms become less frequent'],
        a: 0,
        k: 'app',
        w: 'الذوبان بيرفع مستوى البحر، والارتفاع بيهدد المدن الساحلية والدول الجزرية.'
      },
      {
        q: 'What do scientists predict about sea levels by 2100 without immediate action?',
        kind: 'mcq',
        o: ['they could rise by up to one metre', 'they will fall slightly', 'they will stay exactly the same', 'they cannot be estimated at all'],
        a: 0,
        k: 'app',
        w: 'التوقع المنشور إن الارتفاع ممكن يوصل لمتر واحد بحلول ٢١٠٠ من غير تحرك فوري.'
      },
      {
        q: 'Which is a consequence of rising global temperatures?',
        kind: 'mcq',
        o: ['extreme weather events become more frequent and more severe', 'glaciers grow larger', 'sea ice increases', 'the atmosphere traps less heat'],
        a: 0,
        k: 'app',
        w: 'الحرارة الأعلى بتزود تكرار وشدة الظواهر المتطرفة، والباقي عكس اللي بيحصل.'
      },
      {
        q: 'Which sentence makes the most cautious claim about responsibility for climate change?',
        kind: 'mcq',
        o: ['human activity is a major cause, though natural factors also play a part', 'humans alone cause all of it', 'no one is responsible for it', 'climate change is not happening'],
        a: 0,
        k: 'app',
        w: '(أ) بتعترف بالسبب البشري وبتسيب مجال للعوامل الطبيعية. الباقي تعميم أو إنكار.'
      },
      {
        q: 'Why does the lesson call the crisis urgent?',
        kind: 'mcq',
        o: ['the effects are already being felt and delay makes them worse', 'because it is a new school subject', 'because it is difficult to study', 'because it affects only one country'],
        a: 0,
        k: 'app',
        w: 'الاستعجال سببه إن الأثر واقع بالفعل، وإن التأخير بيرفع التكلفة.'
      },
      {
        q: 'Explain the greenhouse effect in two sentences, in your own words.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Sunlight passes through the atmosphere and warms the earth, and some of that heat would normally escape back into space. Gases such as carbon dioxide trap part of it, so the more of those gases there are, the warmer the planet becomes.'
      },
      {
        q: 'Give two effects of climate change that are already being felt.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Ice sheets and glaciers are shrinking, which raises sea levels and threatens coastal cities. Extreme weather is also becoming more frequent and more severe.'
      },
      {
        q: 'Write a claim, a reason and one piece of evidence about who is responsible for climate change.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Claim: the countries that emitted most are most responsible for fixing it. Reason: the gases stay in the atmosphere and the damage arrives everywhere, including places that emitted little. Evidence: low-lying island nations face losing land they did almost nothing to cause.'
      },
      {
        q: 'Why does sea-level rise threaten countries that produce very little carbon dioxide?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: The atmosphere does not keep emissions inside the country that released them, so the sea rises for everyone. A low island state can have very low emissions and still lose its land first.'
      },
      {
        q: 'What would immediate action mean in practice for a country like Egypt?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It would mean moving electricity towards renewables, protecting the Delta coast, and cutting waste in transport and buildings — measures that change emissions now rather than promises for later.'
      }
    ]
  }
});
