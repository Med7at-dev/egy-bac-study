/* English (first foreign language) — Second Secondary, Term 1, Week 4
   Source: ministry sheet, week 4. PDF pages: 2 = الأداء الصفي (Unit 2 Startups & Young Entrepreneurs, 10 MCQ),
   3 = الواجب المنزلي (5 MCQ + 1 "choose the correct Arabic translation"), 4 = التقييم الأسبوعي
   (Groups A, B, C: "complete the sentences using the words in the box", 5 gaps each = 15 items, carried as written).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Non-four-option types this week: fill-in-from-box 15 items (groups A/B/C), Arabic-translation MCQ 1 item. */
(function () {
  var CP4 = 'الأداء الصفي — الأسبوع الرابع · PDF صفحة ٢';
  var HW4 = 'الواجب المنزلي — الأسبوع الرابع · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الرابع · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الرابع · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الرابع · PDF صفحة ٤';

  var BOXA = 'Complete the following sentences using the words in the box:\ncompetition – domination – institution – turned – resilience\n';
  var BOXB = 'Complete the following sentences using the words in the box:\ndestination – organization – inventory – target – demand\n';
  var BOXC = 'Complete the following sentences using the words in the box:\nrecommendation – aviation – adventure – struggle – inspire\n';

  var lesson = {
    id: 'eng-hw4',
    t: 'أوراق الأسبوع الرابع (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '4',
    pdf: '4',
    sub: 'الوحدة الثانية: Startups & Young Entrepreneurs — الأداء الصفي + الواجب المنزلي + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢ ===== */
      {
        q: 'Choose the correct answer from a, b, c, or d:\n1) We couldn\'t ................. to buy a new car, so we decided to keep our old one.',
        o: ['risk', 'afford', 'rent', 'waste'],
        a: 1,
        k: 'app',
        src: CP4,
        w: 'التركيب "couldn\'t afford to buy" يعني لم نستطع تحمّل تكلفة الشراء، وهو ما يفسره "so we decided to keep our old one". و"risk" يخاطر، و"rent" يستأجر، و"waste" يهدر.',
        f: 'couldn\'t afford to buy',
        nx: ['يخاطر، ولا يعني القدرة على الدفع', '', 'يستأجر، والجملة عن الشراء', 'يهدر، وهو نقيض المعنى']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n2) My brother ............. a small apartment near his university last month.',
        o: ['inspired', 'evolved', 'assisted', 'rented'],
        a: 3,
        k: 'app',
        src: CP4,
        w: 'الفعل المطلوب يصف الحصول على شقة للسكن، و"last month" تحدد الماضي: "rented" أي استأجر. و"inspired" ألهم، و"evolved" تطوّر، و"assisted" ساعد.',
        f: 'rented an apartment (past, last month)',
        nx: ['ألهم، ولا معنى لها مع الشقة', 'تطوّر، ولا تصف استئجار شقة', 'ساعد، ولا تصف السكن', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n3) Sara bought a beautiful new ............. to wear at her friend\'s wedding.',
        o: ['outfit', 'pitch', 'target', 'inventory'],
        a: 0,
        k: 'app',
        src: CP4,
        w: 'الشيء الذي يُشترى لتُلبس في حفل زفاف هو "outfit" أي طقم ملابس، ويؤكده "to wear". و"pitch" عرض بيعي أو ملعب، و"target" هدف، و"inventory" جرد المخزون.',
        f: 'bought an outfit to wear',
        nx: ['', 'عرض بيعي أو ملعب، ولا يُلبس', 'هدف، ولا يُلبس', 'جرد المخزون، ولا يُلبس']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n4) His ............. to helping poor people has made him respected by everyone.',
        o: ['demand', 'struggle', 'commitment', 'risk'],
        a: 2,
        k: 'app',
        src: CP4,
        w: 'التركيب "commitment to helping" يعني التزامًا بمساعدة الفقراء، وهو ما جعله محترمًا عند الجميع. و"demand" طلب، و"struggle" كفاح، و"risk" مخاطرة، ولا واحدة تعني الالتزام.',
        f: 'commitment to helping',
        nx: ['طلب، ولا يعني الالتزام', 'كفاح، ولا يعني التعهد بالمساعدة', '', 'مخاطرة، ولا تعني الالتزام']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n5) A successful……should be ready to take risks and work hard to develop a ne business.',
        o: ['librarian', 'entrepreneur', 'gardener', 'firefighter'],
        a: 1,
        k: 'app',
        src: CP4,
        w: 'الجملة تصف شخصًا مستعدًا لتحمّل المخاطر والعمل الجاد لتطوير عمل جديد، وهذا تعريف "entrepreneur" أي رائد الأعمال. و"librarian" أمين مكتبة، و"gardener" بستاني، و"firefighter" رجل إطفاء. وملاحظة على الورقة: تُطبع "a ne business" وفيها حرف ساقط، والمقصود "a new business"، ولا يتأثر بها الجواب.',
        f: 'risk-taker who builds a business = entrepreneur',
        nx: ['أمين مكتبة، ولا يطوّر عملًا جديدًا', '', 'بستاني، ولا يطوّر عملًا جديدًا', 'رجل إطفاء، ولا يطوّر عملًا جديدًا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n6) I wish I ................. so rude to my friend yesterday.',
        o: ['hadn\'t been', 'haven\'t been', 'wasn\'t', 'won\'t be'],
        a: 0,
        k: 'app',
        src: CP4,
        w: '"I wish" مع حدث في الماضي ("yesterday") تحتاج الماضي التام للتعبير عن الأسف: "I wish I hadn\'t been so rude". و"haven\'t been" مضارع تام، و"wasn\'t" تعبّر عن الأسف على الحاضر لا على أمس، و"won\'t be" مستقبل.',
        f: 'wish + past perfect for regret about the past',
        nx: ['', 'مضارع تام، ولا يعبّر عن الأسف على الماضي', 'تعبر عن الحاضر لا عن أمس', 'مستقبل، ولا يصح بعد wish هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n7) By the time the teacher arrived, Ahmed ................. to bring his book.',
        o: ['forgets', 'has forgotten', 'was forgetting', 'had forgotten'],
        a: 3,
        k: 'app',
        src: CP4,
        w: 'التركيب "By the time the teacher arrived" يجعل النسيان حدثًا أسبق من الوصول، فيُصاغ بالماضي التام: "had forgotten". و"forgets" مضارع، و"has forgotten" مضارع تام، و"was forgetting" ماضٍ مستمر.',
        f: 'by the time + past → past perfect had forgotten',
        nx: ['مضارع، والزمن ماضٍ', 'مضارع تام، والجملة في الماضي', 'ماضٍ مستمر، ولا يعبّر عن حدث أسبق', '']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n8) When I met Mona at the station, I realized that I ................... her before.',
        o: ['see', 'had seen', 'will see', 'am seeing'],
        a: 1,
        k: 'app',
        src: CP4,
        w: 'الرؤية السابقة ("before") سبقت اللقاء في المحطة، فتُصاغ بالماضي التام: "had seen". و"see" و"will see" و"am seeing" أزمنة لا تصف حدثًا أسبق في الماضي.',
        f: 'realized that I had seen her before',
        nx: ['مضارع، والحدث أسبق من الماضي', '', 'مستقبل، ولا يصح هنا', 'مضارع مستمر، ولا يصح هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n9) By the end of last year, the company ............. several successful branches in Egypt.',
        o: ['opens', 'was opening', 'had opened', 'has opened'],
        a: 2,
        k: 'app',
        src: CP4,
        w: '"By the end of last year" تعني نهاية فترة ماضية، فالمطلوب الماضي التام: "had opened". و"opens" مضارع، و"was opening" ماضٍ مستمر، و"has opened" مضارع تام لا يناسب زمنًا ماضيًا منتهيًا.',
        f: 'by the end of last year → past perfect',
        nx: ['مضارع، والزمن ماضٍ', 'ماضٍ مستمر، ولا يعني الإنجاز قبل نهاية العام', '', 'مضارع تام، ولا يناسب ماضيًا محددًا']
      },
      {
        q: 'Choose the correct answer from a, b, c, or d:\n10) No sooner ................. about the accident than she called the police.',
        o: ['she had heard', 'she has heard', 'has she heard', 'had she heard'],
        a: 3,
        k: 'app',
        src: CP4,
        w: 'بعد "No sooner" في بداية الجملة يُقلب الفعل المساعد والفاعل: "No sooner had she heard ... than she called". و"she had heard" بلا قلب، و"she has heard" و"has she heard" مضارع تام لا يناسب "called".',
        f: 'No sooner had she heard ... than ...',
        nx: ['ترتيب عادي بلا قلب بعد No sooner', 'مضارع تام، والجملة في الماضي', 'مضارع تام، والجملة في الماضي', '']
      },

      /* ===== الواجب المنزلي — صفحة ٣ ===== */
      {
        q: 'Choose the correct answer from a, b, c and d:\n1) Many young athletes dream of winning international competitions because they hope to achieve ....................',
        o: ['resilience', 'ancestor', 'fame', 'competition'],
        a: 2,
        k: 'app',
        src: HW4,
        w: 'ما يحققه الرياضي بالفوز في المسابقات الدولية هو "fame" أي الشهرة، وهو ما يفسر "dream of winning international competitions". و"resilience" مرونة، و"ancestor" سلف أو جد، و"competition" هي المسابقة نفسها لا ما يسعى إليه.',
        f: 'hope to achieve fame',
        nx: ['مرونة، وليست ما يحققه الفوز', 'سلف أو جد، ولا معنى لها هنا', '', 'المسابقة نفسها، وليست النتيجة التي يسعى إليها']
      },
      {
        q: 'Choose the correct answer from a, b, c and d:\n2) The teacher asked the stronger students to ................. their classmates with the difficult project.',
        o: ['assist', 'evolve', 'rent', 'inspire'],
        a: 0,
        k: 'app',
        src: HW4,
        w: '"assist their classmates with the difficult project" أي يساعدون زملاءهم في المشروع الصعب، وهو ما يطلبه المعلم عادة من الطلاب الأقوى. و"evolve" يتطور، و"rent" يستأجر، و"inspire" يلهم.',
        f: 'assist classmates with a project',
        nx: ['', 'يتطور، ولا يعني المساعدة', 'يستأجر، ولا معنى لها هنا', 'يلهم، وهو أقل دقة من المساعدة المطلوبة']
      },
      {
        q: 'Choose the correct answer from a, b, c and d:\n3) There is strong ................. between the two teams to win the championship.',
        o: ['institution', 'foundation', 'mobilization', 'competition'],
        a: 3,
        k: 'app',
        src: HW4,
        w: 'التنافس بين فريقين على البطولة هو "competition". و"institution" مؤسسة، و"foundation" أساس أو مؤسسة، و"mobilization" تعبئة، ولا واحدة تعني التنافس بين فريقين.',
        f: 'strong competition between two teams',
        nx: ['مؤسسة، ولا تعني التنافس', 'أساس أو مؤسسة، ولا تعني التنافس', 'تعبئة، ولا تعني التنافس', '']
      },
      {
        q: 'Choose the correct answer from a, b, c and d:\n4) I wish I ................. to the doctor earlier because my illness became worse.',
        o: ['go', 'had gone', 'went', 'have gone'],
        a: 1,
        k: 'app',
        src: HW4,
        w: 'الأسف على شيء لم يحدث في الماضي ("earlier" و"became worse") يحتاج الماضي التام بعد "I wish": "I wish I had gone to the doctor earlier". و"go" مضارع، و"went" تعبّر عن الحاضر، و"have gone" مضارع تام.',
        f: 'wish + had gone (regret about the past)',
        nx: ['مضارع، ولا يعبّر عن الأسف على الماضي', '', 'لا تعبّر عن الأسف على الماضي', 'مضارع تام، ولا يصح بعد wish هنا']
      },
      {
        q: 'Choose the correct answer from a, b, c and d:\n5) My grandfather ................. walk to work every day when he was young.',
        o: ['was used to', 'got used to', 'used to', 'used'],
        a: 2,
        k: 'app',
        src: HW4,
        w: '"used to + المصدر" تعبّر عن عادة في الماضي انتهت، ويؤكدها "when he was young". و"was used to" و"got used to" تعنيان التعوّد على شيء ويحتاجان بعدها صيغة -ing لا المصدر، و"used" وحدها بلا to لا تعبّر عن العادة.',
        f: 'used to walk = past habit',
        nx: ['تعني التعوّد وتحتاج -ing', 'تعني التعوّد وتحتاج -ing', '', 'بلا to، ولا تعبّر عن عادة ماضية']
      },
      {
        q: 'Choose the correct Arabic translation from a, b, c or d:\nYou should practise exercises regularly because they help you stay healthy, improve your physical fitness and give you more energy to do your daily activities.',
        o: [
          'يجب أن تمارس التمارين الرياضية بانتظام لأنها تساعدك على الحفاظ على صحتك، وتحسن لياقتك البدنية، وتمنحك المزيد من الطاقة للقيام بأنشطتك اليومية.',
          'يجب ألا تمارس التمارين الرياضية بانتظام لأنها تضر بصحتك، وتضعف لياقتك البدنية، وتمنعك من القيام بأنشطتك اليومية.',
          'يجب أن تمارس التمارين الرياضية أحيانًا لأنها تساعدك على فقدان صحتك، وتحسن لياقتك البدنية، وتقلل من الطاقة اللازمة لأنشطتك اليومية.',
          'يجب أن تتوقف عن ممارسة التمارين الرياضية لأنها تساعدك على الحفاظ على صحتك، وتزيد من لياقتك البدنية، وتمنحك المزيد من الطاقة للقيام بأنشطتك الأسبوعية.'
        ],
        a: 0,
        k: 'app',
        src: HW4,
        w: 'الاختيار الأول ينقل النص كما هو: "You should practise exercises regularly" أي يجب أن تمارسها بانتظام، و"help you stay healthy" تساعدك على الحفاظ على صحتك، و"improve your physical fitness" تحسن لياقتك البدنية، و"give you more energy to do your daily activities" تمنحك طاقة أكبر لأنشطتك اليومية.',
        f: 'option a keeps should + regularly + stay healthy + daily',
        nx: ['', 'نهي وضرر، وهو نقيض النص', 'أحيانًا وفقدان الصحة، وهو نقيض النص', 'توقف ونشاط أسبوعي، وهو نقيض النص']
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: BOXA + '1. My brother studies at a well-known educational ……………. in Cairo.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: institution.\n"a well-known educational institution" أي مؤسسة تعليمية معروفة، وهي المكان الذي يدرس فيه. والكلمات الباقية في الصندوق: domination وturned وresilience وcompetition، ولا واحدة تصف مكانًا للدراسة.',
        f: 'educational institution'
      },
      {
        q: BOXA + '2. The company’s …… of the market made it difficult for other businesses to compete.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: domination.\n"the company\'s domination of the market" أي سيطرة الشركة على السوق، وهي التي جعلت المنافسة صعبة على الآخرين، ويؤكدها "made it difficult for other businesses to compete".',
        f: 'domination of the market'
      },
      {
        q: BOXA + '3. Despite facing many difficulties, she showed great ….. and continued working hard.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: resilience.\n"showed great resilience" أي أظهرت قدرة كبيرة على الصمود والتعافي، وهو ما يناسب "Despite facing many difficulties ... continued working hard".',
        f: 'showed great resilience despite difficulties'
      },
      {
        q: BOXA + '4. The small project ………….. into a successful business after several years.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: turned.\nالفعل "turn into" يعني تحوّل إلى، و"turned into a successful business" أي تحوّل المشروع الصغير إلى عمل ناجح. وهو الفعل الوحيد في الصندوق الذي يأخذ "into".',
        f: 'turned into a successful business'
      },
      {
        q: BOXA + '5. The final match will be a tough ………….. between two talented teams.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الإجابة: competition.\n"a tough competition between two talented teams" أي منافسة قوية بين فريقين موهوبين. و"tough" و"between two teams" يحددان المعنى.',
        f: 'a tough competition between two teams'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: BOXB + '1. There is a growing ……………. for skilled workers in many modern companies.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: demand.\n"a growing demand for skilled workers" أي طلب متزايد على العمال المهرة، والتركيب "demand for" هو الصيغة الصحيحة.',
        f: 'growing demand for skilled workers'
      },
      {
        q: BOXB + '2. The manager set a clear ……… for the team to achieve by the end of the month.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: target.\n"set a clear target ... to achieve" أي حدد هدفًا واضحًا يسعى الفريق لتحقيقه. و"set" و"achieve" هما الفعلان اللذان يصحبان "target".',
        f: 'set a clear target to achieve'
      },
      {
        q: BOXB + '3. Ahmed works for an international …………. that helps poor families.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: organization.\n"an international organization that helps poor families" أي منظمة دولية تساعد الأسر الفقيرة، وهي الجهة التي يعمل بها شخص.',
        f: 'international organization helping poor families'
      },
      {
        q: BOXB + '4. After a long journey, we finally reached our ……………. and checked into the hotel.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: destination.\n"reached our destination" أي وصلنا إلى وجهتنا، ويؤكدها "After a long journey" و"checked into the hotel".',
        f: 'reached our destination'
      },
      {
        q: BOXB + '5. The shop owner checked the ……. to find out how many products were still available.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الإجابة: inventory.\n"checked the inventory" أي راجع جرد المخزون ليعرف كم بقي من المنتجات، وهو ما يفسره "how many products were still available".',
        f: 'checked the inventory of products'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: BOXC + '1. Many young people dream of working in ……………. and becoming pilots.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: aviation.\n"working in aviation" أي العمل في مجال الطيران، ويؤكده "becoming pilots".',
        f: 'aviation → pilots'
      },
      {
        q: BOXC + '2. Some families ………………… to provide their children with a better life.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: struggle.\n"struggle to provide" أي يكافحون أو يواجهون صعوبة في توفير حياة أفضل لأطفالهم. وهو الفعل الوحيد في الصندوق الذي يناسب هذا المعنى.',
        f: 'families struggle to provide'
      },
      {
        q: BOXC + '3. Reading a- an ………………. story can take you to exciting and unusual places.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: adventure.\n"an adventure story" أي قصة مغامرات، وهي التي تأخذك إلى أماكن مثيرة وغير معتادة. وملاحظة على الورقة: تُطبع "Reading a- an" وفيها تكرار لأداة النكرة، والصواب "Reading an"، ولا يتأثر بها الجواب.',
        f: 'an adventure story'
      },
      {
        q: BOXC + '4. Successful people can …………… others to work hard and achieve their goals.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: inspire.\n"inspire others to work hard" أي يلهمون الآخرين للعمل الجاد، والتركيب "inspire someone to do" هو الصيغة الصحيحة.',
        f: 'inspire others to work hard'
      },
      {
        q: BOXC + '5. My friend gave me a useful ……..……….. for a good restaurant in the city.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الإجابة: recommendation.\n"a useful recommendation for a good restaurant" أي توصية مفيدة بمطعم جيد، وهي الشيء الذي يقدمه صديق.',
        f: 'a useful recommendation for a restaurant'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 4, id: 'eng-hw4', lesson: lesson });
})();
