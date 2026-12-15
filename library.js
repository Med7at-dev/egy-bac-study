// ===== مكتبة الوزارة: روابط المصادر الرسمية + محتوى الدروس =====
// الروابط دي كلها صفحات رسمية لوزارة التربية والتعليم والتعليم الفني.
// إحنا مش بننقل محتوى الوزارة جوه التطبيق. اللي مش متاح من المصدر بيتكتب عليه كده.
var MINLIB = [
  {
    id: 'bac', g: ['1', '2'],
    t: 'مكتبة الوزارة — البكالوريا المصرية',
    u: 'https://ellibrary.moe.gov.eg/EgyptianBacclaureate',
    d: 'البكالوريا المصرية.'
  },
  {
    id: 'books', g: ['1', '2', '3'],
    t: 'المكتبة الإلكترونية — كتب المدرسة',
    u: 'https://studentbooks.moe.gov.eg/',
    d: 'كتب الوزارة PDF لكل الصفوف.'
  },
  {
    id: 'models12', g: ['1', '2'],
    t: 'النماذج الاسترشادية — الصف الأول والتاني الثانوي',
    u: 'https://moe.gov.eg/ar/guide_models1_2sec/',
    d: 'النماذج الاسترشادية ومفاهيم الاختبار.'
  },
  {
    id: 'models3', g: ['3'],
    t: 'نماذج الصف التالت',
    u: '',
    d: 'مش متاح لحد دلوقتي.'
  }
];

// ===== محتوى الدروس =====
// الشكل: CONTENT[grade][subject][lessonId] = {
//   src: 'اسم الكتاب أو الصفحة الرسمية',
//   sum: 'ملخص الدرس بكلام المصدر',
//   defs: [{ t: 'التعريف', d: 'نص التعريف' }],
//   qs: [{ t: 'نص السؤال', k: 'الإجابة' أو '' لو مفيش مفتاح, pg: 'صفحة الكتاب', pdf: 'صفحة الـ PDF' }]
// }
// فاضي لحد ما المحتوى يتحمّل من مصدر الوزارة. السؤال اللي مفيش له مفتاح بيتكتب عليه
// إن مفتاحه مش منشور، ومابنخترعش إجابة.
var CONTENT = {};

function contentFor(sub, lid) {
  var g = (typeof S !== 'undefined' && S.profile && S.profile.grade) ? S.profile.grade : '';
  var byGrade = CONTENT[g];
  if (!byGrade || !byGrade[sub] || !byGrade[sub][lid]) return null;
  return byGrade[sub][lid];
}

function contentCount(sub) {
  var g = (typeof S !== 'undefined' && S.profile && S.profile.grade) ? S.profile.grade : '';
  var byGrade = CONTENT[g];
  if (!byGrade || !byGrade[sub]) return 0;
  var n = 0;
  for (var k in byGrade[sub]) if (byGrade[sub][k]) n++;
  return n;
}
