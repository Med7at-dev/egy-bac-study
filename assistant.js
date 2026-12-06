// © 2026 Medhat Saaed. All rights reserved.
'use strict';
// ===== مساعد مذاكرتي: بيشتغل على الجهاز بس، من غير نت ولا API =====
// عشان تزوّد سؤال جديد: ضيف عنصر في MZ_KB فيه:
//   id: اسم مميز
//   q:  أمثلة لطريقة سؤال الطالب (كل ما تزود أمثلة، الفهم يتحسن)
//   a:  الرد
//   go: أزرار بتفتح مكان جوه البرنامج {l: اسم الزرار, tab, sub, open: قسم يتفتح, hl: العنصر اللي ينوّر, miss: رسالة لو العنصر مش ظاهر}
// ولو الرد محتاج يقرا بيانات الطالب، اكتب fn بدل a و go.
(function () {
  var MZ_KB = [
    // ---------- عام ----------
    { id: 'hello', q: ['السلام عليكم', 'اهلا', 'ازيك', 'هاي', 'صباح الخير', 'مساء الخير', 'مرحبا'],
      a: 'أهلا بيك. اسألني عن أي حاجة في البرنامج، وهوديك للمكان على طول.' },
    { id: 'thanks', q: ['شكرا', 'متشكر', 'تسلم', 'ميرسي', 'تمام شكرا', 'الله ينور'],
      a: 'العفو. بالتوفيق في مذاكرتك.' },
    { id: 'help', q: ['بتعرف تعمل ايه', 'ساعدني', 'مساعدة', 'البرنامج بيعمل ايه', 'استخدم البرنامج ازاي', 'ابدأ منين', 'شرح التطبيق', 'انت مين'],
      a: 'أنا مساعد البرنامج. بجاوب على الأسئلة البسيطة عن استخدامه: الجدول، مؤقت التركيز، المنهج، الامتحانات، التذكيرات، الإعدادات والنسخة الاحتياطية. أنسب بداية: ضيف مواعيد امتحاناتك، وحمّل دروسك، وبعدها اعمل خطة الأسبوع.',
      go: [{ l: 'ضيف ميعاد امتحان', tab: 'exams', hl: '#exdate' }, { l: 'افتح المنهج', tab: 'syl', hl: '[data-a="loff"], [data-a="tog"][data-v="addl"]' }, { l: 'خطة الأسبوع', tab: 'plan', hl: '[data-a="ab"]' }] },

    // ---------- الصف والمواد ----------
    { id: 'grade', q: ['اغير الصف', 'تغيير المسار', 'غيرت الشعبة', 'اختار صف تاني', 'انا اخترت صف غلط', 'ابدل المسار', 'اغير مسار الطب هندسة'],
      a: 'دوس «غيّر الصف أو المسار» في أعلى الشاشة، واختار من جديد ودوس «ابدأ».',
      go: [{ l: 'وريني الزرار', tab: 'home', hl: '[data-a="edit"]' }] },
    { id: 'elective', q: ['اغير مادة المسار', 'ابدل المادة التخصصية', 'اختار المادة الاختيارية', 'عايز كيمياء بدل برمجة', 'عايز رياضيات بدل فيزياء'],
      a: 'في الصف التاني تقدر تبدل مادة المسار من أول تبويب «المنهج». الدروس اللي سجلتها بتفضل محفوظة.',
      go: [{ l: 'افتح المنهج', tab: 'syl', hl: '[data-a="se2"]', miss: 'تبديل مادة المسار متاح للصف التاني بس.' }] },

    // ---------- الجدول ----------
    { id: 'task_add', q: ['اضيف حصة مذاكرة', 'اضيف مادة في الجدول', 'اعمل جدول مذاكرة', 'احط ميعاد مذاكرة في الجدول', 'ازود حصة', 'انظم وقتي'],
      a: 'من تبويب «الجدول» انزل لـ«ضيف حصة مذاكرة»، اختار اليوم والمادة والمدة، ودوس «ضيف للجدول».',
      go: [{ l: 'ضيف حصة', tab: 'plan', hl: '[data-a="tadd"]' }] },
    { id: 'task_edit', q: ['امسح حصة من الجدول', 'احذف مادة من الجدول', 'اعدل مدة الحصة', 'اغير دقايق المذاكرة في الجدول', 'ارتب الحصص', 'انقل حصة فوق'],
      a: 'في تبويب «الجدول»، تحت «الأسبوع كله»: «تعديل» بيغير المدة، السهمين بيغيروا الترتيب، و«مسح» بيشيل الحصة.',
      go: [{ l: 'افتح الأسبوع', tab: 'plan', hl: '[data-a="tedit"]', miss: 'لسه مفيش حصص في الجدول. ضيف حصة الأول.' }] },
    { id: 'autoplan', q: ['خطة الاسبوع التلقائية', 'اعمل لي جدول اوتوماتيك', 'البرنامج يعمل الجدول لوحده', 'وزع المنهج على الايام', 'خطة مذاكرة جاهزة', 'رتب لي مذاكرتي'],
      a: 'في أول تبويب «الجدول» اختار هتذاكر كام في اليوم، وبعدها دوس «حطها في جدولي». الخطة بتتبني من مواعيد الامتحانات والدروس الباقية، والدروس الضعيفة بتاخد وقت أكتر. لازم تكون ضايف امتحان أو معلّم درس «ضعيف».',
      go: [{ l: 'افتح خطة الأسبوع', tab: 'plan', hl: '[data-a="aapply"], [data-a="ab"]' }, { l: 'ضيف امتحان', tab: 'exams', hl: '#exdate' }] },
    { id: 'task_done', q: ['اعلم اني خلصت الحصة', 'خلصت مهمة النهارده', 'جدول النهارده فين', 'اشوف حصص النهارده'],
      a: 'في «الرئيسية» افتح «جدول النهارده» ودوس المربع جنب الحصة اللي خلصتها.',
      go: [{ l: 'جدول النهارده', tab: 'home', open: 'tasks', hl: '[data-a="tdone"]', miss: 'مفيش حصص النهارده.' }] },

    // ---------- المهام ----------
    { id: 'todo', q: ['قائمة المهام', 'اضيف مهمة', 'اكتب حاجة لازم اعملها', 'to do', 'امسح مهمة', 'اعدل مهمة'],
      a: 'في «الرئيسية» افتح «قائمة المهام»، اكتب المهمة ودوس «ضيف». التعديل والمسح جنب كل مهمة.',
      go: [{ l: 'قائمة المهام', tab: 'home', open: 'todo', hl: '#todot' }] },
    { id: 'todo_remind', q: ['فكرني بمهمة', 'تنبيه لمهمة في ميعاد', 'احط ميعاد للمهمة', 'نبهني بالمهمة'],
      a: 'في «قائمة المهام» اكتب المهمة، حدد التاريخ والساعة، شغّل «نبّهني في الميعاد» ودوس «ضيف».',
      go: [{ l: 'ضيف مهمة بميعاد', tab: 'home', open: 'todo', hl: '#zdue' }] },

    // ---------- التركيز ----------
    { id: 'timer', q: ['ابدأ جلسة تركيز', 'اشغل المؤقت', 'التايمر فين', 'بومودورو', 'عايز اذاكر دلوقتي', 'اوقف المؤقت', 'اعيد الوقت من الاول'],
      a: 'من تبويب «التركيز» اختار المدة والمادة ودوس «ابدأ». تقدر توقفه مؤقتا أو تبدأ «من الأول».',
      go: [{ l: 'افتح المؤقت', tab: 'timer', hl: '[data-a="start-t"], [data-a="pause"]' }] },
    { id: 'timer_len', q: ['اغير مدة المؤقت', 'عايز اذاكر 50 دقيقة', 'مدة مخصصة للتركيز', 'اكتب عدد دقايق من عندي', 'وقت الجلسة'],
      a: 'في «التركيز» اختار ٢٥ أو ٤٥ أو ٦٠ دقيقة، أو اكتب أي عدد من ١ لـ٣٠٠ ودوس «اضبط». المدة بتتغير والمؤقت واقف.',
      go: [{ l: 'اضبط المدة', tab: 'timer', hl: '#cmin', miss: 'خلّص أو ارجع من الراحة الأول.' }] },
    { id: 'timer_subject', q: ['اختار المادة للجلسة', 'اسجل الوقت على مادة', 'الوقت يتحسب على انهي مادة'],
      a: 'في «التركيز» تحت «بتذاكر إيه؟» اختار المادة قبل ما تبدأ، والجلسة هتتسجل عليها.',
      go: [{ l: 'اختار المادة', tab: 'timer', hl: '[data-a="fsj"]', miss: 'ارجع للتركيز من الراحة الأول.' }] },
    { id: 'break', q: ['اخد راحة', 'بريك', 'استراحة', 'راحة بين الجلسات'],
      a: 'في «التركيز» دوس «خد راحة ٥ دقايق». وبعد ما تخلص جلسة هيظهرلك اختيار ٥ أو ١٥ دقيقة.',
      go: [{ l: 'خد راحة', tab: 'timer', hl: '[data-a="brk"]', miss: 'الراحة بتظهر والمؤقت واقف.' }] },
    { id: 'time_not_saved', q: ['الوقت ما اتسجلش', 'ذاكرت والدقايق مظهرتش', 'المؤقت مبيحسبش الوقت', 'وقفت الجلسة والوقت ضاع'],
      a: 'الوقت بيتسجل لما الجلسة تخلص للآخر بس. لو وقفتها وبدأت من الأول مش بتتحسب. اختار مدة أقصر لو وقتك ضيق، وسيب البرنامج مفتوح.',
      go: [{ l: 'افتح المؤقت', tab: 'timer', hl: '#cmin' }] },
    { id: 'garden', q: ['الحديقة', 'الشجرة', 'ازرع شجرة', 'ايه الاشجار دي'],
      a: 'كل جلسة تركيز تخلصها بتزرع شجرة. هتلاقي أشجارك في «حديقتك» تحت المؤقت.',
      go: [{ l: 'شوف حديقتك', tab: 'timer', hl: '.garden' }] },

    // ---------- المنهج ----------
    { id: 'syl_official', q: ['احمل دروس الوزارة', 'اضيف المنهج الرسمي', 'قايمة الدروس الجاهزة', 'المنهج فاضي', 'الدروس مش موجودة'],
      a: 'في «المنهج» اختار المادة، ولو ليها قايمة جاهزة هتلاقي زرار «حمّل دروس الوزارة». لو مفيش، ضيف دروسك بنفسك.',
      go: [{ l: 'افتح المنهج', tab: 'syl', hl: '[data-a="loff"], [data-a="tog"][data-v="addl"]' }] },
    { id: 'lesson_add', q: ['اضيف درس', 'ازود درس جديد', 'اكتب دروس بنفسي', 'اضيف كذا درس مرة واحدة'],
      a: 'في «المنهج» اختار المادة، دوس «ضيف دروس بنفسك»، واكتب اسم الدرس، أو عدد الدروس لو عايز تضيفهم مرة واحدة.',
      go: [{ l: 'ضيف درس', tab: 'syl', open: 'addl', hl: '#lesson' }, { l: 'كذا درس مرة واحدة', tab: 'syl', open: 'addl', hl: '#bulk' }] },
    { id: 'lesson_done', q: ['اعلم الدرس خلصته', 'خلصت درس', 'اسجل اني ذاكرت الدرس'],
      a: 'في «المنهج» دوس المربع جنب الدرس. وهيرجعلك في المراجعة بعد يوم وبعد أسبوع.',
      go: [{ l: 'افتح الدروس', tab: 'syl', hl: '.lrow .check', miss: 'ضيف دروس للمادة الأول.' }] },
    { id: 'lesson_edit', q: ['امسح درس', 'احذف درس', 'اعدل اسم الدرس', 'ارتب الدروس'],
      a: 'في «المنهج» دوس على اسم الدرس، هتظهرلك «تعديل» و«مسح» وأسهم الترتيب.',
      go: [{ l: 'افتح الدروس', tab: 'syl', hl: '.lrow .ltxt', miss: 'ضيف دروس للمادة الأول.' }] },
    { id: 'lesson_weak', q: ['اعلم درس ضعيف', 'درس صعب عليا', 'نقط الضعف', 'مش فاهم درس عايز وقت اكتر'],
      a: 'في «المنهج» دوس على اسم الدرس وبعدين «ضعيف». هياخد وقت أكتر في خطة الأسبوع.',
      go: [{ l: 'افتح الدروس', tab: 'syl', hl: '.lrow .ltxt', miss: 'ضيف دروس للمادة الأول.' }] },
    { id: 'review', q: ['المراجعة', 'اراجع الدروس ازاي', 'مواعيد المراجعة', 'وقت المراجعة'],
      a: 'الدرس اللي تعلّمه خلصان بيظهر للمراجعة بعد يوم، وبعدين بعد أسبوع. لما تراجعه دوس المربع جنبه في «وقت المراجعة».',
      go: [{ l: 'وقت المراجعة', tab: 'home', open: 'rev', hl: '[data-a="rvdone"]', miss: 'مفيش مراجعات مستنياك دلوقتي.' }] },

    // ---------- الامتحانات ----------
    { id: 'exam_add', q: ['اضيف ميعاد امتحان', 'اسجل امتحان', 'عداد الامتحانات', 'احط تاريخ الامتحان', 'اضيف امتحان جديد'],
      a: 'من تبويب «الامتحانات» اختار المادة والتاريخ ودوس «ضيف الميعاد»، والعدّاد هيشتغل.',
      go: [{ l: 'ضيف ميعاد', tab: 'exams', hl: '#exdate' }] },
    { id: 'exam_del', q: ['امسح امتحان', 'احذف ميعاد امتحان', 'اغير تاريخ الامتحان', 'ميعاد الامتحان غلط'],
      a: 'في «الامتحانات» دوس «مسح» جنب الميعاد. ولو عايز تغيره، امسحه وضيفه بالتاريخ الصح.',
      go: [{ l: 'مواعيد الامتحانات', tab: 'exams', hl: '[data-a="edel"]', miss: 'لسه مفيش مواعيد متسجلة.' }] },
    { id: 'papers', q: ['اسجل درجتي', 'اختبارات سابقة', 'درجات الامتحانات التجريبية', 'متوسط درجاتي', 'مستوايا بيتحسن'],
      a: 'من «المزيد» ثم «اختبارات سابقة» سجّل درجتك لكل مادة، وهتشوف المتوسط والاتجاه.',
      go: [{ l: 'سجّل درجة', tab: 'more', sub: 'papers', hl: '#pscore' }] },
    { id: 'mistakes', q: ['سجل الاخطاء', 'اسجل غلطاتي', 'الاسئلة اللي غلطت فيها', 'دروس بغلط فيها'],
      a: 'من «المزيد» ثم «سجل أخطاء الامتحانات» اختار المادة والدرس وعدد الأسئلة الغلط ودوس «سجّل».',
      go: [{ l: 'سجل الأخطاء', tab: 'more', sub: 'mist', hl: '#mcount' }] },
    { id: 'notes', q: ['دفتر الاسئلة', 'اكتب سؤال مش فاهمه', 'عندي سؤال في المادة', 'احفظ ملاحظة', 'مش فاهم حاجة'],
      a: 'اكتب أي حاجة مش فاهمها في «دفتر الأسئلة» وراجعها قبل الامتحان، ولما تفهمها علّم عليها.',
      go: [{ l: 'افتح الدفتر', tab: 'more', sub: 'notes', hl: '#note' }] },

    // ---------- الإحصائيات والسلسلة ----------
    { id: 'stats', q: ['احصائياتي', 'اشوف ساعات المذاكرة', 'ذاكرت قد ايه الاسبوع ده', 'خريطة الايام', 'ساعات كل مادة'],
      a: 'من «المزيد» ثم «إحصائياتي» هتلاقي ساعاتك في اليوم والأسبوع، وكل مادة، وخريطة أيام المذاكرة.',
      go: [{ l: 'إحصائياتي', tab: 'more', sub: 'stats', hl: '.chart' }] },
    { id: 'streak', q: ['يعني ايه السلسلة', 'السلسلة بتتحسب ازاي', 'الرتبة', 'ستريك', 'السلسلة اتقطعت'],
      a: 'السلسلة بتزيد في كل يوم توصل فيه لهدفك اليومي، ورتبتك بتعلى معاها. يوم الراحة مش بيقطعها.',
      go: [{ l: 'سلسلتي ورتبتي', tab: 'more', sub: 'streak', hl: '[data-a="jg"]' }] },
    { id: 'joker', q: ['الجوكر', 'استخدم جوكر', 'فاتني يوم', 'ارجع السلسلة'],
      a: 'بتكسب جوكر عن كل أسبوع سلسلة. لو فاتك يوم وعندك رصيد، هيظهر زرار «استخدم جوكر» في صفحة السلسلة.',
      go: [{ l: 'رصيد الجوكر', tab: 'more', sub: 'streak', hl: '[data-a="jspend"]', miss: 'مفيش يوم ينفع تستخدم فيه جوكر دلوقتي، أو رصيدك صفر.' }] },
    { id: 'goal', q: ['اغير الهدف اليومي', 'هدف المذاكرة كل يوم', 'عايز اذاكر ساعتين في اليوم'],
      a: 'من صفحة السلسلة تحت «هدفك اليومي» اختار المدة.',
      go: [{ l: 'غيّر الهدف', tab: 'more', sub: 'streak', hl: '[data-a="jg"]' }] },
    { id: 'restday', q: ['يوم الراحة', 'يوم اجازة من المذاكرة', 'اغير يوم الاجازة'],
      a: 'من صفحة السلسلة اختار «يوم الراحة». اليوم ده مش بيقطع السلسلة.',
      go: [{ l: 'يوم الراحة', tab: 'more', sub: 'streak', hl: '[data-a="jd"]' }] },
    { id: 'weekly', q: ['التقرير الاسبوعي', 'تقرير اسبوعي', 'ميعاد التقرير', 'اقفل اشعار التقرير'],
      a: 'تقريرك الأسبوعي في صفحة السلسلة، ومن هناك تحدد يوم وساعة الإشعار أو توقفه.',
      go: [{ l: 'التقرير الأسبوعي', tab: 'more', sub: 'streak', hl: '[data-a="jr"]' }] },

    // ---------- التنبيهات ----------
    { id: 'subject_remind', q: ['تذكير لمادة', 'فكرني اذاكر مادة', 'تنبيه متكرر للمادة', 'تذكيرات المواد'],
      a: 'من «المزيد» ثم «تذكيرات المواد» اختار المادة والميعاد والتكرار ودوس «ضيف التذكير». المادة لازم تكون في الجدول، أو ليها ميعاد امتحان لو اخترت تذكير الامتحان.',
      go: [{ l: 'ضيف تذكير', tab: 'more', sub: 'rem', hl: '[data-a="radd"]' }] },
    { id: 'daily_remind', q: ['تذكير المذاكرة كل يوم', 'فكرني اذاكر كل يوم', 'منبه يومي للمذاكرة', 'تنبيه يومي'],
      a: 'من الإعدادات شغّل «تذكير المذاكرة كل يوم» واختار الميعاد.',
      go: [{ l: 'التذكير اليومي', tab: 'more', sub: 'settings', hl: '[data-a="sw-study"]' }] },
    { id: 'exam_remind', q: ['تذكير الامتحانات', 'فكرني قبل الامتحان', 'تنبيه قبل الامتحان'],
      a: 'من الإعدادات شغّل «تذكير الامتحانات»: بينبهك قبله بـ٣ أيام وبيوم وصباح الامتحان.',
      go: [{ l: 'تذكير الامتحانات', tab: 'more', sub: 'settings', hl: '[data-a="sw-exam"]' }] },
    { id: 'notif_broken', q: ['التنبيهات مش شغالة', 'الاشعارات مبتوصلش', 'فعل التنبيهات', 'جرب التنبيه', 'مفيش صوت للتذكير', 'التذكير اتأخر', 'الاشعارات مش بتوصلني', 'مشكلة في التنبيهات'],
      a: 'افتح الإعدادات واتأكد إن إذن التنبيهات شغال، وجرّب «جرّب تنبيه دلوقتي». في نسخة الموقع التنبيهات بتوصل والبرنامج مفتوح أو في الخلفية، وممكن تتأخر لو قفلته خالص.',
      go: [{ l: 'افحص التنبيهات', tab: 'more', sub: 'settings', hl: '[data-a="askn"], [data-a="testn"]', miss: 'المتصفح مش سامح بالتنبيهات. اتبع التعليمات اللي في أول الصفحة.' }] },
    { id: 'dnd', q: ['اسكت الموبايل وقت المذاكرة', 'عدم الازعاج', 'الموبايل صامت اثناء التركيز', 'المنبه يرن والموبايل صامت'],
      a: 'تسكيت الموبايل أثناء التركيز، والرنين والموبايل صامت، متاحين من الإعدادات في تطبيق الأندرويد بس.',
      go: [{ l: 'افتح الإعدادات', tab: 'more', sub: 'settings', hl: '[data-a="sw-dnd"]', miss: 'الاختيار ده بيظهر في تطبيق الأندرويد بس.' }] },
    { id: 'usage', q: ['تنبيه استخدام الموبايل', 'قعدت كتير على الموبايل', 'وقت استخدام التليفون'],
      a: 'تنبيه استخدام الموبايل متاح من الإعدادات في تطبيق الأندرويد بس.',
      go: [{ l: 'افتح الإعدادات', tab: 'more', sub: 'settings', hl: '[data-a="sw-usage"]', miss: 'الاختيار ده بيظهر في تطبيق الأندرويد بس.' }] },
    { id: 'settings', q: ['الاعدادات', 'الاذونات', 'افتح الضبط'],
      a: 'الإعدادات والأذونات من «المزيد» ثم «الإعدادات والتنبيهات».',
      go: [{ l: 'افتح الإعدادات', tab: 'more', sub: 'settings' }] },

    // ---------- الشكل ----------
    { id: 'theme', q: ['اغير اللون', 'الوضع الليلي', 'دارك مود', 'المظهر', 'ثيم غامق'],
      a: 'من «المزيد» ثم «المظهر وسهولة القراءة» اختار اللون. التغيير فوري.',
      go: [{ l: 'اختار المظهر', tab: 'more', sub: 'theme', hl: '[data-a="theme"]' }] },
    { id: 'font', q: ['اكبر الخط', 'الكلام صغير', 'حجم الخط', 'مش شايف كويس', 'تباين عالي'],
      a: 'من صفحة المظهر تقدر تكبّر الخط أو تشغّل «تباين عالي».',
      go: [{ l: 'حجم الخط', tab: 'more', sub: 'theme', hl: '[data-a="fs"]' }, { l: 'تباين عالي', tab: 'more', sub: 'theme', hl: '[data-a="sw-hc"]' }] },

    // ---------- البيانات ----------
    { id: 'backup', q: ['اعمل نسخة احتياطية', 'احفظ بياناتي', 'باك اب', 'انقل بياناتي لموبايل جديد', 'هغير الموبايل', 'هغير موبايلي وعايز انقل البيانات'],
      a: 'من «المزيد» ثم «نسخة احتياطية» نزّل الملف أو انسخ الكود، واحتفظ بيه بعيد عن الموبايل.',
      go: [{ l: 'خد نسخة', tab: 'more', sub: 'backup', hl: '[data-a="bexp"]' }] },
    { id: 'restore', q: ['استرجع النسخة', 'ارجع بياناتي', 'استعادة البيانات', 'بياناتي اتمسحت'],
      a: 'من صفحة النسخة الاحتياطية اختار الملف أو الصق الكود. خلي بالك: الاسترجاع بيستبدل البيانات الحالية. ولو مفيش نسخة محفوظة، البيانات الممسوحة مش هترجع من البرنامج.',
      go: [{ l: 'استرجع بياناتي', tab: 'more', sub: 'backup', hl: '#bfile, #btext' }] },
    { id: 'privacy', q: ['بياناتي بتروح فين', 'الخصوصية', 'البرنامج امن', 'هل بتجمعوا بياناتي'],
      a: 'بيانات مذاكرتك محفوظة على جهازك بس، وأسئلتك ليا مش بتتبعت لأي حد. النسخة الأونلاين بتعدّ الزيارات بشكل مجهول.' },
    { id: 'offline', q: ['يشتغل من غير نت', 'محتاج انترنت', 'اوفلاين'],
      a: 'أيوه، البرنامج وأنا بنشتغل من غير نت. نسخة الموقع محتاجة تتفتح مرة واحدة بالنت الأول.' },
    { id: 'install', q: ['انزل التطبيق', 'اثبت البرنامج على الموبايل', 'اضافة الى الشاشة الرئيسية', 'احمل الابليكيشن'],
      a: 'لو فاتح الموقع من Chrome، دوس على النقط التلاتة واختار «إضافة إلى الشاشة الرئيسية».' },
    { id: 'price', q: ['البرنامج بفلوس', 'هل التطبيق مجاني', 'الاشتراك بكام'],
      a: 'البرنامج مفيهوش أي اشتراك أو دفع جواه.' },
    { id: 'feedback', q: ['ابعت شكوى', 'عندي اقتراح', 'اتواصل مع المطور', 'في مشكلة في البرنامج', 'الابليكيشن بيعلق'],
      a: 'من «المزيد» ثم «اقتراحات وشكاوى» اكتب رسالتك ودوس «ابعت»، وهتتفتح في الإيميل جاهزة.',
      go: [{ l: 'ابعت رسالة', tab: 'more', sub: 'feedback', hl: '#fbt' }] },
    { id: 'developer', q: ['مين عمل البرنامج', 'المطور', 'صاحب التطبيق'],
      a: 'البرنامج من تطوير Medhat Saaed.' },
    { id: 'study_question', q: ['اشرح لي الدرس', 'حل المسألة', 'يعني ايه قانون', 'اجابة السؤال', 'لخص الدرس', 'اشرح قانون نيوتن'],
      a: 'أنا بساعد في استخدام البرنامج بس، ومش بشرح المواد. اكتب سؤالك في «دفتر الأسئلة» واسأل فيه مدرسك.',
      go: [{ l: 'اكتبه في الدفتر', tab: 'more', sub: 'notes', hl: '#note' }] },

    // ---------- ردود من بيانات الطالب ----------
    { id: 'q_exam', q: ['امتحاني الجاي امتى', 'باقي كام يوم على الامتحان', 'اقرب امتحان', 'فاضل قد ايه على الامتحان'],
      fn: function () {
        var x = nextExam(), go = [{ l: 'مواعيد الامتحانات', tab: 'exams', hl: '#exdate' }];
        if (!x) return { a: 'لسه مفيش ميعاد امتحان متسجل.', go: go };
        var n = daysUntil(x.date);
        return { a: 'أقرب امتحان: ' + x.subject + '، ' + whenLabel(n) + ' (' + x.date + ').', go: go };
      } },
    { id: 'q_today', q: ['ذاكرت قد ايه النهارده', 'كام دقيقة ذاكرتها النهارده', 'وصلت للهدف'],
      fn: function () {
        var m = S.mins[dkey(new Date())] || 0, g = jkc().goal;
        return { a: 'ذاكرت النهارده ' + fmtMin(m) + ' من هدفك ' + fmtMin(g) + '.' + (m >= g ? ' وصلت للهدف، برافو.' : ' فاضلك ' + fmtMin(g - m) + '.'), go: [{ l: 'ابدأ جلسة', tab: 'timer', hl: '[data-a="start-t"], [data-a="pause"]' }] };
      } },
    { id: 'q_next', q: ['عليا ايه النهارده', 'اذاكر ايه دلوقتي', 'ايه المهمة الجاية', 'المطلوب مني النهارده'],
      fn: function () {
        var day = new Date().getDay(), left = S.tasks.filter(function (t) { return t.day === day && !t.done; });
        if (!left.length) return { a: 'مفيش حصص باقية في جدول النهارده.', go: [{ l: 'ضيف حصة', tab: 'plan', hl: '[data-a="tadd"]' }] };
        return { a: 'الباقي النهارده: ' + left.map(function (t) { return t.subject + ' (' + ar(t.minutes) + ' دقيقة)'; }).join('، ') + '.', go: [{ l: 'جدول النهارده', tab: 'home', open: 'tasks', hl: '[data-a="tdone"]' }] };
      } },
    { id: 'q_streak', q: ['سلسلتي كام', 'رتبتي ايه', 'كام يوم متتالي'],
      fn: function () {
        var n = streak(), r = rank(n);
        return { a: 'أيام سلسلتك: ' + ar(n) + '، ورتبتك: ' + r.t + '.' + (r.next ? ' باقي ' + ar(r.next[0] - n) + ' يوم على «' + r.next[1] + '».' : ''), go: [{ l: 'صفحة السلسلة', tab: 'more', sub: 'streak' }] };
      } }
  ];

  // ===== فهم الكلام =====
  // كلمات معناها واحد: أول كلمة هي الأساس
  var SYN = [
    'ضيف اضيف اضافه ازود زود احط حط', 'امسح مسح احذف حذف اشيل شيل الغي', 'اعدل عدل تعديل اغير غير تغيير ابدل تبديل بدل',
    'مؤقت تايمر عداد بومودورو', 'تركيز جلسه', 'امتحان امتحانات امتحاني', 'درجه درجات درجتي', 'درس دروس', 'منهج مناهج',
    'تنبيه تنبيهات اشعار اشعارات تذكير تذكيرات فكرني افتكر منبه نبهني', 'جدول جداول', 'حصه حصص', 'ماده مواد', 'مهمه مهام تاسك',
    'لون الوان مظهر ثيم شكل', 'غامق داكن ليلي دارك ضلمه', 'خط كلام كتابه', 'اكبر كبر تكبير صغير', 'نسخه باك باكاب backup احتياطيه',
    'استرجع استرجاع استعاده ارجع رجع', 'بيانات داتا', 'موبايل تليفون هاتف', 'سلسله ستريك', 'رتبه ترتيبي', 'غلط غلطت غلطات غلطاتي اخطاء خطا',
    'سؤال اسئله', 'ابدا ابدء اشغل شغل', 'اوقف وقف ايقاف اقفل', 'راحه بريك استراحه', 'اجازه عطله', 'تطبيق ابليكيشن برنامج ابلكيشن',
    'مجاني ببلاش فلوس اشتراك', 'نت انترنت', 'ضعيف ضعف صعب', 'خلصت خلص انتهيت', 'احصائيات احصائياتي', 'تقرير ريبورت',
    'شكوي اقتراح', 'اعدادات ضبط settings', 'صامت اسكت سكت ازعاج', 'مسار شعبه', 'دقيقه دقايق دقائق', 'ساعه ساعات', 'يوم ايام', 'اسبوع اسبوعي', 'وصل توصل بتوصل بيوصل بتوصلني مبتوصلش', 'موبايلي موبايل'
  ];
  var STOP = 'ازاي ازي كيف عايز عاوز اعمل اعملها تعمل ممكن هو هي انا انت لو سمحت في من علي عن ده دي دا فين يا و او مش اللي الي بتاع بتاعت بتاعي محتاج طيب لما عشان ان انه مع ب ل لي ليا عندي بقي كده هنا حاجه اي لا ما هل الا بس ايه يعني امتي اوي'.split(' ');

  // ===== English phrasings (same intents) =====
  var MZ_EN_Q = {
    hello: ['hi', 'hello', 'good morning', 'good evening', 'hey'],
    thanks: ['thanks', 'thank you', 'thx'],
    help: ['what can you do', 'help me', 'help', 'how do i use the app', 'where do i start', 'who are you'],
    grade: ['change grade', 'change my grade', 'change track', 'i picked the wrong grade'],
    elective: ['change the elective', 'change track subject', 'change my elective subject'],
    task_add: ['add a study session', 'add a subject to the plan', 'make a study plan', 'organise my time'],
    task_edit: ['delete a session', 'edit session length', 'reorder sessions', 'change study minutes'],
    autoplan: ['automatic plan', 'make me a plan', 'build the week for me', 'spread the syllabus'],
    task_done: ['mark a session done', 'finish a session', 'todays sessions', 'i finished a session'],
    todo: ['task list', 'add a task', 'to do', 'delete a task', 'edit a task'],
    todo_remind: ['remind me about a task', 'task reminder', 'set a time for a task'],
    timer: ['start a focus session', 'start the timer', 'where is the timer', 'pomodoro', 'stop the timer'],
    timer_len: ['change timer length', 'custom focus length', 'set my own minutes', 'session time'],
    timer_subject: ['choose the subject for the session', 'log time to a subject', 'which subject'],
    'break': ['take a break', 'break time', 'five minute break'],
    time_not_saved: ['time was not saved', 'minutes did not show', 'timer is not counting'],
    garden: ['trees', 'my garden', 'what are these trees'],
    syl_official: ['download ministry lessons', 'official lessons', 'ministry lessons'],
    lesson_add: ['add a lesson', 'add lessons myself', 'add several lessons'],
    lesson_done: ['mark lesson done', 'i finished a lesson', 'lesson done'],
    lesson_edit: ['edit lesson name', 'delete a lesson', 'reorder lessons'],
    lesson_weak: ['mark a lesson weak', 'weak lesson', 'lesson i find hard'],
    review: ['review', 'how do i review lessons', 'review time'],
    exam_add: ['add an exam', 'add exam date', 'exam date'],
    exam_del: ['delete an exam', 'remove exam date', 'exam date is wrong'],
    papers: ['past exams', 'log a grade', 'my grades', 'exam grades'],
    mistakes: ['mistakes log', 'log my mistakes', 'exam mistakes'],
    notes: ['questions notebook', 'notebook', 'write a question'],
    stats: ['my stats', 'statistics', 'how much did i study'],
    streak: ['streak', 'what is a streak', 'how is the streak counted', 'my streak'],
    joker: ['joker', 'joker credits', 'use a joker'],
    goal: ['daily goal', 'change the goal', 'study goal'],
    restday: ['rest day', 'day off'],
    weekly: ['weekly report', 'weekly summary', 'report'],
    subject_remind: ['subject reminder', 'remind me to study a subject', 'repeat reminder'],
    daily_remind: ['daily reminder', 'remind me to study every day'],
    exam_remind: ['exam reminder', 'remind me before the exam'],
    notif_broken: ['notifications do not arrive', 'no notifications', 'notifications are not working'],
    dnd: ['do not disturb', 'silence the phone', 'phone silent during focus'],
    usage: ['phone usage alert', 'usage access', 'screen time alert'],
    settings: ['settings', 'permissions', 'where are the settings'],
    theme: ['theme', 'colour', 'dark mode', 'appearance'],
    font: ['font size', 'text is small', 'bigger text', 'high contrast'],
    backup: ['backup', 'save my data', 'back up'],
    restore: ['restore', 'restore my data', 'move my data to a new phone'],
    privacy: ['privacy', 'do you collect my data', 'where does my data go'],
    offline: ['offline', 'does it need internet', 'works offline'],
    install: ['install the app', 'add to home screen', 'download the app'],
    price: ['is it free', 'price', 'subscription', 'does it cost money'],
    feedback: ['feedback', 'suggestion', 'complaint', 'contact the developer'],
    developer: ['who made the app', 'developer', 'app owner'],
    study_question: ['explain the lesson', 'explain newtons law', 'i have a question about the subject'],
    q_exam: ['how long until the exam', 'when is my exam', 'days until the exam'],
    q_today: ['what do i have today', 'todays plan', 'what should i study now'],
    q_next: ['what is the next task', 'next task'],
    q_streak: ['how many days in a row', 'my streak days']
  };
  MZ_KB.forEach(function (it) { var e = MZ_EN_Q[it.id]; if (e) it.q = it.q.concat(e); });
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[ً-ٰٟـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[^a-z0-9ء-يؤئ ]+/g, ' ').trim();
  }
  var MAP = {};
  SYN.forEach(function (line) { var w = norm(line).split(/\s+/); w.forEach(function (x) { MAP[x] = w[0]; }); });
  var STOPS = {};
  STOP.forEach(function (x) { STOPS[norm(x)] = 1; });
  var VOCAB = {}; // كل الكلمات اللي المساعد يعرفها

  // بيرجع شكل الكلمة من غير «ال» و«و» وضماير الآخر، بس لو الشكل ده معروف
  function forms(w) {
    var out = [w], m = /^(وال|بال|كال|فال|لل|ال|هال)(.{2,})$/.exec(w);
    if (m) out.push(m[2]);
    out.slice().forEach(function (x) {
      if (/^[وهحبف]./.test(x) && x.length > 3) out.push(x.slice(1));
    });
    out.slice().forEach(function (x) {
      var s = /^(.{2,}?)(ها|هم|ات|ي|ه|ك)$/.exec(x);
      if (s) out.push(s[1], s[1] + 'ه');
    });
    return out;
  }
  function near(a, b) { // فرق حرف واحد (غلطة كتابة)
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  function canon(w, fuzzy) {
    var f = forms(w), i, v;
    for (i = 0; i < f.length; i++) if (MAP[f[i]]) return MAP[f[i]];
    for (i = 0; i < f.length; i++) if (VOCAB[f[i]]) return f[i];
    if (fuzzy && w.length >= 4) {
      for (v in MAP) if (v.length >= 4 && near(w, v)) return MAP[v];
      for (v in VOCAB) if (v.length >= 4 && near(w, v)) return v;
    }
    var m = /^(وال|بال|ال)(.{2,})$/.exec(w);
    return m ? m[2] : w;
  }
  function tokens(s, fuzzy) {
    var seen = {}, out = [];
    norm(s).split(/\s+/).forEach(function (w) {
      if (!w || STOPS[w]) return;
      var c = canon(w, fuzzy);
      if (!STOPS[c] && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out;
  }

  // تجهيز الأسئلة مرة واحدة
  MZ_KB.forEach(function (it) { it.q.forEach(function (p) { norm(p).split(/\s+/).forEach(function (w) { if (!STOPS[w]) VOCAB[w.replace(/^(وال|بال|ال)(?=..)/, '')] = 1; }); }); });
  var DF = {};
  MZ_KB.forEach(function (it) {
    var u = {};
    it.p = it.q.map(function (p) { var t = tokens(p, false); t.forEach(function (x) { u[x] = 1; }); return { t: t, n: norm(p) }; });
    for (var k in u) DF[k] = (DF[k] || 0) + 1;
  });
  // الكلمة النادرة وزنها أكبر من الكلمة المنتشرة
  function weight(t) { return Math.log(1 + MZ_KB.length / (DF[t] || 1)); }

  function rank_(q) {
    var qt = tokens(q, true), qn = norm(q);
    var total = qt.reduce(function (s, t) { return s + weight(t); }, 0);
    return MZ_KB.map(function (it) {
      var best = 0;
      it.p.forEach(function (p) {
        if (p.n === qn) { best = 2; return; }
        if (!total || !p.t.length) return;
        var hit = 0, ptot = 0;
        p.t.forEach(function (t) { ptot += weight(t); if (qt.indexOf(t) >= 0) hit += weight(t); });
        if (!hit) return;
        var cover = hit / total, prec = hit / ptot, score = 2 * cover * prec / (cover + prec);
        if (score > best) best = score;
      });
      return { it: it, s: best };
    }).sort(function (a, b) { return b.s - a.s; });
  }
  // النتيجة: {type:'answer', item} أو {type:'choose', items} أو {type:'none'}
  function find(q) {
    var r = rank_(q);
    if (r[0].s >= 0.55 && r[0].s - r[1].s >= 0.06) return { type: 'answer', item: r[0].it };
    var c = r.filter(function (x) { return x.s >= 0.34; }).slice(0, 3);
    if (c.length) return { type: 'choose', items: c.map(function (x) { return x.it; }) };
    return { type: 'none' };
  }

  // ===== الواجهة =====
  var SUGGEST = [['task_add', 'أضيف حصة للجدول'], ['timer', 'أبدأ جلسة تركيز'], ['autoplan', 'خطة الأسبوع'], ['q_exam', 'امتحاني الجاي'], ['q_next', 'عليا إيه النهارده'], ['backup', 'نسخة احتياطية']];
  var open = false, keepY = null, openKey = '', pending = null, fab, panel, log, input, toastT;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function byId(id) { return MZ_KB.filter(function (x) { return x.id === id; })[0]; }

  function say(who, text, buttons) {
    var m = el('div', 'mz-msg mz-' + who);
    m.appendChild(el('p', '', text));
    if (buttons && buttons.length) { var w = el('div', 'mz-btns'); buttons.forEach(function (b) { w.appendChild(b); }); m.appendChild(w); }
    log.appendChild(m);
    // أول الرسالة يفضل ظاهر
    log.scrollTop = who === 'bot' ? Math.max(0, m.offsetTop - 48) : log.scrollHeight;
  }
  function reply(item) {
    var r = item.fn ? (S.profile.grade ? item.fn() : { a: 'اختار صفك ومسارك الأول، وبعدها أقدر أجاوبك.' }) : item;
    say('bot', r.a, (r.go || []).map(function (g) { var lab = g.l + ' ←'; if (typeof i18nT === 'function') { lab = i18nT(g.l) + ' ←'; } return btn('mz-go', lab, function () { go(g); }); }));
  }
  function choice(it, label) { return btn('mz-chip', label || it.q[0], function () { say('me', label || it.q[0]); reply(it); }); }
  function suggestions() { return SUGGEST.map(function (s) { return choice(byId(s[0]), s[1]); }); }
  function ask(q) {
    q = q.trim(); if (!q) return;
    say('me', q);
    var r = find(q);
    if (r.type === 'answer') reply(r.item);
    else if (r.type === 'choose') say('bot', 'تقصد واحدة من دول؟', r.items.map(function (it) { return choice(it); }));
    else say('bot', 'مش فاهم السؤال ده. جرّب تكتبه بكلام أبسط، أو اختار من هنا:', suggestions().concat([choice(byId('feedback'), 'ابعت للمطور')]));
  }

  function toast(t) {
    var o = document.querySelector('.mz-toast'); if (o) o.remove();
    var d = el('div', 'mz-toast', t); d.setAttribute('role', 'status'); document.body.appendChild(d);
    clearTimeout(toastT); toastT = setTimeout(function () { d.remove(); }, 5000);
  }
  function highlight(g) {
    if (!g.hl) { window.scrollTo(0, 0); return; }
    var t = document.querySelector('#app ' + g.hl.split(',').map(function (x) { return x.trim(); }).join(', #app '));
    if (!t) { window.scrollTo(0, 0); if (g.miss) toast(g.miss); return; }
    t.scrollIntoView({ block: 'center' });
    t.classList.add('mz-hl');
    setTimeout(function () { t.classList.remove('mz-hl'); }, 4500);
  }
  // بينقل الطالب للمكان المطلوب جوه البرنامج
  function go(g) {
    hide();
    if (!S.profile.grade) { toast('اختار صفك ومسارك الأول.'); try { history.back(); } catch (e) {} return; }
    U.editing = false; U.tab = g.tab; U.sub = g.sub || ''; U.ed = null; U.pend = null; U.msg = ''; U.bmsg = ''; U.anim = '';
    if (g.open) { U.open = U.open || {}; U.open[g.open] = true; }
    if (g.hl && g.hl.indexOf('.lrow') === 0) U.lf = 'all';
    keepY = null;
    // لو إحنا أصلا على نفس الشاشة، شيل خطوة المساعد من السجل وبعدها نوّر الزرار
    if (hkey() === openKey) { pending = g; try { history.back(); return; } catch (e) { pending = null; } }
    // خطوة المساعد في السجل بتتحول للشاشة الجديدة، فزرار الرجوع يرجّع للشاشة اللي قبلها
    HK = hkey();
    try { history.replaceState({ tab: U.tab, sub: U.sub, e: false }, ''); } catch (e) {}
    render();
    highlight(g);
  }

  function show() {
    if (open) return;
    open = true; panel.hidden = false; fab.hidden = true; keepY = window.scrollY; openKey = hkey();
    try { history.pushState({ tab: U.tab, sub: U.sub, e: !!U.editing, mz: true }, ''); } catch (e) {}
    if (!log.childNodes.length) say('bot', 'أهلا، أنا مساعد مذاكرتي. اسألني تعمل إيه في البرنامج.', suggestions());
    panel.focus();
  }
  function hide() { open = false; panel.hidden = true; fab.hidden = false; }
  function close() { if (!open) return; hide(); try { history.back(); } catch (e) {} }

  function build() {
    fab = btn('mz-fab', 'المساعد', show); fab.setAttribute('aria-haspopup', 'dialog');
    panel = el('div', 'mz-panel'); panel.hidden = true; panel.tabIndex = -1;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'مساعد مذاكرتي');
    var head = el('div', 'mz-head'), title = el('div');
    title.appendChild(el('b', '', 'مساعد مذاكرتي')); title.appendChild(el('small', '', 'بيشتغل من غير نت'));
    head.appendChild(title); head.appendChild(btn('mz-x', 'اقفل', close));
    log = el('div', 'mz-log'); log.setAttribute('aria-live', 'polite');
    var form = el('form', 'mz-form');
    input = el('input'); input.type = 'text'; input.id = 'mzq'; input.maxLength = 200; input.autocomplete = 'off';
    input.placeholder = 'اكتب سؤالك'; input.setAttribute('aria-label', 'اكتب سؤالك');
    var send = el('button', 'mz-send', 'ابعت'); send.type = 'submit';
    form.appendChild(input); form.appendChild(send);
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    panel.appendChild(head); panel.appendChild(log); panel.appendChild(form);
    document.body.appendChild(fab); document.body.appendChild(panel);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('popstate', function () {
      if (open) hide();
      if (pending) { var g = pending; pending = null; render(); highlight(g); }
      else if (keepY !== null) window.scrollTo(0, keepY);
      keepY = null;
    });
  }
  build();
  window.MZBot = { find: find, ask: ask, items: MZ_KB, open: show };
})();
