/* eng-u5-wa — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية، الصف الثاني، الجزء الأول
   الوحدة ٥ (The Greenhouse Effect)، تقييم أسبوعي شامل للدرس ١–٤.
   المحتوى من عمل التطبيق: تدريب أصلي بنفس شكل تقييم الوزارة (مفردات، صيغة، حالة قراءة، JRE).
   مفيش نقل لأسئلة الكتاب، ومفيش أرقام صفحات في أي حقل بيظهر للطالب.
   خريطة المصدر للاستخدام الداخلي: ص ١٤٣–١٤٩ (أزمة المناخ)، ص ١٥٠–١٥٧ (الطاقة المتجددة)،
   ص ١٥٨–١٦١ (مشروعات مصر الخضراء)، ص ١٦٢–١٦٧ (الفعل الفردي والجماعي). */
MZK.register({
  grade: '2',
  subject: 'eng',
  week: 5,
  id: 'eng-u5-wa',
  lesson: {
    id: 'eng-u5-wa',
    t: 'تقييم الوحدة ٥ — الدرس ١ إلى ٤ (المجموعات A وB وC)',
    ch: 5,
    sub: 'الوحدة ٥: The Greenhouse Effect — تقييم شامل',
    sharh: [
      {
        h: 'شكل التقييم',
        body: 'تلات مجموعات: A وB وC، وكل مجموعة بنفس الشكل.\n(أ) سؤالين على مفاهيم الوحدة ومفرداتها.\n(ب) سؤالين على الصيغة: modal verbs وظروف الدرجة والتكرار.\n(ج) حالة قصيرة، وعليها سؤال تحليل.\n(د) سؤال JRE: حكم، وسبب، ومثال.',
      },
      {
        h: 'الخيط اللي بيجمع الوحدة',
        body: 'الوحدة كلها عن المسؤولية: مين سبب الأزمة، ومين بيدفع تمنها، ومين بيقدر يغيّرها.\nالبيت الزجاجي بيشرح إزاي حصلت، والطاقة المتجددة بتقول إيه الحل التقني، ومشروعات مصر بتقول إيه اللي بيتعمل فعلًا، والفعل الفردي والجماعي بيقول مين بيكمّل.',
      }
    ],
    safi: {
      title: 'خطوات الحل',
      given: 'كل مجموعة فيها أربع أسئلة اختيار من متعدد، وحالة قصيرة، وسؤال JRE.',
      tasks: [
        'في أسئلة المفاهيم: اربط المصطلح بالتعريف اللي بيميزه عن أقرب مصطلح.',
        'في الـ modal verbs: حدد احتمال ولا توصية ولا ضرورة.',
        'في الظروف: degree للقوة، frequency للتكرار.',
        'في JRE: حكم، وسبب، ومثال محدد.'
      ]
    },
    qs: [
      {
        q: 'Group A — A: The process in which gases trap heat in the atmosphere is the ............',
        kind: 'mcq',
        o: ['greenhouse effect', 'water cycle', 'energy transition', 'carbon footprint'],
        a: 0,
        k: 'app',
        w: 'حجز الغازات للحرارة = greenhouse effect. energy transition هو التحول للطاقة النظيفة، و carbon footprint هو حجم انبعاثاتك.'
      },
      {
        q: 'Group A — A: A source that produces electricity only when the sun shines or the wind blows is ............',
        kind: 'mcq',
        o: ['intermittent', 'permanent', 'fossil', 'efficient'],
        a: 0,
        k: 'app',
        w: 'المصدر اللي بيقطع = intermittent، وهي المشكلة اللي التخزين بيحلها.'
      },
      {
        q: 'Group A — B: With cheaper storage, renewable sources .......... supply most of the grid within a generation.',
        kind: 'mcq',
        o: ['could', 'must', 'will definitely', 'are'],
        a: 0,
        k: 'app',
        w: 'could بتفتح الاحتمال وهي الصياغة الأدق لمستقبل مش مضمون.'
      },
      {
        q: 'Group A — B: Governments .......... fund storage as well as generation.',
        kind: 'mcq',
        o: ['should', 'might', 'could', 'may'],
        a: 0,
        k: 'app',
        w: 'الجملة توصية، فالمطلوب should. might و could و may بتدّي احتمال مش توصية.'
      },
      {
        q: 'Group A — C: A country builds a large solar park, but at night the grid still runs on gas because no storage was built. What was missing from the plan, and what does it show about the energy transition?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Storage was missing, so the clean electricity produced at midday could not be used after dark. It shows that the transition is not only about building generation, since a source that stops producing still has to meet a demand that does not stop.'
      },
      {
        q: 'Group A — D (JRE): Are the countries that caused most emissions responsible for paying for the damage? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Yes, they carry the greater share. The gases stay in the atmosphere and the damage lands on places that emitted little, so a low-lying island facing the loss of its land is paying for a problem it did not create.'
      },
      {
        q: 'Group B — A: A small change in the arrangement of choices that encourages a better decision without forcing it is a ............',
        kind: 'mcq',
        o: ['nudge', 'ban', 'penalty', 'subsidy'],
        a: 0,
        k: 'app',
        w: 'دفعة صغيرة من غير منع = nudge. المنع والغرامة والدعم أدوات تانية مختلفة.'
      },
      {
        q: 'Group B — A: Waste from discarded phones and computers is ............',
        kind: 'mcq',
        o: ['electronic waste', 'organic waste', 'green waste', 'clean energy'],
        a: 0,
        k: 'app',
        w: 'المخلفات الإلكترونية = electronic waste، وليها قوانين خاصة للتخلص الآمن.'
      },
      {
        q: 'Group B — B: Environmental efforts in Egyptian cities are .......... progressing.',
        kind: 'mcq',
        o: ['increasingly', 'extremely', 'undoubtedly', 'clearly'],
        a: 0,
        k: 'app',
        w: 'increasingly ظرف بيوصف التزايد مع الوقت، والباقي ظروف درجة.'
      },
      {
        q: 'Group B — B.......... , the Benban project has increased Egypt’s clean energy capacity.',
        kind: 'mcq',
        o: ['Undoubtedly', 'Often', 'Rarely', 'Sometimes'],
        a: 0,
        k: 'app',
        w: 'undoubtedly ظرف درجة بيدّي قوة للحكم، والباقي ظروف تكرار.'
      },
      {
        q: 'Group B — C: A school installs recycling bins, but students keep putting food in them, so the whole load is rejected. Whose responsibility is the failure, and what would fix it?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It is shared: the school supplied the equipment without teaching the habit, and the students did not use it as intended. The fix is a short lesson plus labels on the bins, since a system needs the behaviour it was built for.'
      },
      {
        q: 'Group B — D (JRE): Do large government projects or individual habits do more for the environment in Egypt? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: Government projects do more, because they change the system everyone uses, while habits change one household at a time. The Benban park changes where a share of the country’s electricity comes from; one family turning off lights changes one bill.'
      },
      {
        q: 'Group C — A: The shift from fossil fuels to renewable sources is called the ............',
        kind: 'mcq',
        o: ['energy transition', 'greenhouse effect', 'carbon footprint', 'nudge'],
        a: 0,
        k: 'app',
        w: 'التحول من الوقود الأحفوري للمتجددة = energy transition.'
      },
      {
        q: 'Group C — A: A programme that raises public awareness of natural resources is best described as ............',
        kind: 'mcq',
        o: ['an awareness initiative', 'a subsidy', 'an emission', 'a power grid'],
        a: 0,
        k: 'app',
        w: 'برنامج هدفه رفع الوعي = awareness initiative.'
      },
      {
        q: 'Group C — B: Renewable energy .......... cheaper in many countries over the past decade.',
        kind: 'mcq',
        o: ['has become', 'have become', 'is becoming', 'became been'],
        a: 0,
        k: 'app',
        w: 'over the past decade مع present perfect، والفاعل غير معدود فالمساعد has.'
      },
      {
        q: 'Group C — B: We .......... cut emissions now; delay makes the cost higher.',
        kind: 'mcq',
        o: ['must', 'might', 'could', 'may'],
        a: 0,
        k: 'app',
        w: 'الجملة بتعبّر عن ضرورة، فالمطلوب must.'
      },
      {
        q: 'Group C — C: A student starts a project that lends bicycles for short trips to school. After two months, only four students use them. What would you check before deciding the idea failed?',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: I would check whether the bicycles are where students need them, whether the sign-up is easy, and whether the routes are safe, because low use may be a problem with access rather than with the idea.'
      },
      {
        q: 'Group C — D (JRE): Is it fair to ask individuals to change their habits when governments move slowly? Give a judgment, a reason, and one example.',
        kind: 'written',
        k: 'app',
        ans: 'Model answer: It is fair to ask, but not fair to blame them for the result. Personal habits reduce waste now and keep the issue visible, yet a family cannot build a bus network or a solar park, so the responsibility has to be shared rather than pushed onto the household.'
      }
    ]
  }
});
