# Arabic question bank, rebuilt from the Baccalaureate assessments book

## Source (verified, do not substitute)

- `https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/EB-Assessments/Arabic-EB-Assessments-1.pdf` — 88 pages, pulled 22 December 2026. Page 1 prints «الأداءات والتقييمات — اللغة العربية — البكالوريا المصرية - الصف الثاني — الجزء الأول»; page 4 opens «الوحدة الأولى: العلم والضمير». Printed page number = PDF page number (the footer prints it).
- The school book (`Arabic-EB-part1.pdf`) is **not reachable** at the path the English rebuild doc records: `.../EB-Assessments/Arabic-EB-part1.pdf` returns 404, the container listing is not public, and the folder guesses tried (EB-Books, EB-SchoolBooks, SchoolBooks, Books, EB-StudentBookBooks, EB-Book) all 404. Where a question says «اقرأ من ... إلى ...», that paragraph lives in the school book and is not printed here; the answer in those packs explains what the paragraph says so the item stays answerable.
- **Do not use** `elearnningcontent.blob.core.windows.net/.../ClassrHomeAssessmentsTest/` files (`Arabic_Sec2_TR1_W*.pdf`). They are the old general-secondary weekly sheets removed in commit 2410860; they never say البكالوريا المصرية.

## Method

The Arabic PDF's text layer is not usable verbatim: lam-alef ligatures come out wrong («األداءات» for «الأداءات») and letters drop («الــدرايس» for «الدراسي»). Every page was therefore read from a 150 dpi page render (`pdftoppm -r 150`), the same way maths was transcribed, and the text layer used only as a page map.

Pack rules are the ones the English rebuild set:
- one pack per book lesson, per weekly assessment, per review;
- every item carries `src` = `النشاط — المجموعة/القسم · كتاب الأداءات والتقييمات صفحة <printed page>`;
- `k: 'app'` on every item: the ministry publishes no key, so every answer is app-made and labelled;
- a passage a set of questions depends on is carried in the stem of the first item of that set, and later items say the passage is in the first item;
- anything the book does not print is recorded as unavailable, not filled in.

## Coverage

### Unit 1 — العلم والضمير (pages 4-24): complete, 12 packs, 184 items

| pages | pack | what it covers |
| --- | --- | --- |
| 4-5 | `ar-u1-r1` | الفترة الأولى: قراءة (نص معلوماتي) العلم بين القانون والضمير + الأداءات الصفية والمنزلية |
| 5-7 | `ar-u1-s1` | الفترة الثانية: هيا نتحدث ونكتب / هيا نوظف لغتنا الجميلة (الأسماء الخمسة، الأساليب، الإملاء) |
| 7-10 | `ar-u1-w1` | التقييم الأسبوعي ١ — المجموعات أ، ب، ج |
| 10-11 | `ar-u1-r2` | الفترة الأولى: من روائع الأدب (حكايات الغريب) — النص النثري الخلق جوهر الفضيلة |
| 12 | `ar-u1-s2` | الفترة الثانية: هيا نتحدث ونكتب على نص الخلق جوهر الفضيلة |
| 13-14 | `ar-u1-w2` | التقييم الأسبوعي ٢ — المجموعات أ، ب، ج |
| 15-16 | `ar-u1-s3` | هيا نوظف لغتنا الجميلة (الأسماء الخمسة، الأساليب، الإملاء) |
| 16-17 | `ar-u1-r3` | من روائع الأدب (عودة الروح) — النص الشعري (العلم نور) + الأداءات المنزلية |
| 17-18 | `ar-u1-w3` | التقييم الأسبوعي ٣ — المجموعات أ، ب، ج |
| 19-20 | `ar-u1-s4` | هيا نتحدث ونكتب / هيا نوظف لغتنا الجميلة (الدورة الرابعة) |
| 20-22 | `ar-u1-w4` | التقييم الأسبوعي ٤ — المجموعات أ، ب، ج |
| 22-24 | `ar-u1-rv` | من روائع الأدب (كفاح طيبة) + مراجعة على الوحدة الأولى |

