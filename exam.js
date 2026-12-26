// ===== الامتحانات التفاعلية =====
// امتحان لكل مادة لوحدها: نص الدرجات اختياري ونصها مقالي، والدرجات محسوبة بالدرجات
// مش بعدد الأسئلة. الأسئلة كلها من اللي موجود في التطبيق من كتب الوزارة، ومفيش سؤال
// بيتألف هنا. الاختياري بيتصحح لوحده، والمقالي بيتحل في خانة كتابة وبيتصحح بمقارنة
// إجابة الطالب بالإجابة النموذجية، والطالب هو اللي بيحدد درجته. مفيش تصحيح تلقائي
// للمقالي، ومبنقولش إن فيه.
var EXAMS = {
  mcqN: 20, mcqMk: 1,     // ٢٠ اختياري × درجة = ٢٠ درجة
  essN: 5, essMk: 4,      // ٥ مقالي × ٤ درجات = ٢٠ درجة
  essOnlyN: 10,           // مادة ملهاش اختياري: ١٠ مقالي × ٤ = ٤٠ درجة
  perSub: 10,             // ١٠ امتحانات لكل مادة في الترم
  // مفتاح واحد لمدى المواد اللي بتظهر في الامتحانات:
  // 'all' = كل مادة علّمها خلصت · 'elective' = مواد المسار الاختيارية بس
  scope: 'all',
  // المستويات: كل ورقة بتاخد مستوى واحد، والترتيب ده بيلف على المستويات المتاحة في
  // المادة. لو مستوى مالوش ولا سؤال في بنك الطالب، بيتشال من اللفة والكارت بيقول كده.
  tierOrder: ['easy', 'normal', 'hard']
};

