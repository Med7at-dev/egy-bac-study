/* English (first foreign language) — Second Secondary, Term 1, Week 3
   Source: ministry sheet, week 3. PDF pages: 2 = الأداء الصفي, 3 = الواجب المنزلي (novel questions),
   4 = التقييم الأسبوعي (Groups A, B, C: 3 MCQ + 1 translation each).
   Every answer and explanation is the app's own work (k:'app'); the sheet publishes no answer key.
   Two "TWO correct answers out of FIVE" items carried as written entries. Count this week: 2 (running total 4). */
(function () {
  var CP2 = 'الأداء الصفي — الأسبوع الثالث · PDF صفحة ٢';
  var HW3 = 'الواجب المنزلي (Around the World in Eighty Days) — الأسبوع الثالث · PDF صفحة ٣';
  var GA = 'التقييم الأسبوعي · Group (A) — الأسبوع الثالث · PDF صفحة ٤';
  var GB = 'التقييم الأسبوعي · Group (B) — الأسبوع الثالث · PDF صفحة ٤';
  var GC = 'التقييم الأسبوعي · Group (C) — الأسبوع الثالث · PDF صفحة ٤';

  var lesson = {
    id: 'eng-hw3',
    t: 'أوراق الأسبوع الثالث (صفي + منزلي + أسبوعي)',
    ch: 0,
    pg: '3',
    pdf: '3',
    sub: 'الوحدة الأولى: Egypt-Africa Cooperation — الأداء الصفي + الواجب المنزلي (أسئلة القصة) + التقييم الأسبوعي · PDF صفحات ٢ و٣ و٤',
    qs: [

      /* ===== الأداء الصفي — صفحة ٢: اختر إجابتين من خمس ===== */
      {
        q: 'Choose the TWO correct answers out of the FIVE options given:\n1) We want to empower individuals to get the skills needed. The antonyms of "empower" are ........... .\na) hinder   b) permit   c) allow   d) prevent   e) grant',
        kind: 'written',
        k: 'app',
        src: CP2,
        ans: 'الإجابتان الصحيحتان: a) hinder و d) prevent.\n"Empower" تعني تمنح الشخص القدرة على فعل شيء، كما في "We want to empower individuals to get the skills needed". ونقيضها ما يعني المنع أو الإعاقة: "hinder" يعوق، و"prevent" يمنع.\nأما b) permit وc) allow وe) grant فكلها تعني تسمح أو تمنح، أي أنها مرادفات للكلمة لا أضداد لها.',
        f: 'antonyms of empower = hinder, prevent'
      },
      {
        q: 'Choose the TWO correct answers out of the FIVE options given:\n2) The two brothers established their own business. The synonyms of "established" are ........... .\na) removed   b) set up   c) ruined   d) destroyed   e) based',
        kind: 'written',
        k: 'app',
        src: CP2,
        ans: 'الإجابتان الصحيحتان: b) set up و e) based.\n"Established their own business" تعني أسّسا مشروعهما الخاص، ومن مرادفات "establish": "set up" (يؤسس) و"base" (يقيم أو يؤسس على أساس).\nأما a) removed فمعناها أزال، وc) ruined أفسد، وd) destroyed دمّر، وكلها تعني الهدم والإزالة، أي نقيض التأسيس.',
        f: 'synonyms of established = set up, based'
      },

      /* ===== الأداء الصفي — صفحة ٢: اختر الإجابة الصحيحة ===== */
      {
        q: 'Egypt is offering ....... to African students who want to study at Egyptian universities.',
        o: ['school', 'scholar', 'scholarships', 'school shops'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'الفعل "offering" يحتاج مفعولًا هو الشيء الذي تُقدّمه مصر: "scholarships" أي منح دراسية، وهو ما يناسب "to African students who want to study at Egyptian universities". و"school" مدرسة، و"scholar" عالم أو باحث وهو شخص لا شيء يُمنح، و"school shops" لا معنى لها هنا.',
        f: 'offering scholarships to students',
        nx: ['مدرسة، ولا تُقدَّم كمنحة', 'عالم أو باحث، وهو شخص لا شيء يُمنح', '', 'لا معنى لها في هذه الجملة']
      },
      {
        q: 'Egypt serves as a strategic ...........between Africa, the Middle East, and Europe.',
        o: ['barrier', 'gateway', 'border', 'economy'],
        a: 1,
        k: 'app',
        src: CP2,
        w: 'التركيب "serves as a strategic gateway between" يعني أنها مدخل أو ممر استراتيجي بين القارات، وهو دور مصر الجغرافي. و"barrier" حاجز يمنع المرور، و"border" حدود سياسية بين دولتين لا بين ثلاث مناطق، و"economy" اقتصاد.',
        f: 'a strategic gateway between three regions',
        nx: ['حاجز يمنع المرور، وهو نقيض المدخل', '', 'حدود بين دولتين، ولا تصف موقعًا بين ثلاث مناطق', 'اقتصاد، وليس موقعًا جغرافيًا']
      },
      {
        q: '............are arrangements where two or more parties cooperate to advance their mutual interests.',
        o: ['Partnerships', 'Funding', 'Infrastructures', 'Yields'],
        a: 0,
        k: 'app',
        src: CP2,
        w: 'التعريف المطبوع "arrangements where two or more parties cooperate to advance their mutual interests" هو تعريف "Partnerships" أي الشراكات، وفيه كلمتا "cooperate" و"mutual interests". و"Funding" التمويل، و"Infrastructures" البنية الأساسية، و"Yields" العوائد أو المحاصيل.',
        f: 'partnerships = parties cooperate for mutual interests',
        nx: ['', 'التمويل، ولا يعني التعاون بين أطراف', 'البنية الأساسية، ولا تعني الاتفاق بين أطراف', 'العوائد، ولا تعني الشراكة']
      },
      {
        q: 'The two presidents agreed to hold a ...............in spring.',
        o: ['position', 'summit', 'priority', 'initiative'],
        a: 1,
        k: 'app',
        src: CP2,
        w: 'اجتماع الرئيسين يُسمى "summit" أي قمة: "agreed to hold a summit in spring". و"position" موقف أو مكانة، و"priority" أولوية، و"initiative" مبادرة، ولا واحدة منها تعني لقاء القادة.',
        f: 'presidents meet at a summit',
        nx: ['موقف أو مكانة، وليس لقاءً', '', 'أولوية، وليست اجتماعًا', 'مبادرة، وليست لقاءً بين رئيسين']
      },
      {
        q: 'The government should do more to .............sustainable agriculture.',
        o: ['import', 'avoid', 'promote', 'combat'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'المطلوب تشجيع الزراعة المستدامة: "promote sustainable agriculture". و"import" يستورد، و"avoid" يتجنب، و"combat" يحارب، ولا واحدة منها تعني التشجيع أو الدعم.',
        f: 'promote sustainable agriculture',
        nx: ['يستورد، ولا يعني التشجيع', 'يتجنب، وهو نقيض التشجيع', '', 'يحارب، وهو نقيض الدعم']
      },
      {
        q: 'They....................... a new bridge across the Nile now.',
        o: ['build', 'are building', 'is built', 'are built'],
        a: 1,
        k: 'app',
        src: CP2,
        w: 'كلمة "now" مع فاعل جمع "They" ومفعول "a new bridge" تحتاج المضارع المستمر المبني للمعلوم: "are building". و"build" مضارع بسيط لا يناسب "now"، و"is built" و"are built" مبنيان للمجهول، ولا يصحان هنا لأن المفعول "a new bridge" مذكور بعد الفعل.',
        f: 'now + plural subject + object → are building (active continuous)',
        nx: ['مضارع بسيط، ولا يناسب now', '', 'مبني للمجهول ومفرد، والمفعول مذكور بعده', 'مبني للمجهول، والمفعول مذكور بعده']
      },
      {
        q: 'English.................in many schools right now.',
        o: ['is teaching', 'are teaching', 'is being taught', 'is taught'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'الإنجليزية هي التي تُدرَّس ولا تدرّس غيرها، فالمطلوب المبني للمجهول، و"right now" تحتاج المضارع المستمر: "is being taught". و"is teaching" و"are teaching" مبنيان للمعلوم، و"is taught" مضارع بسيط مبني للمجهول ولا يناسب "right now".',
        f: 'right now + passive → is being taught',
        nx: ['مبني للمعلوم، ويعني أن الإنجليزية تدرّس غيرها', 'مبني للمعلوم وجمع، والفاعل مفرد', '', 'مبني للمجهول في المضارع البسيط، ولا يناسب right now']
      },
      {
        q: 'The roads................. because of the heavy rain today.',
        o: ['are cleaning', 'is being cleaned', 'are being cleaned', 'was cleaned'],
        a: 2,
        k: 'app',
        src: CP2,
        w: 'الطرق تُنظَّف ولا تنظف غيرها، فالمطلوب المبني للمجهول، و"today" مع الحدث الجاري تحتاج المضارع المستمر، والفاعل جمع: "are being cleaned". و"are cleaning" مبني للمعلوم، و"is being cleaned" مفرد، و"was cleaned" ماضٍ.',
        f: 'plural subject + passive continuous → are being cleaned',
        nx: ['مبني للمعلوم، ويعني أن الطرق تنظف غيرها', 'مفرد، والفاعل جمع', '', 'ماضٍ، والزمن مضارع']
      },

      /* ===== الواجب المنزلي — صفحة ٣: أسئلة القصة ===== */
      {
        q: 'AROUND THE WORLD IN EIGHTY DAYS\nAnswer the following question:\n1) Why do you think Fogg\'s interview with Passepartout was so short?',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'Because Fogg was a man of very few words who lived by strict routine. He did not need a long conversation: he wanted a servant who was exact and punctual, Passepartout arrived at the time Fogg had fixed, and his references were acceptable. Once those conditions were met, Fogg engaged him at once, so the interview ended almost as soon as it began.\n(نموذج إجابة مبني على أحداث القصة، فالورقة تضع الأسئلة دون نص.)',
        f: 'Fogg: few words, strict routine, wanted an exact servant → short interview'
      },
      {
        q: 'Answer the following question:\n2) What kind of jobs had Passepartout tried before?',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'He had tried many different jobs before he came to London. He had been a wandering singer, a circus rider, a gymnast and a fireman in Paris, and he had also worked as a servant. He was a man who had moved from one trade to another until he decided to settle down in a quiet, regular life with Fogg.\n(نموذج إجابة مبني على أحداث القصة.)',
        f: 'singer, circus rider, gymnast, fireman, servant'
      },
      {
        q: 'Answer the following question:\n3) What differences can you see between Fogg and Passepartout\'s personalities?',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'Fogg is calm, silent, exact and methodical. He does everything at the same hour every day and shows almost no emotion. Passepartout is the opposite: lively, talkative, curious and emotional. He acts quickly and expresses his feelings, while Fogg keeps his under control. Fogg plans everything in advance, whereas Passepartout often reacts to events as they happen.',
        f: 'Fogg: calm, exact, unemotional; Passepartout: lively, curious, emotional'
      },
      {
        q: 'Answer the following question:\n4) How important is punctuality in today\'s world compared to Fogg\'s time?',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'Punctuality matters at least as much today, and in some ways more. Work, schools, transport and business all run on exact times, and a delay in one place can affect people in another part of the world. In Fogg\'s time people depended on clocks and printed timetables, while today phones and alerts make it much easier to keep an appointment, so lateness is harder to excuse.\n(سؤال رأي، وهذا نموذج إجابة بتبرير.)',
        f: 'punctuality at least as important now; easier to keep, harder to excuse'
      },
      {
        q: 'Answer the following question:\n5) What might be the advantages and disadvantages of Fogg\'s Personality?',
        kind: 'written',
        k: 'app',
        src: HW3,
        ans: 'Advantages: he is completely reliable, he keeps his word, he plans carefully, and he stays calm in a crisis, which is why he could cross the world on a fixed timetable and why people trusted him.\nDisadvantages: he is rigid and cold, he finds it hard to show feeling or to change a plan, and people may see him as unfriendly or unsympathetic. His exactness is a strength at work and a weakness in close relationships.',
        f: 'advantages: reliable, calm, well planned; disadvantages: rigid, cold, inflexible'
      },

      /* ===== التقييم الأسبوعي · Group (A) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer:\n1) What is the last paragraph in the essay called?',
        o: ['Conclusion', 'Body paragraph', 'Introduction', 'Exposition'],
        a: 0,
        k: 'app',
        src: GA,
        w: 'الفقرة الأخيرة في المقال هي الخاتمة "Conclusion"، وفيها تُجمع الفكرة العامة. و"Body paragraph" فقرة من صلب الموضوع، و"Introduction" المقدمة وهي أول فقرة لا آخرها، و"Exposition" العرض.',
        f: 'last paragraph = conclusion',
        nx: ['', 'فقرة من صلب الموضوع، وليست الأخيرة', 'المقدمة، وهي أول فقرة', 'العرض، وليس اسمًا للفقرة الأخيرة']
      },
      {
        q: 'Choose the correct answer:\n2) The governor announced a new plan to ..............crime.',
        o: ['decide', 'improve', 'increase', 'reduce'],
        a: 3,
        k: 'app',
        src: GA,
        w: 'الخطة الجديدة تهدف إلى "reduce crime" أي تقليل الجريمة، وهذا هو المعنى المنطقي لخطة يعلنها المحافظ. و"decide" يقرر، و"improve" يحسّن، و"increase" يزيد، وهو نقيض المطلوب في خطة لمكافحة الجريمة.',
        f: 'plan to reduce crime',
        nx: ['يقرر، ولا يصح مع crime', 'يحسّن، ولا تُحسَّن الجريمة', 'يزيد، وهو نقيض هدف الخطة', '']
      },
      {
        q: 'Choose the correct answer:\n3) The teacher says that we ................... relative clauses next week.',
        o: ['studying', 'are studying', 'going to study', 'study'],
        a: 1,
        k: 'app',
        src: GA,
        w: 'الحدث مرتب ومتفق عليه في المستقبل القريب ("next week")، فيُعبَّر عنه بالمضارع المستمر: "are studying". و"studying" بلا فعل مساعد فلا تصح، و"going to study" بلا are (الصواب "are going to study")، و"study" مضارع بسيط لا يعبّر عن ترتيب مستقبلي. وملاحظة على الورقة: خيارات هذا السؤال مطبوعة بترتيب مقلوب (c ثم d ثم b ثم a) في الورقة المطبوعة.',
        f: 'future arrangement → present continuous: are studying',
        nx: ['بلا فعل مساعد', '', 'بلا are، والصواب are going to study', 'مضارع بسيط، ولا يعبّر عن ترتيب']
      },
      {
        q: 'Translate into Arabic:\n4) If you want to achieve success, you should make it on your own. You should also have patience, willingness, ambition and self-confidence.',
        kind: 'written',
        k: 'app',
        src: GA,
        ans: 'الترجمة: «إذا أردتَ أن تحقق النجاح، فعليك أن تصنعه بنفسك. وينبغي أن تتحلى أيضًا بالصبر والرغبة والطموح والثقة بالنفس.»\nملاحظات: "make it on your own" أي تحققه بنفسك دون الاعتماد على غيرك، و"willingness" الرغبة أو الاستعداد، و"self-confidence" الثقة بالنفس.',
        f: 'make it on your own = achieve it yourself; willingness = readiness'
      },

      /* ===== التقييم الأسبوعي · Group (B) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer:\n1) What is the first paragraph in the essay called?',
        o: ['Conclusion', 'Body paragraph', 'Introduction', 'Exposition'],
        a: 2,
        k: 'app',
        src: GB,
        w: 'الفقرة الأولى في المقال هي المقدمة "Introduction"، وفيها يُطرح الموضوع. و"Conclusion" الخاتمة وهي الأخيرة، و"Body paragraph" فقرة من صلب الموضوع، و"Exposition" العرض.',
        f: 'first paragraph = introduction',
        nx: ['الخاتمة، وهي الفقرة الأخيرة', 'فقرة من صلب الموضوع', '', 'العرض، وليس اسمًا للفقرة الأولى']
      },
      {
        q: 'Choose the correct answer:\n2) The government .....................a lot of charitable organizations financially.',
        o: ['supports', 'opposes', 'allows', 'protected'],
        a: 0,
        k: 'app',
        src: GB,
        w: 'الجملة تصف دعم الحكومة للجمعيات الخيرية ماليًا: "supports ... financially". و"opposes" تعارض، و"allows" تسمح، و"protected" ماضٍ لا يناسب الجملة التي تصف حقيقة عامة في المضارع.',
        f: 'supports charitable organizations financially',
        nx: ['', 'تعارض، وهو نقيض الدعم المالي', 'تسمح، ولا يعني دعمًا ماليًا', 'ماضٍ، والجملة تصف حقيقة عامة']
      },
      {
        q: 'Choose the correct answer:\n3) I can\'t see you this afternoon. My uncle ....................... us.',
        o: ['visits', 'is visiting', 'is going to visit', 'will visit'],
        a: 1,
        k: 'app',
        src: GB,
        w: 'زيارة العم مرتبة في وقت محدد اليوم ("this afternoon")، فالمضارع المستمر هو الأدق: "is visiting". و"visits" مضارع بسيط، و"is going to visit" تعبير عن نية، و"will visit" قرار لحظي أو توقع، وكلها أقل دقة من المضارع المستمر في الترتيب المؤكد.',
        f: 'fixed arrangement this afternoon → is visiting',
        nx: ['مضارع بسيط، ولا يعبّر عن ترتيب اليوم', '', 'نية، والزيارة مرتبة بالفعل', 'قرار لحظي أو توقع']
      },
      {
        q: 'Translate into Arabic:\n4) Some youth spend a long time on the internet nowadays unaware of the potential dangers there. They are vulnerable to many kinds of crimes.',
        kind: 'written',
        k: 'app',
        src: GB,
        ans: 'الترجمة: «يقضي بعض الشباب وقتًا طويلًا على الإنترنت في أيامنا هذه وهم غير مدركين للأخطار الكامنة فيه. وهم عرضة للكثير من أنواع الجرائم.»\nملاحظات: "unaware of" غير مدركين لـ، و"potential dangers" الأخطار المحتملة أو الكامنة، و"vulnerable to" عرضة لـ.',
        f: 'unaware of = not knowing; vulnerable to = likely to be harmed by'
      },

      /* ===== التقييم الأسبوعي · Group (C) — صفحة ٤ ===== */
      {
        q: 'Choose the correct answer:\n1) An essay has at least ........................',
        o: ['two sentences', 'three sentences', 'three paragraphs', 'just two topics'],
        a: 2,
        k: 'app',
        src: GC,
        w: 'المقال يتكون على الأقل من ثلاث فقرات: مقدمة ثم صلب الموضوع ثم خاتمة، فالإجابة "three paragraphs". و"two sentences" و"three sentences" عدد جمل لا فقرات، و"just two topics" لا تصف تركيب المقال.',
        f: 'essay = at least three paragraphs',
        nx: ['عدد جمل، والمقال يقاس بالفقرات', 'عدد جمل، والمقال يقاس بالفقرات', '', 'لا تصف تركيب المقال']
      },
      {
        q: 'Choose the correct answer:\n2) A new bridge ........................in our town now.',
        o: ['is being built', 'is building', 'building', 'is built'],
        a: 0,
        k: 'app',
        src: GC,
        w: 'الجسر يُبنى ولا يبني غيره، فالمطلوب المبني للمجهول، و"now" تحتاج المضارع المستمر: "is being built". و"is building" مبني للمعلوم، و"building" بلا فعل مساعد، و"is built" مضارع بسيط مبني للمجهول لا يناسب "now".',
        f: 'now + passive → is being built',
        nx: ['', 'مبني للمعلوم، ويعني أن الجسر يبني غيره', 'بلا فعل مساعد', 'مضارع بسيط، ولا يناسب now']
      },
      {
        q: 'Choose the correct answer:\n3) My friend\'s health has ............ since he started smoking.',
        o: ['decided', 'improved', 'increased', 'declined'],
        a: 3,
        k: 'app',
        src: GC,
        w: '"since he started smoking" يفسر النتيجة: صحته تدهورت، أي "has declined". و"decided" قرر، و"improved" تحسنت وهو نقيض المعنى، و"increased" زادت ولا تُستخدم لوصف تدهور الصحة.',
        f: 'health has declined since he started smoking',
        nx: ['قرر، ولا معنى لها مع الصحة', 'تحسنت، وهو نقيض ما تسبب به التدخين', 'زادت، ولا تصف تدهور الصحة', '']
      },
      {
        q: 'Translate into Arabic:\n4) Sports teach us discipline, value of time and team spirit which help us beat every challenge and achieve success in our life.',
        kind: 'written',
        k: 'app',
        src: GC,
        ans: 'الترجمة: «تُعلّمنا الرياضة الانضباط وقيمة الوقت وروح الفريق، وهي أمور تساعدنا على التغلب على كل تحدٍّ وتحقيق النجاح في حياتنا.»\nملاحظات: "discipline" الانضباط، و"team spirit" روح الفريق، و"beat every challenge" التغلب على كل تحدٍّ.',
        f: 'discipline, value of time, team spirit → beat challenges'
      }
    ]
  };

  MZK.register({ grade: '2', subject: 'eng', week: 3, id: 'eng-hw3', lesson: lesson });
})();