Book defects recorded in the packs rather than papered over:
- page 5 (نشاط ٣ من الأداءات المنزلية) prints «(١٠٠–٨٠) أسطر» where «كلمة» is expected; kept as printed.
- page 16 prints two activities numbered ٤ in الأداءات المنزلية; kept as printed with a note.
- page 24 prints the heading «الفترة الثالثة — اختبار شهري» with no questions under it; recorded as unavailable.
- the إملاء items print several words in a form that cannot all be right (e.g. «كفئا», «غذاءًا», «يبؤز»); the answer names the error and the reason instead of only picking a letter.
- unit 1 group ج question 4 part (ب) («لا تقل بغير حقك») contains no name from الأسماء الخمسة although the stem asks for one; the answer says so.

### Unit 2 — سلطان الكلمة الرقمية (pages 25-57): complete, 11 packs, 178 items

| pages | pack | lesson / assessment | items |
| --- | --- | --- | --- |
| 25-26 | `ar-u2-r1` | نص: التقنية وصناعة الرأي العام | 10 |
| 26-28 | `ar-u2-s1` | هيا نتحدث ونكتب / الممنوع من الصرف / الإيجاز والإطناب / الإملاء | 15 |
| 28-32 | `ar-u2-w1` | التقييم الأسبوعي ١ — المجموعات أ، ب، ج | 15 |
| 33-36 | `ar-u2-r2` | نص: بين الذوق والعقل | 22 |
| 37-40 | `ar-u2-w2` | التقييم الأسبوعي ٢ — المجموعات أ، ب، ج | 24 |
| 41-42 | `ar-u2-s2` | الممنوع من الصرف / الهمزة / الإيجاز | 15 |
| 43-44 | `ar-u2-r3` | النص الشعري: أثر الكلمة وحفظ اللسان (ومع أدب الرحلات) | 12 |
| 44-50 | `ar-u2-w3` | التقييم الأسبوعي ٣ — المجموعات أ، ب، ج | 24 |
| 51-52 | `ar-u2-s3` | رسم الهمزة واللوحة الإرشادية | 6 |
| 52-56 | `ar-u2-rv` | مراجعة على الوحدة الثانية | 24 |
| 56-57 | `ar-u2-w4` | التقييم الأسبوعي ٤ — المجموعات أ، ب، ج | 11 |

Book defects recorded in unit 2:
- weekly assessment ٢ (group أ, question 3) says «كلمة (أعمق) الواردة في الجملة السابقة» and never prints that sentence anywhere in the book. The item is marked unavailable rather than given a carrier sentence of our own.
- weekly assessment ٣ (group أ, question 4-أ) prints three words with no wrong form to compare against, so all three as printed are correct; the answer gives the reason for each instead of a tick alone.
- weekly assessment ٤ (group ج) asks for a medial hamza, and the only one in its two printed lines is in «الظمآن» (a fatha after a sukun, written as a long alef).
- page 57 ends with a «موعد الاختبار الشهري» box and no questions.

### Unit 3 — الإنسان وكرامته (pages 58-87): in progress

