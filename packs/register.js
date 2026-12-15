/* packs/register.js — pack registration for Mozakarty.
   A pack file ends with:
     MZK.register({ grade:'2', subject:'phys', week:1, id:'phys-hw1', lesson:{...} });
   subject is the machine key from SUBJECTS below; the Arabic display name is also
   accepted so a stray display string can never create a phantom subject group.
   Nothing else in a pack may touch QUIZ directly. */
(function () {
  var SUBJECTS = [
    { key: 'arab',  name: 'اللغة العربية', ord: 1, src: 'الأداءات والتقييمات — اللغة العربية — البكالوريا المصرية — الصف الثاني — الجزء الأول' },
    { key: 'eng',   name: 'لغة أجنبية أولى (إنجليزي)', ord: 2, src: 'الأداءات والتقييمات — اللغة الأجنبية الأولى (إنجليزي) — البكالوريا المصرية — الصف الثاني — الجزء الأول' },
    { key: 'geo',  name: 'الجغرافيا', ord: 3, src: 'مكتبة الوزارة — أوراق جغرافيا تانية ثانوي، ترم أول ٢٠٢٦/٢٠٢٧' },
    { key: 'hist',  name: 'التاريخ', ord: 3, src: 'الأداءات والتقييمات — التاريخ الوطني — البكالوريا المصرية — الصف الثاني — الجزء الأول' },
    { key: 'chem',  name: 'الكيمياء', ord: 4, src: 'كتاب الوزارة — كيمياء تانية ثانوي، ترم أول ٢٠٢٦/٢٠٢٧' },
    { key: 'phys',  name: 'الفيزياء', ord: 4, src: 'الأداءات والتقييمات — الفيزياء — البكالوريا المصرية — الصف الثاني — الجزء الأول' },
    { key: 'mathp', name: 'الرياضيات', ord: 4, src: 'كتاب الوزارة — البكالوريا المصرية، الصف الثاني، الرياضيات (مسار الطب وعلوم الحياة)' },
    { key: 'prog',  name: 'البرمجة والذكاء الاصطناعي', ord: 4, src: 'مكتبة الوزارة — أوراق برمجة تانية ثانوي، ترم أول ٢٠٢٦/٢٠٢٧' },
    { key: 'fin',   name: 'الثقافة المالية', ord: 5, src: 'مكتبة الوزارة — أوراق ثقافة مالية تانية ثانوي، ترم أول ٢٠٢٦/٢٠٢٧' }
  ];
  var wk = {};                                   // lesson id -> week, kept off the lesson object

  function resolve(s) {
    for (var i = 0; i < SUBJECTS.length; i++) {
      if (SUBJECTS[i].key === s || SUBJECTS[i].name === s) return SUBJECTS[i];
    }
    return null;
  }
  function srcOf(name) {
    for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].name === name) return SUBJECTS[i].src;
    return 'مكتبة الوزارة';
  }
  function ord(name) {
    for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].name === name) return SUBJECTS[i].ord;
    return 99;
  }
  function bucket(grade, name) {
    if (typeof QUIZ === 'undefined') return null;
    var g = QUIZ[grade] || (QUIZ[grade] = {});
    var b = g[name];
    if (!b) b = g[name] = { src: srcOf(name), lessons: [] };
    return b;
  }

  // lesson tagging: which curriculum lesson each pack's items belong to.
  // Only History is tagged so far; the map is filled from packs/lessons/<subject>.json.
  var LESSON_OF = { 'hist-hw1': 'hi2-01', 'hist-hw2': 'hi2-01', 'hist-hw3': 'hi2-02', 'hist-hw6': 'hi2-03', 'hist-hw7': 'hi2-04', 'hist-hw8': 'hi2-04', 'hist-hw9': 'hi2-05', 'hist-hw10': 'hi2-05', 'hist-hw11': 'hi2-06', 'hist-hw12': 'hi2-06', 'hist-hw13': 'hi2-07' };
  function stampLessons(lesson) {
    var les = LESSON_OF[lesson.id];
    if (!les || !lesson.qs) return;
    for (var i = 0; i < lesson.qs.length; i++) if (!lesson.qs[i].les) lesson.qs[i].les = les;
  }

  var MZK = (typeof window !== 'undefined' && window.MZK) || {};
  MZK.packs = MZK.packs || [];
  MZK.SUBJECTS = SUBJECTS;
  MZK.ord = ord;

  MZK.register = function (pack) {
    if (!pack || !pack.lesson || !pack.lesson.id) throw new Error('MZK.register: pack needs lesson.id');
    if (pack.track && !pack.lesson.track) pack.lesson.track = pack.track;   // كل باك بيحمل مساره
    var sub = resolve(pack.subject);
    if (!sub) {
      if (typeof console !== 'undefined') console.error('MZK.register: unknown subject "' + pack.subject + '" in ' + pack.lesson.id + ' - pack skipped');
      return { ok: false, error: 'unknown subject' };
    }
    var b = bucket(pack.grade || '2', sub.name);
    if (!b) throw new Error('MZK.register: QUIZ is not loaded');
    for (var i = 0; i < b.lessons.length; i++) {
      if (b.lessons[i].id === pack.lesson.id) return { ok: false, dup: true };
    }
    stampLessons(pack.lesson);
    if (pack.week !== undefined && pack.week !== null) wk[pack.lesson.id] = +pack.week;
    b.lessons.push(pack.lesson);
    // order registered packs by week inside the slots they occupy; every other lesson keeps its place
    var slots = [], known = [];
    b.lessons.forEach(function (l, i) { if (wk[l.id] !== undefined) { slots.push(i); known.push(l); } });
    if (known.length > 1) {
      known.sort(function (x, y) { return wk[x.id] - wk[y.id]; });
      slots.forEach(function (pos, k) { b.lessons[pos] = known[k]; });
    }
    MZK.packs.push({ subject: sub.key, name: sub.name, week: pack.week, id: pack.lesson.id, track: pack.lesson.track || null });
    return { ok: true };
  };

  if (typeof window !== 'undefined') window.MZK = MZK;
  if (typeof globalThis !== 'undefined') globalThis.MZK = MZK;
})();
