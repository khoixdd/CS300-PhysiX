# PhysiX PA5 presentation

Rehearsal edition for 29 December 2026. The first shared draft was published on 23 December. Khôi coordinates SCRUM-36. All five members review their own content and a teammate’s contribution.

- [Presentation PDF](PhysiX_PA5_Presentation.pdf) contains 18 main slides and two Q&A slides.
- [Complete team script](talk-scripts/PhysiX_PA5_Full_Team_Script.md) and [individual scripts](talk-scripts/README.md) use a 15-minute target, including the live demo.
- [Oral exam practice](talk-scripts/Word/Oral%20Exam/) includes the team question bank and five individual Word guides. Use the last page for a timed mock interview.
- [Runbook](presentation-runbook.md) explains the demo and rubric mapping.
- [All-slide HTML](index.html), [individual HTML pages](slides/01.html) and [speaker notes](speaker-notes.md) provide editable source.

| Speaker | Slides | Target time |
| --- | --- | --- |
| Khôi | 1–6 and 17–18 | 4 minutes |
| Phúc | 7–8 | 2 minutes 30 seconds |
| Huy | 9–10 | 3 minutes 30 seconds |
| Bảo | 11–12 | 2 minutes |
| Linh | 13–16 | 3 minutes |

Rehearsal has not been recorded. A timing plan does not establish actual delivery time. Shared speaking scripts are team material. Khôi’s separate private exam preparation and the classroom Sprint 4 exercise are excluded.

## Build and edit

Edit generate.py, run it with Python 3, then export using Playwright and Chromium with Node 20 or newer. Each page is 1920×1080 CSS pixels, with Be Vietnam Pro embedded locally. PDF pages are 1440×810 points, the equivalent physical size. Text, diagrams and charts are vector. App screenshots retain their raster resolution.

```bash
python3 generate.py
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node render.cjs
```

Prefer the installed project dependency. Set PLAYWRIGHT_MODULE to its absolute package path and CHROMIUM_PATH to an installed Chromium executable when using an existing setup. Installing dependencies is only a build prerequisite, not required to open the PDF. Do not commit node_modules.

## Evidence and revisions

The screenshots show local Guided Gemini checks on 19 December. They are not a new production test. Slides 15–20 use [SCRUM-32 v0.13](https://physix.atlassian.net/browse/SCRUM-32), Test Report rows 353–378. The [original 264 results](../../../docs/test/SCRUM-32_Execution_v0.12.md) and [coverage on c185b8e](../../../docs/test/SCRUM-32_Execution_2026-12-28.md) remain separate from the local retest on d601e01. The [feature map](../PhysiX_Automated_Testing_Report.md) covers the earlier build 4bc5508. The team tracks live Gemini separately.

The visual reference was SOICT2026_Slides_2050_Source.zip supplied by Khôi. This deck follows its canvas, typography hierarchy and footer navigation with PhysiX cream / terracotta colors. It uses original explanatory diagrams and PhysiX screenshots, not the reference paper’s content or branding.

| Revision | Change |
| --- | --- |
| 20 December preparation | Created and revised the draft, shortened headings and prepared team speech. |
| 23 December repository publication | Added the current reviewed-by-Khôi design and rewritten scripts. Team content review, final evidence update and timed rehearsal remain open. |
| 28 December rehearsal | Updated the PA5 results, coverage figures and Linh’s part in both scripts. |
| 28 December team handover | Aligned roles, architecture, lab controls, test environments and the closing example with the two dated builds. Synchronized five scripts, handoffs and contingency cues. |
| 28 December · SCRUM-32 v0.12 | Revised slide 15 and Linh’s script. The 59 Windows rechecks are a subset of 224 local verdicts. |
| 28 December · SCRUM-32 v0.13 | Added local P24 and SESSION-51 results to the slides, scripts and oral practice. The 264 original verdicts and blocked cases retain their original statuses. |
