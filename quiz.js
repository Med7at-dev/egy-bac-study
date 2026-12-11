// ===== اختبارات الدروس =====
// الأسئلة بقت بتتبني من كتب البكالوريا المصرية في packs/ وتتسجل في QUIZ.
// كل سؤال معاه صفحة الكتاب وصفحة الـ PDF.
// الوزارة مش منزّلة مفتاح إجابة للأسئلة دي، فالحقل k = 'app' معناه:
// الإجابة الصح والشرح من التطبيق، ومكتوب كده على الشاشة. مش منقولين عن الوزارة.
// w = الشرح بكلام عربي، f = الخطوات الحسابية (بتتعرض من الشمال لليمين لوحدها)،
// nx = شرح قصير لكل اختيار.
var QUIZ = {};;

function quizGrades() {
  var g = (typeof S !== 'undefined' && S.profile && S.profile.grade) ? S.profile.grade : '';
  return QUIZ[g] || {};
}
function quizLesson(id) {
  var by = quizGrades();
  if (id && id.indexOf('les:') === 0) {
    var p = id.split(':'), les = lesLesson(by, p[1], p[2]);
    if (les) return { sub: les.subName, src: les.src, l: les.l };
    return null;
  }
  for (var s in by) for (var i = 0; i < by[s].lessons.length; i++) if (by[s].lessons[i].id === id) return { sub: s, src: by[s].src, l: by[s].lessons[i] };
  return null;
}

/* ===== دروس المادة =====
   A subject with a lesson manifest (packs/lessons/<key>.json -> MZK.LESSONS) is
   navigated by lesson, not by week paper. The week survives only in each item's
   source line. A lesson with no sheet in this edition is shown as غير متاح and
   never opens a paper from another edition. */
function lesManifest(subKey) {
  var M = (typeof MZK !== 'undefined' && MZK.LESSONS) ? MZK.LESSONS[subKey] : null;
  return M || null;
}
function lesLessons(subKey) {
  var M = lesManifest(subKey);
  if (!M) return null;
  var by = quizGrades(), bucket = by[M.name], out = [];
  M.lessons.forEach(function (L) {
    var n = 0;
    if (bucket) (L.packs || []).forEach(function (pid) {
      bucket.lessons.forEach(function (l) { if (l.id === pid) n += (l.qs || []).length; });
    });
    var sheeted = (L.weeks || []).some(function (w) { return !!w.sheet; });
    out.push({ id: L.id, name: L.name, unit: L.unit, n: n, avail: sheeted, weeks: L.weeks || [], packs: L.packs || [] });
  });
  return { m: M, list: out };
}
function lesLesson(by, subKey, lesId) {
  var got = lesLessons(subKey);
  if (!got) return null;
  var want = null;
  got.list.forEach(function (x) { if (x.id === lesId) want = x; });
  if (!want) return null;
  var bucket = by[got.m.name], qs = [], srcs = [], first = null;
  if (bucket) want.packs.forEach(function (pid) {
    bucket.lessons.forEach(function (l) {
      if (l.id !== pid) return;
      if (!first) first = l;
      if (l.sub) srcs.push(l.sub);
      (l.qs || []).forEach(function (q) { qs.push(q); });
    });
  });
  var src = srcs.length ? srcs.join(' · ') : '';
  return {
    subName: got.m.name, src: src,
    l: {
      id: 'les:' + subKey + ':' + lesId, t: want.name, ch: first ? first.ch : 0,
      pg: first ? first.pg : '', pdf: first ? first.pdf : '', sub: src, qs: qs, lesId: lesId, unit: want.unit
    }
  };
}
function quizTotal() {
  var by = quizGrades(), n = 0, l = 0;
  for (var s in by) by[s].lessons.forEach(function (x) { n += x.qs.length; if (x.qs.length) l++; });
  return { q: n, l: l };
}
function enMode() { return (typeof LANG !== 'undefined' && LANG === 'en'); }
function qCount(n) {
  if (enMode()) return n === 1 ? '1 question' : n + ' questions';
  return n === 0 ? '' : n === 1 ? 'سؤال واحد' : n === 2 ? 'سؤالين' : ar(n) + ' أسئلة';
}
function qStatTxt(st) {
  if (!st.n) return '';
  return enMode() ? ' · answered ' + st.n + ', correct ' + st.ok : ' · جاوبت ' + ar(st.n) + '، صح ' + ar(st.ok);
}
function pgTxt(p) { return (enMode() ? 'book page ' : 'كتاب صفحة ') + p; }
