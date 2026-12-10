# Mozakarty: from week papers to lessons

Status: design only. Nothing in this file has been built. Written after the user's instruction that the app must be organised by lesson, not by weekly paper: "أنا عايز أسئلة الدرس الأول، إذا كان الدرس الأول واخد أسبوع أو اتنين. فانت مالكيش دعوة بالأسابيع، انت ليكي دعوة بالأسئلة والدروس."

## 1. Where the lesson list comes from

Source of truth for structure: the ministry library presentation at
`https://ellibrary.moe.gov.eg/EgyptianBaccalaureate/`.

- It is the ministry's own presentation of the curriculum, so its lesson order, lesson names and grouping are the ones a student recognises. Where the site and a weekly paper's headings disagree, the site wins and the difference is reported, not silently resolved.
- The site answers non-browser clients with a 403 from Azure Application Gateway, so the lesson lists have to be read through the cloud browser and stored as a manifest file in the repo (`packs/lessons/<subject>.json`), one per subject, committed with the commit hash of the capture and the date.
- The blob host we pull the sheets from (`elearnningcontent.blob.core.windows.net`, prefix `2026_2027/Secondry/Secondry2/Term1/ClassrHomeAssessmentsTest/`) stays the source for the questions themselves. If the site turns out not to serve the same edition, the site still owns the structure and the blob host still owns the wording; that split is stated in the manifest.

## 2. What an item records

One new field on every question, and nothing else changes:

| field | meaning |
| --- | --- |
| `les` | the lesson id this item belongs to, e.g. `ar2-01` |
| `les2` | optional second lesson, only where an item genuinely belongs to two |
| `src` | unchanged: the sheet and page it was printed on, shown as a small source line |

`src` stops being a container. The week number survives only inside it, as provenance.

## 3. How the app navigates

Subject → lesson list → lesson.

- The lesson list shows the ministry's own lesson names in its own order, with a count of questions per lesson. A lesson with no sheet in the 2026/2027 edition shows `غير متاح` and does not open a paper from another edition.
- A lesson page shows every item on that lesson in the order it was taught, grouped by the paper's own activity heading (النشاط الأول، النشاط الثاني) as sub-headings, because that is how the teacher assigns it.
- There is no week view. The week is not a way in: it survives only in the source line under an answer. A student never chooses a week to reach a question.

## 4. Items that fit nowhere, or fit twice

- No lesson: items whose paper heading names no text, poet or unit (general grammar, بلاغة and تعبير drills). They go into one per-subject lesson called `تدريبات عامة` and appear there, not scattered.
- Two lessons: `les` holds the primary, `les2` the secondary. The item renders once, in the primary lesson, with a line saying it also belongs to the other lesson. It is never duplicated, so answers, mistake log and progress stay single.
- Uncertain: a `les` value of `?` and a place in the general drills lesson until a human decides. The app shows them normally; the manifest lists every `?` so the open ones are countable.

## 5. How the 1229 items already built get tagged

Mechanical where the paper's own heading names the text, hand where it does not.

| subject | items | mechanical estimate | what makes it mechanical |
| --- | --- | --- | --- |
| Arabic | 602 | about 75% | each activity names its text or poet (النص النثري، معلقة عنترة، أبو نواس، البحتري) and the poetry weeks map one text per lesson |
| English | 331 | about 90% | the paper prints the unit and the passage title (`Unit (1) Egypt-Africa Cooperation`, AROUND THE WORLD IN EIGHTY DAYS), which is the lesson |
| Chemistry | 68 in packs plus the inline lessons | about 60% | chapter and section headings, but a sheet often mixes two sections in one activity |
| Physics | 84 | about 60% | the sheet groups by chapter, and re-issued weeks repeat a chapter under a different week number |
| Maths | 70 | about 50% | headings are topic names that map to more than one lesson |

The hand pass is per subject, one sitting each, and every hand decision is recorded in the manifest with the reason so the next person does not re-litigate it.

## 6. Does the week number stay visible

Yes, in one place only: the existing source line under the answer, `راجع ورقة الأسبوع الخامس · صفحة ٣`.

Why: the student's teacher still assigns by week, so the provenance is worth one small line, and it is the only way a student can check a disputed answer against the paper. It never appears in navigation, never as a section heading, and never as a badge on the lesson list. It also stops being a promise that the app needs the paper: every item must still carry its own passage or crop, so the source line is for verification, not for reading.
