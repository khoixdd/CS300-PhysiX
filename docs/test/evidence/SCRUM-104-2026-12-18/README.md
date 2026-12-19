# SCRUM-104 release candidate verification · 18 December 2026

[SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104) · [3d77aef2b6bc948dd4c2e0a26d00d5f925fc3a57](https://github.com/khoixdd/CS300-PhysiX/commit/3d77aef2b6bc948dd4c2e0a26d00d5f925fc3a57) · [Deployment](https://physix.physix.workers.dev)

The deployed health response identified the merged SCRUM-95, SCRUM-94 and SCRUM-101 build. [Deployment CI](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50106448668) and [Playwright CI](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50106449099) passed. Local checks ran on Windows x64 with Node 22.15.0, Edge 159.0.4402.55 and Playwright 1.64.1. Commands below run in `physix-platform` except where indicated.

| Check | Outcome |
| --- | --- |
| [npm run build](build.txt) and [npm run lint](lint.txt) | Both exited 0. Vite flagged large chunks. |
| [npm run smoke:deploy](smoke.txt) | 20 passed, 2 skipped. Both Guided labs opened. Same-origin CORS was inapplicable and the command did not require provider mode. |
| [npm run test:unit](unit-clean.txt) | [441/441 cases](unit-test-report.txt), 92.06% statements (2,146/2,331), above 80%. |
| [npm test in physix-server](backend.txt) | 45/45 including HTTP regression. Some backend cases overlap the unit suite. |

The original unit glob included the HTTP system suite and yielded 92.15%. The reported rerun uses this [local runner change](unit-scope.patch) to exclude that suite and sets `VITEST_MAX_WORKERS=1`. Production code was unchanged. The generated report records the dirty tree.

## Edge system checks

`PHYSIX_E2E_CHANNEL=msedge npm run coverage:system` builds a source-mapped client and includes a separate provider-stub run. [First log](system-first.txt) and [summary](system-first.json) show 40 passed, one placeholder skipped and one Ohm assistant focus timeout, plus five passing stub cases. The first 84.82% figure is diagnostic only. Other jobs ran concurrently during part of this run.

The [full repeat](system-repeat.txt) passed 41 browser cases and five stub cases with one placeholder skipped. The [system summary](system-repeat.json) records exit 0 and **84.82% statements (1,643/1,937)**, above 80%. The Ohm keyboard case passed unchanged. Phúc should monitor that timeout under load.

The [OBS-97-01](../../SCRUM-97_Final_Scientific_Validation_Report.md) direct drag passed at the default 1600 × 1000 viewport. The bob released and Retry preserved the confirmed reading. This is a retest on the RC in the current environment. The six-trial walkthrough also passed. The assistant cases exercised experiment and step context, confirmation, validation, provider timeout and recovery. The [live smoke run](smoke.txt) verified fallback with the API blocked.

## Follow-up on the deployed Worker

The [live AI smoke test](ai-live-before-key.json) exited 1. All six requests returned HTTP 200 with built-in answers. None met the provider requirement. Wrangler listed zero secrets for the Worker. The repository config sets the provider URL and model. Phúc needs to provision `PHYSIX_AI_API_KEY` as a Worker secret before Linh can review real answers.

The [Edge timing check](locale-live.json) switched VI → EN → VI during setup, started a Guided pendulum trial at 0.50 m and checked the language selector while the stopwatch advanced. It was disabled with the measurement lock explanation. After stopping and confirming the trial, switching to English showed one confirmed record. This check only exercised the interface. The short timing sample is unsuitable for scientific validation. Huy and Khôi should decide whether this lock satisfies SCRUM-98.

## Release decisions still needed

- Phúc and Linh ([SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94)) need to verify provider configuration. Health returned `ai=built-in`. Follow the [live checks](../../SCRUM-94_AI_Integration_Report.md) and review real answers in both labs before accepting provider behavior.
- Bảo and Linh should reconcile the drag result with the original environment and record scientific approval for manual counting and both experiments’ measurements. Huy and Khôi should confirm the library, keyboard and mid-measurement VI/EN checks. Automated evidence covers search, keyboard navigation, prepared parameters and confirmed snapshots. Jira marks SCRUM-97 and SCRUM-98 Done. Those statuses alone do not establish RC sign-off.
- Linh should review the coverage exclusions and incorporate these results into [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) ([system report](<../../../../Project Assignments/PA5/PhysiX_System_Test_Report.md>)) and [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) ([automated report](<../../../../Project Assignments/PA5/PhysiX_Automated_Testing_Report.md>)). Khôi owns acceptance readiness under SCRUM-99.
