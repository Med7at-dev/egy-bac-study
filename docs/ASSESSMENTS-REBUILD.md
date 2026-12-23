# Arabic and English question banks, rebuilt from the Baccalaureate books

## Source (verified, do not substitute)

Ministry Baccalaureate blob host, the same host and folder the history and maths banks came from:

- `https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/EB-Assessments/Arabic-EB-Assessments-1.pdf` — 88 pages. Cover reads «الأداءات والتقييمات — اللغة العربية — البكالوريا المصرية – الصف الثاني — الجزء الأول».
- `https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/EB-Assessments/Eng-L1-EB-Assessments-1.pdf` — 88 pages. Cover reads «Performance Tasks and Assessments — English — Egyptian Baccalaureate — 2nd Year — Part 1».
- School book, same host: `Arabic-EB-part1.pdf` (164 pages). The English school book is not published under the obvious file names on that host; it is still being located.

**Do not use** the files under `elearnningcontent.blob.core.windows.net/.../ClassrHomeAssessmentsTest/` (`Arabic_Sec2_TR1_W*.pdf`, `English_Sec2_TR1_W*.pdf`). They are the old general-secondary weekly sheets that commit 2410860 (v1.2.81) removed, and they never say البكالوريا المصرية anywhere. They were downloaded once during this rebuild, recognised, and deleted before anything was transcribed from them.

## Pack rules used

- One pack per book lesson, one per weekly assessment, one per story chapter, one per review section.
- Every item carries `src` in the app's existing format: `النشاط — الوحدة والدرس · كتاب الأداءات والتقييمات صفحة <book page>`. The page is the book's own printed page number (it is printed in the footer of every page).
- `k: 'app'` on every item: the ministry publishes no answer key, so every answer is app-made and the app labels it so. Where an item is ambiguous, the explanation says so instead of asserting one answer.
- Passages that a set of questions depends on are carried in the stem of the first item of that set, and the following items say the passage is in the first item. Nothing is left unanswerable.
- Items the book prints without the material they refer to (for example unit 5 lesson 4's "find a word that could replace" with no passage printed) are included with an answer that says the source is missing, rather than inventing a word.

## English coverage (complete)

Pages 3-87 of `Eng-L1-EB-Assessments-1.pdf`: 43 packs, 574 items, 218 of them multiple choice.

| pages | packs |
| --- | --- |
| 3-16 | unit 1, lessons 1-4, weekly assessments 1-2, story chapter 1 |
| 17-30 | unit 2, lessons 1-4, weekly assessments 1-2, story chapter 2 |
| 31-35 | review 1 (units 1-2) |
| 36-49 | unit 3, lessons 1-4, weekly assessments 1-2, story chapter 3 |
| 50-64 | unit 4, lessons 1-4, weekly assessments 1-2, story chapter 4 |
| 65-68 | review 2 (units 3-4) |
| 69-82 | unit 5, lessons 1-4, weekly assessments 1-2, story chapter 5 |
| 83-87 | final review (units 1-5) |

Two book printing issues are recorded in the packs themselves rather than silently corrected:
- page 50 carries the unit 3 running head but the content is unit 4 lesson 1.
- unit 2's first weekly assessment prints only one question under Group B.

## Arabic coverage

Not started. The Arabic book's text layer is scrambled (ligatures and letter order), so every page has to be read from the page render, the same way maths was transcribed. Plan: unit 1 (pages 4-24), then unit 2 (25-57), then unit 3 (58-87), same pack rules, same `src` format.

## Still open

- The English school book file on the ministry host, if its exercises are to be added as well.
- The old app-made question packs (`ar-u1-l1`, `ar-u1-l2`, `eng-u1-l1` ... `eng-u5-wa`) stay, by decision of 22 December 2026: keep them, do not delete. They still feed the lesson quizzes, and until the rebuild replaces them, deleting them would leave Arabic and English with no questions at all in those lessons. Their items carry no `src`, so the exam source filter already keeps them out of exams. They get removed once the rebuilt packs cover the same lessons, and not before.
