# SCRUM-104 release candidate review

| Field | Record |
| --- | --- |
| Date | 23 December 2026 |
| Requested by | Đặng Trần Tuấn Khôi, Project Manager / Product Owner |
| Prepared by | AI-assisted reviewer for Khôi. No developer or scientific sign-off is impersonated. |
| Reviewed main | 6295c7b839f82cbb2a99a61265b497b8d672987d |
| Application baseline | 10a89ee. Git diff found no later changes in physix-platform, physix-server, wrangler.jsonc or .github. Later main commits update documents. |
| Deployment | https://physix.physix.workers.dev |
| Recommendation | Keep SCRUM-104 In Review. The integrated build is available for acceptance testing, but the six closure criteria are not all verified. Final release acceptance under SCRUM-99 is not established. |

## Review method

Read the live SCRUM-104 description and comments and the related SCRUM-97, 98, 100, 102 and 103 comment threads. Inspected source, test scripts, recorded exports and current workflow results. Retrieved existing CI logs. This review did not execute a new suite and did not send a paid provider request.

Opening production in the browser displayed “Log in to physix”. The reviewer had no authenticated application session and did not complete a sign-in. Accordingly, no new production lab walkthrough or live AI verdict is claimed. This access requirement is not a new product defect.

## Acceptance criteria assessment

| Jira criterion | Finding | Verdict | Closure owner / evidence still needed |
| --- | --- | --- | --- |
| 1. Merge Pendulum and AI into main, identify commit and URL | Main contains both experiment workflows and AI adapter. Current deployment CI confirms release 6295c7b with Gemini bindings. Application sources match 10a89ee. | Verified | Phúc supplies the release. Khôi uses the named SHA and URL for acceptance. |
| 2. Open both labs on that build; AI uses experiment/step, asks before changes and recovers from provider failure | Both labs have passing browser evidence. The 19 December local Gemini checks record provider replies in both Guided labs, a Pendulum change only after Apply and fallback with usable controls. Phúc reports a signed-in production success. No new independent production walkthrough or Linh acceptance record was found. | Partial | Linh and Phúc link the reviewed two-lab result for the selected release, including context, Apply and recovery. Identify mode, language, tester, date and SHA. |
| 3. Build, lint, tests and separate ≥80% unit/system coverage; Linh reviews agents and exclusions | All seven current workflows succeeded. Scientific/integration CI reports 461 passes in 20 files. Browser CI reports 41 passes and one skip. Coverage exports of 92.06% / 84.82% belong to 3d77aef before the Gemini changes. The HTTP unit-suite exclusion is now committed, but no current-candidate export or Linh review decision was found. | Partial | Phúc supplies separate exports for the selected candidate. Linh records source scope, exclusions, agent review and statement, line, function and branch metrics. |
| 4. Retest OBS-97-01 in Edge; Bảo checks cycle counting and both measurements; Linh records scientific decision | The 18 December Edge 159 retest at 1600×1000 passed direct drag, release, retry and the six-trial flow. Current numerical/integration CI passes. The scientific report still records approval as pending and the original interaction observation needs disposition. A CI pass is not a substitute for the requested scientific review. | Partial | Bảo and Linh reconcile original and retest environments, review cycle guidance and measurements, and record the scientific conclusion and limitations. |
| 5. Huy / Khôi review library search, keyboard and VI/EN during measurement; record outcome/issues | Existing browser cases and the 18 December locale check cover search, keyboard, prepared settings and confirmed data. Khôi approved the Pendulum Run-to-Stop lock on 20 December. Source implements armed/released/timing lock. Existing locale test covers Guided; the new criterion includes both modes and switching immediately after Stop before Confirm. In-app Help does not explain the lock exception. | Partial | Huy aligns Help with the approved rule. Huy/Linh record both-mode F34 checks and preserve current readings and confirmed rows. Khôi confirms the product outcome. |
| 6. Link results to 32/103, list unresolved items with owners, and Khôi confirms acceptance readiness | Evidence links and owner actions exist. SCRUM-32 and 94 show Done, but their visible threads lack a new final handover. SCRUM-103 remains In Progress, and the consolidated report is a draft. No final readiness decision from Khôi is recorded. | Partial | Linh links the final case record and reports and reconciles 103 → 32. Khôi records readiness under SCRUM-99 after reviewing remaining items. |

