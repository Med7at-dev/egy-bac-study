// ===== الشاشات =====
function viewSetup() {
  var s = U.setup, t = track(s.track), h = '<h2>إنت في أنهي صف؟</h2>' + chips('sg', GRADES, s.grade);
  if (s.grade === '2' || s.grade === '3') {
    h += '<h2>اختار مسارك</h2>' + chips('st', TRACKS.map(function (x) { return [x.v, x.l]; }), s.track);
    if (s.grade === '2' && t) h += '<div class="label">مادة المسار (اتحددت لك، تقدر تبدلها بالتانية)</div>' + chips('se', subjOpts(t.el), s.elective);
  }
  if (s.grade && setupReady(s)) {
    h += '<h2>موادك</h2><p class="note">المواد الأساسية بتتحدد لوحدها حسب الصف والمسار.</p><p>' + esc(subjectsFor({ grade: s.grade, track: s.track, elective: s.elective, custom: [] }).join('، ')) + '</p>' +
      '<button class="btn" type="button" data-a="start">ابدأ</button>';
  }
  return h;
}
function edRow(k, id, inner) { return '<div class="row edit"><div class="grow">' + inner + '</div><div class="eb"><button class="btn sec" type="button" data-a="esave">حفظ</button><button class="weakb" type="button" data-a="ecancel">إلغاء</button></div></div>'; }
function isEd(k, id) { return U.ed && U.ed.k === k && String(U.ed.id) === String(id); }
function mvb(p, id) { return '<button class="mini" type="button" data-a="' + p + 'up" data-v="' + id + '" aria-label="فوق">↑</button><button class="mini" type="button" data-a="' + p + 'dn" data-v="' + id + '" aria-label="تحت">↓</button><button class="mini" type="button" data-a="' + p + 'edit" data-v="' + id + '">تعديل</button>'; }
function swapIn(arr, id, dir, same) {
  var i = -1, j; arr.forEach(function (x, n) { if (String(x.id) === String(id)) i = n; }); if (i < 0) return;
  for (j = i + dir; j >= 0 && j < arr.length; j += dir) if (!same || same(arr[i], arr[j])) { var t = arr[i]; arr[i] = arr[j]; arr[j] = t; return; }
}
function dueLabel(z) { if (!z.due) return ''; var n = daysUntil(z.due); return (n < 0 ? 'متأخرة ' + ar(-n) + ' يوم' : n === 0 ? 'النهارده' : n === 1 ? 'بكرة' : 'بعد ' + ar(n) + ' يوم') + ' · ' + z.due + (z.tm ? ' ' + z.tm : '') + (z.rm ? ' 🔔' : ''); }
function taskList(list, empty) {
  if (!list.length) return '<p class="note">' + empty + '</p>';
  return list.map(function (t) {
    if (isEd('t', t.id)) return edRow('t', t.id, '<div class="label">' + esc(t.subject) + ' · الدقايق</div><input type="number" id="edm" inputmode="numeric" min="5" max="600" value="' + esc(U.edM) + '">');
    return '<div class="row"><button class="check" type="button" data-a="tdone" data-v="' + t.id + '" aria-pressed="' + t.done + '" aria-label="خلصت">' + (t.done ? '✓' : '') + '</button>' +
      '<div class="grow' + (t.done ? ' done' : '') + '"><b>' + esc(t.subject) + '</b><small>' + ar(t.minutes) + ' دقيقة</small></div><div class="acts">' + mvb('t', t.id) +
      '<button class="del" type="button" data-a="tdel" data-v="' + t.id + '">مسح</button></div></div>';
  }).join('');
}

var TABS = [['home', 'الرئيسية'], ['plan', 'الجدول'], ['timer', 'التركيز'], ['syl', 'المنهج'], ['exams', 'الامتحانات'], ['more', 'المزيد']];
var ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plan: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  exams: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  syl: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M9 8h6M9 12h6"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'
};
function icon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + '</svg>'; }
function nextExam() {
  return S.exams.filter(function (e) { return daysUntil(e.date) >= 0; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0];
}
function whenLabel(n) { return n === 0 ? 'النهارده' : n === 1 ? 'بكرة' : n === 2 ? 'بعد بكرة' : n < 0 ? 'عدّى' : 'باقي ' + ar(n) + ' يوم'; }
function planLine(x) {
  var names = x.rest.slice(0, x.per).map(function (l) { return l.t; });
  return names.join('، ');
}
function sec(id, title, sum, body) {
  var o = !!(U.open && U.open[id]);
  return '<section class="card sec' + (o ? ' open' : '') + '"><button class="sec-h" type="button" data-a="tog" data-v="' + id + '" aria-expanded="' + o + '"><span><b>' + title + '</b><small>' + sum + '</small></span><i aria-hidden="true"></i></button>' + (o ? '<div class="sec-b">' + body + '</div>' : '') + '</section>';
}
// ===== تثبيت التطبيق على الشاشة الرئيسية (PWA) =====
var INST = { ev: null, done: false, ios: false, standalone: false, help: false, busy: false };
(function () {
  try {
    INST.standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    INST.ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); INST.ev = e; try { if (document.querySelector('.inst')) render(); } catch (e2) {} });
    window.addEventListener('appinstalled', function () { INST.done = true; try { render(); } catch (e2) {} });
  } catch (e) {}
})();
function canInstall() { return !INST.done && !INST.standalone && !window.Android && !(S.settings && S.settings.instOff); }
function instHelp() {
  return INST.ios ? 'على الآيفون: افتح الصفحة في Safari، دوس زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية».'
    : 'من قائمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
}
function installCard() {
  if (!canInstall()) return '';
  var h = '<section class="card lift inst"><h2>ثبّت التطبيق</h2><p class="note">خليه على الشاشة الرئيسية، ويفتح زي أي تطبيق من غير نت.</p>';
  h += '<div class="instbtns"><button class="btn" type="button" data-a="inst">نزّل التطبيق</button><button class="pill" type="button" data-a="instd">بعدين</button></div>';
  if (INST.help) h += '<div class="callout pop">' + esc(instHelp()) + '</div>';
  else if (!INST.ev && !INST.busy) h += '<p class="note">' + esc(instHelp()) + '</p>';
  h += '<p class="note">أو نزّل ملف التثبيت (APK) من <a href="https://github.com/Med7at-dev/egy-bac-study/releases/latest" target="_blank" rel="noopener">صفحة الإصدار</a>.</p></section>';
  return h;
}
function viewHome(subs) {
  var today = new Date().getDay(), tl = S.tasks.filter(function (t) { return t.day === today; }), dn = tl.filter(function (t) { return t.done; }).length;
  var mins = S.mins[dkey(new Date())] || 0, nx = nextExam(), pl = examPlan(), rv = reviewsDue(), j = jkc(), g = j.goal, n = streak(), rk = rank(n);
  var nextT = tl.filter(function (t) { return !t.done; })[0];
  // ===== النهارده (بس اللي محتاجه دلوقتي) =====
  var h = installCard() + '<section class="card lift today"><h2>☀️ النهارده</h2>';
  if (nextT) h += '<div class="nexttask"><small>المهمة الجاية</small><b>' + esc(nextT.subject) + '</b><span>' + ar(nextT.minutes) + ' دقيقة</span></div><button class="btn" type="button" data-a="startsub" data-v="' + esc(nextT.subject) + '">ابدأ جلسة تركيز</button>';
  else h += '<div class="nexttask"><small>' + (tl.length ? 'خلصت كل مهام النهارده' : 'مفيش مهام في الجدول النهارده') + '</small><b>' + (tl.length ? 'برافو عليك' : 'ابدأ بجلسة تركيز أو ضيف حصة') + '</b></div><button class="btn" type="button" data-a="tab" data-v="timer">ابدأ جلسة تركيز</button>';
  h += '<div class="stat"><span>مذاكرة النهارده</span><b>' + fmtMin(mins) + ' من ' + fmtMin(g) + '</b></div>' + bar(Math.min(100, Math.round(mins * 100 / g))) +
    '<div class="stat"><span>أيام السلسلة</span><b>' + (n >= 3 ? ' ' : '') + ar(n) + ' · ' + esc(rk.t) + '</b></div>' + weekStrip(g) + '<p class="note msgl">' + esc(dailyMsg()) + '</p></section>';
  h += '<section class="card lift ai-card"><h2>اسأل في المنهج</h2><p class="note">اكتب سؤال من دروسك، والرد بيتبني من الشرح اللي جوه التطبيق بس.</p><button class="btn" type="button" data-a="aiopen">اسأل في المنهج</button></section>';
  // ===== باقي الأقسام: مقفولة، دوس تفتح =====
  var eb, es;
  if (nx) { var d = daysUntil(nx.date); es = (d === 0 ? 'امتحان ' + esc(nx.subject) + ' النهارده' : 'باقي ' + ar(d) + ' يوم على ' + esc(nx.subject)); eb = '<div class="count' + (d <= 3 ? ' urgent' : '') + '"><b>' + ar(d) + '</b><span>' + (d === 0 ? 'امتحان ' + esc(nx.subject) + ' النهارده' : 'يوم لحد امتحان ' + esc(nx.subject)) + '</span></div><button class="btn sec" type="button" data-a="tab" data-v="exams">كل الامتحانات</button>'; }
  else { es = 'مفيش ميعاد لسه'; eb = '<p class="note">ضيف أول ميعاد امتحان شامل وهيظهر هنا العدّاد.</p><button class="btn" type="button" data-a="tab" data-v="exams">ضيف ميعاد</button>'; }
  var SC = {};
  SC.exam = sec('exam', '🎯 الامتحانات الشاملة', es, eb);
  var pb = pl.length ? pl.slice(0, 3).map(function (x) { return '<div class="row"><div class="days">' + ar(x.per) + '</div><div class="grow"><b>' + esc(x.e.subject) + '</b><small>' + esc(planLine(x)) + '</small></div></div>'; }).join('') + '<p class="note">متوزّع على الأيام الباقية لحد الامتحان.</p>' : '<p class="note">هتظهر هنا لما تضيف امتحان وتدخل دروس المنهج.</p>';
  SC.plan = sec('plan', ' المطلوب من المنهج', pl.length ? ar(pl.length) + ' مادة النهارده' : 'مفيش حاجة دلوقتي', pb);
  var rb = rv.length ? rv.slice(0, 6).map(function (r) { return '<div class="row"><button class="check" type="button" data-a="rvdone" data-v="' + r.l.id + '" data-s="' + esc(r.sub) + '" aria-pressed="false" aria-label="راجعت"></button><div class="grow"><b>' + lesTitle(r.l.t) + '</b><small>' + esc(r.sub) + ' · ' + (r.st === 0 ? 'مراجعة بعد يوم' : 'مراجعة بعد أسبوع') + '</small></div></div>'; }).join('') + (rv.length > 6 ? '<p class="note">وفيه ' + ar(rv.length - 6) + ' كمان في تبويب المنهج.</p>' : '') : '<p class="note">مفيش مراجعات مستنياك.</p>';
  SC.rev = sec('rev', ' وقت المراجعة', rv.length ? ar(rv.length) + ' درس مستني مراجعة' : 'مفيش مراجعات', rb);
  SC.tasks = sec('tasks', '📋 جدول النهارده', tl.length ? ar(dn) + ' من ' + ar(tl.length) + ' خلصوا' : 'فاضي', taskList(tl, 'ضيف أول مادة في الجدول.') + '<button class="btn" type="button" data-a="tab" data-v="plan">ضيف حصة مذاكرة</button>');
  SC.subs = sec('subs', ' موادك', ar(subs.length) + ' مواد', subs.map(function (sb) { var p = progress(sb); return '<div class="sp"><span>' + esc(sb) + '</span><b>' + (p.total ? ar(p.pct) + '٪' : '-') + '</b></div>' + bar(p.pct); }).join(''));
  SC.more = sec('more', ' السلسلة والإحصائيات', 'رتبتك والتقرير الأسبوعي', '<button class="btn sec" type="button" data-a="gosub" data-v="streak">السلسلة والتقرير</button> <button class="btn sec" type="button" data-a="gosub" data-v="stats">إحصائياتي</button> <button class="btn sec" type="button" data-a="tab" data-v="timer">مؤقت التركيز</button>');
  SC.lib = sec('lib', ' مكتبة الوزارة', 'المصادر', '<p class="note">كتب المدرسة والنماذج الاسترشادية.</p><button class="btn sec" type="button" data-a="gosub" data-v="lib">افتح مكتبة الوزارة</button>');
  var zo = S.todos.filter(function (x) { return !x.done; }), zd = S.todos.filter(function (x) { return x.done; });
  var zrow = function (x) {
    if (isEd('z', x.id)) return edRow('z', x.id, '<input type="text" id="edt" value="' + esc(U.edT) + '"><div class="label">الميعاد (اختياري)</div><input type="date" id="edd" value="' + esc(U.edD) + '"><div class="label">الساعة (لو عايز تنبيه)</div><input type="time" id="edtm" value="' + esc(U.edTm) + '">');
    return '<div class="row"><button class="check" type="button" data-a="zdone" data-v="' + x.id + '" aria-pressed="' + x.done + '" aria-label="خلصت">' + (x.done ? '✓' : '') + '</button><div class="grow' + (x.done ? ' done' : '') + '"><b>' + esc(x.t) + '</b>' + (x.due ? '<small' + (!x.done && daysUntil(x.due) < 0 ? ' style="color:var(--copper)"' : '') + '>' + esc(dueLabel(x)) + '</small>' : '') + '</div><div class="acts">' + mvb('z', x.id) + '<button class="del" type="button" data-a="zdel" data-v="' + x.id + '">مسح</button></div></div>';
  };
  var zb = '<div class="custom"><input type="text" id="todot" placeholder="مهمة جديدة" value="' + esc(U.todoText) + '"><button class="btn sec" type="button" data-a="zadd">ضيف</button></div><div class="label">ميعاد المهمة (اختياري)</div><div class="custom"><input type="date" id="zdue" value="' + esc(U.todoDue) + '"><input type="time" id="ztime" value="' + esc(U.todoTm) + '"></div><button class="weakb" type="button" data-a="zrem" aria-pressed="' + !!U.todoRem + '">🔔 نبّهني في الميعاد</button>' + (S.todos.length ? '' : '<p class="note">اكتب أي حاجة لازم تتعمل، مش لازم تبقى مذاكرة.</p>') + zo.concat(zd).map(zrow).join('') + (zd.length ? '<button class="btn ghost" type="button" data-a="zclear">امسح اللي خلص</button>' : '');
  SC.todo = sec('todo', '✅ قائمة المهام', S.todos.length ? ar(zo.length) + ' لسه من ' + ar(S.todos.length) : 'فاضية', zb);
  h += ['tasks', 'todo', 'rev', 'exam', 'plan', 'subs', 'lib', 'more'].map(function (k) { return SC[k]; }).join('');
  return h;
}