| pages | pack | lesson / assessment | items |
| --- | --- | --- | --- |
| 58-60 | `ar-u3-r1` | نص معلوماتي: حقوق الإنسان بين العالمية والخصوصية (+ نص متحرر عن حرية التعبير) | 13 |
| 60-62 | `ar-u3-s1` | هيا نتحدث ونكتب / البدل والعطف والهمزة والإعراب | 15 |
| 62-66 | `ar-u3-w1` | التقييم الأسبوعي ١ — المجموعات أ، ب، ج | 27 |
| 66-67 | `ar-u3-r2` | مراجعة: النص النثري (الحرية الفكرية) | 6 |
| 67 | `ar-u3-s2` | هيا نحلل ونناقش / عرض شفهي عن الحرية الفكرية | 4 |
| 68 | `ar-u3-s3` | هيا نتحدث ونكتب: الحرية الفكرية (نشاط ٤–٦ + منزلية) | 10 |
| 69-71 | `ar-u3-w2` | التقييم الأسبوعي ٢ — المجموعات أ، ب، ج | 23 |
| 72 | `ar-u3-r3` | مراجعة من روائع الأدب العربي: صحح لغتك (الفترة الأولى) | 6 |
| 73 | `ar-u3-r4` | النص الشعري (يا أخي الإنسان): فهم وتحليل | 7 |
| 74-75 | `ar-u3-w3` | التقييم الأسبوعي ٣ — النص الشعري ورواية الأرض | 6 |
| 75-76 | `ar-u3-s4` | هيا نتحدث ونكتب: يا أخي الإنسان | 5 |
| 76-77 | `ar-u3-s5` | هيا نوظف لغتنا الجميلة: اضبط لغتك — تذوق | 10 |
| 78-79 | `ar-u3-w4` | التقييم الأسبوعي — النعت السببي والتذوق والإملاء | 12 |
| 79-81 | `ar-u3-r5` | مراجعة الوحدة الثالثة — الفترة الأولى | 16 |
| 82-83 | `ar-u3-r6` | مراجعة الوحدة الثالثة — الفترة الثانية (+ منزلية) | 13 |
| 84-86 | `ar-u3-w5` | التقييم الأسبوعي الختامي — المجموعات أ، ب، ج | 19 |
| 86-87 | `ar-u3-rv` | مراجعة عامة على الفصل الدراسي الأول | 21 |

Unit 3 is complete: 12 new packs on pages 68-87, 148 items, plus the 65 items of pages 58-67 = 213 items across 17 packs.

### Unit 3 defects recorded (pages 68-87)

- page 68: activity ٤ is printed twice (classroom and home set) with the same wording; the answer notes the repetition. In activity ٦ one word between «مسئولية» and «غطاء الفوضى» is printed with overlapping letters and cannot be read, so it is shown as an ellipsis, not guessed.
- pages 68, 74 and 84 all carry the header «الفترة الثالثة — التقييم الأسبوعي» with the week and date fields left blank, so the book prints three weekly assessments under one label; they are numbered w2, w3, w4, w5 in pack order.
- the comparison question between (محسن) in «عودة الروح» and (أحمس) in «كفاح طيبة» is printed three times, once in each group of the same assessment (pages 69-71).
- page 71: «الشُّرْعِيَّة» is printed with a damma on the شين; the answer corrects it to «الشَّرْعِيَّة».
- pages 75-76: activity ٢ of «هيا نتحدث ونكتب» is printed again word for word as activity ١ of «اضبط لغتك» on page 76, and the pack notes it.
- page 77: the home activity asks first to turn a real adjective into a causal one, then to extract a نعت and a بدل «from the previous sentence», which is the sentence given for the transformation; the answer gives both parts and the pack note records the mixed instruction.
- page 78: in group أ question 4 the printed errors are «ابناؤنا» (should be «أبناؤنا») and «تَستَهزِء» (should be «تَستَهزِئْ»).
- pages 78-79: the grammar question asks to tell a real نعت from a causal one «in the two sentences», but both printed sentences are causal and differ only in the case of the noun after the adjective; the answers say so instead of forcing one of each.
- page 81: the paragraph prints «حتى أمسَتِ الأرضُ ميدانًا للخصام» while the comprehension question quotes «الأرضُ ساحةً للخصام»; the answer names the image and the note records the two wordings.
- page 83: the home grammar question asks what «الرجل» is in «أسهم هذا الرجل في صياغة القوانين» and offers نعتًا، بدلًا، فاعلًا، مضافًا إليه; «الرجل» is the فاعل, and the answer says so.
- pages 84-86: the three options of the medial-hamza question in group ج print the same word with the hamza on alef, on نبرة and on the line; they are transcribed as printed and the answer is the alef form.
- page 86-87: the general review sends the reader to passages of school-book texts by their opening and closing words («من... إلى...») without printing them.

