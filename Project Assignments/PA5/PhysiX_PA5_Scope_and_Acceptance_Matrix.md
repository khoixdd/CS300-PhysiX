# PhysiX PA5 Scope and Acceptance Matrix

| Field | Baseline |
| --- | --- |
| Version / date | 1.3, 20 December 2026 |
| Product Owner | Khôi; prepared with AI assistance under his instruction to settle the PA5 execution scope and defer user accounts |
| Purpose | Common implementation, case-selection and functional-coverage baseline for PA5 |
| Inspected source | 15 December review of `f50d5ea` and `87f44f6`. Provider update only on 20 December against [10a89ee](../../wrangler.jsonc) |
| Evidence status | Scope and acceptance targets; no new test execution, completion percentage or reviewer approval is asserted |

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 10/Dec/2026 | 1.0 | Defined two-lab guest MVP, main and supporting UC test boundaries, existing PDF/API regression slices, 43-feature mapping denominator, owners and remaining decision gates. User/account work remains deferred. |
| 15/12/2026 | 1.1 | Updated implementation evidence only. Same two labs, ten main UCs, supporting IDs and 43 features. |
| 20/12/2026 | 1.2 | Khôi approved Google Gemini Helium in place of OpenAI GPT-4o mini for the PA5 demo to align UC05 with the deployed candidate. Linh reviews F28–F31 with Phúc. All 43 features and Level 2 acceptance criteria remain in scope. |
| 20/12/2026 | 1.3 | Khôi approved a Pendulum exception to NFR-U7 to avoid interrupting a measurement. Huy and Linh verify F34 in Guided and Open Lab. The feature count stays at 43. |

## 1. Product boundary

PA5 must deliver **Simple Pendulum and Ohm's Law**, each with Introduction, Guided Lab, experiment-specific Open Lab, measurements and Results/comparison, plus mandatory live Level 2 AI. Students and teachers use the same application as guests. Open Lab requires a successful Guided assessment of that same experiment in the current browser session.

The implementation commitment is ten main user-facing UCs: UC02, UC03.1.1–UC03.1.4, UC03.2.1–UC03.2.4 and UC05. Existing Pendulum PDF export is an additional user-facing regression slice of UC08. Existing feedback endpoints are an additional API regression slice of UC09; they do not constitute the full signed-in reporting/email workflow.

**Deferred:** UC01 and all account/sign-in/sign-out/password-recovery/account-deletion flows; UC07 persistent cloud History; guest-to-account synchronization; teacher/admin portals, classes, grading and LMS; interactive implementations of UC03.3–UC03.17; arbitrary apparatus combinations; email notification workflows; CSV/PNG/.physix export. Additional grade/catalog previews do not commit the team to implementing their experiments.

Confirmed records retained in the current browser tab are **in scope**. They are not UC07 cloud History. Preserve existing PA4 submission files; record later working-document changes through revisions.

## 2. Sources and precedence

