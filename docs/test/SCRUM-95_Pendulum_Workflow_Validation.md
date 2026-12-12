# SCRUM-95 Pendulum workflow validation

Validated on 12 December 2026 using the local SCRUM-95 changes based on `a293860`. The environment was Windows, Node 24.11.1, Playwright 1.64.1, and Microsoft Edge 158.0.4370.61 in headless mode. Playwright used a local preview of the production bundle. The Open Lab case used a 1024 × 768 viewport. The existing cases used the configured 1600 × 1000 viewport, and the drag case also checked page width at 1366 × 900.

| Check | Result |
| --- | --- |
| Frontend build and lint | Passed |
| Vitest | 417 passed across 19 files |
| Edge Playwright, `pendulum-guided.spec.ts` | 5 passed |
| Vietnamese guidance and layout | At 1536 × 744, the cue aligned with the length input, switched to mass when needed and then moved to the action controls. The 3D viewport kept its height of approximately 580 CSS pixels during timing. At 1366 × 645 the stop cue, stop button and subsequent period reading remained in view. The compact bar retained restart confirmation and measurement locking. |
| Guided workflow | Six manual trials, conclusion assessment, PDF download and Open Lab unlock passed. Guided uses N = 10. |
| Open Lab | The counting guide opened and closed by keyboard with the instruction panel collapsed. N = 5 and N = 20 were locked during measurement and retained after reload. The results displayed each selected N and a period consistent with T = t / N. Zero, negative, fractional and nonfinite inputs prevented a run without clearing confirmed rows. |
| OBS-97-01 | The direct 3D drag case passed in this run. It projected the resting bob into the viewport, dragged and released it with the pointer, reached Start timer, then confirmed a reading and verified that Retry kept it. The [previous Edge observation](SCRUM-97_Final_Scientific_Validation_Report.md#defects-changes-and-retests) still needs review against the original environment before disposition. |

From `physix-platform/`, run `npm ci`, `npm run build`, `npm run lint`, and `npm test`. Serve the build locally with `npm run preview -- --host 127.0.0.1 --port 5185 --strictPort`. In a separate PowerShell terminal, set `PHYSIX_E2E_CHANNEL` to `msedge` and `PHYSIX_E2E_BASE_URL` to `http://127.0.0.1:5185`, then run `npx playwright test pendulum-guided.spec.ts --reporter=line`.

Bảo's scientific review, an observed learner walkthrough, and the original-environment disposition for OBS-97-01 are pending. Record the build, viewport and browser used for the walkthrough and whether the learner can identify count 0, skip the opposite-direction crossing and stop at N without prompting.
