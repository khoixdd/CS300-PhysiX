# PA5 document set (Build 3 / MVP 1.0)

PA5 closes Sprint 5 (30 November–13 December 2026) with the stable MVP, its final test evidence, and the user and teacher documentation. The PA0–PA4 directories keep earlier coursework unchanged.

> **[NEEDS-VERIFICATION] The official PA5 assignment brief is not in the repository.** This register follows the PA5 deliverables in [SDP v2.5](<../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx>) and the Sprint 5 Jira tasks. Add `PA5.pdf` here when it is published, and check this list against it.

## Deliverables

| Deliverable | Owner (Jira) | Current file | State in the repository |
| --- | --- | --- | --- |
| Software Architecture Document v2.7 | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [04_Rup_Sad/PhysiX_SAD_v2.7.md](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Revised from SAD v2.6. Sections 5 (deployment) and 6 (implementation) are rewritten for mvp-1.0, and the status baseline, container rows, storage keys, references and the 03/Dec/2026 decisions are recorded. This Markdown file is the repository copy; the formatted Word submission is kept on the team’s Google Drive |
| MVP release and deployment | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [Release mvp-1.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.0) · [release notes](../../docs/release/mvp-1.0-release-notes.md) · [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md) · [evidence](../../docs/test/evidence/SCRUM-34/README.md) | Live at <https://physix.physix.workers.dev>. Smoke test: 21 passed. E2E against the live site: 12 passed, 1 skipped. Live AI waits for the OpenAI key and SCRUM-94 |
| Performance and accessibility report | Phúc ([SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33)) | [docs/test/SCRUM-33_Performance_Accessibility_Report.md](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md) | Complete. Measurement on the reference computer and Firefox/Safari checks are still open |
| Ohm's Law workflow and data-integrity validation | Phúc ([SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96)) | [docs/test/SCRUM-96_Ohms_Law_Validation_Report.md](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) | Complete |
| Final system and regression test report | Linh ([SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32)) | — | Not in the repository yet. It should cite the tested commit (mvp-1.0 is `53337f7`) and may reuse the SCRUM-33, SCRUM-34 and SCRUM-96 evidence |
| GPT-4o mini integration and contextual assistant | Linh ([SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94)) | — | Not merged. The backend proxy is deployed. Both labs now have an assistant panel (`AssistantPanel.tsx`), which shows built-in guidance until SCRUM-94 connects it to the proxy |
| User guide, teacher guide and final documentation | Huy ([SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35)) | — | Not in the repository yet |
| Final presentation and live demonstration | Khôi ([SCRUM-36](https://physix.atlassian.net/browse/SCRUM-36)) | — | Not in the repository yet |
| Usability checklist NFR-U1 to NFR-U7, signed by the customer representative (SDP) | Team | — | Not in the repository yet. Never record a signature that was not given |
| Weekly reports (Weeks 9–10) and Sprint 5 execution and tracking (SDP) | Khôi | — | Not in the repository yet |

Vision v2.6, Use-Case Specification v3.0, SDP v2.5, the Master Test Plan and the test cases have no PA5 revision in the repository, so the [PA4 versions](../PA4/README.md) remain current.

## Decisions of 3 December 2026

These close the points raised in the Sprint 5 document review. SAD v2.7 records them; the owners of the Vision, use-case specification and SDP should carry them into their documents.

| # | Decision | Where |
| --- | --- | --- |
| 1 | Restore-after-refresh (Use-Case Specification v3.0 §5 point 6) applies to **every** experiment. The Simple Pendulum now keeps confirmed Guided and Open Lab trials and the conclusion answers in `sessionStorage` (`physix_pendulum_session`), validated as a whole, never storing a provisional reading. Ohm's Law already did | SAD §4.5.2, §1.4.1; `pendulumSession.ts`, `useWorksheetStore.ts` |
| 2 | Assistant questions hold at most **500 characters**, and the live experiment context at most **16 KB** (UTF-8 JSON), as SAD v2.6 specified: browser input, adapter and server | SAD §5.4; `validation.js`, `aiAssistantService.ts` |
| 3 | The minimum hardware profile **is** the Vision v2.6 reference environment (Core i3 8th gen, 8 GB, WebGL 2.0 integrated graphics, 20 Mbps). The unmeasured 6th-gen/4 GB/2 Mbps minimum is withdrawn | SAD §5.5 |
| 4 | Rate limits: **20 requests/min per browser tab** (anonymous `X-PhysiX-Client` id, no personal data) and **120/min per IP**, so a class behind one school IP is not throttled as one user while the total stays bounded | SAD §5.4; `app.js`, `worker.js`, `wrangler.jsonc` |
| 5 | Build tags: keep `v0.2.0` and `mvp-1.0`, and add the SDP aliases `build-1` → `f29ac91` (tip of `Huy/ui-guided-pendulum` at the PA3 deadline, 15 Nov 2026; Build 1 reached `main` only on 22 Nov in `7ea5064`) and `build-2` → `30527c2` (= `v0.2.0`). Both tags were pushed on 03/Dec/2026 (annotated) | [Tags](https://github.com/khoixdd/CS300-PhysiX/tags) |
| 6 | Ohm's Law gets its own assistant panel, beside the bench and keyboard-operable (NFR-U8), advisory only: it never wires, switches, records or unlocks | SAD §1.4.1, §6.2; `OhmsLawAssistant.tsx` |
| 7 | Repository course documents are **Markdown only**. The formatted Word submissions are prepared on the team’s Google Drive and submitted separately | This file |

**Not released yet.** Decisions 1, 2, 4 and 6 changed the software after `mvp-1.0`. After they are merged to `main`, deployed by the workflow and smoke-tested, tag the deployed commit as `mvp-1.1` and update the release notes and the SCRUM-32 test report to cite it.

## Where PA5 documents live

- **Versioned course artifacts that replace a PA4 artifact** (SAD, and later any Vision, Use-Case, SDP or test-plan revision) go in this directory as Markdown, in the same numbered folders as PA1–PA4, with their revision history. The formatted Word copies for grading (revisions in blue) live on the team’s Google Drive.
- **Task-level test reports, release notes and the deployment guide** stay in [`docs/`](../../docs/README.md). The code, the GitHub release and `AGENTS.md` link to them, so moving them would break those links. They are listed above as part of the PA5 set.
- Place the remaining deliverables (test report, guides, weekly reports, presentation) here when they are ready, and update the table.

## Software references

- Release [mvp-1.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.0), commit `53337f7b9aafe04031f3e5b1259b97de3cb1c996`, deployed and tested on 3 December 2026.
- Production: <https://physix.physix.workers.dev> (health: <https://physix.physix.workers.dev/api/health>). Every merge to `main` deploys automatically through `.github/workflows/deploy-cloudflare.yml`.
- Previous release: [v0.2.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/v0.2.0) (Build 2, PA4).
- [Repository documentation index](../../docs/README.md)