function viewAuto() {
  var b = S.auto.b || 90, ap = autoPlan(b), h = '<section class="card lift"><h2>خطة الأسبوع التلقائية</h2><p class="note">من مواعيد امتحاناتك والدروس الباقية (ونقط الضعف بتاخد وقت أكتر).</p><div class="label">هتذاكر كام في اليوم؟</div>' + chips('ab', [60, 90, 120, 180].map(function (m) { return [String(m), fmtMin(m)]; }), String(b));
  if (!ap.length) h += '<p class="note">ضيف ميعاد امتحان شامل أو علّم دروس «ضعيف» وهتظهر الخطة هنا.</p>';
  else {
    var by = {}; ap.forEach(function (x) { (by[x.key] = by[x.key] || []).push(x); });
    Object.keys(by).sort().forEach(function (k) { var dn = DAYS.filter(function (d) { return d.id === by[k][0].day; })[0].n; h += '<div class="aday"><b>' + dn + (k === dkey(new Date()) ? ' (النهارده)' : '') + '</b><span>' + by[k].map(function (x) { return esc(x.subject) + ' ' + ar(x.minutes) + 'د'; }).join(' · ') + '</span></div>'; });
    h += '<div class="actions"><button class="btn" type="button" data-a="aapply">حطها في جدولي</button>' + (S.tasks.some(function (t) { return t.auto; }) ? '<button class="btn ghost" type="button" data-a="aclear">امسح الخطة القديمة</button>' : '') + '</div>';
  }
  if (U.msg) h += '<div class="callout pop">' + esc(U.msg) + '</div>';
  return h + '</section>';
}
function spark(l) {
  var w = 120, hh = 34, n = l.length, lo = Math.min.apply(null, l.map(pct)), hi = Math.max.apply(null, l.map(pct)), sp = Math.max(hi - lo, 10), pts = l.map(function (p, i) { return (n === 1 ? w / 2 : 4 + i * (w - 8) / (n - 1)).toFixed(1) + ',' + (hh - 4 - (pct(p) - lo) * (hh - 8) / sp).toFixed(1); });
  return '<svg class="spark" viewBox="0 0 ' + w + ' ' + hh + '" aria-hidden="true">' + (n > 1 ? '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--copper)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' : '') + pts.map(function (q) { var z = q.split(','); return '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="2.6" fill="var(--copper)"/>'; }).join('') + '</svg>';
}
function viewPapers(subs) {
  if (subs.indexOf(U.psub) < 0) U.psub = subs[0];
  var h = '<section class="card lift"><h2>اختبارات سابقة</h2><p class="note">سجّل درجة كل اختبار أو امتحان تجريبي وشوف اتجاهك لكل مادة.</p><div class="label">المادة</div>' + chips('pps', subjOpts(subs), U.psub) +
    '<div class="label">درجتك</div><div class="custom"><input type="number" id="pscore" inputmode="decimal" min="0" placeholder="الدرجة" value="' + esc(U.pscore) + '"><input type="number" id="pmax" inputmode="decimal" min="1" placeholder="من كام" value="' + esc(U.pmax) + '"></div>' +
    '<div class="label">التاريخ (اختياري، النهارده لو سبته فاضي)</div><input type="date" id="pdate" value="' + esc(U.pdate) + '"><button class="btn" type="button" data-a="padd">سجّل الدرجة</button>' + (U.msg ? '<div class="callout pop">' + esc(U.msg) + '</div>' : '') + '</section>';
  var any = false;
  subs.forEach(function (sb) {
    var t = paperTrend(sb); if (!t) return; any = true;
    h += '<section class="card"><div class="sp"><span><b>' + esc(sb) + '</b></span><b>' + ar(t.last) + '٪ آخر درجة</b></div><div class="trend">' + spark(t.list) + '<div><small>' + ar(t.n) + ' اختبار، المتوسط ' + ar(t.avg) + '٪</small>' + (t.n > 1 ? '<small class="' + (t.diff >= 0 ? 'up' : 'down') + '">' + (t.diff >= 0 ? '▲ أحسن بـ ' : '▼ أقل بـ ') + ar(Math.abs(t.diff)) + '٪ من متوسط اللي قبله</small>' : '') + '</div></div>';
    t.list.slice().reverse().forEach(function (p) { h += '<div class="row"><div class="grow"><b>' + ar(p.score) + ' من ' + ar(p.max) + '</b><small>' + esc(p.date) + '</small></div><b class="pcb">' + ar(pct(p)) + '٪</b><button class="del" type="button" data-a="pdel" data-v="' + p.id + '">مسح</button></div>'; });
    h += '</section>';
  });
  if (!any) h += '<section class="card"><p class="note">لسه ماسجلتش أي درجة.</p></section>';
  return h;
}
function viewPlan(subs) {
  var today = new Date().getDay();
  if (subs.indexOf(U.subj) < 0) U.subj = subs[0];
  var h = viewAuto() + '<section class="card"><h2>ضيف حصة مذاكرة</h2><div class="label">اليوم</div>' + chips('pd', DAYS.map(function (d) { return [String(d.id), d.n]; }), U.day);
  h += '<div class="label">المادة</div>' + chips('ps', subjOpts(subs), U.subj);
  h += '<div class="label">المدة</div>' + chips('pm', [30, 60, 90, 120].map(function (m) { return [String(m), ar(m) + ' دقيقة']; }), U.dur);
  h += '<button class="btn" type="button" data-a="tadd">ضيف للجدول</button></section><section class="card"><h2>الأسبوع كله</h2>';
  DAYS.forEach(function (d) {
    h += '<div class="dayname' + (d.id === today ? ' now' : '') + '">' + d.n + (d.id === today ? ' (النهارده)' : '') + '</div>' + taskList(S.tasks.filter(function (t) { return t.day === d.id; }), 'فاضي');
  });
  return h + '</section>';
}
var RC = 565.5;
function total() { return (T.mode === 'break' ? T.blen : T.len) * 60; }
function treeSvg(p) {
  p = Math.max(0, Math.min(1, p)); var th = 8 + 46 * p, cr = 8 + 34 * p, cy = 118 - th - cr * 0.6, col = p >= 1 ? '#2c5247' : '#4f7a56';
  return '<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="80" cy="120" rx="46" ry="7" fill="#e6dccd"/><rect x="' + (80 - 4 - 3 * p) + '" y="' + (118 - th) + '" width="' + (8 + 6 * p) + '" height="' + th + '" rx="3" fill="#8a5a2b"/><circle cx="80" cy="' + cy + '" r="' + cr + '" fill="' + col + '"/>' + (p > 0.5 ? '<circle cx="' + (80 - cr * 0.45) + '" cy="' + (cy - cr * 0.2) + '" r="' + (cr * 0.5) + '" fill="#5f8d66"/>' : '') + (p >= 1 ? '<circle cx="72" cy="' + (cy + 4) + '" r="3" fill="#c98a4b"/><circle cx="90" cy="' + (cy - 6) + '" r="3" fill="#c98a4b"/>' : '') + '</svg>';
}
function viewTimer(subs) {
  if (subs.indexOf(U.fsub) < 0) U.fsub = subs[0];
  var dk = dkey(new Date()), today = S.mins[dk] || 0, week = 0, nsess = (S.sess || {})[dk] || 0, brk = T.mode === 'break';
  for (var k in S.mins) { var n = daysUntil(k); if (n <= 0 && n > -7) week += S.mins[k]; }
  var off = RC * (1 - T.left / total());
  var h = '<section class="card lift timercard"><h2>' + (brk ? 'وقت الراحة' : 'مؤقت التركيز') + '</h2><div class="ringwrap"><svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle class="ringbg" cx="100" cy="100" r="90"/><circle id="ringfg" class="ringfg' + (brk ? ' brk' : '') + '" cx="100" cy="100" r="90" stroke-dasharray="' + RC + '" stroke-dashoffset="' + off + '"/></svg>' +
    '<div class="clock" role="timer" id="clock">' + mmss(T.left) + '</div></div>';
  if (!brk) {
    h += '<div class="label">مدة التركيز</div>' + chips('fl', FOCUS.map(function (m) { return [String(m), ar(m) + ' دقيقة']; }), String(T.len)) +
      '<div class="custom"><input type="number" id="cmin" inputmode="numeric" min="1" max="300" placeholder="أو اكتب أي عدد دقايق" value="' + (FOCUS.indexOf(T.len) < 0 ? T.len : '') + '"><button class="btn sec" type="button" data-a="cset">اضبط</button></div>';
  }
  if (!brk) h += '<div class="tree" id="tree">' + treeSvg(T.running || T.left < total() ? 1 - T.left / total() : 0) + '</div><div class="label">بتذاكر إيه؟ (الجلسة بتتسجل على المادة دي)</div>' + chips('fsj', subjOpts(subs), T.running ? T.sub : U.fsub);
  h += '<div class="actions">' +
    (T.running ? '<button class="btn sec" type="button" data-a="pause">وقف مؤقت</button>' : '<button class="btn" type="button" data-a="start-t">' + (T.left < total() && T.left > 0 ? 'كمّل' : 'ابدأ') + '</button>') +
    '<button class="btn ghost" type="button" data-a="reset">' + (brk ? 'ارجع للتركيز' : 'من الأول') + '</button>' +
    (!brk && !T.running ? '<button class="btn sec" type="button" data-a="brk" data-v="5">خد راحة ٥ دقايق</button>' : '') + '</div></section>';
  if (T.finished === 'break') h += '<div class="callout pop"><b>خلصت الراحة</b><br>جاهز لجلسة تانية؟ دوس ابدأ.</div>';
  else if (T.finished) {
    h += '<div class="callout pop"><b>برافو، خلصت الجلسة</b><br>اتسجلت لك ' + ar(T.len) + ' دقيقة. خد راحة خمس دقايق وقوم اتحرك.';
    if (nsess > 0 && nsess % 4 === 0) h += '<br>خلصت ' + ar(nsess) + ' جلسات النهارده، يستاهل راحة طويلة ١٥ دقيقة.';
    h += '<div class="actions"><button class="btn" type="button" data-a="brk" data-v="5">راحة ٥ دقايق</button><button class="btn sec" type="button" data-a="brk" data-v="15">راحة ١٥ دقيقة</button></div></div>';
  }
  var trees = 0, kk; for (kk in (S.sess || {})) trees += S.sess[kk];
  h += '<section class="card"><h2>حديقتك</h2><div class="garden">' + (nsess ? new Array(Math.min(nsess, 12) + 1).join('<span class="gt">' + treeSvg(1) + '</span>') : '<p class="note">كل جلسة تخلصها بتزرع شجرة النهارده.</p>') + '</div><div class="stat"><span>أشجار النهارده</span><b>' + ar(nsess) + '</b></div><div class="stat"><span>كل أشجارك</span><b>' + ar(trees) + '</b></div></section>';
  h += '<p class="note">سيب الصفحة مفتوحة وإنت بتذاكر. الوقت بيتسجل لما الجلسة تخلص بس.</p><section class="card"><h2>مذاكرتك</h2>' +
    '<div class="stat"><span>جلسات النهارده</span><b>' + ar(nsess) + '</b></div><div class="stat"><span>النهارده</span><b>' + ar(today) + ' دقيقة</b></div><div class="stat"><span>آخر ٧ أيام</span><b>' + ar(week) + ' دقيقة</b></div></section>';
  return h;
}
function sw(name, on) { return '<button type="button" class="sw" role="switch" data-a="' + name + '" aria-checked="' + on + '"><i></i></button>'; }
function viewTheme() {
  var cur = (S.settings && S.settings.theme) || 'classic';
  return '<section class="card lift"><h2>المظهر</h2><p class="note">اختار اللون اللي مريحك. التغيير فوري ومتحفوظ.</p><div class="themes">' + THEMES.map(function (t) { return '<button class="themeb" type="button" data-a="theme" data-v="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '"><i><s style="background:' + t[2][0] + '"></s><s style="background:' + t[2][1] + '"></s><s style="background:' + t[2][2] + '"></s></i><span>' + t[1] + '</span></button>'; }).join('') + '</div></section>' + viewAccess();
function viewAccess() {
  var fs = (S.settings && S.settings.fs) || 'm', hc = !!(S.settings && S.settings.hc);
  return '<section class="card"><h2>سهولة القراءة</h2><p class="note">لو الكلام صغير أو الألوان مش واضحة.</p><div class="label">حجم الخط</div><div class="chips">' + [['m', 'عادي'], ['l', 'كبير'], ['xl', 'كبير جدا']].map(function (x) { return '<button class="chip" type="button" data-a="fs" data-v="' + x[0] + '" aria-pressed="' + (fs === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="row" style="margin-top:10px"><div class="grow"><b>تباين عالي</b><small>ألوان أغمق وحدود أوضح للقراءة الأسهل</small></div>' + sw('sw-hc', hc) + '</div></section>';
}
}
function viewPriv() {
  var ar = '<h2>الخصوصية</h2>' +
    '<div class="label">بياناتك على الموبايل</div>' +
    '<p class="note">بيانات مذاكرتك — الجدول والامتحانات والدروس والدفتر والإحصائيات — متخزنة على موبايلك بس، ومش بتتبعت لأي سيرفر.</p>' +
    '<div class="label">عدّاد الزيارات في النسخة الأونلاين</div>' +
    '<p class="note">النسخة الأونلاين بتستخدم خدمة GoatCounter لعدّ الزيارات. GoatCounter بتستقبل من المتصفح الصفحة، والصفحة اللي جيت منها، واسم المتصفح، ونظام التشغيل، والبلد (من عنوان IP)، واللغة، وعرض الشاشة، وبتخزنها كأرقام مجمّعة بالساعة أو باليوم.</p>' +
    '<p class="note">عنوان IP مش بيتخزن في قاعدة البيانات (بيتستخدم في الذاكرة لحد ٨ ساعات عشان الزيارة الواحدة ما تتعدّش مرتين)، ومفيش كوكيز ولا أي تخزين على جهازك من العدّاد. الأرقام دي بتظهر لصاحب الموقع في لوحة GoatCounter اللي محتاجة تسجيل دخول، ومفيش رقم زيارات معروض على صفحات الموقع.</p>' +
    '<div class="label">اسأل في المنهج</div>' +
    '<p class="note">زر «اسأل في المنهج» بس هو اللي بيستخدم النت في المساعدة. لما تدوس عليه، السؤال اللي كتبته وعدد من مقاطع الشرح من دروسك (من غير اسمك ولا رقمك ولا أي بيانات مذاكرة) بيتبعتوا لخدمة Mozakarty اللي بتجهّز الرد، والرد بيرجع من المقاطع دي بس، والخدمة بتشيل الإيميلات وأرقام التليفون قبل ما الرد يتكتب.</p>' +
    '<p class="note">مفتاح التفعيل بيتحفظ على جهازك، والتوكن بيقعد في الذاكرة ١٥ دقيقة. لو مش عايز تستخدمه، سيب الزر ومتقربهوش، والبرنامج كله شغال من غير نت زي الأول.</p>' +
    '<div class="label">حاجات تانية</div>' +
    '<p class="note">المساعد اللي جوه التطبيق شغال بقواعد جوه التطبيق، وأي سؤال بتكتبه له مش بيتبعت لحد. الاقتراحات والشكاوى بتتفتح في تطبيق الإيميل بتاعك وإنت اللي بتبعتها.</p>';
  var en = '<h2>Privacy</h2>' +
    '<div class="label">Your data on the phone</div>' +
    '<p class="note">Your study data — schedule, exams, lessons, notes and stats — is stored on your own phone and is not sent to a server.</p>' +
    '<div class="label">Visit counting in the online version</div>' +
    '<p class="note">The online version uses GoatCounter to count visits. GoatCounter receives the page, the page you came from, browser name, operating system, country (from your IP address), language and screen width, and stores them as totals per hour or per day.</p>' +
    '<p class="note">Your IP address is not stored in the database (it is held in memory for up to 8 hours so one visit is not counted twice), and the counter sets no cookies and stores nothing on your device. Those totals are visible to the site owner in the GoatCounter dashboard, which needs a sign-in; no visit number is shown on the site pages.</p>' +
    '<div class="label">Ask the syllabus</div>' +
    '<p class="note">Only the “Ask the syllabus” button uses the internet for help. When you tap it, your question and a few explanation excerpts from your own lessons (no name, no phone number, no study data) are sent to the Mozakarty service that prepares the answer, and the answer comes back from those excerpts only; the service strips emails and phone numbers before it writes the answer.</p>' +
    '<p class="note">The activation code is stored on your device and the token stays in memory for 15 minutes. If you would rather not use it, leave the button alone; the whole app still works offline as before.</p>' +
    '<div class="label">Other things</div>' +
    '<p class="note">The in-app assistant runs on rules inside the app, so nothing you type to it is sent anywhere. Suggestions and complaints open in your own mail app and you send them yourself.</p>';
  return '<section class="card lift">' + (LANG === 'en' ? en : ar) + '</section>';
}
function viewSettings() {
  var st = S.settings, A = window.Android, ok = !!(A && A.sync), n = ok && A.notifOk && A.notifOk(), u = ok && A.usageOk && A.usageOk();
  var langCard = '<section class="card lift"><h2>اللغة</h2><p class="note">الواجهة بس. أسماء المواد والدروس بتفضل زي ما هي.</p><div class="chips">' + [['ar', 'عربي'], ['en', 'English']].map(function (x) { return '<button class="chip" type="button" data-a="lang" data-v="' + x[0] + '" aria-pressed="' + (LANG === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></section>';
  var h = langCard + '<section class="card lift"><h2>الأذونات</h2>';
  if (!ok) {
    var perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    if (perm === 'unsupported') h += '<div class="callout">المتصفح ده مش بيدعم التنبيهات. افتح الموقع في Chrome على الأندرويد (وثبّته من «إضافة إلى الشاشة الرئيسية»)، أو استخدم تطبيق الـAPK.</div>';
    else if (perm === 'default') h += '<div class="row"><div class="grow"><b>التنبيهات</b><small>لازم تسمح للمتصفح يبعتلك تنبيهات</small></div><button class="btn perm" type="button" data-a="askn">فعّل التنبيهات</button></div>';
    else if (perm === 'granted') h += '<div class="row"><div class="grow"><b>التنبيهات</b><small>شغالة على الموقع ده</small></div><span class="okb">تمام ✓</span></div>';
    else h += '<div class="callout"><b>التنبيهات مقفولة.</b><br>دوس على أيقونة القفل أو النقط التلاتة جنب رابط الموقع، بعدين «إعدادات الموقع» أو «الأذونات»، واختار «الإشعارات» وغيّرها لـ«السماح». وبعدين ارجع هنا وحدّث الصفحة. لو مثبّت التطبيق: إعدادات الموبايل > التطبيقات > مذاكرتي > الإشعارات.</div>';
    h += '<p class="note">التنبيهات بتوصل وإنت فاتح التطبيق أو سايبه في الخلفية. لو قفلته خالص ممكن تتأخر لحد ما تفتحه. لو عايز تنبيهات مضمونة وهو مقفول استخدم تطبيق الأندرويد.</p>';
  }
  else {
    var bo = A.battOk && A.battOk(), eo = A.exactOk && A.exactOk();
    var pr = function (name, why, good, act, lbl) { return '<div class="row"><div class="grow"><b>' + name + '</b><small>' + why + '</small></div>' + (good ? '<span class="okb">تمام ✓</span>' : '<button class="btn sec perm" type="button" data-a="' + act + '">' + lbl + '</button>') + '</div>'; };
    h += pr('الإشعارات', 'عشان التذكيرات والتنبيهات تظهر', n, 'askn', 'اسمح') +
      pr('المنبّهات الدقيقة', 'عشان التذكير يوصل في ميعاده بالظبط', eo, 'openx', 'اسمح') +
      pr('من غير توفير البطارية', 'عشان المؤقت والتذكيرات ما يتقفلوش', bo, 'openb', 'اسمح') +
      pr('الوصول لبيانات الاستخدام (اختياري)', 'لتنبيه استخدام الموبايل بس. بتدّيه بإيدك من إعدادات الأندرويد. بنشوف مجموع الوقت فقط، ومحليا على موبايلك', u, 'openu', 'افتح الإعداد');
    var dd = A.dndOk && A.dndOk();
    h += pr('عدم الإزعاج أثناء التركيز', 'عشان الموبايل يسكّت كل حاجة وإنت بتذاكر، ويرجع زي ما كان لما الجلسة تخلص. بتدّيه من «الوصول لعدم الإزعاج»', dd, 'opend', 'افتح الإعداد');
    h += '<p class="note">وفيه إذن بيشتغل من غير سؤال: إعادة التذكيرات بعد ما الموبايل يتفتح من تاني، والاهتزاز.</p>';
  }
  h += '</section><section class="card"><h2>التنبيهات</h2>';
  h += '<div class="row"><div class="grow"><b>تذكير المذاكرة كل يوم</b><small>رسالة في الميعاد اللي تختاره</small></div>' + sw('sw-study', st.study.on) + '</div>';
  if (st.study.on) h += '<div class="custom"><label for="stime" class="note">الميعاد</label><input type="time" id="stime" value="' + esc(st.study.t) + '"></div>';
  h += '<div class="row"><div class="grow"><b>تذكير الامتحانات</b><small>قبلها بـ٣ أيام وبيوم وصباح يوم الامتحان</small></div>' + sw('sw-exam', st.exam.on) + '</div>' +
    '<div class="row"><div class="grow"><b>تنبيه نهاية التركيز والراحة</b><small>يرن حتى لو التطبيق في الخلفية</small></div>' + sw('sw-focus', st.focus.on) + '</div>' +
    (ok ? '<div class="row"><div class="grow"><b>رنّ زي المنبّه حتى لو الموبايل صامت</b><small>التذكيرات ونهاية التركيز بترن بصوت المنبّه وبتفضل ترن لحد ما توقفها. اتأكد إن صوت المنبّه عالي (الصوت والاهتزاز > صوت المنبّه)</small></div>' + sw('sw-alarm', st.alarm.on) + '</div>' : '') +
    (ok ? '<div class="row"><div class="grow"><b>سكّت الموبايل أثناء التركيز</b><small>بيشغّل «عدم الإزعاج» (المنبّهات بس) طول الجلسة وبيرجّعه لما تخلص أو توقف. منبّه نهاية التركيز بيرن عادي</small></div>' + sw('sw-dnd', st.dnd.on) + '</div>' : '<p class="note">تسكيت الموبايل أثناء التركيز متاح في تطبيق الأندرويد بس.</p>') +
    (ok ? '<div class="row"><div class="grow"><b>تنبيه استخدام الموبايل</b><small>رسالة لما تقعد على الموبايل وقت طويل في اليوم (اختياري)</small></div>' + sw('sw-usage', st.usage.on) + '</div>' : '<p class="note">تنبيه استخدام الموبايل متاح في تطبيق الأندرويد بس.</p>');
  if (ok && st.usage.on) {
    h += '<div class="label">نبّهني بعد</div>' + chips('uh', [2, 3, 4, 5, 6].map(function (x) { return [String(x), ar(x) + ' ساعات']; }), String(st.usage.h));
    if (ok && !u) h += '<div class="callout">عشان ده يشتغل لازم تدي التطبيق إذن «الوصول لبيانات الاستخدام» بإيدك من إعدادات الأندرويد. التطبيق بيشوف مجموع وقت الاستخدام بس، مش محتوى أي حاجة، وكل ده على موبايلك. <button class="btn sec" type="button" data-a="openu">افتح الإعداد</button></div>';
    else if (ok) h += '<p class="note">الإذن شغال. المراجعة بتحصل تقريباً كل نص ساعة، فالتنبيه ممكن يتأخر شوية.</p>';
  }
  if (ok || webNotifOk()) h += '<button class="btn sec" type="button" data-a="testn">جرّب تنبيه دلوقتي</button>';
  if (U.msg) h += '<div class="callout pop">' + esc(U.msg) + '</div>';
  h += '</section>';
  return h;
}

// ===== اختبارات الدروس =====
function quizStat(id) { var r = (S.quiz || {})[id] || {}; return { n: r.n || 0, ok: r.ok || 0 }; }
function quizEmptyCard() {
  var by = quizGrades();
  if (Object.keys(by).length) return '';
  return '<section class="card lift"><h2>\ud83d\udcda المحتوى</h2><p class="note">مفيش محتوى هنا لحد دلوقتي.</p></section>';
}
function quizCard() {
  var by = quizGrades(), keys = Object.keys(by), t = quizTotal(), h = '';
  try { var mine = subjectsFor(S.profile) || []; if (mine.length) keys = keys.filter(function (k) { return mine.indexOf(k) >= 0; }); } catch (e) {}
  if (typeof MZK !== 'undefined' && MZK.ord) keys.sort(function (a, b) { return (MZK.ord(a) - MZK.ord(b)) || (a < b ? -1 : a > b ? 1 : 0); });
  if (!keys.length) return '';
  h += '<section class="card lift"><h2>📝 اختبارات الدروس</h2>';
  keys.forEach(function (sub) {
    var d = by[sub];
    if (!d || !d.lessons || !d.lessons.length) return;
    var nl = d.lessons.length, nq = 0;
    d.lessons.forEach(function (l) { nq += (l.qs || []).length; });
    var subKey = '';
    if (typeof MZK !== 'undefined' && MZK.SUBJECTS) MZK.SUBJECTS.forEach(function (x) { if (x.name === sub) subKey = x.key; });
    var les = subKey ? lesLessons(subKey) : null;
    if (les) {
      var nLes = 0, nQ = 0;
      les.list.forEach(function (x) { if (x.n) { nLes++; nQ += x.n; } });
      h += '<div class="grp">' + esc(sub) + ' · ' + (nLes ? ar(nLes) + ' دروس · ' + qCount(nQ) : 'مفيش أسئلة') + '</div>';
      les.list.forEach(function (x) {
        var badge = x.n ? qCount(x.n) : (x.avail ? 'مفيش أسئلة منشورة على الدرس ده' : 'غير متاح');
        h += '<div class="row"><div class="grow"><b>' + esc(x.name) + '</b><small>' +
          (x.unit ? esc(x.unit) + ' · ' : '') + esc(badge) + '</small></div>' +
          (x.n ? '<button class="btn sec sm" type="button" data-a="qzopen" data-v="les:' + esc(subKey) + ':' + esc(x.id) + '">ابدأ</button>' : '<span class="tag">—</span>') + '</div>';
      });
      return;
    }
    var trk = (S.profile && S.profile.track) || '', others = {};
    var mine = d.lessons.filter(function (l) { return !l.track || l.track === trk; });
    d.lessons.forEach(function (l) { if (l.track && l.track !== trk) others[l.track] = 1; });
    var mQ = 0; mine.forEach(function (l) { mQ += (l.qs || []).length; });
    h += '<div class="grp">' + esc(sub) + ' · ' + (mine.length ? ar(mine.length) + ' درس · ' + qCount(mQ) : 'مفيش أسئلة') + '</div>';
    if (!mine.length && Object.keys(others).length) {
      h += '<p class="note">المحتوى المنشور للمادة دي لحد دلوقتي في ' + esc(trackNames(others)) + ' بس. مسارك (' + esc(trackLabel(trk)) + ') لسه مفيش فيه محتوى في التطبيق.</p>';
    }
    mine.forEach(function (l) {
      var n = l.qs.length, st = quizStat(l.id);
      h += '<div class="row"><div class="grow"><b>' + lesTitle(l.t) + '</b><small>' +
        (n ? qCount(n) + (l.sub ? ' · ' + esc(l.sub) : '') : 'مفيش أسئلة منشورة على الدرس ده') + qStatTxt(st) + '</small></div>' +
        (l.sharh ? '<button class="btn sec sm" type="button" data-a="lesopen" data-v="' + esc(l.id) + '">افتح الدرس</button>' : (n ? '<button class="btn sec sm" type="button" data-a="qzopen" data-v="' + esc(l.id) + '">ابدأ</button>' : '<span class="tag">—</span>')) + '</div>';
    });
  });
  h += '</section>';
  return h + qlogCard();
}
// جملة الأسابيع الناقصة في درس: عربي، ولها ترجمة إنجليزية في en.js بمفتاح فيه {w}
function lesGapTxt(miss) {
  var KEY = 'الأسبوع {w}: مفيش ورقة في طبعة ٢٠٢٦/٢٠٢٧، فالأسئلة اللي هنا من الأسابيع اللي لها ورقة بس.';
  if (typeof LANG !== 'undefined' && LANG === 'en' && typeof EN !== 'undefined' && EN[KEY]) return EN[KEY].replace('{w}', miss.join(', '));
  return KEY.replace('{w}', miss.map(function (w) { return ar(w); }).join(' و'));
}
function qzMins(l) {
  var mcq = 0, wr = 0;
  (l.qs || []).forEach(function (q) { if (q.kind === 'written') wr++; else mcq++; });
  var secs = mcq * 45 + wr * 180;
  var mins = Math.ceil(secs / 300) * 5;
  return Math.max(20, mins);
}
function qzMinsTxt(m) {
  if (m < 90) return ar(m) + ' دقيقة';
  var hh = Math.floor(m / 60), mm = m % 60;
  return ar(hh) + ' ساعة' + (mm ? ' و' + ar(mm) + ' دقيقة' : '');
}
// ورقة الوزارة من سطر المصدر: بنشيل رقم الصفحة و«(تابع)» عشان أسئلة الورقة الواحدة تفضل مجموعة واحدة
function srcSheet(s) {
  s = String(s || '');
  var i = s.indexOf(' · ');
  var lab = i > 0 ? s.slice(0, i) : s;
  return lab.replace(/\s*\(تابع\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}
function isAppSrc(s) { return /إعداد التطبيق/.test(String(s || '')); }
// اللي بيظهر للطالب: من غير أي إشارة لمين كتب السؤال
function srcShow(q) {
  var t = String((q && q.src) || '');
  if (!t || isAppSrc(t)) return '';
  return t.replace(/\s*·\s*الإجابة من (عمل|إعداد) التطبيق\s*/g, '').replace(/\s*·\s*إجابته من التطبيق\s*/g, '').trim();
}
function noteShow(t) {
  var x = String(t || '');
  if (!/من (إعداد|عمل) التطبيق/.test(x)) return x;
  return 'أسئلة هذا الدرس منقولة من كتاب الوزارة وكتاب الأدوات والتقييمات، ومرتبة زي الكتاب. راجع معلمك في أي إجابة تشك فيها.';
}
function safiNoteShow(t) {
  var x = String(t || '');
  return /من (إعداد|عمل) التطبيق/.test(x) ? '' : x;
}
function srcPage1(q) { var m = /صفحة\s*([٠-٩0-9]+)/.exec(String((q && q.src) || '')); return m ? m[1] : ''; }
// الورقة بتتعرف باسمها وصفحتها: الكتاب بيكرر اسم الورقة في «تابع» على صفحة تانية،
// ولو اتجمعوا في مجموعة واحدة بيتلخبط الترتيب والاختبار الجزئي
function srcSheetKey(q) { if (isAppSrc(q && q.src)) return 'app'; var p = srcPage1(q); return srcSheet(q && q.src) + (p ? '@' + p : ''); }
function srcKeyLabel(k) { if (k === 'app') return 'أسئلة إضافية'; var i = String(k).lastIndexOf('@'); return i > 0 ? String(k).slice(0, i) : String(k); }
function srcKeyPage(k) { var i = String(k).lastIndexOf('@'); return i > 0 ? String(k).slice(i + 1) : ''; }
function srcPages(qs) {
  var out = [];
  qs.forEach(function (q) {
    var m = /صفحة\s*([٠-٩0-9]+)/.exec(String((q && q.src) || ''));
    if (m && out.indexOf(m[1]) < 0) out.push(m[1]);
  });
  return out;
}
// مجموعات متتالية زي ترتيب الكتاب؛ نفس الورقة لو رجعت تاني بتتكتب «(تابع)»
function qSections(qs) {
  var secs = [], seen = {};
  (qs || []).forEach(function (q, i) {
    var k = srcSheetKey(q), last = secs[secs.length - 1];
    if (last && last.key === k) { last.items.push(i); return; }
    var cont = !!seen[k];
    seen[k] = 1;
    secs.push({ key: k, app: k === 'app', cont: cont, items: [i] });
  });
  return secs;
}
// اختيارات الاختبار: ورقة ورقة، والمجموعة اللي من إعدادنا في الآخر
function qzScopes(l) {
  var out = [], by = {};
  ((l && l.qs) || []).forEach(function (q) {
    var k = srcSheetKey(q);
    if (!by[k]) { by[k] = { key: k, app: k === 'app', n: 0, pg: '' }; out.push(by[k]); }
    by[k].n++;
    if (!by[k].pg) by[k].pg = srcKeyPage(k);
  });
  return out;
}
function qzScopeLabel(s) {
  if (s.app) return 'أسئلة إضافية';
  return srcKeyLabel(s.key) + (s.pg ? ' · ص' + s.pg : '');
}
function qzCur() {
  var r = quizLesson(U.qz);
  if (!r || !U.qscope) return r;
  var qs = (r.l.qs || []).filter(function (q) { return srcSheetKey(q) === U.qscope; });
  var l = {}, k;
  for (k in r.l) l[k] = r.l[k];
  l.qs = qs;
  return { sub: r.sub, src: r.src, l: l };
}
function qzKey() { return String(U.qz || '') + (U.qscope ? '@' + U.qscope : ''); }
function qzScopeName() {
  if (!U.qscope) return '';
  if (U.qscope === 'app') return 'أسئلة إضافية';
  var sc = qzScopes(quizLesson(U.qz).l).filter(function (x) { return x.key === U.qscope; })[0];
  return sc ? qzScopeLabel(sc) : U.qscope;
}
function qzClock() {
  var el = document.getElementById('qzclock');
  if (!el || !U.qdeadline) return;
  var left = Math.round((U.qdeadline - Date.now()) / 1000);
  if (left <= 0) { el.textContent = 'انتهى الوقت'; if (!U.qtimeup) { U.qtimeup = true; render(); } return; }
  var hh = Math.floor(left / 3600), mm = Math.floor((left % 3600) / 60), ss = left % 60;
  el.textContent = 'باقي ' + (hh ? ar(hh) + ' س ' : '') + ar(mm) + ' د ' + ar(ss) + ' ث';
}
function viewQuizResults(r) {
  var l = r.l, qs = l.qs || [], ans = U.qans || {}, log = S.qlog || {};
  var mcq = 0, right = 0, wrong = 0, blank = 0, wTot = 0, wDone = 0;
  qs.forEach(function (q, i) {
    var a = ans[i];
    if (q.kind === 'written') { wTot++; if (log[qzKey() + '#' + i] && log[qzKey() + '#' + i].done) wDone++; return; }
    mcq++;
    if (a === undefined || a === null) blank++;
    else if (a === q.a) right++; else wrong++;
  });
  var pct = mcq ? Math.round(right * 100 / mcq) : 0;
  var secs = U.qstart ? Math.max(0, Math.round((Date.now() - U.qstart) / 1000)) : 0;
  var mm = Math.floor(secs / 60), ss = secs % 60;
  return '<section class="card lift res"><h2>نتيجتك</h2>' +
    '<div class="resbig"><b>' + ar(pct) + '٪</b><span>من أسئلة الاختيار</span></div>' +
    '<div class="resrow"><div><b>' + ar(right) + '</b><span>صح</span></div><div><b>' + ar(wrong) + '</b><span>غلط</span></div><div><b>' + ar(blank) + '</b><span>فاضي</span></div></div>' +
    '<p class="note">الوقت: ' + ar(mm) + ' د ' + ar(ss) + ' ث' + (wTot ? ' · المقالي: ' + ar(wDone) + ' من ' + ar(wTot) : '') + '</p>' +
    '<button class="btn" type="button" data-a="qzagain">جرّبه تاني</button> <button class="btn sec" type="button" data-a="qzback">رجوع</button></section>';
}
function viewQuiz() {
  var r = qzCur();
  if (!r) return '<p class="note">الاختبار مش موجود.</p>';
  if (U.qdone) return viewQuizResults(r);
  if (!U.qstarted) {
    var mm = qzMins(r.l), nq = (r.l.qs || []).length, scopes = qzScopes(quizLesson(U.qz).l);
    var h0 = '<section class="card lift"><h2>' + esc(lesTitle(r.l.t)) + '</h2>' +
      '<p class="note">' + esc(r.sub) + (U.qscope ? ' · ' + esc(qzScopeName()) : '') + ' · ' + qCount(nq) + '</p>' +
      '<p class="note">الوقت المقترح: <b>' + qzMinsTxt(mm) + '</b></p>' +
      '<p class="note">الوقت المقترح محسوب من نوع الأسئلة: الاختيار دقيقة إلا ربع، والمقالي ٣ دقايق.</p>' +
      '<button class="btn" type="button" data-a="qzstart">ابدأ الاختبار</button> ' +
      (U.qscope ? '<button class="btn sec" type="button" data-a="qzall">اختبار الدرس كله</button> ' : '') +
      '<button class="btn sec" type="button" data-a="qzback">رجوع</button>';
    var scPick = scopes.filter(function (s) { return s.n >= 5; });
    if (!U.qscope && scPick.length > 1) {
      h0 += '<div class="label">أو اختبر ورقة لوحدها</div><div class="qjump">' + scPick.map(function (s) {
        return '<button class="jbtn" type="button" data-a="qzscope" data-v="' + esc(s.key) + '">' +
          esc(qzScopeLabel(s)) + ' <b>(' + ar(s.n) + ')</b></button>';
      }).join('') + '</div>';
    }
    return h0 + '</section>';
  }
  var l = r.l, n = l.qs.length, i = U.qi || 0, q = l.qs[i], picked = (U.qpick === null || U.qpick === undefined) ? null : U.qpick, sub = !!U.qsub;
  if (!q) { U.qz = ''; return '<p class="note">خلصت الاختبار.</p>'; }
  var h = '<section class="card lift"><h2>📝 اختبار على ' + lesTitle(l.t) + (U.qscope ? ' — ' + esc(qzScopeName()) : '') + '</h2>';
  h += '<p class="note">' + esc(r.sub) + ' · سؤال ' + ar(i + 1) + ' من ' + ar(n) + ' · <span id="qzclock" class="clock">—</span></p>';
  h += '<div class="qbar"><i style="width:' + Math.round(((i + 1) * 100) / Math.max(1, n)) + '%"></i></div>';
  if (U.qtimeup) h += '<div class="callout qbad"><b>انتهى الوقت.</b> إجاباتك لسه محفوظة. سلّم الاختبار أو كمّل لو المسموح.</div>';
  // درس من خطة الدروس: لو فيه أسبوع جواه من غير ورقة في الطبعة دي، يتقال صريح هنا
  if (l.lesId) {
    var miss = [];
    var LSN = (typeof MZK !== 'undefined' && MZK.LESSONS) ? MZK.LESSONS : {};
    for (var sk in LSN) {
      var mm = LSN[sk];
      if (!mm || mm.name !== r.sub) continue;
      (mm.lessons || []).forEach(function (X) {
        if (X.id !== l.lesId) return;
        (X.weeks || []).forEach(function (w) { if (!w.sheet) miss.push(w.week); });
      });
    }
    if (miss.length) h += '<p class="note">' + esc(lesGapTxt(miss)) + '</p>';
  }
  h += '<div class="qtext">' + rx(bd(q.q)) + '</div>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="شكل السؤال زي ما هو في ورقة الوزارة">' : '') + (srcShow(q) ? '<div class="qsrc">' + esc(srcShow(q)) + '</div>' : '');
  if (q.kind === 'written') {
    var done = !!(S.qlog && S.qlog[qzKey() + '#' + i] && S.qlog[qzKey() + '#' + i].done);
    if (sub && !U.qshow) h += '<button class="btn" type="button" data-a="qzshow">شوف الإجابة</button>';
    if (U.qshow) {
      h += '<div class="label">الإجابة</div><div class="why">' + supLines(q.ans) +
        (q.f ? '<div class="eq" dir="ltr">' + esc(q.f) + '</div>' : '') +
        '</div>';
    }
    h += '<button class="btn sec" type="button" data-a="qzdone" aria-pressed="' + done + '">' + (done ? 'خلصته ✓' : 'حليته، علّمه خلص') + '</button>';
    if (i + 1 < n) h += '<button class="btn" type="button" data-a="qznext">السؤال اللي بعده</button>';
    else h += '<button class="btn" type="button" data-a="qzend">خلصت الاختبار</button>';
    h += '<button class="btn ghost" type="button" data-a="qzback">رجوع</button></section>';
    return h;
  }
  h += '<div class="opts">';
  q.o.forEach(function (o, k) {
    var cls = 'opt';
    if (picked !== null && sub) { if (k === q.a) cls += ' ok'; else if (k === picked) cls += ' bad'; }
    h += '<button class="' + cls + '" type="button" data-a="qzpick" data-v="' + k + '"' + (picked !== null ? ' disabled' : '') + '><i>' + 'أبجد'.charAt(k) + '</i><span>' + esc(bd(o)) + '</span></button>';
  });
  h += '</div>';
  if (picked !== null && !sub) {
    h += '<button class="btn" type="button" data-a="qzsub">سلّم الاختبار</button>';
  }
  if (picked !== null && sub) {
    var right = picked === q.a;
    h += '<div class="callout ' + (right ? 'qok' : 'qbad') + '"><b>' + (right ? 'صح ✓' : 'غلط ✗') + '</b> الإجابة الصح: <span class="eqi" dir="ltr">' + esc(q.o[q.a]) + '</span></div>';
    if (q.w || q.f || (q.nx && q.nx[picked] && !right)) {
      h += '<div class="why">' + supLines(q.w) + (q.f ? '<div class="eq" dir="ltr">' + esc(q.f) + '</div>' : '');
      if (q.nx && q.nx[picked] && !right) h += '<p class="note">اختيارك: ' + esc(bd(q.nx[picked])) + '</p>';
      h += '</div>';
    }
    h += (i + 1 < n) ? '<button class="btn" type="button" data-a="qznext">السؤال اللي بعده</button>' : '<button class="btn" type="button" data-a="qzend">خلصت الاختبار</button>';
  }
  h += '<button class="btn ghost" type="button" data-a="qzback">رجوع</button></section>';
  return h;
}

// ===== مراجعة غلطات الاختبارات =====
function qlogList(onlyWrong) {
  var by = quizGrades(), out = [], log = S.qlog || {};
  for (var sub in by) by[sub].lessons.forEach(function (l) {
    l.qs.forEach(function (q, i) {
      var r = log[l.id + '#' + i];
      if (!r) return;
      if (onlyWrong && r.ok !== 0) return;
      out.push({ sub: sub, l: l, q: q, i: i, r: r });
    });
  });
  return out;
}
function qlogCard() {
  var by = quizGrades(), keys = Object.keys(by);
  if (!keys.length) return '';
  var all = qlogList(false), bad = qlogList(true);
  if (!all.length) return '';
  var h = '<section class="card"><h2> غلطات الاختبارات</h2>';
  h += '<p class="note">' + (bad.length ? 'عندك ' + ar(bad.length) + ' سؤال غلط من ' + ar(all.length) + ' جاوبتهم. راجعهم من هنا، وكل واحد معاه الإجابة الصح.' : 'جاوبت ' + ar(all.length) + ' سؤال وكلهم صح. 👏') + '</p>';
  if (bad.length) h += '<button class="btn sec" type="button" data-a="qlogopen">افتح الغلطات (' + ar(bad.length) + ')</button>';
  h += '</section>';
  return h;
}
function viewQlog() {
  var bad = qlogList(true), h = '<section class="card lift"><h2> غلطات الاختبارات</h2>';
  if (!bad.length) return h + '<p class="note">مفيش غلطات محفوظة.</p><button class="btn ghost" type="button" data-a="qlogback">رجوع</button></section>';
  bad.forEach(function (x) {
    h += '<div class="qlogi"><div class="qlsub">' + lesTitle(x.l.t) + '</div>' +
      '<div class="qtext">' + esc(bd(x.q.q)) + '</div>' +
      '<div class="qla"><b>الإجابة الصح:</b> <span class="eqi" dir="ltr">' + esc(x.q.o[x.q.a]) + '</span></div>' +
      (x.q.nx && x.q.nx[x.r.o] ? '<div class="qla bad">اختيارك: ' + esc(bd(x.q.nx[x.r.o])) + '</div>' : '') +
      '<div class="why">' + bdLines(x.q.w) + (x.q.f ? '<div class="eq" dir="ltr">' + esc(x.q.f) + '</div>' : '') + '</div>' +
      '<button class="btn sec sm" type="button" data-a="qzopen" data-v="' + esc(x.l.id) + '">جرّب الدرس تاني</button></div>';
  });
  h += '<button class="btn ghost" type="button" data-a="qlogback">رجوع</button></section>';
  return h;
}


function rx(s) { return esc(s).replace(/&lt;sup&gt;/g, '<sup>').replace(/&lt;\/sup&gt;/g, '</sup>').replace(/&lt;sub&gt;/g, '<sub>').replace(/&lt;\/sub&gt;/g, '</sub>'); }
function lnNum(s) { return '<span class="ln">' + esc(String(s == null ? '' : s)) + '</span>'; }
function lesTitle(t) {
  // رقم الدرس زي ما الكتاب مطبوع (١-٦): المقطع كله LTR معزول، عشان الأرقام ما تتعكسش في سطر عربي.
  return esc(String(t == null ? '' : t)).replace(/([\u0660-\u0669]+[-\u2013][\u0660-\u0669]+)/g, '<span class="ln" dir="ltr">$1</span>');
}
function supLines(s) { return String(s == null ? '' : s).split(/\n+/).map(function (x) { var lat = /^[\x00-\x7F]/.test(String(x).replace(/^\s+/, '')); return '<p' + (lat ? ' class="lat"' : '') + '>' + rx(bd(x)) + '</p>'; }).join(''); }
function mathLines(s) {
  return String(s == null ? '' : s).split(/\n+/).map(function (x) {
    return '<p class="math">' + rx(bd(x)) + '</p>';
  }).join('');
}


function trackLabel(v) { for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].v === v) return TRACKS[i].l; return v || '—'; }
function trackNames(obj) { var out = []; for (var k in obj) out.push(trackLabel(k)); return out.join(' و'); }

// ===== درس من الكتاب (البكالوريا): شرح + أداء صفي + أداء منزلي =====
function bookLesson(id) {
  var g = (typeof QUIZ !== 'undefined' && QUIZ[S.profile.grade]) ? QUIZ[S.profile.grade] : {};
  for (var sub in g) {
    var b = g[sub], ls = (b && b.lessons) || [];
    for (var i = 0; i < ls.length; i++) if (String(ls[i].id) === String(id)) return { sub: sub, src: b.src, l: ls[i] };
  }
  return null;
}
function viewBookLesson() {
  var r = bookLesson(U.les);
  if (!r) return '<div class="backrow"><button class="pill dark" type="button" data-a="lesback">رجوع</button></div><p class="note">الدرس مش موجود.</p>';
  var l = r.l, h = '';
  var myTrack = (S.profile && S.profile.track) || '';
  if (l.track && l.track !== myTrack) {
    return '<div class="backrow"><button class="pill dark" type="button" data-a="lesback">رجوع</button></div>' +
      '<section class="card"><h2>الدرس في مسار تاني</h2><p class="note">الدرس ده في ' + esc(trackLabel(l.track)) + '، ومسارك ' + esc(trackLabel(myTrack)) + '. مفيش محتوى لمسارك لسه.</p></section>';
  }
  h += '<div class="backrow"><button class="pill dark" type="button" data-a="lesback">رجوع</button></div>';
  h += '<section class="card lift"><h2>' + lesTitle(l.t) + '</h2>';
  h += '<p class="note">' + esc(r.sub) + (l.sub ? ' · ' + esc(l.sub) : '') + '</p>';
  if (noteShow(l.note)) h += '<p class="note">' + rx(noteShow(l.note)) + '</p>';
  h += '</section>';
  if (l.sharh && l.sharh.length) {
    h += '<section class="card"><h2>الشرح</h2>';
    l.sharh.forEach(function (x) {
      h += '<div class="def"><b>' + rx(x.h) + '</b><span>' + mathLines(x.body) + '</span>' +
        '</div>';
    });
    h += '</section>';
  }
  if (l.safi) {
    h += '<section class="card"><h2>خطوات الحل</h2><p class="note">' + esc(l.safi.title) + '</p>';
    h += '<div class="qk">' + mathLines(l.safi.given) + '</div>';
    if (l.safi.tasks && l.safi.tasks.length) h += '<ol class="tsk">' + l.safi.tasks.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>';
    if (safiNoteShow(l.safi.note) && !l.note) h += '<p class="note">' + rx(safiNoteShow(l.safi.note)) + '</p>';
    h += '</section>';
  }
  if (l.qs && l.qs.length) {
    var hasSrc = l.qs.some(function (q) { return !!q.src; });
    var qItemHtml = function (q, n) {
      var o = '<div class="q"><div class="qhead"><span class="qn">' + ar(n + 1) + '</span><span>' + rx(q.q) + '</span></div>';
      if (q.img) o += '<img class="qimg" src="' + esc(q.img) + '" alt="شكل السؤال زي ما هو في ورقة الوزارة">';
      if (srcShow(q)) o += '<div class="qsrc">' + esc(srcShow(q)) + '</div>';
      if (q.o) o += '<div class="opts ro">' + q.o.map(function (x, i) { return '<div class="opt' + (i === q.a ? ' ok' : '') + '"><i>' + 'أبجد'[i] + '</i><span>' + rx(x) + '</span></div>'; }).join('') + '</div>';
      if (q.ans) o += '<div class="label">الإجابة</div><div class="why">' + mathLines(q.ans) + '</div>';
      if (q.note) o += '<p class="note">' + rx(q.note) + '</p>';
      return o + '</div>';
    };
    if (hasSrc) {
      var secs = qSections(l.qs);
      h += '<section class="card" id="qnav"><h2>أسئلة الدرس · ' + qCount(l.qs.length) + '</h2>' +
        '<p class="note">الأسئلة بترتيب الكتاب: كل ورقة من أوراق الوزارة لوحدها.</p>' +
        '<div class="qjump">' + secs.map(function (sec, k) {
          var np = srcPages(sec.items.map(function (i) { return l.qs[i]; }));
          return '<button class="jbtn" type="button" data-a="qjump" data-v="' + k + '">' +
            esc(sec.app ? 'أسئلة إضافية' : srcKeyLabel(sec.key) + (np.length ? ' · ص' + np.join('،') : '') + (sec.cont ? ' (تابع)' : '')) +
            ' <b>(' + ar(sec.items.length) + ')</b></button>';
        }).join('') + '</div></section>';
      secs.forEach(function (sec, k) {
        var sq = sec.items.map(function (i) { return l.qs[i]; }), pgs = srcPages(sq);
        h += '<section class="card" id="qsec' + k + '"><h2>' +
          esc(sec.app ? 'أسئلة إضافية' : srcKeyLabel(sec.key) + (sec.cont ? ' (تابع)' : '')) + '</h2>' +
          '<p class="note">' + qCount(sec.items.length) +
          (sec.app ? '' : (pgs.length ? ' · كتاب الوزارة صفحة ' + pgs.join(' و ') : '')) + '</p>';
        sec.items.forEach(function (i) { h += qItemHtml(l.qs[i], i); });
        h += '</section>';
      });
    } else {
      h += '<section class="card"><h2>الأداء المنزلي</h2>';
      l.qs.forEach(function (q, n) { h += qItemHtml(q, n); });
      h += '</section>';
    }
  }
  return h;
}
function viewExams(subs) {
  if (U.les) return viewBookLesson();
  if (U.qz) return viewQuiz();
  if (U.qlog) return viewQlog();
  if (U.ex) return viewExam();
  if (subs.indexOf(U.exSubj) < 0) U.exSubj = subs[0];
  var list = S.exams.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var h = examCard() + quizEmptyCard() + quizCard() + '<section class="card lift"><h2>' + (list.length ? ar(list.length) + ' جاية' : 'ضيف أول ميعاد امتحان شامل') + '</h2>';
  if (!list.length) h += '<p class="note">اكتب ميعاد الامتحانات الشاملة من تحت، وهتشوف كام يوم باقي.</p>';
  list.forEach(function (e) {
    var n = daysUntil(e.date);
    h += '<div class="row"><div class="days' + (n >= 0 && n <= 3 ? ' urgent' : '') + (n < 0 ? ' past' : '') + '">' + (n < 0 ? '-' : ar(n)) + '</div><div class="grow"><b>' + esc(e.subject) + '</b><small>' + whenLabel(n) + ' · ' + esc(e.date) + '</small></div><button class="del" type="button" data-a="edel" data-v="' + e.id + '">مسح</button></div>';
  });
  h += '</section><section class="card"><h2>ضيف ميعاد الامتحانات الشاملة</h2><div class="label">المادة</div>' + chips('es', subjOpts(subs), U.exSubj) +
    '<div class="label">التاريخ</div><input type="date" id="exdate" value="' + esc(U.exDate) + '"><button class="btn" type="button" data-a="eadd">ضيف الميعاد</button></section>';
  return h;
}
function lessonGroup(t) { var m = /^(?:ال)?(?:وحدة|فصل|جزء [٠-٩0-9]+ - فصل) [٠-٩0-9]+/.exec(t); return m ? m[0] : ''; }
function groupTitle(list, g) { for (var i = 0; i < list.length; i++) { var t = list[i].t; if (t.indexOf(g + ' (') === 0) { var e = t.indexOf('): '); if (e > 0) return t.slice(g.length + 2, e); } } return ''; }
function viewSyl(subs) {
  if (subs.indexOf(U.ssub) < 0) U.ssub = subs[0];
  var sb = U.ssub, list = lessonsOf(sb), p = progress(sb), rv = reviewsDue(), pr = S.profile, tr = track(pr.track), h = '';
  if (pr.grade === '2' && tr) h += '<section class="card"><h2>مادة المسار</h2><p class="note">اختار مادتك التخصصية. الدروس المتسجلة بتفضل محفوظة.</p>' + chips('se2', subjOpts(tr.el), pr.elective || tr.el[0]) + '</section>';
  if (rv.length) {
    h += '<section class="card"><h2>مراجعات مستنياك (' + ar(rv.length) + ')</h2>' + rv.map(function (r) {
      return '<div class="row"><button class="check" type="button" data-a="rvdone" data-v="' + r.l.id + '" data-s="' + esc(r.sub) + '" aria-pressed="false" aria-label="راجعت"></button><div class="grow"><b>' + lesTitle(r.l.t) + '</b><small>' + esc(r.sub) + ' · ' + (r.st === 0 ? 'مراجعة بعد يوم' : 'مراجعة بعد أسبوع') + '</small></div></div>';
    }).join('') + '</section>';
  }
  h += '<section class="card lift"><h2>المنهج</h2>' + chips('ys', subs.map(function (x) { var q = progress(x); return [x, x + (q.total ? ' · ' + ar(q.pct) + '٪' : '')]; }), sb);
  h += '<div class="sumrow"><div><b class="big">' + ar(p.pct) + '٪</b><small>' + (list.length ? ar(p.done) + ' من ' + ar(list.length) + ' درس' : 'لسه مفيش دروس') + '</small></div></div>' + (list.length ? bar(p.pct) : '');
  var of = officialFor(sb);
  
  if (of && of.na) h += '<p class="note"><b>مفيش دروس متسجلة:</b> المادة دي لسه مفيها دروس متحطة في التطبيق. ضيف دروسك بنفسك.</p>';
  else if (of) { var have = {}; list.forEach(function (l) { have[l.t] = 1; }); var nn = of.items.filter(function (t) { return !have[t]; }).length;
    if (nn) h += '<button class="btn" type="button" data-a="loff">حمّل دروس الوزارة (' + ar(nn) + ')</button>'; }
  else if (!list.length) h += '<p class="note">مفيش قايمة لسه. ضيف دروسك بنفسك.</p>';
  if (list.length) {
    var lf = U.lf || 'all', nw = list.filter(function (l) { return l.weak && !l.done; }).length;
    h += '<div class="chips fl">' + [['all', 'الكل'], ['todo', 'لسه (' + ar(list.length - p.done) + ')'], ['done', 'خلصت (' + ar(p.done) + ')']].concat(nw ? [['weak', 'ضعيف (' + ar(nw) + ')']] : []).map(function (o) { return '<button class="chip sm" type="button" data-a="lf" data-v="' + o[0] + '" aria-pressed="' + (lf === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
    var last = null, shown = 0;
    list.forEach(function (l) {
      if (lf === 'todo' && l.done) return; if (lf === 'done' && !l.done) return; if (lf === 'weak' && !(l.weak && !l.done)) return;
      shown++;
      var g = lessonGroup(l.t), title = l.t, hasG = list.some(function (x) { return lessonGroup(x.t); });
      if (g) { var g0 = g, gt = groupTitle(list, g0), rest = l.t.slice(g0.length); if (gt && rest.indexOf(' (' + gt + ')') === 0) rest = rest.slice(gt.length + 3); title = rest.replace(/^\s*:\s*/, '').trim() || l.t; g = g0.replace(/^وحدة/, 'الوحدة').replace(/^فصل/, 'الفصل') + (gt ? ' - ' + gt : ''); } else if (hasG && last) g = last;
      if (g && g !== last) h += '<div class="grp">' + esc(g) + '</div>'; last = g || last;
      if (isEd('l', l.id)) { h += edRow('l', l.id, '<input type="text" id="edt" value="' + esc(U.edT) + '">'); return; }
      var open = String(U.lx) === String(l.id);
      h += '<div class="lrow' + (open ? ' open' : '') + '"><div class="row"><button class="check" type="button" data-a="ldone" data-v="' + l.id + '" aria-pressed="' + !!l.done + '" aria-label="خلصت">' + (l.done ? '✓' : '') + '</button><button class="ltxt' + (l.done ? ' done' : '') + '" type="button" data-a="lx" data-v="' + l.id + '" aria-expanded="' + open + '"><span>' + esc(title) + '</span>' + (l.weak && !l.done ? '<i class="wdot" title="ضعيف"></i>' : '') + '</button></div>' +
        (open ? '<div class="acts"><button class="btn sec sm" type="button" data-a="cl" data-v="' + l.id + '" data-s="' + esc(sb) + '"> محتوى الدرس</button>' + mvb('l', l.id) + '<button class="weakb" type="button" data-a="lweak" data-v="' + l.id + '" aria-pressed="' + !!l.weak + '">ضعيف</button><button class="del" type="button" data-a="ldel" data-v="' + l.id + '">مسح</button></div>' : '') + '</div>';
    });
    if (!shown) h += '<p class="note">مفيش دروس في الفلتر ده.</p>';
  }
  var ao = !!(U.open && U.open.addl);
  h += '<button class="btn ghost" type="button" data-a="tog" data-v="addl">' + (ao ? 'اقفل' : 'ضيف دروس بنفسك') + '</button>';
  if (ao) h += '<div class="label">درس جديد</div><div class="custom"><input type="text" id="lesson" placeholder="اسم الدرس" value="' + esc(U.lessonText) + '"><button class="btn sec" type="button" data-a="ladd">ضيف</button></div>' +
    '<div class="label">أو كذا درس مرة واحدة (درس ١، درس ٢...)</div><div class="custom"><input type="number" id="bulk" inputmode="numeric" min="1" max="100" placeholder="عدد الدروس" value="' + esc(U.bulkN) + '"><button class="btn sec" type="button" data-a="lbulk">ضيف</button></div>';
  h += '</section>';
  return h;
}
function viewStats() {
  var h = '<section class="card lift"><h2>إحصائياتك</h2>', days = [], i, tot = 0, mx = 1, now = new Date(), names = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  for (i = 6; i >= 0; i--) { var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i), m = S.mins[dkey(d)] || 0; days.push({ n: names[d.getDay()], m: m }); tot += m; if (m > mx) mx = m; }
  h += '<div class="stat"><span>الأيام المتتالية</span><b>' + ar(streak()) + '</b></div><div class="stat"><span>النهارده</span><b>' + fmtMin(S.mins[dkey(now)] || 0) + '</b></div><div class="stat"><span>آخر ٧ أيام</span><b>' + fmtMin(tot) + '</b></div><div class="stat"><span>المتوسط في اليوم</span><b>' + fmtMin(Math.round(tot / 7)) + '</b></div>';
  h += '<div class="chart" role="img" aria-label="ساعات المذاكرة آخر ٧ أيام">' + days.map(function (x) { return '<div class="col"><em>' + (x.m ? ar(Math.round(x.m / 6) / 10) : '') + '</em><i style="height:' + Math.round(x.m * 100 / mx) + '%"></i><span>' + x.n + '</span></div>'; }).join('') + '</div><p class="note">الأرقام فوق الأعمدة بالساعات. اليوم بيتحسب لما تخلّص جلسة تركيز.</p></section>';
  var hm = '<div class="heat" role="img" aria-label="خريطة أيام المذاكرة">', wk, dy;
  var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 83 - ((now.getDay() + 1) % 7));
  for (wk = 0; wk < 13; wk++) { hm += '<div class="hcol">'; for (dy = 0; dy < 7; dy++) { var hd = new Date(start.getFullYear(), start.getMonth(), start.getDate() + wk * 7 + dy), hmn = hd > now ? -1 : (S.mins[dkey(hd)] || 0), lv = hmn < 0 ? 'f' : hmn === 0 ? '0' : hmn < 30 ? '1' : hmn < 60 ? '2' : hmn < 120 ? '3' : '4'; hm += '<i class="hc l' + lv + '" title="' + dkey(hd) + ': ' + hmn + '"></i>'; } hm += '</div>'; }
  hm += '</div>';
  h += '<section class="card"><h2>خريطة أيام المذاكرة</h2>' + hm + '<p class="note">كل مربع يوم، وكل ما كان أغمق كل ما ذاكرت أكتر. آخر ١٣ أسبوع.</p></section>';
  var sm = {}, dk2, sb2; for (dk2 in S.smins) { if (daysUntil(dk2) > -30 && daysUntil(dk2) <= 0) for (sb2 in S.smins[dk2]) sm[sb2] = (sm[sb2] || 0) + S.smins[dk2][sb2]; }
  var sl = Object.keys(sm).sort(function (a, b) { return sm[b] - sm[a]; }), smx = sl.length ? sm[sl[0]] : 1;
  h += '<section class="card"><h2>ساعات كل مادة (آخر ٣٠ يوم)</h2>' + (sl.length ? sl.map(function (x) { return '<div class="sp"><span>' + esc(x) + '</span><b>' + fmtMin(sm[x]) + '</b></div>' + bar(Math.round(sm[x] * 100 / smx)); }).join('') : '<p class="note">اختار المادة قبل جلسة التركيز وهتظهر هنا.</p>') + '</section>';
  var mo = 0, k; for (k in S.mins) { var n = daysUntil(k); if (n <= 0 && n > -30) mo += S.mins[k]; }
  h += '<section class="card"><h2>آخر ٣٠ يوم</h2><div class="stat"><span>إجمالي المذاكرة</span><b>' + fmtMin(mo) + '</b></div></section>';
  return h;
}
function viewNotes(subs) {
  if (subs.indexOf(U.nsub) < 0) U.nsub = subs[0];
  var list = S.notes.filter(function (x) { return U.nfilter === 'all' || !x.done; });
  var open = S.notes.filter(function (x) { return !x.done; }).length;
  var h = '<section class="card lift"><h2>دفتر الأسئلة</h2><p class="note">اكتب أي حاجة مفهمتهاش، وراجعها قبل الامتحان.</p><div class="label">المادة</div>' + chips('ns', subjOpts(subs), U.nsub) +
    '<div class="label">السؤال أو اللي مش فاهمه</div><textarea id="note" rows="3" placeholder="اكتب هنا">' + esc(U.noteText) + '</textarea><button class="btn" type="button" data-a="nadd">احفظ في الدفتر</button></section>';
  h += '<section class="card"><h2>' + ar(open) + ' لسه محتاجة مراجعة</h2>' + chips('nf', [['open', 'اللي لسه'], ['all', 'الكل']], U.nfilter);
  if (!list.length) h += '<p class="note">' + (S.notes.length ? 'كل أسئلتك اتفهمت. برافو.' : 'الدفتر فاضي.') + '</p>';
  list.slice().reverse().forEach(function (x) {
    h += '<div class="row"><button class="check" type="button" data-a="ndone" data-v="' + x.id + '" aria-pressed="' + !!x.done + '" aria-label="اتفهمت">' + (x.done ? '✓' : '') + '</button><div class="grow' + (x.done ? ' done' : '') + '"><b>' + esc(x.q) + '</b><small>' + esc(x.sub) + (x.done ? ' · اتفهمت' : '') + '</small></div><button class="del" type="button" data-a="ndel" data-v="' + x.id + '">مسح</button></div>';
  });
  return h + '</section>';
}
function backupString() { return JSON.stringify({ app: 'mozakarty', v: 2, at: new Date().toISOString(), data: S }); }
function parseBackup(txt) {
  var o; try { o = JSON.parse(String(txt).trim()); } catch (e) { return null; }
  if (!o || o.app !== 'mozakarty' || !o.data || typeof o.data !== 'object') return null;
  var d = o.data; if (!d.profile || typeof d.profile !== 'object') return null;
  return d;
}
function viewBackup() {
  var h = '<section class="card lift"><h2>نسخة احتياطية</h2><p class="note">كل بياناتك (الجدول والامتحانات والدروس والدفتر والإحصائيات) على موبايلك بس. خد نسخة عشان لو غيّرت الموبايل أو مسحت التطبيق.</p>' +
    '<div class="actions"><button class="btn" type="button" data-a="bexp">' + (window.Android ? 'احفظ / ابعت النسخة' : 'نزّل ملف النسخة') + '</button><button class="btn sec" type="button" data-a="bcopy">انسخ كود النسخة</button></div>' +
    '<div class="label">استرجاع</div>' + (window.Android ? '' : '<input type="file" id="bfile" accept=".json,application/json,text/plain"><div class="label">أو الصق كود النسخة هنا</div>') + (window.Android ? '<div class="label">الصق كود النسخة هنا</div>' : '') + '<textarea id="btext" rows="3" placeholder="الصق الكود">' + esc(U.bkText) + '</textarea><button class="btn sec" type="button" data-a="bimp">استرجع من الكود</button>';
  if (U.pend) h += '<div class="callout pop"><b>النسخة سليمة.</b><br>الاسترجاع هيستبدل كل بياناتك الحالية بالنسخة دي.<div class="actions"><button class="btn" type="button" data-a="bok">أيوه، استرجع</button><button class="btn ghost" type="button" data-a="bno">إلغاء</button></div></div>';
  if (U.bmsg) h += '<div class="callout pop">' + esc(U.bmsg) + '</div>';
  return h + '</section>';
}
function feedbackBody() { return (U.fbKind === 'complaint' ? 'نوع الرسالة: شكوى' : 'نوع الرسالة: اقتراح') + '\n\n' + U.fbText.trim() + '\n\n--\nمذاكرتي ' + APP_VERSION; }
function viewFeedback() {
  var h = '<section class="card lift"><h2>اقتراحات وشكاوى</h2><p class="note">رأيك بيفرق. اكتب اللي عايزه وهيتفتح عندك تطبيق الإيميل والرسالة جاهزة تبعتها.</p>' + chips('fk', [['suggestion', 'اقتراح'], ['complaint', 'شكوى']], U.fbKind) +
    '<div class="label">رسالتك</div><textarea id="fbt" rows="5" placeholder="اكتب هنا">' + esc(U.fbText) + '</textarea><div class="actions"><button class="btn" type="button" data-a="fbsend">ابعت</button><button class="btn sec" type="button" data-a="fbcopy">انسخ الرسالة</button></div>' +
    '<p class="note">الرسالة بتتبعت من تطبيق الإيميل بتاعك. مش بنضيف عليها أي بيانات شخصية غير اللي بتكتبها.</p>';
  if (U.msg) h += '<div class="callout pop">' + esc(U.msg) + '</div>';
  return h + '</section>';
}
function viewRem(subs) {
  if (subs.indexOf(U.rsub) < 0) U.rsub = subs[0];
  var h = '<section class="card lift"><h2>تذكيرات المواد</h2><p class="note">اختار المادة والميعاد. لو فعّلت التكرار، التنبيه بيتكرر كل فترة لحد ما تبدأ جلسة تركيز في المادة دي أو تعلّم درس منها.</p><div class="label">المادة</div>' + chips('rs', subjOpts(subs), U.rsub) +
    '<div class="label">إمتى؟</div>' + chips('rk', [['study', 'يوم مذاكرتها في الجدول'], ['exam', 'يوم الامتحان وقبلها بيوم']], U.rkind) +
    '<div class="custom"><label for="rtime" class="note">الميعاد</label><input type="time" id="rtime" value="' + esc(U.rtime) + '"></div>' +
    '<div class="label">كرّر التنبيه</div>' + chips('rr', [['0', 'مرة واحدة'], ['30', 'كل ٣٠ دقيقة'], ['60', 'كل ساعة'], ['120', 'كل ساعتين'], ['180', 'كل ٣ ساعات']], U.rrep) +
    (U.rrep !== '0' ? '<div class="custom"><label for="runtil" class="note">وقف التكرار الساعة</label><input type="time" id="runtil" value="' + esc(U.runtil) + '"></div>' : '') +
    '<button class="btn" type="button" data-a="radd">ضيف التذكير</button>';
  if (U.msg) h += '<div class="callout pop">' + esc(U.msg) + '</div>';
  h += '</section><section class="card"><h2>' + (S.rem.length ? ar(S.rem.length) + ' تذكير' : 'مفيش تذكيرات لسه') + '</h2>';
  S.rem.forEach(function (r) { h += '<div class="row"><div class="grow"><b>' + esc(r.subject) + '</b><small>' + (r.kind === 'exam' ? 'الامتحان' : 'يوم المذاكرة') + ' · ' + esc(r.time) + (+r.rep ? ' · كل ' + (+r.rep >= 60 ? ar(r.rep / 60) + ' ساعة' : ar(r.rep) + ' دقيقة') + ' لحد ' + esc(r.until) : '') + '</small></div><button class="del" type="button" data-a="rdel" data-v="' + r.id + '">مسح</button></div>'; });
  var nx = remEvents(S, new Date())[0];
  h += (S.rem.length ? '<p class="note">' + (nx ? 'أقرب تنبيه: ' + esc(nx.title) + ' · ' + esc(new Date(nx.at).toLocaleString('ar-EG', { weekday: 'long', hour: 'numeric', minute: '2-digit' })) : 'مفيش تنبيه جاي في ٣ أسابيع. تأكد إن المادة في الجدول أو ضيف ميعاد الامتحان.') + '</p>' : '') + '</section>';
  return h;
}
function viewMist(subs) {
  if (subs.indexOf(U.msub) < 0) U.msub = subs[0];
  var ls = lessonsOf(U.msub), h = '<section class="card lift"><h2>سجل أخطاء الامتحانات التجريبية</h2><p class="note">بعد ما تحل امتحان تجريبي سجّل الدرس اللي غلطت فيه. الدرس بيرجع لقايمة المراجعة.</p><div class="label">المادة</div>' + chips('ms', subjOpts(subs), U.msub);
  if (ls.length) h += '<div class="label">الدرس</div>' + chips('ml', ls.map(function (l) { return [String(l.id), l.t]; }), U.mlesson);
  else h += '<div class="label">الدرس (اكتب اسمه)</div><input type="text" id="mtext" value="' + esc(U.mtext) + '" placeholder="اسم الدرس">';
  h += '<div class="label">عدد الأسئلة اللي غلطت فيها</div><div class="custom"><input type="number" id="mcount" inputmode="numeric" min="1" max="200" value="' + esc(U.mcount) + '"></div><button class="btn" type="button" data-a="madd">سجّل</button></section>';
  var by = {}; S.mist.forEach(function (m) { var k = m.sub + '|' + m.lesson; by[k] = by[k] || { sub: m.sub, lesson: m.lesson, n: 0 }; by[k].n += m.n; });
  var top = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.n - a.n; });
  h += '<section class="card"><h2>الدروس اللي بتغلط فيها</h2>' + (top.length ? top.slice(0, 8).map(function (x) { return '<div class="row"><div class="days">' + ar(x.n) + '</div><div class="grow"><b>' + esc(x.lesson) + '</b><small>' + esc(x.sub) + '</small></div></div>'; }).join('') : '<p class="note">لسه مفيش أخطاء متسجلة.</p>') + '</section>';
  h += '<section class="card"><h2>آخر التسجيلات</h2>' + (S.mist.length ? S.mist.slice().reverse().slice(0, 10).map(function (m) { return '<div class="row"><div class="grow"><b>' + esc(m.lesson) + '</b><small>' + esc(m.sub) + ' · ' + ar(m.n) + ' غلطة · ' + esc(m.at) + '</small></div><button class="del" type="button" data-a="mdel" data-v="' + m.id + '">مسح</button></div>'; }).join('') : '<p class="note">فاضي.</p>') + '</section>';
  return h;
}
// ===== مكتبة الوزارة =====
function viewLib() {
  var g = S.profile.grade, subs = subjectsFor(S.profile), h = '';
  h += '<section class="card lift"><h2> مكتبة الوزارة</h2><p class="note">بتفتح في المتصفح بره التطبيق.</p>';
  MINLIB.filter(function (x) { return x.g.indexOf(g) >= 0; }).forEach(function (x) {
    h += '<div class="row"><div class="grow"><b>' + esc(x.t) + '</b><small>' + esc(x.d) + '</small></div>' +
      (x.u ? '<a class="btn sec sm" href="' + esc(x.u) + '" target="_blank" rel="noopener">افتح</a>' : '<span class="tag">لسه</span>') + '</div>';
  });
  h += '</section>';
  h += '<section class="card"><h2>موادك</h2>';
  subs.forEach(function (sb) {
    var of = officialFor(sb), list = lessonsOf(sb), n = contentCount(sb);
    h += '<div class="row"><div class="grow"><b>' + esc(sb) + '</b><small>'  + '</small></div><div class="cnt">' + (list.length ? ar(list.length) + ' درس' : '—') + '</div></div>';
    
  });
  h += '</section>';
  return h;
}
// ===== محتوى درس واحد =====
function viewLesson() {
  var sb = U.csub, lid = U.clid, list = lessonsOf(sb), l = null, i;
  for (i = 0; i < list.length; i++) if (String(list[i].id) === String(lid)) l = list[i];
  if (!l) return '<p class="note">الدرس مش موجود.</p>';
  var c = contentFor(sb, lid), of = officialFor(sb), h = '';
  h += '<section class="card lift"><h2> ' + lesTitle(l.t) + '</h2><p class="note">' + esc(sb) + '</p>';
  h += '<div class="stat"><span>حالتك في الدرس</span><b>' + (l.done ? 'خلصته' : l.weak ? 'متعلّم ضعيف' : 'لسه') + '</b></div>';
  h += '<button class="btn sec" type="button" data-a="aiopen" data-v="' + esc(l.t) + '">اسأل عن الدرس ده</button>';
  
  h += '</section>';
  // الملخص
  h += '<section class="card"><h2> ملخص الدرس</h2>' + (c && c.sum ? '<p>' + esc(c.sum) + '</p>' : '<p class="note">مش متاح لحد دلوقتي.</p>') + '</section>';
  // التعريفات
  h += '<section class="card"><h2> التعريفات والقواعد</h2>';
  if (c && c.defs && c.defs.length) h += c.defs.map(function (d) { return '<div class="def"><b>' + esc(d.t) + '</b><span>' + esc(d.d) + '</span></div>'; }).join('');
  else h += '<p class="note">مش متاح لحد دلوقتي.</p>';
  h += '</section>';
  // الأسئلة
  h += '<section class="card"><h2> أسئلة الدرس</h2>';
  if (c && c.qs && c.qs.length) {
    h += c.qs.map(function (q, n) {
      return '<div class="q"><div class="qhead"><span class="qn">' + ar(n + 1) + '</span><span>' + esc(q.t) + '</span></div>' +
        (q.k ? '<div class="qk">الإجابة: ' + esc(q.k) + '</div>' : '<div class="qk na">الإجابة مش متاحة هنا، راجعها من الكتاب.</div>') +
        '</div>';
    }).join('');
  } else h += '<p class="note">مش متاح لحد دلوقتي.</p>';
  h += '</section>';
  return h;
}
var MORE = [['exams2', 'stats', 'إحصائياتي', 'ساعات المذاكرة والأيام المتتالية', '📊'], ['pp', 'papers', 'اختبارات سابقة', 'درجاتك واتجاهها لكل مادة', '📝'], ['m', 'mist', 'سجل أخطاء الامتحانات', 'الدروس اللي غلطت فيها ترجع للمراجعة', '🔁'], ['n', 'notes', 'دفتر الأسئلة', 'اللي مفهمتوش وراجعه قبل الامتحان', '📔'], ['k', 'streak', 'السلسلة والهدف والتقرير', 'رتبتك والجوكر والتقرير الأسبوعي', '🔥'], ['lib', 'lib', 'مكتبة الوزارة', 'كتب المدرسة والنماذج', '🏛️'], ['r', 'rem', 'تذكيرات المواد', 'ميعاد التذكير والتكرار لحد ما تذاكر', '⏰'], ['t', 'theme', 'المظهر وسهولة القراءة', 'الألوان وحجم الخط والتباين', '🎨'], ['p', 'priv', 'الخصوصية', 'إيه اللي بيتسجل وإيه اللي لأ', '🔒'], ['s', 'settings', 'الإعدادات والتنبيهات', 'الأذونات والتذكيرات', '⚙️'], ['b', 'backup', 'نسخة احتياطية', 'تصدير واسترجاع بياناتك', '💾'], ['f', 'feedback', 'اقتراحات وشكاوى', 'قولنا رأيك', '💬']];
function viewMore(subs) {
  if (!U.sub) return '<section class="card lift"><h2>المزيد</h2>' + MORE.map(function (m) { return '<button class="menu" type="button" data-a="gosub" data-v="' + m[1] + '"><b><span class="em" aria-hidden="true">' + m[4] + '</span> ' + m[2] + '</b><small>' + m[3] + '</small></button>'; }).join('') + (canInstall() ? '<button class="menu" type="button" data-a="inst"><b><span class="em" aria-hidden="true"></span> ثبّت التطبيق</b><small>على الشاشة الرئيسية، ويفتح زي أي تطبيق</small></button>' : '') + '</section>';
  var back = '<button class="pill dark" type="button" data-a="gosub" data-v="">رجوع للمزيد</button>';
  var body = U.sub === 'stats' ? viewStats() : U.sub === 'notes' ? viewNotes(subs) : U.sub === 'backup' ? viewBackup() : U.sub === 'feedback' ? viewFeedback() : U.sub === 'rem' ? viewRem(subs) : U.sub === 'mist' ? viewMist(subs) : U.sub === 'streak' ? viewStreak() : U.sub === 'papers' ? viewPapers(subs) : U.sub === 'theme' ? viewTheme() : U.sub === 'lib' ? viewLib() : U.sub === 'priv' ? viewPriv() : viewSettings();
  return '<div class="backrow">' + back + '</div>' + body;
}
function render() {
  try { document.body.setAttribute('data-tab', U.tab || ''); } catch (e) {}
  var p = S.profile, app = document.getElementById('app'), needSetup = !p.grade || U.editing, subs = subjectsFor(p), nx = nextExam();
  var sub = needSetup ? 'اختار صفك ومسارك، وبعدها جدول أسبوعي ومؤقت تركيز وعدّاد للامتحانات.' : (nx ? esc(nx.subject) + ': ' + (daysUntil(nx.date) === 0 ? 'النهارده' : 'باقي ' + ar(daysUntil(nx.date)) + ' يوم') : 'جدول أسبوعي ومؤقت تركيز وعدّاد للامتحانات.');
  var h = '<header class="hero"><div class="heroin"><h1>مذاكرة البكالوريا المصرية</h1><p class="intro">' + sub + '</p>';
  if (!needSetup) {
    var t = track(p.track), gl = GRADES.filter(function (g) { return g[0] === p.grade; })[0][1];
    h += '<div class="profile"><div><b>' + gl + '</b><span>' + (t ? t.l : 'سنة تمهيدية') + '</span></div><span class="hdr-acts"><button class="pill hdr-mz" type="button" data-a="mzopen">المساعد</button><button class="pill" type="button" data-a="edit">غيّر الصف أو المسار</button></span></div>';
  }
  h += '</div></header><div class="page ' + (U.anim || '') + '" id="page">';
  if (needSetup) h += '<section class="card lift">' + viewSetup() + '</section>';
  else h += U.tab === 'home' ? viewHome(subs) : U.tab === 'plan' ? viewPlan(subs) : U.tab === 'timer' ? viewTimer(subs) : U.tab === 'syl' ? (U.clid ? '<div class="backrow"><button class="pill dark" type="button" data-a="clback">رجوع للمنهج</button></div>' + viewLesson() : viewSyl(subs)) : U.tab === 'more' ? viewMore(subs) : viewExams(subs);
  h += '<p class="offline">بيشتغل من غير نت، وبيانات مذاكرتك على موبايلك بس.</p>' + (needSetup ? '' : '<p class="offline"><button class="flink" type="button" data-a="gosub" data-v="priv">الخصوصية</button></p>') + '<p class="offline">تطوير: Medhat Saaed · © ٢٠٢٦ جميع الحقوق محفوظة</p></div>';
  if (!needSetup) h += '<nav class="nav" aria-label="التنقل">' + TABS.map(function (x) { return '<button type="button" class="navb" data-a="tab" data-v="' + x[0] + '" aria-current="' + (U.tab === x[0]) + '">' + icon(x[0]) + '<span>' + x[1] + '</span></button>'; }).join('') + '</nav>';
  U.anim = '';
  var y = window.scrollY; app.innerHTML = h; if (typeof i18nPass === 'function') i18nPass(); window.scrollTo(0, y);
  if (U.qz && U.qstarted && !U.qdone) { if (window.__qzt) clearInterval(window.__qzt); qzClock(); window.__qzt = setInterval(qzClock, 1000); }
  if (typeof exTimer === 'function') exTimer();
}

// ===== المؤقت =====
function tick() {
  var s = Math.max(0, Math.round((T.end - Date.now()) / 1000)); T.left = s;
  if (s === 0) {
    clearInterval(T.id); T.running = false; var wasBreak = T.mode === 'break';
    if (T.mode === 'break') { T.finished = 'break'; T.mode = 'focus'; T.left = T.len * 60; }
    else {
      T.finished = true; var k = dkey(new Date()); S.mins[k] = (S.mins[k] || 0) + T.len; if (T.sub) { S.smins[k] = S.smins[k] || {}; S.smins[k][T.sub] = (S.smins[k][T.sub] || 0) + T.len; stopToday(T.sub); } S.sess = S.sess || {}; S.sess[k] = (S.sess[k] || 0) + 1; save();
    }
    if (S.settings.focus.on) notify(wasBreak ? 'الراحة خلصت' : 'برافو، خلصت الجلسة', wasBreak ? 'ارجع كمّل مذاكرة.' : 'قوم اتحرك وخد راحة قصيرة.', 'focus');
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    render();
  } else {
    var c = document.getElementById('clock'); if (c) c.textContent = mmss(s);
    var tr = document.getElementById('tree'); if (tr && T.mode === 'focus') tr.innerHTML = treeSvg(1 - s / total());
    var r = document.getElementById('ringfg'); if (r) r.setAttribute('stroke-dashoffset', RC * (1 - s / total()));
  }
}
function restore(d) {
  var keep = S.settings;
  ['profile', 'tasks', 'exams', 'mins', 'sess', 'lessons', 'notes', 'mist', 'rem', 'smins', 'jk', 'mg', 'papers', 'auto', 'todos', 'quiz', 'qlog', 'fin', 'ex'].forEach(function (k) { if (d[k] !== undefined) S[k] = d[k]; });
  if (d.settings) S.settings = d.settings; else S.settings = keep;
  ['study', 'exam', 'focus', 'usage', 'dnd', 'alarm'].forEach(function (k) { if (!S.settings[k]) S.settings[k] = keep[k]; });
  S.lessons = S.lessons || {}; S.notes = S.notes || []; S.mist = S.mist || []; S.rem = S.rem || []; S.smins = S.smins || {}; S.stop = S.stop || {}; S.jk = (S.jk && typeof S.jk === 'object') ? S.jk : {}; S.mg = (S.mg && typeof S.mg === 'object') ? S.mg : {}; S.mins = S.mins || {}; S.exams = S.exams || []; S.tasks = S.tasks || [];
  S.papers = Array.isArray(S.papers) ? S.papers : []; S.todos = Array.isArray(S.todos) ? S.todos : []; S.auto = (S.auto && typeof S.auto === 'object') ? S.auto : { b: 90 };
  S.quiz = (S.quiz && typeof S.quiz === 'object') ? S.quiz : {}; S.qlog = (S.qlog && typeof S.qlog === 'object') ? S.qlog : {};
  S.fin = (S.fin && typeof S.fin === 'object') ? S.fin : {};
  S.ex = (S.ex && typeof S.ex === 'object') ? S.ex : { cur: null, hist: [] };
  S.ex.hist = Array.isArray(S.ex.hist) ? S.ex.hist : [];
  applyTheme();
  save();
}
document.addEventListener('change', function (e) {
  if (e.target.id !== 'bfile' || !e.target.files || !e.target.files[0]) return;
  var r = new FileReader();
  r.onload = function () { var pd = parseBackup(r.result); U.pend = pd; U.bmsg = pd ? '' : 'الملف مش نسخة سليمة من مذاكرتي.'; render(); };
  r.onerror = function () { U.bmsg = 'مقدرتش أقرا الملف.'; render(); };
  r.readAsText(e.target.files[0]);
});
function andr(f) { try { if (window.Android && Android[f]) return Android[f].apply(Android, Array.prototype.slice.call(arguments, 1)); } catch (e) {} }
document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (T.running) tick(); swPost({ type: 'check' }); render(); } });
setInterval(function () { if (!window.Android) swPost({ type: 'check' }); }, 30000);
setTimeout(function () { syncAndroid(); if (webNotifOk()) regPeriodic(); }, 1500);
window.addEventListener('focus', function () { if (U.tab === 'more' && U.sub === 'settings') render(); });

// ===== الضغطات =====
document.addEventListener('input', function (e) {
  var ids = { rtime: 'rtime', runtil: 'runtil', mtext: 'mtext', mcount: 'mcount', lesson: 'lessonText', bulk: 'bulkN', note: 'noteText', fbt: 'fbText', btext: 'bkText', pscore: 'pscore', pmax: 'pmax', pdate: 'pdate', todot: 'todoText', zdue: 'todoDue', ztime: 'todoTm', edt: 'edT', edm: 'edM', edd: 'edD', edtm: 'edTm' };
  if (ids[e.target.id]) U[ids[e.target.id]] = e.target.value;
  if (e.target.id === 'extra') U.extra = e.target.value;
  if (e.target.id === 'exdate') U.exDate = e.target.value;
  if (e.target.id === 'jrt' && e.target.value) { jkc().rtime = e.target.value; save(); }
  if (e.target.id === 'stime' && e.target.value) { S.settings.study.t = e.target.value; save(); }
});
function ti(k) { for (var i = 0; i < TABS.length; i++) if (TABS[i][0] === k) return i; return 0; }
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]'); if (!b) return;
  var a = b.dataset.a, v = b.dataset.v, s = U.setup;
  if (a === 'sg') { if (s.grade !== v) { s.grade = v; if (v === '1') s.track = ''; s.elective = defElective(s.track, v); } }
  else if (a === 'st') { if (s.track !== v) { s.track = v; s.elective = defElective(v, s.grade); } }
  else if (a === 'se2') { S.profile.elective = v; S.profile.electives = S.profile.electives || {}; S.profile.electives[S.profile.track] = v; U.ssub = v; save(); }
  else if (a === 'lx') U.lx = (U.lx === v ? '' : v);
  else if (a === 'cl') { U.csub = b.dataset.s; U.clid = v; window.scrollTo(0, 0); }
  else if (a === 'clback') { U.clid = ''; U.csub = ''; window.scrollTo(0, 0); }
  else if (a === 'qzopen') { U.qz = v; U.qscope = ''; U.qi = 0; U.qpick = null; U.qshow = 0; U.qsub = false; U.qdone = false; U.qans = {}; U.qstarted = false; U.qdeadline = 0; U.qtimeup = false; window.scrollTo(0, 0); }
  else if (a === 'lesopen') { U.les = v; window.scrollTo(0, 0); }
  else if (a === 'lesback') { U.les = ''; window.scrollTo(0, 0); }
  else if (a === 'qzpick') {
    var qr = qzCur(), qq = qr && qr.l.qs[U.qi];
    if (qq && !U.qsub) {
      U.qpick = parseInt(v, 10);
      if (!U.qans) U.qans = {};
      U.qans[U.qi] = parseInt(v, 10);
      if (!S.quiz) S.quiz = {};
      if (!S.quiz[U.qz]) S.quiz[U.qz] = { n: 0, ok: 0 };
      S.quiz[U.qz].n++; if (U.qpick === qq.a) S.quiz[U.qz].ok++;
      if (!S.qlog) S.qlog = {};
      S.qlog[qzKey() + '#' + U.qi] = { o: U.qpick, ok: (U.qpick === qq.a) ? 1 : 0, t: Date.now() };
      save();
    }
  }
  else if (a === 'qzsub') { U.qsub = true; U.qshow = 0; }
  else if (a === 'qzstart') { U.qstarted = true; U.qdeadline = Date.now() + qzMins(qzCur().l) * 60000; U.qstart = Date.now(); U.qtimeup = false; window.scrollTo(0, 0); }
  else if (a === 'qzscope') { U.qscope = v; U.qi = 0; U.qpick = null; U.qshow = 0; U.qsub = false; U.qdone = false; U.qans = {}; U.qstarted = true; U.qdeadline = Date.now() + qzMins(qzCur().l) * 60000; U.qstart = Date.now(); U.qtimeup = false; window.scrollTo(0, 0); }
  else if (a === 'qzall') { U.qscope = ''; U.qstarted = false; U.qi = 0; U.qpick = null; U.qshow = 0; U.qsub = false; U.qdone = false; U.qans = {}; U.qdeadline = 0; U.qtimeup = false; window.scrollTo(0, 0); }
  else if (a === 'qjump') { setTimeout(function () { var qsec = document.getElementById('qsec' + v); if (qsec) qsec.scrollIntoView({ block: 'start' }); }, 0); }
  else if (a === 'qzshow') { U.qshow = 1; }
  else if (a === 'qzdone') {
    if (!S.qlog) S.qlog = {};
    var dk2 = qzKey() + '#' + U.qi, cur = S.qlog[dk2];
    S.qlog[dk2] = { done: cur && cur.done ? 0 : 1, t: Date.now() };
    save();
  }
  else if (a === 'qznext') { U.qi = (U.qi || 0) + 1; U.qpick = null; U.qshow = 0; window.scrollTo(0, 0); }
  else if (a === 'qlogopen') { U.qlog = 1; window.scrollTo(0, 0); }
  else if (a === 'qlogback') { U.qlog = 0; window.scrollTo(0, 0); }
  else if (a === 'qzend') { U.qdone = true; window.scrollTo(0, 0); }
  else if (a === 'qzagain') { U.qi = 0; U.qpick = null; U.qshow = 0; U.qsub = false; U.qdone = false; U.qans = {}; U.qstart = Date.now(); window.scrollTo(0, 0); }
  else if (a === 'qzback') { U.qz = ''; U.qscope = ''; U.qi = 0; U.qpick = null; U.qshow = 0; U.qdone = false; U.qans = {}; U.qstarted = false; U.qdeadline = 0; U.qtimeup = false; window.scrollTo(0, 0); }
  else if (a === 'lf') U.lf = v;
  else if (a === 'se') { s.elective = v; S.profile.electives = S.profile.electives || {}; S.profile.electives[s.track] = v; save(); }
  else if (a === 'start') { if (setupReady(s)) { U.anim = 'in-up'; U.tab = 'home'; S.profile = { grade: s.grade, track: s.track, elective: s.elective, electives: S.profile.electives || {}, custom: S.profile.custom || [] }; U.editing = false; save(); } }
  else if (a === 'edit') { U.anim = 'in-up'; U.setup = { grade: S.profile.grade, track: S.profile.track, elective: S.profile.elective }; U.editing = true; }
  else if (a === 'lang') { S.settings.lang = v; save(); LANG = v; try { applyLang(); } catch (e) {} render(); }
  else if (a === 'fs') { S.settings.fs = v; save(); applyTheme(); }
  else if (a === 'theme') { S.settings.theme = v; save(); applyTheme(); }
  else if (a === 'tog') { U.open = U.open || {}; U.open[v] = !U.open[v]; }
  else if (a === 'startsub') { U.fsub = v; U.anim = 'in-next'; U.tab = 'timer'; U.sub = ''; window.scrollTo(0, 0); }
  else if (a === 'tab') { if (v !== U.tab) { U.anim = ti(v) > ti(U.tab) ? 'in-next' : 'in-prev'; U.tab = v; U.sub = ''; U.pend = null; U.bmsg = ''; U.msg = ''; try { document.body.setAttribute('data-tab', U.tab || ''); } catch (e) {} window.scrollTo(0, 0); } }
  else if (a === 'pd') U.day = v;
  else if (a === 'ps') U.subj = v;
  else if (a === 'pm') U.dur = v;
  else if (a === 'tadd') { S.tasks.push({ id: Date.now(), day: +U.day, subject: U.subj, minutes: +U.dur, done: false }); save(); }
  else if (a === 'tdone') { S.tasks.forEach(function (t) { if (String(t.id) === v) { t.done = !t.done; if (t.done) stopToday(t.subject); } }); save(); }
  else if (a === 'tdel') { S.tasks = S.tasks.filter(function (t) { return String(t.id) !== v; }); save(); }
  else if (a === 'es') U.exSubj = v;
  else if (a === 'eadd') { var d = document.getElementById('exdate').value; if (d) { S.exams.push({ id: Date.now(), subject: U.exSubj, date: d }); U.exDate = ''; save(); } }
  else if (a === 'edel') { S.exams = S.exams.filter(function (x) { return String(x.id) !== v; }); save(); }
  else if (a === 'sadd') { var x = U.extra.trim(); if (x && subjectsFor(S.profile).indexOf(x) < 0) { S.profile.custom.push(x); U.extra = ''; save(); } }
  else if (a === 'fl') { if (!T.running) { T.len = +v; T.left = T.len * 60; T.finished = false; } }
  else if (a === 'cset') { var m = Math.round(+document.getElementById('cmin').value); if (m >= 1 && m <= 300 && !T.running) { T.len = m; T.left = m * 60; T.finished = false; } }
  else if (a === 'start-t') {
    if (S.settings.focus.on) askPerm();
    if (T.mode === 'focus') { T.sub = U.fsub; stopToday(T.sub); save(); }
    T.end = Date.now() + T.left * 1000; T.finished = false; T.running = true; clearInterval(T.id); T.id = setInterval(tick, 500);
    if (S.settings.focus.on || S.settings.dnd.on) andr('focusEnd', T.end, (T.mode === 'break' ? 'break' : 'focus') + (S.settings.focus.on ? '' : 'q'));
  }
  else if (a === 'pause') { T.running = false; clearInterval(T.id); andr('cancelFocus'); }
  else if (a === 'reset') { T.running = false; clearInterval(T.id); T.finished = false; T.mode = 'focus'; T.left = T.len * 60; andr('cancelFocus'); }
  else if (a === 'brk') { if (S.settings.focus.on) askPerm(); clearInterval(T.id); T.mode = 'break'; T.blen = +v; T.left = T.blen * 60; T.finished = false; T.end = Date.now() + T.left * 1000; T.running = true; T.id = setInterval(tick, 500); if (S.settings.focus.on || S.settings.dnd.on) andr('focusEnd', T.end, 'break' + (S.settings.focus.on ? '' : 'q')); }
  else if (a === 'sw-study') { S.settings.study.on = !S.settings.study.on; save(); if (S.settings.study.on) askPerm(); }
  else if (a === 'sw-hc') { S.settings.hc = !S.settings.hc; save(); applyTheme(); }
  else if (a === 'sw-exam') { S.settings.exam.on = !S.settings.exam.on; save(); if (S.settings.exam.on) askPerm(); }
  else if (a === 'sw-focus') { S.settings.focus.on = !S.settings.focus.on; save(); if (S.settings.focus.on) askPerm(); }
  else if (a === 'sw-usage') { S.settings.usage.on = !S.settings.usage.on; save(); if (S.settings.usage.on && window.Android && Android.usageOk && !Android.usageOk()) andr('openUsage'); }
  else if (a === 'uh') { S.settings.usage.h = +v; save(); }
  else if (a === 'openn') andr('openNotif');
  else if (a === 'openx') andr('openExact');
  else if (a === 'openb') andr('openBatt');
  else if (a === 'openu') andr('openUsage');
  else if (a === 'opend') andr('openDnd');
  else if (a === 'sw-alarm') { S.settings.alarm.on = !S.settings.alarm.on; save(); }
  else if (a === 'sw-dnd') { S.settings.dnd.on = !S.settings.dnd.on; save(); if (S.settings.dnd.on && window.Android && Android.dndOk && !Android.dndOk()) andr('openDnd'); }
  else if (a === 'testn') {
    if (window.Android) { var rs = andr('test'); U.msg = rs === 'ok' ? 'اتبعت تنبيه. شوفه في شريط الإشعارات.' : rs === 'off' ? 'التنبيهات مقفولة للتطبيق. دوس «اسمح» فوق.' : 'حصلت مشكلة: ' + rs; if (rs === 'off') andr('askNotif'); }
    else { notify('مذاكرتي', 'التنبيهات شغالة تمام ✓', 'test'); U.msg = 'اتبعت تنبيه. شوفه في شريط الإشعارات.'; }
    setTimeout(function () { U.msg = ''; render(); }, 6000);
  }
  else if (a === 'gosub') { U.anim = 'in-up'; U.sub = v; U.pend = null; U.bmsg = ''; U.msg = ''; window.scrollTo(0, 0); if (v === 'stats' || v) U.tab = 'more'; }
  else if (a === 'jg') { jkc().goal = +v; save(); }
  else if (a === 'jd') { jkc().day = +v; save(); }
  else if (a === 'jr') { jkc().rday = +v; save(); }
  else if (a === 'sw-wk') { jkc().wk = !jkc().wk; save(); if (jkc().wk) askPerm(); }
  else if (a === 'jspend') { if (credits() > 0) { jkc().used[v] = 1; save(); } }
  else if (a === 'rs') U.rsub = v;
  else if (a === 'rk') U.rkind = v;
  else if (a === 'rr') U.rrep = v;
  else if (a === 'radd') { if (/^\d\d:\d\d$/.test(U.rtime)) { S.rem.push({ id: Date.now(), subject: U.rsub, kind: U.rkind, time: U.rtime, rep: +U.rrep, until: U.runtil }); U.msg = 'اتضاف التذكير.'; save(); if (window.Android) andr('askNotif'); else askPerm(); } else U.msg = 'اختار ميعاد صح.'; }
  else if (a === 'rdel') { S.rem = S.rem.filter(function (r) { return String(r.id) !== v; }); save(); }
  else if (a === 'ms') { U.msub = v; U.mlesson = ''; }
  else if (a === 'ml') U.mlesson = v;
  else if (a === 'madd') {
    var mn = Math.round(+U.mcount), ml = lessonsOf(U.msub).filter(function (l) { return String(l.id) === U.mlesson; })[0], mt = ml ? ml.t : U.mtext.trim();
    if (mn >= 1 && mt) {
      S.mist.push({ id: Date.now(), sub: U.msub, lesson: mt, n: mn, at: dkey(new Date()) });
      if (ml) { ml.done = true; ml.at = dkey(new Date()); ml.rs = 0; }
      U.mtext = ''; U.mlesson = ''; U.msg = ''; save();
    }
  }
  else if (a === 'mdel') { S.mist = S.mist.filter(function (m) { return String(m.id) !== v; }); save(); }
  else if (a === 'ys') U.ssub = v;
  else if (a === 'fsj') { if (!T.running) U.fsub = v; }
  else if (a === 'ladd') { var lt = U.lessonText.trim(); if (lt) { (S.lessons[U.ssub] = S.lessons[U.ssub] || []).push({ id: Date.now(), t: lt, done: false }); U.lessonText = ''; save(); } }
  else if (a === 'lbulk') { var bn = Math.round(+U.bulkN); if (bn >= 1 && bn <= 100) { var bl = (S.lessons[U.ssub] = S.lessons[U.ssub] || []), st0 = bl.length; for (var q = 1; q <= bn; q++) bl.push({ id: Date.now() + q, t: 'درس ' + ar(st0 + q), done: false }); U.bulkN = ''; save(); } }
  else if (a === 'ldone') { lessonsOf(U.ssub).forEach(function (l) { if (String(l.id) === v) { l.done = !l.done; if (l.done) { l.at = dkey(new Date()); l.rs = 0; stopToday(U.ssub); } else { delete l.at; delete l.rs; } } }); save(); }
  else if (a === 'ldel') { S.lessons[U.ssub] = lessonsOf(U.ssub).filter(function (l) { return String(l.id) !== v; }); save(); }
  else if (a === 'lweak') { lessonsOf(U.ssub).forEach(function (l) { if (String(l.id) === v) l.weak = !l.weak; }); save(); }
  else if (a === 'ab') { S.auto.b = +v; save(); }
  else if (a === 'aapply') { var ap = autoPlan(S.auto.b || 90); S.tasks = S.tasks.filter(function (t) { return !t.auto; }); ap.forEach(function (x, ix) { S.tasks.push({ id: Date.now() + ix, day: x.day, subject: x.subject, minutes: x.minutes, done: false, auto: true }); }); U.msg = 'اتحطت الخطة في جدولك.'; save(); setTimeout(function () { U.msg = ''; render(); }, 5000); }
  else if (a === 'aclear') { S.tasks = S.tasks.filter(function (t) { return !t.auto; }); save(); }
  else if (a === 'pps') U.psub = v;
  else if (a === 'padd') { var psc = +U.pscore, pmx = +(U.pmax || 100), pdt = U.pdate || dkey(new Date()); if (U.pscore !== '' && psc >= 0 && pmx > 0 && psc <= pmx) { S.papers.push({ id: Date.now(), sub: U.psub, score: psc, max: pmx, date: pdt }); U.pscore = ''; U.msg = ''; save(); } else U.msg = 'اكتب درجة صحيحة (من صفر لحد الدرجة الكاملة).'; }
  else if (a === 'pdel') { S.papers = S.papers.filter(function (p) { return String(p.id) !== v; }); save(); }
  else if (a === 'zadd') { var zt = U.todoText.trim(); if (zt) { S.todos.push({ id: Date.now(), t: zt, done: false, due: U.todoDue || '', tm: U.todoTm || '', rm: !!(U.todoRem && U.todoDue) }); U.todoText = ''; U.todoDue = ''; U.todoTm = ''; U.todoRem = false; save(); } }
  else if (a === 'zrem') U.todoRem = !U.todoRem;
  else if (a === 'mzopen') { try { MZBot.open(); } catch (e) {} }
  else if (a === 'aiopen') { try { AIAsk.open(v || ''); } catch (e) {} }
  else if (a === 'instd') { S.settings.instOff = true; save(); render(); }
  else if (a === 'inst') {
    if (INST.ev) {
      var ev = INST.ev; INST.ev = null; INST.help = false; INST.busy = true; render();
      try { ev.prompt(); } catch (e3) {}
      (ev.userChoice || Promise.resolve({ outcome: 'dismissed' })).then(function (c) {
        INST.busy = false;
        if (c && c.outcome === 'accepted') { INST.done = true; } else { INST.help = true; }
        render();
      }).catch(function () { INST.busy = false; INST.help = true; render(); });
    } else { INST.help = true; render(); }
  }
  else if (a === 'loff') { var of2 = officialFor(U.ssub); if (of2) { var ll = (S.lessons[U.ssub] = S.lessons[U.ssub] || []), hv = {}; ll.forEach(function (x) { hv[x.t] = 1; }); of2.items.forEach(function (t, n) { if (!hv[t]) ll.push({ id: Date.now() + n, t: t, done: false }); }); save(); } }
  else if (a === 'lup' || a === 'ldn') { swapIn(S.lessons[U.ssub] || [], v, a === 'lup' ? -1 : 1); save(); }
  else if (a === 'tup' || a === 'tdn') { swapIn(S.tasks, v, a === 'tup' ? -1 : 1, function (x, y) { return x.day === y.day; }); save(); }
  else if (a === 'zup' || a === 'zdn') { swapIn(S.todos, v, a === 'zup' ? -1 : 1, function (x, y) { return !!x.done === !!y.done; }); save(); }
  else if (a === 'ledit') { lessonsOf(U.ssub).forEach(function (l) { if (String(l.id) === v) { U.ed = { k: 'l', id: v }; U.edT = l.t; } }); }
  else if (a === 'tedit') { S.tasks.forEach(function (t) { if (String(t.id) === v) { U.ed = { k: 't', id: v }; U.edM = String(t.minutes); } }); }
  else if (a === 'zedit') { S.todos.forEach(function (x) { if (String(x.id) === v) { U.ed = { k: 'z', id: v }; U.edT = x.t; U.edD = x.due || ''; U.edTm = x.tm || ''; } }); }
  else if (a === 'ecancel') U.ed = null;
  else if (a === 'esave') {
    if (U.ed) { var ek = U.ed.k, ei = String(U.ed.id);
      if (ek === 'l') { lessonsOf(U.ssub).forEach(function (l) { if (String(l.id) === ei && U.edT.trim()) l.t = U.edT.trim(); }); }
      else if (ek === 't') { var em = Math.round(+U.edM); S.tasks.forEach(function (t) { if (String(t.id) === ei && em >= 5 && em <= 600) t.minutes = em; }); }
      else if (ek === 'z') { S.todos.forEach(function (x) { if (String(x.id) === ei) { if (U.edT.trim()) x.t = U.edT.trim(); x.due = U.edD || ''; x.tm = U.edTm || ''; x.rm = !!(U.edD && U.edTm); } }); }
      U.ed = null; save(); }
  }
  else if (a === 'zdone') { S.todos.forEach(function (x) { if (String(x.id) === v) x.done = !x.done; }); save(); }
  else if (a === 'zdel') { S.todos = S.todos.filter(function (x) { return String(x.id) !== v; }); save(); }
  else if (a === 'zclear') { S.todos = S.todos.filter(function (x) { return !x.done; }); save(); }
  else if (a === 'rvdone') { lessonsOf(b.dataset.s).forEach(function (l) { if (String(l.id) === v) l.rs = (l.rs || 0) + 1; }); save(); }
  else if (a === 'ns') U.nsub = v;
  else if (a === 'nf') U.nfilter = v;
  else if (a === 'nadd') { var nt = U.noteText.trim(); if (nt) { S.notes.push({ id: Date.now(), sub: U.nsub, q: nt, done: false }); U.noteText = ''; save(); } }
  else if (a === 'ndone') { S.notes.forEach(function (x) { if (String(x.id) === v) x.done = !x.done; }); save(); }
  else if (a === 'ndel') { S.notes = S.notes.filter(function (x) { return String(x.id) !== v; }); save(); }
  else if (a === 'bexp') {
    if (window.Android && Android.share) { Android.share('نسخة مذاكرتي ' + dkey(new Date()), backupString()); U.bmsg = 'اختار مكان تحفظ فيه الكود (واتساب، ملاحظات، درايف...). وقت الاسترجاع الصقه هنا.'; }
    else try { var bl2 = new Blob([backupString()], { type: 'application/json' }), ln = document.createElement('a'); ln.href = URL.createObjectURL(bl2); ln.download = 'mozakarty-backup-' + dkey(new Date()) + '.json'; document.body.appendChild(ln); ln.click(); setTimeout(function () { ln.remove(); }, 1000); U.bmsg = 'اتنزّل الملف. لو مفيش ملف ظهر، استخدم «انسخ كود النسخة» واحفظه في أي مكان.'; }
    catch (er) { U.bmsg = 'مقدرتش أنزّل الملف. استخدم «انسخ كود النسخة».'; }
  }
  else if (a === 'bcopy') {
    var code = backupString(), okc = false;
    if (window.Android && Android.copy) { Android.copy(code); okc = true; } else
    try { var ta = document.createElement('textarea'); ta.value = code; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.focus(); ta.select(); okc = document.execCommand('copy'); ta.remove(); } catch (er) {}
    if (!okc && navigator.clipboard) { try { navigator.clipboard.writeText(code); okc = true; } catch (er) {} }
    U.bmsg = okc ? 'اتنسخ الكود. الصقه في رسالة لنفسك أو ملاحظات واحتفظ بيه.' : 'النسخ مش شغال هنا. جرّب «نزّل ملف النسخة».';
  }
  else if (a === 'bimp') { var pd = parseBackup(U.bkText); if (pd) { U.pend = pd; U.bmsg = ''; } else { U.pend = null; U.bmsg = 'الكود مش سليم. تأكد إنك لصقته كامل.'; } }
  else if (a === 'bok') { if (U.pend) { restore(U.pend); U.pend = null; U.bkText = ''; U.bmsg = 'اتسترجعت بياناتك.'; } }
  else if (a === 'bno') { U.pend = null; }
  else if (a === 'fk') U.fbKind = v;
  else if (a === 'fbsend') {
    if (!U.fbText.trim()) U.msg = 'اكتب رسالتك الأول.';
    else if (window.Android && Android.mail) { U.msg = 'بنفتحلك تطبيق الإيميل. لو ماظهرش دوس «انسخ الرسالة».'; Android.mail(FEEDBACK_TO, 'مذاكرتي: ' + (U.fbKind === 'complaint' ? 'شكوى' : 'اقتراح'), feedbackBody()); }
    else { U.msg = 'بنفتحلك تطبيق الإيميل. لو ماظهرش دوس «انسخ الرسالة».'; window.location.href = 'mailto:' + FEEDBACK_TO + '?subject=' + encodeURIComponent('مذاكرتي: ' + (U.fbKind === 'complaint' ? 'شكوى' : 'اقتراح')) + '&body=' + encodeURIComponent(feedbackBody()); }
  }
  else if (a === 'fbcopy') {
    var okf = false;
    if (window.Android && Android.copy) { Android.copy(feedbackBody()); okf = true; } else
    try { var tb = document.createElement('textarea'); tb.value = feedbackBody(); tb.style.position = 'fixed'; tb.style.opacity = '0'; document.body.appendChild(tb); tb.focus(); tb.select(); okf = document.execCommand('copy'); tb.remove(); } catch (er) {}
    U.msg = okf ? 'اتنسخت الرسالة.' : 'النسخ مش شغال هنا.';
  }
  else if (a === 'askn') { if (window.Android) andr('askNotif'); else askPerm(); }
  histSync();
  render();
});

