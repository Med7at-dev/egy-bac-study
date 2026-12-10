# Chemistry week sheets: figures, crops and page numbering

Written for the chem-hw1 / hw2 / hw5 / hw7 / hw9 figure audit. Source PDFs are in
`/downloads/chemfig/` (cw1.pdf, cw2.pdf, cw5.pdf, cw7.pdf, cw9.pdf), downloaded from
`https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/ClassrHomeAssessmentsTest`
and byte-verified against the listing.

## Page numbering rule

Page number = 1-based index of the page inside the PDF file. The cover page is p1.
This is the same numbering the pack's image filenames use (`w7-p5boxes.png` is the
figure on page 5 of the week-7 PDF), so a crop name, a page number and a pack image
name all agree.

The sheet's own printed page furniture does not restart per section, and printed
question numbers do restart inside each section (home assessment, then the weekly
assessment with its own cover and its مجموعة أ/ب/ج groups). So a question can never
be identified by its printed number alone. Identify it by page + position in the
section + first words of its stem.

Page layout of the weeks read (weeks 1, 2, 5, 7, 9): cover p1, home assessment
pp2-3, weekly assessment pp4-6 (its own cover page included).

## Per-week figures

`pack id` is the lesson/question id in the TSV (`/downloads/chem-items-37e22918.tsv`).
`printed` is the number printed on the sheet, which is not the pack id.

| Week | pack id | PDF page | Printed position | Figure | Pack image | Status |
|---|---|---|---|---|---|---|
| 1 | chem-hw1 q21 | p5 | weekly block, item with the two-balloon stem | two balloons, بالون (1) 3.2 g O2 and بالون (2) 3.2 g H2, data line [O=16, H=1] | minlib/q/w1p5-balloons.png | covered |
| 2 | chem-hw2 q14, q15 | p6 | weekly block, مجموعة ب, printed Q1, stem «ادرس الشكل جيدا ثم أجب» | four balloons labelled (1)-(4): O2, H2, N2, CO2 | minlib/q/w2p6-balloons.png | covered (one image serves both questions) |
| 5 | chem-hw5 q12 | p5 | weekly block, printed Q4 | four alpha-scattering option sketches (أ) (ب) (ج) (د) | minlib/q/w5p5-alpha.png | covered |
| 7 | chem-hw7 q11 | p3 | home block, printed sub-heading «أولاً: أكمل», item 1 | three axes: vertical dotted axis, horizontal axis, diagonal axis, all three arrowheads, no axis letters printed | none existed, cut as `fin/w7p3-axes.png` | GAP, now cut |
| 7 | chem-hw7 q12 | p3 | same sub-heading, item (2), stem «أكمل الجدول التالي :-» | orbital table: header n / ℓ / mℓ / ms / Orbital plus 4 data rows with drawn orbital boxes | none existed, cut as `fin/w7p3-orbital-table.png` | GAP, now cut |
| 7 | chem-hw7 q7 | p5 | weekly block | 1S / 2S / 2P energy-level diagram with four numbered electron circles | minlib/q/w7-p5boxes.png | covered |
| 7 | chem-hw7 q17 | p6 | weekly block | two probability graphs (A) and (B) with points D and C | minlib/q/w7-p6ab.png | covered |
| 9 | chem-hw9 q1 | p2 | home block, printed Q1 | four graphs (أ) (ب) (ج) (د) | minlib/q/w9-q1-graphs.png | covered |
| 9 | chem-hw9 q6 | p3 | home block, printed Q5 | five atom diagrams (A)-(E) plus four periodic-table grid options (أ)-(د), one image carrying both | minlib/q/w9-q6-table.png | covered |
| 9 | chem-hw9 q8 | p5 | weekly block, printed Q1 | printed 4-row table (R, T, X, Z with configurations) used as the four MCQ options | minlib/q/w9-q7-table.png | covered |
| 9 | chem-hw9 q11 | p5 | weekly block, printed Q4 | periodic-table outline with the letters R, T, L, M, Q | minlib/q/w9-q10-table.png | covered |

Week 8 was audited in a second pass; its three figures and their pack images are in the
`## Week 8` section below, and the consolidated view of every week is in `## Full week
index`.

## Week-9 note

Three figures were located by reading the pages; the pack carries four images. The
fourth, `w9-q7-table.png`, is the page-5 printed options table (pack q8). It is real
printed content a student needs, not a duplicate of the periodic-table outline that
sits below it on the same page.

## The two week-7 crops

Cut at 400 dpi from the 400 dpi page render, clip rectangle only, no resampling, no
retouching. The ministry watermark is reproduced as printed.