The criterion-1 verdict establishes integration and deployment. The other findings concern specific acceptance evidence and recorded decisions. No new numerical or solver failure was established by this review.

## Verified current CI evidence

All runs below belong to **6295c7b**, with application code identical to **10a89ee**. These are existing CI executions, inspected during this review.

| Workflow | Result | Evidence |
| --- | --- | --- |
| Scientific & Integration Tests | 20 files, 461 tests passed | [Run 51369832051](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832051) |
| Playwright E2E Tests | 41 passed, 1 skipped, 5.1 minutes | [Run 51369832049](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832049) |
| Deploy to Cloudflare | Active Worker version 4880b69f-a624-44a3-81fe-97dc4e1d53af identified 6295c7b with Gemini Helium. Anonymous access to the app, health and AI endpoints requires Access sign-in. | [Run 51369832232](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832232) |
| Lint and Code Formatting | Success | [Run 51369832047](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832047) |
| Bundle Size & Production Build | Success | [Run 51369832122](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832122) |
| Docker Build, Push & Container Smoke Test | Success | [Run 51369832144](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832144) |
| Cloudflare Worker Config Check | Success | [Run 51369832331](https://github.com/khoixdd/CS300-PhysiX/actions/runs/51369832331) |

CI uses Ubuntu and Node 22. Playwright defaults to Chrome in [configuration](../../physix-platform/playwright.config.ts). The historical Edge measurement is separate. The normal browser suite does not exercise the five AI-stack cases: [ai-assistant-live.spec.ts](../../physix-platform/tests/e2e/ai-assistant-live.spec.ts) is run by the separate stub-backed command. Neither the normal suite nor the stub replaces a real-provider acceptance check.

[Selected CI log lines and baseline comparison](evidence/SCRUM-104-review-2026-12-23/summary.json) preserve the facts used in this review without copying credentials or complete deployment logs.

## Source and historical evidence

- [18 December verification](evidence/SCRUM-104-2026-12-18/README.md), [system export](evidence/SCRUM-104-2026-12-18/system-repeat.json), [unit log](evidence/SCRUM-104-2026-12-18/unit-clean.txt) and [locale check](evidence/SCRUM-104-2026-12-18/locale-live.json).
- [19 December local Gemini walkthrough](evidence/SCRUM-104-2026-12-19/README.md), including actual JSON and screenshots for both Guided labs.
- [Pendulum lock source](../../physix-platform/src/experiments/simple-pendulum/pendulumControls.ts), [workspace selector](../../physix-platform/src/features/pendulum-workspace/PendulumWorkspace.tsx) and [locale regression](../../physix-platform/tests/e2e/locale.spec.ts).
- [In-app Help copy](../../physix-platform/src/features/guide/topics.ts) currently says switching language preserves recorded trials, but does not explain the Run-to-Stop exception. The external [Student guide](../guides/Student.md) already explains it.
- [Unit runner](../../physix-platform/scripts/test-agents/run.mjs) excludes system-http.test.js. This corrects the historical local-only status of that runner change; it does not create new coverage figures.
- [Scientific report](SCRUM-97_Final_Scientific_Validation_Report.md), particularly OBS-97-01 and its pending scientific review.
- [Approved scope and NFR-U7 exception](<../../Project Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md>), [system report](<../../Project Assignments/PA5/PhysiX_System_Test_Report.md>) and [automated report](<../../Project Assignments/PA5/PhysiX_Automated_Testing_Report.md>).

## Proposed acceptance decision for Khôi

The integration is ready to enter acceptance testing. Keep SCRUM-104 In Review until the owners supply the evidence identified above. Do not record final release acceptance under SCRUM-99 solely from green CI or Jira Done statuses. If the team proposes accepting a remaining limitation, Khôi should name that limitation and its impact in the decision record. No such waiver is inferred here.

| Revision | Change |
| --- | --- |
| 1.0, 23 December 2026 | Initial criteria-by-criteria review against live Jira, current source and existing CI. No code change or final approval. |