function exGrade() { return (S.profile && S.profile.grade) || '2'; }
function exFinMap() {
  if (!S.fin || typeof S.fin !== 'object') S.fin = {};
  var g = exGrade();
  if (!S.fin[g] || typeof S.fin[g] !== 'object') S.fin[g] = {};
  return S.fin[g];
}
function exFinSet(sub, v) {
  var m = exFinMap();
  if (v === null) delete m[sub]; else m[sub] = v ? 1 : 0;
  save();
}
// علّمها الطالب خلصت؟ لو مفيش علامة، وكل دروس المنهج متعلمة، بتتحسب خلصت
// (ده اللي بيخليها مسبقة لو المنهج ١٠٠٪، والطالب يقدر يلغيها بضغطة).
function exFin(sub) {
  var m = exFinMap();
  if (m[sub] !== undefined) return !!m[sub];
  var p = progress(sub);
  return !!(p.total && p.pct === 100);
}
function exFinDerived(sub) {
  var m = exFinMap();
  return m[sub] === undefined && exFin(sub);
}
function exIsElective(sub) {
  var tr = track(S.profile.track);
  if (!tr) return false;
  if (S.profile.elective === sub) return true;
  return (tr.el || []).indexOf(sub) >= 0;
}
// المواد اللي ليها أسئلة في التطبيق، من مواد الطالب نفسه (الصف والمسار والاختيار)
function exSubjects() {
  var by = quizGrades(), out = [], mine = [];
  try { mine = subjectsFor(S.profile) || []; } catch (e) { mine = []; }
  mine.forEach(function (s) { if (by[s] && by[s].lessons && by[s].lessons.length) out.push(s); });
  if (EXAMS.scope === 'elective') out = out.filter(exIsElective);
  return out;
}
// ===== مصدر الأسئلة =====
// الامتحان بيسحب أسئلة من كتاب المدرسة وكتاب الأداءات والتقييمات بتاع البكالوريا بس.
// 'book': باكات المادة اتحوّلت من صفحات الكتاب (رأس كل باك فيه المرجع، وأرقام الصفحات
//         في الـ CHANGELOG)، فأسئلتها من الكتاب.
// 'item': كل سؤال لازم يكون معاه سطر مصدر بصفحة الكتاب، وأي سؤال مكتوب عليه إنه من
//         إعداد التطبيق بيتشال.
// أي مادة مش في الجدول ده أسئلتها مش من الكتاب، فمفيش امتحان فيها لحد ما تتحول.
var EX_SRC = { 'الرياضيات': 'book', 'الفيزياء': 'book', 'التاريخ': 'item', 'اللغة العربية': 'item', 'لغة أجنبية أولى (إنجليزي)': 'item' };
function exSrcOk(sub, lessonId, q) {
  if (/إعداد التطبيق|عمل التطبيق/.test(String((q && q.src) || ''))) return false;
  var k = EX_SRC[sub];
  if (k === 'book') return true;
  if (k === 'item') return !!String((q && q.src) || '').trim();
  return false;
}
// الدروس اللي الطالب علّم إنه خلصها في المادة دي (بالعنوان، لأن ده اللي بيربط
// قائمة المنهج اللي عنده بدروس الباكدج اللي فيها الأسئلة).
function exDoneTitles(sub) {
  var out = {}, rows = lessonsOf(sub), any = false;
  rows.forEach(function (r) { if (r && r.done) { out[String(r.t || '').trim()] = 1; any = true; } });
  out.__any = any;
  return out;
}
function exPool(sub) {
  var by = quizGrades(), b = by[sub], pool = { mcq: [], ess: [], scope: 'all' };
  if (!b) return pool;
  var done = exDoneTitles(sub);
  // القاعدة: السحب من الدروس المعلّمة خلصت بس. لو الطالب عامل المادة خلصت من غير
  // ما يعلّم ولا درس، بنسحب من المنهج كله وبنقول له ده على الكارت (مش في الخفاء).
  var only = !!done.__any;
  pool.scope = only ? 'done' : 'all';
  // لو مفيش درس في قائمة الطالب مطابق لدروس الكتاب، بنسحب من المنهج كله
  // وبنقول له ده على الكارت بدل ما نقفله من غير سبب مفهوم.
  if (only) {
    var match = 0;
    b.lessons.forEach(function (l) { if (done[String(l.t || '').trim()]) match++; });
    if (!match) pool.scope = 'nomatch';
  }
  b.lessons.forEach(function (l) {
    if (only && pool.scope === 'done' && !done[String(l.t || '').trim()]) return;
    (l.qs || []).forEach(function (q, i) {
      if (!exSrcOk(sub, l.id, q)) return; // سؤال مش من الكتاب مايدخلش امتحان
      if (q.kind === 'written') { pool.ess.push({ l: l.id, i: i, q: q, u: l.ch, t: exTierOf(sub, q, 'written') }); return; }
      if (!q.o || !q.o.length || typeof q.a !== 'number' || q.a < 0 || q.a >= q.o.length) return; // سؤال ناقص الإجابة مايدخلش امتحان
      pool.mcq.push({ l: l.id, i: i, q: q, u: l.ch, t: exTierOf(sub, q) });
    });
  });
  return pool;
}
// ===== تصنيف الصعوبة =====
// بالبنية مش بالطول: عدد الخطوات ونوع الشرط اللي لازم تكتشفه، مش طول النص.
// سهل = تعويض مباشر في قانون واحد · عادي = خطوة تحويل واحدة · صعب = خطوتين أو
// شرط مخفي أو شرط وجود (مميز، نصف قطر، شرط دائرة).
var EX_TIER_RULES = [
  // صعب: شرط وجود أو خطوتين
  ['hard', /أقصر مسافة|قيمة الثابت|تمثل دائرة|جذران حقيقيان|جذران موجبان|جذور المعادلة|مجموعة قيم|حلل|متطابقة|أثبت|باقي قسمة|باقي الجذور/],
  // سهل: تعويض مباشر في قانون واحد
  ['easy', /منتصف القطعة|المتماثلة|تقع في الربع|مجموع أول حدين|مجموع معاملات|قيمة ٥ ت|٥ ت<sup>٢/],
  // عادي: خطوة تحويل واحدة
  ['normal', /تقسم القطعة|محور السينات|مركز المثلث|يمر بالنقطة|الحد العام|علاقة التكرار|المستقيم الذي/]
];
// قواعد المقالي للمواد التانية. التصنيف فيها على المقالي بس، لأن بنك الاختيار
// في المواد دي مش فيه ٢٠ سؤال في أي مستوى يقدر يعمل ورقة لوحده.
var EX_TIER_RULES_ESS = {
  'اللغة العربية': [
    ['hard', /ناقش|قارن|حلّل|حلل|استنتج|قدّم حكم|علّق|قيّم|بيّن وجه/],
    ['easy', /^(ما|اذكر|عدّد|حدد|اكتب)\b|ما عناصر|ما الأمر|ما هما|ما هي/],
    ['normal', /اشرح|وضّح|علل|فسّر|بيّن/]
  ],
  'لغة أجنبية أولى (إنجليزي)': [
    ['hard', /write|discuss|explain|analyse|analyze|compare|evaluate|justify/i],
    ['easy', /complete|fill in|match|give the meaning|define/i],
    ['normal', /answer|describe|state|mention|why/i]
  ],
  'التاريخ': [
    ['hard', /ناقش|قارن|حلّل|حلل|استنتج|فسّر العلاقة|قدّم حكم|قيّم/],
    ['easy', /^(اذكر|عدّد|عرّف|ما|حدد)\b/],
    ['normal', /اشرح|وضّح|علل|بيّن|فسّر/]
  ],
  'الفيزياء': [
    ['hard', /استنتج|أثبت|توقّع|توقع|صمّم|حلّل|حلل|قارن|كيف يمكن أن تتحقق|برّر/],
    ['easy', /^(احسب|أوجد|ما|اذكر|عدّد|حدد)\b|احسب|أوجد قيمة/],
    ['normal', /لماذا|اشرح|فسّر|وضّح|صف|دلل/]
  ]
};
function exTierOf(sub, q, kind) {
  var t = String((q && q.q) || '');
  if (sub === 'الرياضيات') {
    if (kind === 'written') return '';       // الرياضيات متصنفة على الاختيار
    for (var i = 0; i < EX_TIER_RULES.length; i++) if (EX_TIER_RULES[i][1].test(t)) return EX_TIER_RULES[i][0];
    return 'normal';   // الافتراضي: عادي، وده مش ادعاء إنه متوسط مقيس
  }
  var rules = EX_TIER_RULES_ESS[sub];
  if (!rules || kind !== 'written') return '';   // الاختيار في المواد دي من غير تصنيف
  for (var j = 0; j < rules.length; j++) if (rules[j][1].test(t)) return rules[j][0];
  return 'normal';
}
var EX_TIER_NAME = { easy: 'سهل', normal: 'عادي', hard: 'صعب' };
function exHash(s) {
  var h = 5381, x = String(s || '');
  for (var i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
function exShuffle(a) {
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
// سحب موزّع على الدروس: بنلف على الدروس درس درس عشان الامتحان مايجيش كله من درس واحد
function exDraw(list, n) {
  var byLes = {}, order = [], out = [];
  list.forEach(function (x) { if (!byLes[x.l]) { byLes[x.l] = []; order.push(x.l); } byLes[x.l].push(x); });
  order.forEach(function (k) { exShuffle(byLes[k]); });
  exShuffle(order);
  while (out.length < n) {
    var got = false;
    for (var j = 0; j < order.length && out.length < n; j++) {
      if (byLes[order[j]].length) { out.push(byLes[order[j]].shift()); got = true; }
    }
    if (!got) break;
  }
  return out;
}
// سحب على كل المنهج: بنلف على الوحدات وحدة وحدة، وجوه كل وحدة على دروسها،
// فكل امتحان بياخد من كل وحدات المادة مش من جزء واحد منها.
function exDrawStrat(list, n) {
  var byUnit = {}, units = [], out = [];
  list.forEach(function (x) {
    var u = (x.u === undefined || x.u === null || x.u === '') ? '?' : String(x.u);
    if (!byUnit[u]) { byUnit[u] = { __order: [], __les: {} }; units.push(u); }
    var k = x.l;
    if (!byUnit[u].__les[k]) { byUnit[u].__les[k] = []; byUnit[u].__order.push(k); }
    byUnit[u].__les[k].push(x);
  });
  units.forEach(function (u) {
    var o = byUnit[u].__order;
    o.forEach(function (k) { exShuffle(byUnit[u].__les[k]); });
    byUnit[u].__order = exShuffle(o);
  });
  exShuffle(units);
  var guard = 0;
  while (out.length < n && guard < 200) {
    var got = false;
    for (var a = 0; a < units.length && out.length < n; a++) {
      var u = units[a], ord = byUnit[u].__order;
      for (var b = 0; b < ord.length; b++) {
        var arr = byUnit[u].__les[ord[b]];
        if (arr && arr.length) { out.push(arr.shift()); got = true; break; }
      }
    }
    if (!got) break;
    guard++;
  }
  return out;
}
function exUnitsOf(list) {
  var seen = {}, out = [];
  list.forEach(function (x) { var u = (x.u === undefined || x.u === null || x.u === '') ? '?' : String(x.u); if (!seen[u]) { seen[u] = 1; out.push(u); } });
  return out;
}
function exMins(nMcq, nEss) {
  var secs = nMcq * 45 + nEss * 180;
  return Math.max(20, Math.ceil(secs / 300) * 5);
}
function exQ(sub, it) {
  var by = quizGrades(), b = by[sub], l = null;
  if (!b || !it) return null;
  b.lessons.forEach(function (x) { if (x.id === it.l) l = x; });
  if (!l || !l.qs || !l.qs[it.i]) return null;
  var q = l.qs[it.i];
  if (it.h && exHash(q.q) !== it.h) return null;
  return { q: q, l: l };
}
function exPlan(sub) {
  var pool = exPool(sub), essOnly = !pool.mcq.length;
  var nMcq = Math.min(EXAMS.mcqN, pool.mcq.length);
  var nEss = Math.min(essOnly ? EXAMS.essOnlyN : EXAMS.essN, pool.ess.length);
  // الورقة بتنزل أقصر لو المتاح أقل، ومفيش سحب من أسئلة مستعملة بدل النقص.
  var short = nMcq < EXAMS.mcqN || (!essOnly && nEss < EXAMS.essN);
  // المستويات بتتحسب على الجزء اللي شايل التصنيف: الاختيار في الرياضيات،
  // والمقالي في المواد التانية. والمستوى بيتفعّل بس لو يقدر يملّي حصته كاملة.
  var tierOnMcq = (sub === 'الرياضيات');
  var byTier = { easy: 0, normal: 0, hard: 0 };
  (tierOnMcq ? pool.mcq : pool.ess).forEach(function (x) { if (byTier[x.t] !== undefined) byTier[x.t]++; });
  // المستوى بيتفعّل لو يقدر يملّي نص حصته على الأقل؛ والباقي بيتكمّل من غيره
  // ويتكتب على الكارت. أقل من كده بيتشال ويقول للطالب إنه مش كفاية.
  var need = Math.max(1, Math.ceil((tierOnMcq ? nMcq : nEss) / 2));
  var tiersOn = EXAMS.tierOrder.filter(function (t) { return byTier[t] >= need; });
  var tiersOff = EXAMS.tierOrder.filter(function (t) { return byTier[t] > 0 && byTier[t] < need; });
  return { pool: pool, essOnly: essOnly, nMcq: nMcq, nEss: nEss, short: short, byTier: byTier, tiersOn: tiersOn, tiersOff: tiersOff, tierOnMcq: tierOnMcq,
    ok: nMcq + nEss > 0 && (essOnly ? nEss > 0 : (nMcq > 0 && nEss > 0)) };
}
// أقصى عدد امتحانات كاملة من غير تكرار سؤال في نفس المادة: البنك بيسمح بكام ورقة كاملة
function exCeil(sub) {
  var pl = exPlan(sub);
  if (!pl.ok) return 0;
  var perEss = pl.essOnly ? EXAMS.essOnlyN : EXAMS.essN;
  var byMcq = pl.essOnly ? 99 : Math.floor(pl.pool.mcq.length / EXAMS.mcqN);
  var byEss = Math.floor(pl.pool.ess.length / perEss);
  return Math.max(1, Math.min(byMcq, byEss));
}
// عدد الأوراق اللي بتظهر = اللي البنك يقدر يعمله فعلًا من غير تكرار، وبحد أقصى
// EXAMS.perSub. مفيش أزرار لأوراق فاضية.
function exSlots(sub) { var c = exCeil(sub); return c ? Math.min(EXAMS.perSub, c) : 0; }
function exPaperStore() {
  if (!S.ex || typeof S.ex !== 'object') S.ex = { cur: null, hist: [] };
  if (!S.ex.papers || typeof S.ex.papers !== 'object') S.ex.papers = {};
  return S.ex.papers;
}
function exPaper(sub, n) {
  var st = exPaperStore();
  if (!st[sub] || !Array.isArray(st[sub])) st[sub] = [];
  return st[sub][n] || null;
}
function exSetPaper(sub, n, obj) { var st = exPaperStore(); if (!st[sub]) st[sub] = []; st[sub][n] = obj; }
// أسئلة محجوزة في أوراق تانية لنفس المادة، عشان الامتحانات ما تتكررش
function exUsedHashes(sub, exceptN) {
  var st = exPaperStore(), used = {}, arr = st[sub] || [];
  arr.forEach(function (pp, i) { if (!pp || i === exceptN) return; (pp.items || []).forEach(function (it) { if (it && it.h) used[it.h] = 1; }); });
  return used;
}
// مفيش سحب من أسئلة اتاستعملت في ورقة تانية: لو المتاح الجديد أقل من المطلوب،
// الورقة بتطلع أقصر والكارت بيقول السبب. (التكرار الصامت اتشال.)
function exDrawFree(list, n, used) {
  var free = list.filter(function (x) { return !used[exHash(x.q.q)]; });
  return exDrawStrat(free, n);
}
function exStart(sub, n) {
  n = (n === undefined || n === null) ? 0 : n;
  var open = (S.ex && S.ex.cur && S.ex.cur.stage !== 'done') ? S.ex.cur : null;
  if (open && (open.sub !== sub || (open.slot || 0) !== n)) {
    U.exmsg = 'فيه امتحان مفتوح في ' + open.sub + ' (امتحان ' + ar((open.slot || 0) + 1) + '). كمّله أو الغيه الأول، وبعدها ابدأ امتحان تاني.';
    U.ex = false; render(); return;
  }
  var pl = exPlan(sub);
  if (!pl.ok) { U.exmsg = 'أسئلة المادة دي في التطبيق لسه مش كفاية لامتحان كامل.'; render(); return; }
  var slot = exPaper(sub, n);
  if (!slot || !slot.items || !slot.items.length || slot.state === 'done') {
    var used = exUsedHashes(sub, n), items = [];
    // الورقة بتاخد مستوى واحد: بنلف على المستويات المتاحة، والورقة رقم n تاخد
    // المستوى اللي دوره في اللفة. اللي ميقدرش يتملى من مستواه بيكمّل من التانيين
    // وبيتحسب كام سؤال جاي من برّه المستوى، والكارت بيقول الرقم ده للطالب.
    var want = '', mixed = 0;
    if (pl.tiersOn.length) want = pl.tiersOn[n % pl.tiersOn.length];
    // بندي الجزء اللي شايل التصنيف من مستوى الورقة، وبنكمّل من التانيين لو مش كفاية،
    // وبنسجّل كام سؤال جه من برّه المستوى عشان الكارت يقوله.
    function drawTiered(list, count) {
      if (!want) return exDrawFree(list, count, used);
      var same = [], rest = [];
      list.forEach(function (x) { (x.t === want ? same : rest).push(x); });
      var got = exDrawFree(same, count, used);
      if (got.length < count) {
        var fill = exDrawFree(rest, count - got.length, used);
        mixed += fill.length; got = got.concat(fill);
      }
      return got;
    }
    if (pl.tierOnMcq) {
      drawTiered(pl.pool.mcq, pl.nMcq).forEach(function (x) { items.push({ k: 'm', l: x.l, i: x.i, h: exHash(x.q.q), t: x.t }); });
    } else {
      exDrawFree(pl.pool.mcq, pl.nMcq, used).forEach(function (x) { items.push({ k: 'm', l: x.l, i: x.i, h: exHash(x.q.q) }); });
    }
    var essGot = pl.tierOnMcq ? exDrawFree(pl.pool.ess, pl.nEss, used) : drawTiered(pl.pool.ess, pl.nEss);
    essGot.forEach(function (x) { items.push({ k: 'e', l: x.l, i: x.i, h: exHash(x.q.q), t: x.t }); });
    // لو الورقة مسمّاة بمستوى ومفيش ولا سؤال من المستوى ده، بنسميها بالمستوى الغالب.
    if (want) {
      var cnt = { easy: 0, normal: 0, hard: 0 }, part = pl.tierOnMcq ? 'm' : 'e';
      items.forEach(function (x) { if (x.k === part && x.t) cnt[x.t]++; });
      if (!cnt[want]) {
        var best = want;
        EXAMS.tierOrder.forEach(function (t) { if (cnt[t] > cnt[best]) best = t; });
        if (cnt[best]) { want = best; mixed = items.filter(function (x) { return x.k === part; }).length - cnt[best]; }
      }
    }
    slot = { items: items, state: 'new', at: Date.now(), want: want, mixed: mixed };
    exSetPaper(sub, n, slot);
  }
  if (!S.ex || typeof S.ex !== 'object') S.ex = { cur: null, hist: [] };
  S.ex.cur = {
    sub: sub, slot: n, at: Date.now(), dl: Date.now() + exMins(pl.nMcq, pl.nEss) * 60000,
    mins: exMins(pl.nMcq, pl.nEss), essOnly: pl.essOnly,
    items: slot.items, ans: {}, txt: {}, mk: {}, stage: 'run'
  };
  U.exi = 0; U.exmsg = ''; U.ex = true;
  save(); window.scrollTo(0, 0); render();
}
function exTotals(cur) {
  var r = { score: 0, max: 0, mcq: 0, mcqMax: 0, ess: 0, essMax: 0 };
  (cur.items || []).forEach(function (it, i) {
    var g = exQ(cur.sub, it); if (!g) return;
    if (it.k === 'm') {
      r.mcqMax += EXAMS.mcqMk;
      if (cur.ans[i] === g.q.a) r.mcq += EXAMS.mcqMk;
    } else {
      r.essMax += EXAMS.essMk;
      var m = +cur.mk[i]; if (!isFinite(m)) m = 0;
      r.ess += Math.max(0, Math.min(EXAMS.essMk, Math.round(m)));
    }
  });
  r.score = r.mcq + r.ess; r.max = r.mcqMax + r.essMax;
  return r;
}
function exLeft(cur) { return Math.max(0, Math.round(((cur.dl || 0) - Date.now()) / 1000)); }
// أول سؤال لسه من غير إجابة، عشان لما يرجع لامتحان مفتوح يكمّل من مكانه
function exFirstOpen(cur) {
  var items = cur.items || [];
  for (var i = 0; i < items.length; i++) {
    if (items[i].k === 'e' ? !String(cur.txt[i] || '').trim() : cur.ans[i] === undefined) return i;
  }
  return items.length ? items.length - 1 : 0;
}
function exClockTick() {
  var el = document.getElementById('exclock'); if (!el) return;
  var cur = S.ex && S.ex.cur; if (!cur || cur.stage !== 'run') return;
  var left = exLeft(cur);
  if (left <= 0) { el.textContent = 'انتهى الوقت'; if (!U.exTimeUp) { U.exTimeUp = true; render(); } return; }
  var hh = Math.floor(left / 3600), mm = Math.floor((left % 3600) / 60), ss = left % 60;
  el.textContent = 'باقي ' + (hh ? ar(hh) + ' س ' : '') + ar(mm) + ' د ' + ar(ss) + ' ث';
}
function exTimer() {
  if (window.__ext) clearInterval(window.__ext);
  var cur = S.ex && S.ex.cur;
  if (!cur || cur.stage !== 'run' || !U.ex) return;
  exClockTick();
  window.__ext = setInterval(exClockTick, 1000);
}
function exSupplyTxt(pl) {
  if (!pl.pool.mcq.length && !pl.pool.ess.length) return 'مفيش أسئلة من الكتاب للمادة دي في التطبيق لحد دلوقتي';
  if (pl.essOnly) return 'مفيش أسئلة اختيار من متعدد للمادة دي في التطبيق لسه، فالامتحان مقالي كله: ' + ar(EXAMS.essOnlyN) + ' أسئلة × ' + ar(EXAMS.essMk) + ' درجات = ' + ar(EXAMS.essOnlyN * EXAMS.essMk) + ' درجة · ' + qzMinsTxt(exMins(0, EXAMS.essOnlyN));
  return 'الامتحان: ' + ar(pl.nMcq) + ' اختياري × ' + ar(EXAMS.mcqMk) + ' + ' + ar(pl.nEss) + ' مقالي × ' + ar(EXAMS.essMk) + ' = ' + ar(pl.nMcq * EXAMS.mcqMk + pl.nEss * EXAMS.essMk) + ' درجة · ' + qzMinsTxt(exMins(pl.nMcq, pl.nEss));
}
// سبب قِصر الورقة، بيتكتب للطالب على الكارت
function exShortTxt(pl) {
  var from = (pl.pool.scope === 'done') ? 'الدروس اللي علّمتها خلصت'
    : (pl.pool.scope === 'nomatch' ? 'مفيش درس في قائمتك مطابق لدروس الكتاب، فالورقة من المنهج كله' : 'مفيش درس معلّم خلصت، فالورقة من المنهج كله');
  if (pl.essOnly) return from + ' فيها ' + ar(pl.pool.ess.length) + ' سؤال مقالي، فالورقة ' + ar(pl.nEss) + ' سؤال مقالي بس.';
  return from + ' فيها ' + ar(pl.pool.mcq.length) + ' اختيار من متعدد و' + ar(pl.pool.ess.length) + ' مقالي، فالورقة ' + ar(pl.nMcq) + ' اختيار و' + ar(pl.nEss) + ' مقالي (بدل ' + ar(EXAMS.mcqN) + ' + ' + ar(EXAMS.essN) + ').';
}
function exLastTxt(sub) {
  var hist = (S.ex && S.ex.hist) || [];
  for (var i = 0; i < hist.length; i++) if (hist[i].sub === sub) {
    var h = hist[i], pc = h.max ? Math.round(h.score * 100 / h.max) : 0;
    return 'آخر امتحان: ' + ar(h.score) + ' من ' + ar(h.max) + ' (' + ar(pc) + '٪) · ' + esc(h.date || '');
  }
  return '';
}
// ===== كارت الامتحانات =====
function exSlotBtns(sub, cur) {
  var n = exSlots(sub), h = '', pl = exPlan(sub);
  for (var i = 0; i < n; i++) {
    var pp = exPaper(sub, i), open = cur && cur.sub === sub && (cur.slot || 0) === i && cur.stage !== 'done';
    var done = pp && pp.state === 'done' && pp.res;
    var lvl = (pp && pp.want) ? EX_TIER_NAME[pp.want] : (pl.tiersOn.length ? EX_TIER_NAME[pl.tiersOn[i % pl.tiersOn.length]] : '');
    var txt = 'امتحان ' + ar(i + 1) + (lvl ? ' · ' + lvl : '');
    if (done) txt += ' · ' + ar(pp.res.score) + '/' + ar(pp.res.max);
    else if (open) txt += ' · كمّل';
    h += '<button class="btn sec sm" type="button" data-x="exstart" data-v="' + esc(sub) + '" data-s="' + i + '">' + txt + '</button> ';
  }
  return h;
}
// سطر المستويات: المتاح في بنك الطالب فعلًا، والأوراق اللي اتسحبت وطلع فيها أسئلة
// من برّه مستواها — الرقم ده بيتقال مش بيتخبى.
function exTierTxt(sub, pl) {
  var part = pl.tierOnMcq ? 'الاختيار من متعدد' : 'المقالي';
  var h = '';
  if (!pl.tierOnMcq) h += 'المستوى في المادة دي بيتحدد من ' + part + ' (' + ar(pl.nEss) + ' أسئلة)، والاختياري فيها لسه من غير تصنيف. ';
  if (!pl.tiersOn.length) {
    h += 'مفيش مستوى في ' + part + ' يقدر يكوّن ورقة كاملة، فالأوراق من غير مستوى.';
  } else {
    h += 'المستويات في ' + part + ' من الدروس اللي علّمتها خلصت: ' +
      pl.tiersOn.map(function (t) { return EX_TIER_NAME[t] + ' ' + ar(pl.byTier[t]); }).join(' · ') + '.';
    var none = EXAMS.tierOrder.filter(function (t) { return !pl.byTier[t]; });
    var few = (pl.tiersOff || []);
    if (none.length) h += ' ' + none.map(function (t) { return EX_TIER_NAME[t]; }).join(' و') + ' مالوش أسئلة في بنكك، فمفيش ورقة بالمستوى ده.';
    if (few.length) h += ' ' + few.map(function (t) { return EX_TIER_NAME[t] + ' فيه ' + ar(pl.byTier[t]) + ' سؤال بس'; }).join(' · ') + '، مش كفاية لورقة كاملة.';
  }
  var mixed = [];
  for (var i = 0; i < exSlots(sub); i++) {
    var pp = exPaper(sub, i);
    if (pp && pp.mixed) mixed.push('امتحان ' + ar(i + 1) + ' (' + EX_TIER_NAME[pp.want] + ') فيه ' + ar(pp.mixed) + ' أسئلة من مستوى تاني');
  }
  if (mixed.length) h += ' ' + mixed.join(' · ') + '.';
  return h;
}
// سبب قِصر الورقة، بيتكتب للطالب على الكارت
function exShortTxt(pl) {
  var from = (pl.pool.scope === 'done') ? 'الدروس اللي علّمتها خلصت'
    : (pl.pool.scope === 'nomatch' ? 'مفيش درس في قائمتك مطابق لدروس الكتاب، فالورقة من المنهج كله' : 'مفيش درس معلّم خلصت، فالورقة من المنهج كله');
  if (pl.essOnly) return from + ' فيها ' + ar(pl.pool.ess.length) + ' سؤال مقالي، فالورقة ' + ar(pl.nEss) + ' سؤال مقالي بس.';
  return from + ' فيها ' + ar(pl.pool.mcq.length) + ' اختيار من متعدد و' + ar(pl.pool.ess.length) + ' مقالي، فالورقة ' + ar(pl.nMcq) + ' اختيار و' + ar(pl.nEss) + ' مقالي (بدل ' + ar(EXAMS.mcqN) + ' + ' + ar(EXAMS.essN) + ').';
}
function exLastTxt(sub) {
  var hist = (S.ex && S.ex.hist) || [];
  for (var i = 0; i < hist.length; i++) if (hist[i].sub === sub) {
    var h = hist[i], pc = h.max ? Math.round(h.score * 100 / h.max) : 0;
    return 'آخر امتحان: ' + ar(h.score) + ' من ' + ar(h.max) + ' (' + ar(pc) + '٪) · ' + esc(h.date || '');
  }
  return '';
}
// ===== كارت الامتحانات =====
function exSlotBtns(sub, cur) {
  var n = exSlots(sub), h = '', pl = exPlan(sub);
  for (var i = 0; i < n; i++) {
    var pp = exPaper(sub, i), open = cur && cur.sub === sub && (cur.slot || 0) === i && cur.stage !== 'done';
    var done = pp && pp.state === 'done' && pp.res;
    var lvl = (pp && pp.want) ? EX_TIER_NAME[pp.want] : (pl.tiersOn.length ? EX_TIER_NAME[pl.tiersOn[i % pl.tiersOn.length]] : '');
    var txt = 'امتحان ' + ar(i + 1) + (lvl ? ' · ' + lvl : '');
    if (done) txt += ' · ' + ar(pp.res.score) + '/' + ar(pp.res.max);
    else if (open) txt += ' · كمّل';
    h += '<button class="btn sec sm" type="button" data-x="exstart" data-v="' + esc(sub) + '" data-s="' + i + '">' + txt + '</button> ';
  }
  return h;
}
// سطر المستويات: المتاح في بنك الطالب فعلًا، والأوراق اللي اتسحبت وطلع فيها أسئلة
// من برّه مستواها — الرقم ده بيتقال مش بيتخبى.
function exTierTxt(sub, pl) {
  if (!pl.tiersOn.length) return '';
  var h = 'المستويات في الدروس اللي علّمتها خلصت: ' + pl.tiersOn.map(function (t) { return EX_TIER_NAME[t] + ' ' + ar(pl.byTier[t]); }).join(' · ');
  var off = EXAMS.tierOrder.filter(function (t) { return !pl.byTier[t]; });
  if (off.length) h += ' · ' + off.map(function (t) { return EX_TIER_NAME[t]; }).join(' و') + ' مالوش أسئلة في بنكك، فمفيش ورقة بالمستوى ده';
  var mixed = [];
  for (var i = 0; i < exSlots(sub); i++) {
    var pp = exPaper(sub, i);
    if (pp && pp.mixed) mixed.push('امتحان ' + ar(i + 1) + ' (' + EX_TIER_NAME[pp.want] + ') فيه ' + ar(pp.mixed) + ' أسئلة من مستوى تاني');
  }
  if (mixed.length) h += '. ' + mixed.join(' · ');
  return h + '.';
}

function examCard() {
  var subs = exSubjects(), cur = (S.ex && S.ex.cur) || null, h = '';
  h += '<section class="card lift"><h2>🎓 امتحان تفاعلي</h2>';
  h += '<p class="note">امتحان في مادة واحدة: نص الدرجات اختياري ونصها مقالي. الاختياري بيتصحح لوحده، والمقالي بتكتبه بإيدك وبعدها بتقارن إجابتك بالإجابة النموذجية وتحدد درجتك.</p>';
  h += '<p class="note">الأسئلة كلها من كتاب المدرسة وكتاب الأداءات والتقييمات بتاع البكالوريا. أي سؤال مش من الكتاب مش بيدخل الامتحان.</p>';
  if (cur && cur.stage !== 'done') {
    h += '<div class="callout pop"><b>امتحان مفتوح: ' + esc(cur.sub) + ' — امتحان ' + ar((cur.slot || 0) + 1) + '</b><p class="note">باقي من وقته ' + qzMinsTxt(Math.max(1, Math.round(exLeft(cur) / 60))) + '، وإجاباتك محفوظة.</p>' +
      '<div class="actions"><button class="btn" type="button" data-x="exresume">كمّل الامتحان</button> <button class="btn sec" type="button" data-x="exdrop">الغيه</button></div></div>';
  }
  if (!subs.length) {
    h += '<p class="note">مفيش مواد ليها أسئلة في التطبيق لصفك ومسارك لحد دلوقتي.</p></section>';
    return h + (U.exmsg ? '' : '');
  }
  h += '<p class="note">المواد اللي علّمت إنك خلصتها بس هي اللي بتظهر هنا. علّم المادة خلصت من المربع اللي جانبها.</p>';
  h += '<p class="note">كل مادة ليها لحد ' + ar(EXAMS.perSub) + ' امتحانات، وعدد الأوراق اللي بتظهر بيعتمد على أسئلة الدروس اللي علّمتها خلصت (ورقة كاملة = ' + ar(EXAMS.mcqN) + ' اختياري + ' + ar(EXAMS.essN) + ' مقالي، ومن غير تكرار سؤال). كل ورقة بتتسحب من الدروس اللي علّمت إنك خلصتها بس، وبتاخد من كل وحدة فيها. والسؤال مش بيتكرر بين ورقتين: لو الدروس اللي خلصتها أسئلتها أقل من ورقة كاملة، الورقة بتطلع أقصر وبيتكتب لك ليه.</p>';
  subs.forEach(function (sub) {
    var pl = exPlan(sub), fin = exFin(sub), der = exFinDerived(sub), last = exLastTxt(sub);
    var none = !pl.pool.mcq.length && !pl.pool.ess.length;
    var why = none ? 'أسئلة المادة دي في التطبيق لسه من إعداد التطبيق مش من الكتاب، فمش داخلة الامتحانات.'
      : (!fin ? 'علّمها خلصت عشان تقدر تمتحن فيها'
        : (!pl.ok ? 'مفيش أسئلة كفاية في الدروس اللي علّمتها خلصت'
          : (pl.short ? exShortTxt(pl) : '')));
    h += '<div class="row"><button class="check" type="button" data-x="exfin" data-v="' + esc(sub) + '" aria-pressed="' + (fin ? 'true' : 'false') + '" aria-label="خلصت المادة">' + (fin ? '✓' : '') + '</button>' +
      '<div class="grow"><b>' + esc(sub) + '</b>' + (none ? '' : '<small>' + esc(exSupplyTxt(pl)) + '</small>') +
      (why ? '<small>' + esc(why) + '</small>' : '') +
      (der ? '<small>محسوبة خلصت لأن كل دروس المنهج متعلمة.</small>' : '') +
      ((!none && pl.tiersOn && pl.tiersOn.length) ? '<small>' + esc(exTierTxt(sub, pl)) + '</small>' : '') +
      (last ? '<small>' + last + '</small>' : '') + '</div>' +
      (pl.ok ? '<div class="acts">' + exSlotBtns(sub, cur) + '</div>' : '<span class="tag">—</span>') + '</div>';
  });
  if (U.exmsg) h += '<div class="callout pop">' + esc(U.exmsg) + '</div>';
  h += '</section>';
  return h;
}
// ===== شاشة الامتحان =====
function exNavBar(cur, i, up) {
  var h = '<div class="exnav">';
  (cur.items || []).forEach(function (it, n) {
    var done = it.k === 'e' ? !!String(cur.txt[n] || '').trim() : cur.ans[n] !== undefined;
    h += '<button class="exnb' + (n === i ? ' cur' : '') + (done ? ' ans' : '') + '" type="button" data-x="exjump" data-v="' + n + '" aria-label="سؤال ' + ar(n + 1) + '">' + ar(n + 1) + '</button>';
  });
  return h + '</div>';
}
function viewExam() {
  var cur = S.ex && S.ex.cur;
  if (!cur) return examCard();
  if (cur.stage === 'done') return exResult(cur);
  if (cur.stage === 'mark') return exMarking(cur);
  var items = cur.items || [], i = U.exi || 0, g = null;
  if (i < 0) i = 0; if (i >= items.length) i = items.length - 1;
  g = exQ(cur.sub, items[i]);
  while (!g && i < items.length - 1) { i++; g = exQ(cur.sub, items[i]); }
  U.exi = i;
  var up = exLeft(cur) <= 0;
  var h = '<section class="card lift"><h2>🎓 ' + esc(cur.sub) + ' — امتحان ' + ar((cur.slot || 0) + 1) + '</h2>';
  h += '<p class="note">سؤال ' + ar(i + 1) + ' من ' + ar(items.length) + ' · <span id="exclock" class="exclock">—</span></p>';
  h += '<div class="qbar"><i style="width:' + Math.round(((i + 1) * 100) / Math.max(1, items.length)) + '%"></i></div>';
  if (up) h += '<div class="callout qbad"><b>انتهى الوقت.</b> إجاباتك محفوظة. سلّم الامتحان.</div>';
  if (!g) {
    h += '<p class="note">الأسئلة دي اتغيرت في تحديث للتطبيق. الغي الامتحان وابدأه من جديد.</p>' +
      '<button class="btn" type="button" data-x="exdrop">الغي الامتحان</button></section>';
    return h;
  }
  var q = g.q;
  h += '<div class="qtext">' + rx(bd(q.q)) + '</div>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '');
  if (items[i].k === 'e') {
    h += '<div class="label">إجابتك</div><textarea class="exta" id="extxt" rows="7" placeholder="اكتب إجابتك هنا" ' + (up ? 'readonly' : '') + '>' + esc(cur.txt[i] || '') + '</textarea>';
    h += '<p class="note">الإجابة النموذجية بتظهر بعد التسليم، وانت اللي بتحدد درجتك عليها.</p>';
  } else {
    h += '<div class="opts">';
    (q.o || []).forEach(function (o, k) {
      var sel = cur.ans[i] === k;
      h += '<button class="opt' + (sel ? ' sel' : '') + '" type="button" data-x="expick" data-v="' + k + '" aria-pressed="' + (sel ? 'true' : 'false') + '"' + (up ? ' disabled' : '') + '><i>' + 'أبجد'.charAt(k) + '</i><span>' + esc(bd(o)) + '</span></button>';
    });
    h += '</div>';
  }
  h += exNavBar(cur, i, up);
  h += '<div class="exacts">';
  if (i > 0) h += '<button class="btn sec" type="button" data-x="exprev">السابق</button> ';
  if (i < items.length - 1) h += '<button class="btn" type="button" data-x="exnext">التالي</button> ';
  if (i === items.length - 1) h += '<button class="btn" type="button" data-x="exsub">سلّم الامتحان</button> ';
  h += '<button class="btn ghost" type="button" data-x="exback">رجوع</button></div>';
  if (U.exmsg) h += '<div class="callout pop">' + esc(U.exmsg) + '</div>';
  return h + '</section>';
}
// ===== تصحيح المقالي =====
function exMarking(cur) {
  var t = exTotals(cur), h = '';
  h += '<section class="card lift"><h2>تصحيح ' + esc(cur.sub) + '</h2>';
  h += '<div class="resrow"><div><b>' + ar(t.mcq) + '</b><span>الاختياري من ' + ar(t.mcqMax) + '</span></div><div><b>' + ar(t.ess) + '</b><span>المقالي من ' + ar(t.essMax) + '</span></div></div>';
  h += '<p class="note">الاختياري اتصحح لوحده. تحت كل سؤال مقالي إجابتك والإجابة النموذجية، وحدد درجة السؤال من صفر لـ' + ar(EXAMS.essMk) + '.</p>';
  (cur.items || []).forEach(function (it, i) {
    if (it.k !== 'e') return;
    var g = exQ(cur.sub, it); if (!g) return;
    var mk = +cur.mk[i]; if (!isFinite(mk)) mk = 0;
    h += '<div class="exmark"><div class="qtext">' + rx(bd(g.q.q)) + '</div>';
    h += '<div class="label">إجابتك</div><div class="exans">' + (String(cur.txt[i] || '').trim() ? esc(cur.txt[i]).replace(/\n/g, '<br>') : '<span class="note">مفيش إجابة</span>') + '</div>';
    h += '<div class="label">الإجابة النموذجية</div><div class="why">' + supLines(g.q.ans) + '</div>';
    h += '<div class="label">درجة السؤال</div><div class="exstep">';
    for (var m = 0; m <= EXAMS.essMk; m++) {
      h += '<button class="exsbtn' + (m === mk ? ' on' : '') + '" type="button" data-x="exmk" data-v="' + i + ':' + m + '" aria-pressed="' + (m === mk ? 'true' : 'false') + '">' + ar(m) + '</button>';
    }
    h += '</div></div>';
  });
  h += '<button class="btn" type="button" data-x="exsave">احفظ الدرجة</button> <button class="btn ghost" type="button" data-x="exback">رجوع</button>';
  if (U.exmsg) h += '<div class="callout pop">' + esc(U.exmsg) + '</div>';
  return h + '</section>';
}
function exResult(cur) {
  var t = cur.res || exTotals(cur), pc = t.max ? Math.round(t.score * 100 / t.max) : 0, h = '';
  h += '<section class="card lift res"><h2>نتيجة ' + esc(cur.sub) + '</h2>';
  h += '<div class="resbig"><b>' + ar(pc) + '٪</b><span>' + ar(t.score) + ' من ' + ar(t.max) + '</span></div>';
  h += '<div class="resrow"><div><b>' + ar(t.mcq) + '</b><span>اختياري من ' + ar(t.mcqMax) + '</span></div><div><b>' + ar(t.ess) + '</b><span>مقالي من ' + ar(t.essMax) + '</span></div></div>';
  h += '<p class="note">الدرجة اتسجلت في «اختبارات سابقة» وهتظهر في اتجاه درجاتك.</p>';
  h += '<button class="btn" type="button" data-x="exback">رجوع للامتحانات</button></section>';
  return h;
}
function exSubmit(cur) {
  var blank = 0;
  (cur.items || []).forEach(function (it, i) { if (it.k === 'e' && !String(cur.txt[i] || '').trim()) blank++; });
  if (blank) {
    U.exmsg = 'لسه فيه ' + ar(blank) + ' سؤال مقالي من غير إجابة. لازم تجاوب كل الأسئلة المقالية قبل التسليم.';
    render(); return;
  }
  cur.stage = 'mark'; U.exmsg = ''; save(); window.scrollTo(0, 0); render();
}
function exSave(cur) {
  var t = exTotals(cur), date = dkey(new Date());
  cur.res = t; cur.stage = 'done'; cur.savedAt = Date.now();
  if (!S.ex || typeof S.ex !== 'object') S.ex = { cur: cur, hist: [] };
  S.ex.hist = Array.isArray(S.ex.hist) ? S.ex.hist : [];
  S.ex.hist.unshift({ sub: cur.sub, at: Date.now(), date: date, score: t.score, max: t.max, mcq: t.mcq, mcqMax: t.mcqMax, ess: t.ess, essMax: t.essMax });
  S.ex.hist = S.ex.hist.slice(0, 30);
  S.papers = Array.isArray(S.papers) ? S.papers : [];
  S.papers.push({ id: Date.now(), sub: cur.sub, score: t.score, max: t.max, date: date });
  var _sl = exPaper(cur.sub, cur.slot || 0) || { items: cur.items, at: Date.now() };
  _sl.state = 'done'; _sl.res = t; _sl.date = date;
  exSetPaper(cur.sub, cur.slot || 0, _sl);
  save(); window.scrollTo(0, 0); render();
}
// ===== الأحداث =====
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-x]') : null;
  if (!b) return;
  var a = b.dataset.x, v = b.dataset.v, cur = S.ex && S.ex.cur;
  if (a === 'exfin') { var now = exFin(v); exFinSet(v, now ? 0 : 1); U.exmsg = ''; render(); }
  else if (a === 'exstart') exStart(v, parseInt(b.dataset.s || '0', 10));
  else if (a === 'exresume') { if (cur && cur.stage === 'run') U.exi = exFirstOpen(cur); U.ex = true; U.exmsg = ''; window.scrollTo(0, 0); render(); }
  else if (a === 'exdrop') { if (cur) { var _d = exPaper(cur.sub, cur.slot || 0); if (_d) { _d.state = 'new'; exSetPaper(cur.sub, cur.slot || 0, _d); } } S.ex.cur = null; U.ex = false; U.exmsg = ''; save(); render(); }
  else if (a === 'exback') { U.ex = false; U.exmsg = ''; if (window.__ext) clearInterval(window.__ext); window.scrollTo(0, 0); render(); }
  else if (!cur || cur.stage !== 'run') return;
  else if (a === 'expick') { if (exLeft(cur) > 0) { cur.ans[U.exi] = parseInt(v, 10); save(); render(); } }
  else if (a === 'exjump') { U.exi = parseInt(v, 10); U.exmsg = ''; window.scrollTo(0, 0); render(); }
  else if (a === 'exnext') { if (U.exi < cur.items.length - 1) U.exi++; U.exmsg = ''; window.scrollTo(0, 0); render(); }
  else if (a === 'exprev') { if (U.exi > 0) U.exi--; U.exmsg = ''; window.scrollTo(0, 0); render(); }
  else if (a === 'exsub') exSubmit(cur);
  else if (a === 'exmk') { var p = String(v).split(':'); cur.mk[+p[0]] = +p[1]; save(); render(); }
  else if (a === 'exsave') exSave(cur);
});
document.addEventListener('input', function (e) {
  if (!e.target || e.target.id !== 'extxt') return;
  var cur = S.ex && S.ex.cur;
  if (!cur || cur.stage !== 'run') return;
  cur.txt[U.exi] = e.target.value;
  if (window.__exsv) clearTimeout(window.__exsv);
  window.__exsv = setTimeout(function () { save(); }, 500);
});