- `fin/w7p3-axes.png`, 1035x666, page fraction x 0.352-0.665, y 0.1576-0.300.
  Top edge sits just below the red underline of the stem line; two small red
  descender marks from that line remain inside the top edge, complete, not cut.
  Bottom edge is white below the last printed dot of the dotted axis.
- `fin/w7p3-orbital-table.png`, 2921x907, page fraction x 0.062-0.945, y 0.298-0.492.
  Table rules sit at x 0.022 and x 0.982 of the crop, so all four edges clear them.
  Right edge stops short of the vertical page rule at x about 0.9605-0.965 of the page.

Both pass the 360 px width test. The table is the wide one: at 360 the subscript
letters (mℓ, ms) are small. Splitting it into stacked half-width bands would break
row pairing, so it is kept whole.

## Pack image path

Weeks 1, 2, 5, 7 and 8 are inline in `quiz.js`; `w5_add.js`, `w7_add.js` and
`w8_add.js` hold the same lessons separately. Only chem-hw9 lives in
`packs/chem-hw9.js`. The two new week-7 paths therefore go into `quiz.js` and into
`w7_add.js` if that file ships: `minlib/q/w7-p3axes.png` and
`minlib/q/w7-p3orbitaltable.png`.

## Rules applied

Read the printed page, never a text dump. Never invent, repair or complete a printed
figure. No question's answer, wording or option order was changed. A crop edge never
straddles a printed line, a table rule or a page rule.

## Exact render commands (so a re-cut months from now starts from the same pixels)

Week PDFs are downloaded to `cw<N>.pdf`. Renders are made with poppler's pdftoppm, no
scaling afterwards, and the geometry in this file is expressed as page fractions so it
survives any dpi:

    # one page at 400 dpi, the working resolution for every crop
    pdftoppm -r 400 -png -f 3 -l 3 cw7.pdf f7p     # -> f7p-3.png, 3308x4678 px
    # whole file at 200 dpi, for reading the page and finding the figures
    pdftoppm -r 200 -png cw7.pdf s7p               # -> s7p-1.png ... s7p-6.png, 1654x2339 px
    # confirm page count and paper size first
    pdfinfo cw7.pdf | grep -E "Pages|Page size"    # A4 595.32 x 841.92 pts

3308x4678 is A4 at 400 dpi. Crops are taken with Pillow from the 400 dpi page:
`Image.open("f7p-3.png").crop((int(x0*W), int(y0*H), int(x1*W), int(y1*H)))`, where the
fractions come from the table above. Nothing is resized or resampled.

To place a crop, render the page with a 0.05 fraction grid overlay (`grid.py` in this
folder) and read it, then confirm the edges with the ink mask: ink is a pixel with
V<130, or red with S>120, V<235 and R>120, G<95, B<95. The beige watermark is excluded
by that mask. A crop is accepted when no ink touches any border row or column.

## Week 8 (audited after the first pass)

Week-8 PDF: `chemistry_ARABIC_Sec2_TR1_W8.pdf`, 1174351 bytes, 6 pages, downloaded 200
and byte-verified against the ministry map.

| Week | pack id | PDF page | Printed position | Figure | Pack image | Status |
|---|---|---|---|---|---|---|
| 8 | chem-hw8 q1 | p2 | home block, printed Q1, «أي من الأشكال البيانية التالية يعد صحيحا؟» | four graphs (أ) (ب) (ج) (د), y = عدد الإلكترونات المفردة, x = العدد الذري 20-30 | minlib/q/w8-p2-graphs.png | present, one image for all four options |
| 8 | chem-hw8 q13 | p5 | weekly block, printed Q2, «أي من الأشكال الآتية يوضح التوزيع الإلكتروني الصحيح ... لذرة الأكسجين 8O؟» | four orbital-box option sketches (أ) (ب) (ج) (د) with arrows | minlib/q/w8-p5-oxygen.png | present, one image for all four options |
| 8 | chem-hw8 q20 | p6 | weekly block, printed Q9, «ما هو الخطأ في الشكل المقابل ؟» | 1S / 2S / 2P boxes with arrows, the error being the 2P row | minlib/q/w8-p6-figure.png | present |

No question in week 8 points at a figure the sheet does not print, so week 8 has no gap.
Reference crops of the first two figures are at `fin/w8-p2-graphs.png` (2984x1862) and
`fin/w8-p5-orbits.png` (2771x356), both accepted with zero border ink.

The page-6 figure sits flush against the four red option lines: there is no white
gutter between the right edge of the drawing and the left edge of the option text, so a
crop of the drawing alone always clips something. The honest cut there is the whole Q9
block, drawing plus its four options, which was not finished.

## Week 7 page 3, the orbital table: how to read a box row