## Items marked unavailable (passages we do not have)

The school book could not be reached: `.../EB-Assessments/Arabic-EB-part1.pdf` returns 404, the container listing is not public, and `ellibrary.moe.gov.eg/EgyptianBacclaureate` answers 403 (Azure Application Gateway) to plain HTTP and to the cloud browser in two configs (config-b and config-c). The app's existing lesson packs (`ar-u1-l1`, `ar-u1-l2`) hold app-made summaries of the school-book texts, not the texts themselves, so the paragraphs cannot be taken from the repo either.

Where a book question depends on a paragraph printed only in the school book, the item is kept with its book page and its answer says plainly that the passage was not available and that no answer was invented. Twenty items in unit 1 are in that state:

| pack | items |
| --- | --- |
| `ar-u1-r1` | 7 (البنية الحجاجية، الهوية الرقمية، الحجتان، علاقة سبب بنتيجة، الحجة الأساسية، الارتباط بالواقع، الملخص) |
| `ar-u1-r2` | 3 (حكايات الغريب، زاوية رؤية الكاتب، تجلّي العاطفة) |
| `ar-u1-s2` | 3 (الرادع الحقيقي، الدلالة الضمنية، حجة عقلية أم وجدانية) |
| `ar-u1-r3` | 2 (التحولات الكبرى في عودة الروح، الموازنة بين المفتش وعالم الآثار) |
| `ar-u1-rv` | 4 (الغيطاني/محفوظ، بطل الروايتين، سكن رع، المرأة رمزًا للأمة) |
| `ar-u1-w3` | 1 (تغيّر نظرة محسن) |
| `ar-u2-r1` | 2 (علاقة عبارة «تحدّد ما نراه ونتجاهله» بما قبلها، أثر الفضاء الرقمي في تحويل الوعي) |
| `ar-u2-r2` | 1 (التضحية في روايتي الأرض وكفاح طيبة) |
| `ar-u2-s2` | 1 (الموازنة بين حكايات الغريب وعودة الروح) |
| `ar-u2-w2` | 4 (أسئلة رواية الأرض الثلاثة، وجملة «أعمق» التي لم يطبعها الكتاب) |
| `ar-u2-r3` | 6 (أسئلة «شمس وليل» الستة) |
| `ar-u2-w3` | 1 (فكرة إصلاحية من «شمس وليل») |
| `ar-u2-rv` | 1 (الموازنة بين «شمس وليل» و«الأرض») |
| `ar-u3-r1` | 2 (سؤالا النص المسموع «مقال أثر نقاشًا») |
| `ar-u3-w2` | 3 (الموازنة بين محسن وأحمس في المجموعات الثلاث) |
| `ar-u3-r3` | 1 (مقارنة أسلوب تيمور والشرقاوي في الوصف) |
| `ar-u3-w3` | 6 (أسئلة رواية الأرض الستة) |
| `ar-u3-rv` | 11 (العلم بين القانون والضمير ٢، التقنية وصناعة الرأي العام ١، الخلق جوهر الفضيلة ٢، بين الذوق والعقل ٢، العلم نور ٢، أثر الكلمة وحفظ اللسان ٢) |

Everything whose passage is printed in the assessments book itself (the yellow «نص متحرر» blocks, the poetry quoted in the weekly assessments, the printed paragraph on pages 13 and 23) is answered normally.

## Still open

- The Arabic school book on the ministry host (see Source above).
- The old app-made packs `ar-u1-l1` and `ar-u1-l2` stay by the 22 December 2026 decision: keep them, do not delete. Their items carry no `src`, so the exam filter already keeps them out of exams; they get removed once the rebuilt packs cover the same lessons.
