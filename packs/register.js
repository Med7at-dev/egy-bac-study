/* packs/register.js — pack registration for Mozakarty.
   A pack file ends with:
     MZK.register({ grade:'2', subject:'الكيمياء', week:9, id:'chem-hw9',
                    src:'مكتبة الوزارة (اختياري)', lesson:{...} });
   Nothing else in a pack may touch QUIZ directly. */
(function () {
  var wk = {};                                  // lesson id -> week, kept off the lesson object

  function bucket(grade, subject, src) {
    if (typeof QUIZ === 'undefined') return null;
    var g = QUIZ[grade] || (QUIZ[grade] = {});
    var b = g[subject];
    if (!b) b = g[subject] = { src: src || 'مكتبة الوزارة', lessons: [] };
    else if (src && !b.src) b.src = src;
    return b;
  }

  var MZK = (typeof window !== 'undefined' && window.MZK) || {};
  MZK.packs = MZK.packs || [];

  MZK.register = function (pack) {
    if (!pack || !pack.lesson || !pack.lesson.id) throw new Error('MZK.register: pack needs lesson.id');
    if (!pack.subject) throw new Error('MZK.register: pack needs a subject');
    var b = bucket(pack.grade || '2', pack.subject, pack.src);
    if (!b) throw new Error('MZK.register: QUIZ is not loaded');
    for (var i = 0; i < b.lessons.length; i++) {
      if (b.lessons[i].id === pack.lesson.id) return { ok: false, dup: true };
    }
    if (pack.week !== undefined && pack.week !== null) wk[pack.lesson.id] = +pack.week;
    b.lessons.push(pack.lesson);
    // order registered packs by week inside the slots they occupy; every other lesson keeps its place
    var slots = [], known = [];
    b.lessons.forEach(function (l, i) { if (wk[l.id] !== undefined) { slots.push(i); known.push(l); } });
    if (known.length > 1) {
      known.sort(function (x, y) { return wk[x.id] - wk[y.id]; });
      slots.forEach(function (pos, k) { b.lessons[pos] = known[k]; });
    }
    MZK.packs.push({ subject: pack.subject, week: pack.week, id: pack.lesson.id });
    return { ok: true };
  };

  if (typeof window !== 'undefined') window.MZK = MZK;
  if (typeof globalThis !== 'undefined') globalThis.MZK = MZK;
})();