- [Official PA5 brief](PA5.pdf), Sections (b), (c.1)–(c.4) and grading criteria.
- [Current Use-Case Specification v3.0](../PA4/PA4-Group04/PhysiX_UseCase_Specification_v3.0.docx), Sections 2.2–2.4, 2.20, 2.22–2.23, included/extending use cases and general rules.
- [Vision v2.6](../PA4/PA4-Group04/PhysiX_Vision_v2.6.docx), Features 2–6 and usability, compatibility, performance and reliability requirements.
- [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md), especially implemented-versus-designed status and Sections 5–6; [PA5 decision register](README.md#decisions-of-3-december-2026).
- [UI v1.5 implementation update](PhysiX_UI_Design_v1.5.md), [Master Test Plan v1.1](../PA4/PA4-Group04/PhysiX_Test_Plan.docx) and [case-design workbook](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx).
- Source: [application routes](../../physix-platform/src/App.tsx), [experiment registry](../../physix-platform/src/experiments/registry.ts), [backend API](../../physix-server/README.md).

Newer explicit approved decisions override older wording. In particular, use the 3 December AI payload/rate-limit decisions rather than UC05's older 30-questions/hour wording. A source/specification conflict is an acceptance gap, not permission to silently weaken a requirement. Section 7 records conflicts requiring a decision or clarification.

### Evidence boundary on 15 December

[Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6) adds selectable positive integer N in Open Lab, session checks, timing aids and wiring guidance. Verify F07–08, F11–12 and F18 after integration. The video count illustrates manual measurement. No new automatic timing requirement follows. F28–31 still require actual provider and fallback evidence on main. See [UI review](PhysiX_UI_Design_v1.5.md) and [automated results](PhysiX_Automated_Testing_Report.md).

The [Sprint 5 review](PA5_Jira_Review_2026-12-15.md) confirms SCRUM-95 is Done. Huy’s local evidence for `1171734` covers N=5 and 20, invalid values, restoration and the plot. Keep release checks open until integration, the scientific decision, observed learner comprehension and Edge disposition. SCRUM-101 and 103 are In Progress. The 43-feature denominator is unchanged.

## 3. Main UC implementation and test boundary

Owners below are delivery owners from existing tasks. Linh coordinates QA, Huy owns SCRUM-101 automation/mapping, Phúc owns SCRUM-100/102, and Khôi grants product acceptance. Bảo reviews scientific values and the affected workflows. The entries are acceptance targets, not claims of completed tests.

| UC / test slice | Required behavior and test boundary | Delivery owner / Jira | Current evidence and remaining work |
| --- | --- | --- | --- |
| UC02 Library | Honest Available/Coming soon states; locate the two demos; approved curriculum organization; search/filter/no-match/recovery and correct navigation. Grade 11 is the committed curriculum baseline; other previews do not add executable demos. | Huy, SCRUM-98 | Search/category filtering and availability exist; Grade–Chapter–Lesson organization and full acceptance evidence remain open. |
| UC03.1.1 Pendulum Introduction | Objectives, apparatus, model/units/ranges and manual timing instructions; Back/Start Guided; visible Open Lab gate; direct-entry protection. | Huy, SCRUM-95/98 | Introduction exists; verify content, both languages and unavailable/error states against the accepted build. |
| UC03.1.2 Pendulum Guided | Six prescribed trials; Run prepares; drag/release starts motion; user starts/stops timing for N=10; provisional reading; Retry versus confirmation; state/parameter guards. No automatic stop or fabricated timing. | Huy, SCRUM-95; Bảo reviews | Flow exists. Retest original Edge bob-drag observation and affected camera/measurement interactions. |
| UC03.1.3 Pendulum Open Lab | Same-experiment unlock; supported length/mass/angle bounds; selectable positive integer N, including 5/20; manually measured t and T=t/N; immutable mode-labelled records. No Guided checklist/scoring in Open Lab. | Huy, SCRUM-95; Bảo reviews | Main retains fixed N=10. Branch 87f44f6 supports selectable N. Verify 5, 20, invalid input and reload after merge. |
| UC03.1.4 Pendulum Results | Labelled raw-record table/plots and compatible comparison; six individual and three pair checks within the specified 5% limits; four conclusion groups; pass/fail and correct unlock/restart outcomes. | Huy, SCRUM-95; Bảo, SCRUM-97 | Results/assessment exist; verify current-SHA calculations, boundaries and preservation. Do not average incompatible periods. |
| UC03.2.1 Ohm Introduction | Objectives, X/Y conductors, apparatus/polarity/meter assumptions, measurement plan and range; Back/Guided/Open Lab gate. | Huy, SCRUM-98; Phúc supports | Introduction exists; verify content, both languages and gating. |
| UC03.2.2 Ohm Guided | Valid circuit from the shared diagnosis authority; six step gates; X=20 Ω and Y=100 Ω, each at 2/4/6/8/10 V with ±0.05 V matching; live readings; Record provisional, Confirm commits, Measure Again discards only provisional; pending-row locks. | Phúc, SCRUM-96; Bảo, SCRUM-97 | Implemented and SCRUM-96 Done; new diagnosis/solver changes still require final regression and reviewed evidence. |
| UC03.2.3 Ohm Open Lab | Same-experiment unlock; supported source/conductor/wiring exploration with physical guards; record/confirm/retry; separate Guided/Open Lab data and no new Guided pass. | Phúc, SCRUM-96; Huy supports | Implemented; final system scenarios must exercise Open Lab and invalid wiring, not only Guided. |
| UC03.2.4 Ohm Results | Mode/conductor-labelled U–I table and graph; resistance from recorded data with units/model assumptions; prescribed 5% checks and conclusions; valid pass/unlock and failed/incomplete outcomes. | Phúc, SCRUM-96; Bảo, SCRUM-97 | Implemented; retain raw precision fixes and verify graph/assessment/rounding independently. |
| UC05 Contextual AI | Real provider replies through frontend → custom backend → Google Gemini Helium (`gemini-helium`) for both experiments and both modes; live context and no invented measurements; approved suggestions only after confirmation/revalidation; lock/stale/error/fallback behavior; keyboard-accessible panel and VI/EN. | Linh, SCRUM-94; Phúc supports backend/deploy; Huy supports UI | [Local Guided checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) exercised both labs. Phúc reported a signed-in production check. Linh still needs to review both modes on the protected candidate. Provider approval covers neither general student access nor release acceptance. |
| UC08 implemented slice: Pendulum PDF | Existing Guided/Open Lab export selection, preview and download from confirmed snapshots; empty-selection/error/cancel guards; preserve data, assessment and unlock. | Huy, SCRUM-35; Phúc supports existing service | Existing export is Pendulum-only and the PDF body is English. Test what is exposed; do not claim full multilingual/all-experiment UC08. Adding Ohm PDF or cloud export is not a PA5 implementation commitment here. |
| UC09 implemented slice: feedback API | Regression of existing POST /api/feedback and GET /api/feedback/:id, including configured storage, invalid data/not-found and unavailable-storage behavior. | Phúc supplies API/config evidence; Linh, SCRUM-32; Huy maps under SCRUM-101 | No complete reporting UI/account/email workflow is delivered. Production storage is not established by source. In a no-store configuration expect the documented 503, not a false success. No new login/report/email UI is required. |

The six Pendulum trial tuples (length m, mass g, angle °) remain (0.50,100,10), (1.00,100,10), (0.80,50,10), (0.80,200,10), (0.80,100,10), (0.80,100,5), with g=9.8 m/s². Open Lab bounds remain length 0.20–1.50 m, mass 50–200 g and angle 1°–10°. Developer choices for a finite supported N range must preserve the approved examples and invalid-input checks and be recorded in the experiment-specific contract.

## 4. Included and extending UCs stay traceable

Do not erase or renumber supporting UCs to reduce test counts. The following thirteen existing IDs are active within the boundaries above:

| Supporting UC IDs | Parent / required coverage | Owner |
| --- | --- | --- |
| UC02-EXT1, UC02-EXT2 | Grade/curriculum filtering and apparatus/title search, including empty/no-match outcomes. The grade-filter implementation gap remains visible. | Huy |
| UC03.x.1-INC1, UC03.x.1-INC2 | Apparatus/ranges and objectives/theory/model assumptions; run the applicable scenarios for **both** demo introductions. Generic x denotes the shared specification, not one arbitrary experiment. | Huy; Bảo reviews scientific copy |
| UC03.1.2-INC1, UC03.1.2-INC2, UC03.1.2-INC3 | Length/mass setup, bob release and manual timing; cover normal, boundary and prohibited actions. | Huy; Bảo reviews |
| UC03.2.2-INC1, UC03.2.2-INC2, UC03.2.2-INC3 | Wiring, source adjustment and provisional/confirmed measurement capture. | Phúc; Bảo reviews |
| UC05-EXT1, UC05-EXT2, UC05-EXT3 | Procedure hint, explanation and confirmed/validated parameter change; cover permitted and rejected/ignored/stale requests. | Linh; Phúc/Huy support |

Account/history subflows and UC09's signed-in capture/tracking/email workflow are deferred with their parent product scope. Existing feedback endpoint behavior remains in API regression without claiming those subflows implemented.

For planning, use **12 main/slice rows plus 13 supporting IDs = 25 test-accounting units**. This is a conservative testing rule; it does not claim 25 complete user-facing features are implemented. Apply PA5's ≥3 functional cases and ≥5 automated scenarios to each active unit, with both-demo variants where specified above.

This gives at least **75 UC–case mappings** and **125 UC–scenario mappings**, not an asserted number of unique cases, scripts or test blocks. A case/scenario may map to multiple UCs when its executable steps, meaningful assertions and actual results demonstrate each one. Count unique case/scenario IDs once in global totals. If TA requires experiment-expanded INC IDs or independent tests per UC, Khôi/Linh must record that interpretation and revise the accounting before final submission; parent-only counts such as “55 tests” are not treated as the assignment's fixed total.

## 5. Functional feature inventory

Feature IDs below are **new traceability labels**, not existing code modules or executed test IDs. The initial denominator is **43 features**. Huy maps system scenarios, Linh reviews the inventory and evidence, and Khôi owns scope changes. Do not remove a feature merely because it fails or is difficult to automate. If review finds another implemented function, add it with revision history and recalculate the denominator.

| Feature ID | Observable feature / acceptance boundary | UC mapping | Delivery owner |
| --- | --- | --- | --- |
| F01 | Catalogue availability, only two executable demos and safe planned-preview navigation | UC02 | Huy |
| F02 | Grade 11 curriculum organization and applicable grade/chapter/lesson filtering | UC02, UC02-EXT1 | Huy |
| F03 | Search by supported name/apparatus/keyword, filter combination, no-match and clear/recovery | UC02, UC02-EXT2 | Huy |
| F04 | Pendulum objectives, apparatus, theory, SI/display units and supported limits | UC03.1.1, UC03.x.1-INC1/2 | Huy; Bảo reviews |
| F05 | Pendulum Introduction Back/Start and visible/guarded Open Lab entry | UC03.1.1 | Huy |
| F06 | Six prescribed Pendulum setups, state progression and invalid/out-of-order parameter guards | UC03.1.2, UC03.1.2-INC1 | Huy |
| F07 | Valid bob drag/release, angle constraints and separation of motion from stopwatch | UC03.1.2, UC03.1.2-INC2 | Huy; Phúc supports |
| F08 | Manual N=10 timing, keyboard shortcut and no automatic theoretical stop | UC03.1.2, UC03.1.2-INC3 | Huy |
| F09 | Pendulum provisional reading, Retry versus confirmation and immutable recorded rows | UC03.1.2 | Huy |
| F10 | Pendulum same-session unlock and direct-URL bypass prevention | UC03.1.3 | Huy |
| F11 | Pendulum Open Lab supported l/m/angle/N inputs, N=5/20 and invalid-N rejection | UC03.1.3 | Huy |
| F12 | Open Lab manual t/N recording, mode separation and no Guided assessment side effect | UC03.1.3 | Huy |
| F13 | Pendulum labelled table/plot and comparison of compatible snapshots | UC03.1.4 | Huy; Bảo reviews |
| F14 | Pendulum individual and controlled-pair calculations with exact specified tolerances | UC03.1.4 | Huy; Bảo reviews |
| F15 | Four conclusion groups, incomplete/fail/pass outcomes and correct completion/unlock | UC03.1.4 | Huy; Bảo reviews |
| F16 | Ohm objectives, apparatus/polarity, conductor/meter model and units | UC03.2.1, UC03.x.1-INC1/2 | Huy; Bảo reviews |
| F17 | Ohm Introduction Back/Start and visible/guarded Open Lab entry | UC03.2.1 | Huy; Phúc supports |
| F18 | Valid wiring plus actionable fault diagnosis, polarity and accepted series topology | UC03.2.2, UC03.2.2-INC1 | Phúc |
| F19 | Ohm six-step guards and safe switch/conductor transitions | UC03.2.2 | Phúc |
| F20 | X/Y five-voltage sequence, ±0.05 V match, duplicate/out-of-order rejection | UC03.2.2, UC03.2.2-INC2 | Phúc |
| F21 | Live U/I, meter assumptions, raw-value precision, units and valid recording gate | UC03.2.2 | Phúc; Bảo reviews |
| F22 | Ohm provisional/Confirm/Measure Again and pending-row control locks | UC03.2.2, UC03.2.2-INC3 | Phúc |
| F23 | Ohm same-session unlock, guarded direct entry and mode separation | UC03.2.3 | Phúc |
| F24 | Ohm Open Lab supported free settings/wiring, validation and multi-point recording | UC03.2.3 | Phúc |
| F25 | Ohm conductor/mode-labelled table, I–U plot and compatible series comparison | UC03.2.4 | Phúc; Bảo reviews |
| F26 | Resistance/5% assessment, conclusions and incomplete/fail/pass outcomes | UC03.2.4 | Phúc; Bảo reviews |
| F27 | AI panel context identity, open/close/focus/keyboard operation beside both benches | UC05 | Linh; Huy supports |
| F28 | Actual frontend–backend–provider request/reply in both demos and modes | UC05, UC05-EXT1/2 | Linh; Phúc supports |
| F29 | Live context, provisional/confirmed/unmeasured distinctions and grounded explanations | UC05, UC05-EXT1/2 | Linh |
| F30 | Allowed suggestion, Apply/Ignore, confirmation, state/step/lock/staleness revalidation | UC05, UC05-EXT3 | Linh; Phúc/Huy support |
| F31 | AI validation/loading/timeout/offline/rate-limit/failure recovery without corrupting lab state | UC05 | Linh; Phúc supports |
| F32 | Existing Pendulum PDF record selection/preview from unchanged confirmed snapshots | UC08 implemented slice | Huy |
| F33 | Existing Pendulum PDF download, empty selection, generation failure and return navigation | UC08 implemented slice | Huy; Phúc supports |
| F34 | Default VI, remembered VI/EN switch, translated UI/instructions and preserved lab state, with the Pendulum measurement lock below | UC02, both labs, UC05; NFR-U7 | Huy; Linh owns AI copy |
| F35 | Both labs restore valid confirmed records/progress/conclusions in the same tab; reject corrupt/provisional restore | Both lab flows/results | Huy/Phúc |
| F36 | Restart/Cancel/confirm and exit preserve or clear only intended mode/attempt data and earned unlocks | Both lab flows/results | Huy/Phúc |
| F37 | Camera default view/orbit/bounded pan/zoom and isolation from apparatus drag | Both workspaces | Phúc; Huy supports |
| F38 | Shared instruction/control panels, phase instructions, toolbar/actions and remembered panel preference | Both workspaces | Phúc; Huy supports |
| F39 | Loading/render/WebGL failure recovery with readable fallback and retained valid records | UC02, both lab flows | Phúc |
| F40 | In-app Help/navigation instructions accurately describe current controls, timing and retention | UC02, both lab flows | Huy, SCRUM-35 |
| F41 | AI backend contract, payload validation/limits, sanitization, failure/rate limiting and server-side credentials | UC05, backend | Phúc; Linh integrates |
| F42 | Existing feedback API configured/no-store/invalid/not-found behavior, without claiming reporting UI/email | UC09 API slice | Phúc |
| F43 | Public SPA/API routing, health/release metadata and intended origin/security/error responses | Both labs, backend/deployment | Phúc |

**Functional coverage = distinct F IDs exercised by executed automated system tests / 43 × 100%.** At least **35/43 (81.40%)** are needed to meet the ≥80% threshold with this denominator; 34/43 is only 79.07%. This is a target, not measured coverage.

Count a feature as tested only with scenario IDs, script locations, actual execution and assertions for its stated behavior. A failure is still an executed test and must retain its Failed verdict; functional coverage does not mean feature acceptance. Report passed/failed features separately. Skipped/not-run scenarios, empty assertions, placeholder tests and passing unit tests do not establish automated system functional coverage. Multi-behavior rows must show the relevant positive and negative behavior rather than counting an entire row from a superficial page visit.

System tests for API features must exercise an actual running backend. Unit mocks and mocked-provider UI tests remain useful, but neither proves real deployment/provider integration. F28 additionally needs an actual-provider smoke/demo record. Test configured feedback storage in the documented local/test configuration and no-store behavior where deployed; do not imply production storage exists without evidence.

## 6. Evidence and acceptance gates

| Gate | Required output | Accountable owner / existing task |
| --- | --- | --- |
| Functional execution | Preserve original case IDs; mark PA5 versus deferred cases; ≥3 applicable cases per active UC unit; Actual Result, Status, actual Tester, Date Tested, SHA/environment and defect links. Reconcile distinct UC/case/pass/fail/defect totals. | Linh, SCRUM-32; testers assigned by case |
| Automated system/UI | ≥5 scenarios per active UC unit; UC–case–scenario–F mapping; commands, scripts/data, actual results and explained skips; functional coverage ≥80%. | Huy, SCRUM-101; Linh reviews |
| Testing agents | Main-component ownership, reviewed oracles, automated generate/run/report, normal/boundary/error assertions, one README command and failure exit behavior. | Phúc, SCRUM-100; Linh reviews |
| Code coverage | Separate unit and system statement coverage ≥80%; report function/method and branch metrics, source boundary/exclusions, commands, accepted SHA, environment and exported reports/screenshots. Include the backend source-boundary review. | Phúc, SCRUM-102; Linh reviews |
| Scientific validation | Independent equations/reference data, model assumptions, supported-domain tolerances, raw versus displayed values, assessment and graph consistency. | Bảo, SCRUM-97; Linh reviews |
| Usability/performance/platform | NFR-U1–U8 checklist, keyboard/focus and no obstruction; reference-hardware timing/measurement method and supported Windows Chrome/Edge/Firefox, macOS Safari/Chrome evidence. Missing environments are recorded, not assumed passed. | Phúc, SCRUM-33; Huy, SCRUM-98; Khôi reviews actual acceptance |
| Consolidated reporting | Automated report plus template-based system/defect report; consistent case/scenario/feature/coverage counts, dated historical versus final runs and known limitations. | Linh, SCRUM-103/32; Khôi reviews |
| Documentation/deployment | Current README setup/unit/system commands, guides/screenshots, revised working requirements/design references, accepted build/release and smoke evidence; final manifest. | Huy, SCRUM-35; Phúc, SCRUM-34; Khôi, SCRUM-99 |

PA5 permits accurately recorded unresolved defects. It does not require every bug fixed. The two demo workflows, their mandatory AI behavior, correct scientific data and absence of silent record loss remain product-acceptance gates. Distinguish failure, blocked, skipped and not run; do not fabricate results, effort, customer sessions or signatures.

The 401-case rerun on 13 December excludes SCRUM-95. Historical 377-case and coverage exports at `89b2e61` retain that commit. They are not results for current source or a future accepted build. Scope freeze is separate from final code freeze: mapping, case design, report drafts and slides can start immediately while features are completed.

## 7. Decisions and conflicts that remain visible

| Item | Current evidence / rule | Required action |
| --- | --- | --- |
| User/accounts | Khôi explicitly defers user work; guest access and browser-session data remain current scope. | No account issue or implementation is created by this matrix. |
| Curriculum breadth | Older Vision/UC02 text describes Grades 6–12; approved repository direction commits verified Grade 11 documentation and only two executable demos. | Keep Grade 11 organization and honest previews in scope; revise working-document breadth/claims rather than invent verified textbooks or additional demos. |
| NFR-U7 | On 20 December Khôi approved one PA5 exception to Vision v2.6. In Simple Pendulum Guided and Open Lab, disable VI/EN from Run through release and timing. Re-enable it when the timer stops, before confirmation. Ohm’s Law is unchanged. | Huy checks the lock explanation and bilingual Help. Linh verifies that switching before Run and after Stop preserves parameters, results and confirmed rows. See the [F34 checks](PhysiX_System_Test_Report.md#f34-regression-checks). |
| Camera during measurement | UC03.1.2 alternative flow 3 locks camera panning during active timing; SAD v2.7.1/source describe shared camera freedom except apparatus dragging. | Khôi settles intended interaction with Huy/Phúc; record the decision and expected tests before accepting F37/affected Guided cases. |
| AI contract | UC05 requires context/validated suggestions; existing panel is built-in and the backend currently returns no actionable suggestions. | Complete SCRUM-94 against the approved contract; retain confirmation/lock/measurement protections. Architecture choices remain with the responsible developers. |
| AI limits | UC05's older 30/hour rule conflicts with the explicit 3 December decision. | Apply 20 requests/minute per browser tab plus 120/minute per IP and approved payload limits; revise the old working spec reference with history. |
| Existing export/reporting | UC08/UC09 full designs extend beyond actual source. | Test their existing PDF/API slices as specified above; do not label full UC08/UC09 complete or add account/email dependencies. |
| UC counting interpretation | Parent and supporting IDs exist in the approved use-case model. | Use Section 4's conservative mapping rule now. Khôi/Linh confirm any TA-specific counting interpretation before final submission; record changes without dropping difficult functions. |

Changes to this scope require a dated revision, affected UC/F IDs, owner, rationale and corresponding test/report updates. The current matrix does not modify source code, close Jira tasks or grant scientific/customer acceptance.
