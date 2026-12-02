# SCRUM-96 — Ohm's Law workflow and session data integrity

| | |
| --- | --- |
| Jira | [SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96) · Sprint 5 · due 2026-12-05 |
| Reviewer / collaborator | Nguyễn Văn Lê Bảo / Trần Đặng Lê Huy |
| Baseline inspected | `0e8700f` (main, 2026-11-30) |
| Requirement source | PhysiX Use-Case Specification v3.0 (PA4): UC03.2.2 points 4–9 and alternative flows 1–8, UC03.2.3, section 5 point 6 |
| Date | 2026-12-02 |

## Summary

On inspection, wiring validation, switch gating, the safe conductor change, the 2–10 V sequence with its ±0.05 V match, the assessment, and the experiment-specific unlock were already correct. These were kept unchanged and are now covered by regression tests.

Two acceptance-criteria groups were not met by the baseline:

| ID | Defect (baseline `0e8700f`) | Requirement | Resolution |
| --- | --- | --- | --- |
| D-96-1 | Record trial appended the reading straight to the series. There was no provisional row, no Confirm, and no Measure again. "Retry last point" could delete a confirmed row. The bench stayed editable while a reading was pending. | UC03.2.2 point 5, AF4, AF8; UC03.2.3 | `OhmsLawSimulation`: Record creates a frozen provisional row. `confirmProvisional()` stores it and advances progress; `measureAgain()` discards only that row. While a row is provisional, source, conductor, switch K, wiring, meter model, Record and Next step are refused with the `PROVISIONAL_PENDING` notice. `retryLastPoint()` is removed, so a confirmed row can only be cleared by Restart / Reset. The workspace shows the provisional row (marked "tạm / provisional") with Confirm and Measure again buttons, and disables the locked controls. |
| D-96-2 | All Ohm's Law data lived only in memory: F5 lost confirmed rows, Guided progress and the conclusion answers. Only the Open Lab unlock was kept. | Section 5 point 6; UC03.2.2 AF8 | `useOhmsLawStore` keeps confirmed rows, Guided step and lock, wiring, conductor, meter model, answers and the submitted flag in `sessionStorage`. The provisional row, source voltage and switch state are never stored, and a restored bench starts with K open at 0 V. `parseOhmsLawSession` rejects malformed or inconsistent data as a whole. The assessment is recomputed from the restored rows and answers rather than trusted, and a stored lock without a passing recomputed assessment discards the session. |

## Acceptance criteria → evidence

Unit and integration tests live in `physix-platform/tests/scientific/ohmsLawGuidedFlow.test.ts` (UT), `tests/integration/guidedModeFlow.test.tsx` (IT), and the browser walkthrough `tests/e2e/ohms-law-guided.spec.ts` (E2E).

| Acceptance criterion | Result | Evidence |
| --- | --- | --- |
| Valid wiring required before meaningful measurement | Pass (baseline) | UT "refuses to close K with …" (4 cases); IT "walks the six gated Guided steps…"; E2E: closing K on an unwired bench is refused |
| Ammeter and voltmeter per approved circuit model | Pass (baseline) | UT: voltmeter missing / reversed, ammeter outside the loop, bypass jumper |
| Unsafe or invalid circuit changes rejected | Pass (baseline) | UT "refuses rewiring while K is closed", "changes conductor only with K open, 0 V and in step 4"; E2E step 4 notices |
| Guided 2, 4, 6, 8, 10 V sequence for X and Y | Pass (baseline) | UT "records only the next planned setting, in order, five per conductor"; IT full walkthrough |
| ±0.05 V voltage match | Pass (baseline) | `VOLTAGE_MATCH_TOLERANCE_V = 0.05`; UT (3.4 V refused); stored rows off the plan are rejected on restore |
| Repeated voltage points cannot satisfy progress | Pass (baseline) | UT: duplicate 2 V refused; `nextTargetVoltageV` unchanged |
| Record creates a provisional measurement | **Fixed (D-96-1)** | UT "Record creates a provisional row that counts only after Confirm"; E2E "Số liệu tạm" card and `tr.is-provisional`, X stays 0/5 |
| Confirm commits and advances Guided progress | **Fixed (D-96-1)** | Same UT (next target 2 → 4 only after Confirm); IT and E2E series via Record → Confirm |
| Measure again discards only the provisional measurement | **Fixed (D-96-1)** | UT "Measure again discards only the provisional row and keeps confirmed rows"; E2E "Đo lại" |
| Previously confirmed measurements unchanged | **Fixed (D-96-1)** | Same UT (earlier rows deep-equal and frozen); confirmed rows can no longer be deleted except by Restart |
| Controls locked while provisional | **Fixed (D-96-1)** | UT "locks the source, conductor, switch, wiring, meters and Next step while provisional (AF8)"; E2E: 4 V preset and switch disabled |
| Refresh restores confirmed records, not provisional ones | **Fixed (D-96-2)** | UT "restores confirmed rows and progress after a reload, but not a provisional reading"; E2E `page.reload()` mid-series: X 3/5 kept, no provisional row, next target 8 V |
| Restart → Cancel preserves data and progress | Pass | E2E: Restart dialog → Hủy keeps X 5/5 and step 3; the confirmation modal is shown whenever rows or progress exist |
| Restart → Confirm clears only the intended attempt | Pass (now also verified after reload) | UT "restart clears only the Guided attempt; Open Lab rows and the unlock stay"; UT "restart returns to step 1 with an unwired bench and no rows" |
| Assessment evaluates measurements, resistance and conclusions | Pass (baseline) | UT "passes ideal series and the realistic-meter readings within 5%", "fails a series 6% away…", "requires every conclusion and the correct key"; E2E failed → corrected submission |
| Guided completion and Open Lab unlock cannot be bypassed | Pass | UT "never invents a pass for missing work", "unlocks only Ohm Open Lab…", "lets incorrect conclusions be reviewed…"; restored sessions with a lock and no passing recomputed assessment, or with progress ahead of the rows, are rejected (UT "rejects tampered…", "rejects a stored pass…"); `/lab/ohms-law/open` redirects while locked |
| Ohm's Law and session-integrity regression tests pass | Pass | See test runs below |

## Test runs (2026-12-02, Windows 11, Node 22.15.0)

| Command (in `physix-platform/`) | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npx tsc -b` | Pass |
| `npm test` (Vitest) | 119 / 119 passed (8 files); 99 before this change |
| `npm run test:e2e` (full suite, Playwright bundled Chromium, SwiftShader) | 6 passed, 1 skipped (intentional `test.skip`); the Ohm's Law spec failed on its 300 s budget after two extra reloads |
| `ohms-law-guided.spec.ts` after raising its budget to 600 s and adding Restart → Cancel | 1 passed (6.3 min) |
| Production build (`npm run build`, run by the E2E web server) | Pass |

`npm run format:check` reports ten files this change did not touch. They differ only by CRLF line endings in the Windows working copy; the committed blobs are LF.

## Not verified / follow-ups

- **Pendulum persistence:** section 5 point 6 also applies to the Simple Pendulum, whose records are still in memory only. That experiment is out of SCRUM-96 scope; raise it for [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) (Pendulum Guided and Open Lab defects).
- **Browsers:** checked in headless Chromium only. Safari, Firefox and private-browsing storage limits were not tested. If `sessionStorage` is blocked, the lab keeps working in memory.
- **Untestable criterion:** "Closing the tab clears the session" follows from `sessionStorage` semantics. The unit test only simulates it by clearing storage.
- **AI context:** UC03.2.2 AF9 says the AI assistant should receive the provisional row. The current AI context for Ohm's Law was not changed in this task.