// ===== زرار الرجوع: كل شاشة خطوة في السجل =====
var HK = '';
function hkey() { return U.tab + '|' + U.sub + '|' + (U.editing ? 'e' : ''); }
function histSync() { var k = hkey(); if (k !== HK) { HK = k; try { history.pushState({ tab: U.tab, sub: U.sub, e: !!U.editing }, ''); } catch (e) {} } }
try { HK = hkey(); history.replaceState({ tab: U.tab, sub: U.sub, e: false }, ''); } catch (e) {}
window.addEventListener('popstate', function (e) {
  var s = e.state; if (!s || !s.tab) return;
  U.tab = s.tab; U.sub = s.sub || ''; U.editing = !!s.e; U.ed = null; U.pend = null; U.anim = 'in-prev'; HK = hkey(); render(); window.scrollTo(0, 0);
});

try { LANG = (S.settings && S.settings.lang) || 'ar'; } catch (e) { LANG = 'ar'; }
try { if (typeof applyLang === 'function') applyLang(); } catch (e) {}
try { if (typeof i18nWatch === 'function') i18nWatch(); } catch (e) {}
render();
if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); }); }
// إحصائية زيارات مجهولة (GoatCounter) للنسخة الأونلاين بس. مفيش كوكيز ولا بيانات شخصية. من غير نت بتتجاهل.
(function () {
  try {
    var GC = 'mozakarty';
    if (location.protocol !== 'https:' || location.hostname !== 'med7at-dev.github.io') return;
    var sc = document.createElement('script');
    sc.async = true; sc.src = 'https://gc.zgo.at/count.js'; sc.setAttribute('data-goatcounter', 'https://' + GC + '.goatcounter.com/count');
    sc.onerror = function () {};
    document.head.appendChild(sc);
  } catch (e) {}
})();