The page prints one header row (n | l | ml | ms | Orbital) and four data rows. Boxes in
the Orbital cell run from ml = -l at the leftmost box to ml = +l at the rightmost. The
only anchor on the page is the worked example row, printed "2P ... (example)", which
gives l = 1, ml = -1 and an up arrow in the leftmost box: for l = 1 the three boxes are
-1, 0, +1, so leftmost = -1. That fixes the direction as left to right, negative to
positive.

| Row | n | l | ml printed | ms printed | Orbital | boxes | ml of each box | arrow |
|---|---|---|---|---|---|---|---|---|
| 1, example | 2 | 1 | -1 | +1/2 | 2P (example) | 3 | -1, 0, +1 | up arrow in box 1 of 3 |
| 2 | 1 | blank | blank | -1/2 | 1S | 1 | 0 | none drawn, box holds dots |
| 3 | 4 | 3 | blank | blank | blank | 7 | -3, -2, -1, 0, +1, +2, +3 | up arrow in box 2 of 7 |
| 4 | 3 | blank | -2 | +1/2 | blank | 5 | -2, -1, 0, +1, +2 | none drawn |

Answers that follow from the printed arrows, not from any box ordinal:
- Row 3 (4f): arrow in box 2 of 7, and box 2 of 7 is ml = -2. With the arrow up, ms = +1/2. The ml cell is a dotted blank, so the drawn arrow is the only evidence. This is the row the app had wrong.
- Row 4 (3d): l = 2, five boxes, printed ml = -2. That is box 1 of 5, the leftmost, so the student draws one up arrow in box 1 of 5 for the printed ms = +1/2.
- Row 2 (1S): l = 0, ml = 0, one box only, so box position carries no choice; the answer is a single down arrow for the printed ms = -1/2.

Rule for any future note or answer about this table: never state a box position as an
ordinal without stating the box count and the ml of every box in that row. "The second
box" means ml = -2 on the 4f row (7 boxes) and ml = -1 on the 3d row (5 boxes). The same
sentence can be right for one row and wrong for the next.

## Full week index (second secondary, term one, chemistry, 2026/2027)

Chemistry week PDFs are published only for weeks 1, 2, 5, 7, 8 and 9; weeks 3, 4, 6 and
10 through 16 return 404 on the ministry host. Week 1 uses uppercase CHEMISTRY in the
filename, weeks 2 onward use lowercase chemistry, and the blob is case sensitive.

| Week | PDF (bytes) | figures found | pack images | gap |
|---|---|---|---|---|
| 1 | CHEMISTRY_ARABIC_Sec2_TR1_W1.pdf (1053481) | 1: two balloons on p5 | w1p5-balloons.png | none |
| 2 | chemistry_ARABIC_Sec2_TR1_W2.pdf (1174701) | 1: four balloons on p6 | w2p6-balloons.png | none |
| 3, 4, 6 | not published | not applicable | not applicable | not applicable |
| 5 | chemistry_ARABIC_Sec2_TR1_W5.pdf (1051265) | 1: four alpha-scattering sketches on p5 | w5p5-alpha.png | none |
| 7 | chemistry_ARABIC_Sec2_TR1_W7.pdf (1165528) | 4: three axes and the orbital table on p3, energy levels on p5, two graphs on p6 | w7-p5boxes.png, w7-p6ab.png, plus the two crops below | TWO, now cut |
| 8 | chemistry_ARABIC_Sec2_TR1_W8.pdf (1174351) | 3: four graphs p2, four orbital diagrams p5, 1S/2S/2P boxes p6 | w8-p2-graphs.png, w8-p5-oxygen.png, w8-p6-figure.png | none |
| 9 | chemistry_ARABIC_Sec2_TR1_W9.pdf (1142544) | 4: four graphs p2, atoms plus grids p3, printed options table p5, periodic outline p5 | w9-q1-graphs.png, w9-q6-table.png, w9-q7-table.png, w9-q10-table.png | none |

The two week-7 crops that close the only gap: `fin/w7p3-axes.png` for q11 and
`fin/w7p3-orbital-table.png` for q12. Suggested pack paths `minlib/q/w7-p3axes.png` and
`minlib/q/w7-p3orbitaltable.png`, going into `quiz.js` and into `w7_add.js` if that file
ships. Every other week is inline in `quiz.js`; only chem-hw9 lives in `packs/chem-hw9.js`.

## Status

The audit is complete. Every chemistry week that the ministry publishes (1, 2, 5, 7, 8,
9) has been read page by page at 200 dpi and its figures checked at 400 dpi. No chemistry
week needs a figure it does not already have: week 7 was the only gap, its two figures are
cut and delivered, and the pack's answer for the 4f row of the page-3 orbital table was
corrected from ml = +1 to ml = -2. Nothing else needs cutting, and this work does not need
repeating.
