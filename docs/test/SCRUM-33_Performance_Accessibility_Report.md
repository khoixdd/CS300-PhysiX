# SCRUM-33 — 3D performance and accessibility verification

| | |
| --- | --- |
| Jira | [SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33) · Sprint 5 · due 2026-12-09 |
| Reviewer | Trần Đặng Lê Huy |
| Baseline inspected | `1bf1862` (branch `phuc/sprint-5`, 2026-12-02) |
| Requirement source | PhysiX Vision v2.6 (PA4): performance targets, NFR-U8 (assistant panel), Browser and Platform Compatibility (WebGL 2.0) |
| Date | 2026-12-02 |

## Summary

All targets that can be measured outside the reference computer pass on the final build in Chromium 156 and Edge 158 (2× CPU throttling, 20 Mbps). The largest problem was continuous rendering: both labs redrew the 3D scene about 40 times a second while nothing moved, which kept the main thread 97–99% busy. On the baseline, two targets failed: pendulum **Run** feedback (256 ms, target ≤ 200 ms) and the live stopwatch rate (9.3/s, target ≥ 10/s). After the changes, an idle lab issues no WebGL draw calls and keeps the main thread about 3% busy. Every control responds in ≤ 144 ms in the worst sample, and the stopwatch refreshes 14–15 times/s.

The lab assistant now opens beside the bench instead of over it. It can be opened, used and closed by keyboard, and focus returns to its trigger (NFR-U8). Both labs explain a missing WebGL 2.0 instead of showing a blank view. Physics, records and the Guided workflows are unchanged: 119 unit/integration tests and the E2E walkthroughs pass.

These results come from a faster laptop (Core i7-10610U) with 2× CPU throttling to approximate the reference computer. They are **not** measurements on the reference computer (Core i3 8th gen, 8 GB RAM, integrated graphics), which remains to be done (see follow-ups).

## What was changed

| ID | Finding on the baseline | Change |
| --- | --- | --- |
| P-33-1 | Both labs rendered continuously (R3F `frameloop="always"`) even when nothing moved: an idle lab issued about 10–12 thousand WebGL draw calls per second and kept the main thread about 97–99% busy, which slowed every control response. | Ohm's Law renders on demand (`frameloop="demand"`). The pendulum renders continuously only while the bob swings and on demand otherwise. The scene requests a frame when the simulation snapshot or labels change. The meter needles and the knife-switch blade keep requesting frames until they settle, and the PSU display requests one after it is redrawn. Camera moves already request frames through `OrbitControls`. |
| P-33-2 | Every snapshot update re-rendered the whole React tree of the laboratory room and static apparatus (no React Compiler in this project). | `LaboratoryRoom`, `RetortStand`, `Protractor`, `MetreRule` and `BenchContactShadows` are wrapped in `React.memo`. |
| P-33-3 | Revisiting a lab repainted every procedural canvas texture (wood, floor, whiteboard, poster, clock, meter dials, PSU panel, resistor boards, ruler, protractor). | `labTextures.ts` draws each static texture once per page and returns clones that share the drawn canvas. Disposing a clone releases only its GPU copy. The live PSU display is never cached. |
| P-33-5 | In Ohm's Law the bench contact shadows were re-captured on every switch toggle (`switchClosed` was part of `captureKey`). Each toggle repeated the 1024 px shadow pass, even though the capture ran before the blade had moved. | The switch state is removed from `captureKey`. Wiring and conductor changes still re-capture. |
| P-33-6 | The first time the PSU output turned on, a 300–700 ms input delay occurred. A CPU profile showed about 210 ms in synchronous shader linking (`getProgramInfoLog`): the output LED switched `toneMapped` off, which needs a new MeshStandardMaterial program. | The LED stays tone-mapped and is lit by emissive intensity alone (2.2 → 4). Profiling the toggle again shows no new program. |
| P-33-4 | During a swing the live readings refreshed when 1/12 s had passed but discarded the remainder, so at about 24 rendered frames/s the stopwatch updated about 9 times/s (below the ≥ 10/s target). | Refresh interval 1/15 s with the remainder carried over (`UI_REFRESH_S` in `PendulumWorkspace.tsx`). |
| A-33-1 | The lab assistant was a modal drawer over a blurred full-screen scrim. It covered the apparatus and the trial-conditions panel, did not move focus into itself, had no Escape key, and did not return focus to its trigger (Vision NFR-U8). | The panel is non-modal (`aria-modal="false"`) and opens beside the bench. The workspace reserves its width (`.assistant-open`, `--assistant-width`), so the header actions, progress bar, 3D view, guidance panel and action bar stay fully visible on desktop and tablet. Focus moves into the panel on open; Escape or the close button closes it, and focus returns to the "Lab assistant" trigger. The trigger exposes `aria-expanded` and toggles the panel. While the panel is open the header compacts (truncated title, icon-only secondary buttons), so at 1024 px the trigger, which focus returns to, does not slide under the panel. Below 760 px the panel still covers the lab until closed (there is no room for two columns; desktop/laptop is the initial target). |
| A-33-2 | Composite inputs (library search, precision value fields) removed the inner outline without a replacement, and `select`, `textarea` and `summary` had no explicit focus style. | A 2 px focus ring is shown on the whole field while its input has keyboard focus, and on `select`, `textarea` and `summary`. |
| R-33-1 | Without WebGL 2.0, or when the renderer failed or the GPU context was lost, the 3D view was blank or threw. | `GuardedCanvas` replaces the R3F `Canvas` in both labs. It probes WebGL 2.0 once and shows a localized `role="alert"` message that names WebGL 2.0, explains how to recover (hardware acceleration, graphics driver, Chrome/Edge 120+, Firefox 128+, Safari 17+), and states that the step instructions and controls still work. An error boundary covers renderer failures, and a lost context offers a reload. |
| M-33-1 | Performance targets had no repeatable measurement. | `scripts/perf/measure-performance.mjs` (`npm run perf`, after `npm run build`). `SceneReadyMark` adds a User Timing mark `physix:scene-ready:<lab>` after the first rendered 3D frame. |

## Measurement method

`npm run perf` serves the production bundle with `vite preview` and drives it with Playwright. CDP applies CPU throttling and 20 Mbps network emulation, and the browser uses the real GPU (`--enable-gpu --use-angle=d3d11 --ignore-gpu-blocklist`); without those flags headless Chromium falls back to software WebGL. Each metric is measured 10 times unless noted, and the report gives the median and the 90th percentile.

- **Load:** navigation until the `physix:scene-ready` mark. A first load uses a fresh browser context with an empty cache. A repeat load returns to the library and reopens the lab in the same session.
- **Control feedback:** the Event Timing API measures input until the next paint (duration threshold 16 ms).
- **Live update rate:** a MutationObserver on the stopwatch reading and `requestAnimationFrame` counts over 3 s of a running trial.
- **Trial comparison:** click until the dialog, table and plot are painted.
- **Open Lab feedback:** invalid input until the message is painted.
- **Idle:** WebGL draw calls per second, frames per second and main-thread busy time (`Performance.getMetrics` TaskDuration) over 3 s without input.

| | |
| --- | --- |
| Computer | Intel Core i7-10610U (4 cores / 8 threads), 16 GB RAM, Intel UHD Graphics (ANGLE Direct3D 11), Windows 11 Pro 10.0.26200 |
| Emulation | CDP CPU throttling 2×, network 20 Mbps down / 5 Mbps up, 20 ms latency |
| Browsers | Playwright Chromium 156.0.8078.4 (10 runs); Microsoft Edge 158.0.4370.45 (3 runs) |
| Viewport | 1440 × 900 |
| Node | 22.15.0; production bundle from `npm run build` served by `vite preview` |

## Results — before and after

Chromium, 10 runs per metric. *Before* is commit `1bf1862` plus only the `SceneReadyMark` instrumentation; *after* is the final working tree. ✗ marks a baseline value that missed its target. The raw data is in [evidence/SCRUM-33](evidence/SCRUM-33/).

| `Metric` | Target | Before median (p90) | After median (p90) | Result |
| `---` | --- | --- | --- | --- |
| `library-search` input → results painted | ≤ 1000 ms | 30.3 ms (67.4 ms) | 31.4 ms (41.5 ms) | Pass |
| `library-filter` click → results painted | ≤ 1000 ms | 32 ms (48 ms) | 16 ms (24 ms) | Pass |
| `lab-load-first:pendulum` navigation → first 3D frame, empty cache | ≤ 20000 ms | 4779.1 ms (6170.8 ms) | 4140.4 ms (4675.7 ms) | Pass |
| `lab-load-repeat:pendulum` reopen in the same session | ≤ 5000 ms | 3078.3 ms (4079 ms) | 2209.9 ms (2510.9 ms) | Pass |
| `lab-load-first:ohms-law` navigation → first 3D frame, empty cache | ≤ 20000 ms | 5822.5 ms (6367.1 ms) | 4407.8 ms (4687.9 ms) | Pass |
| `lab-load-repeat:ohms-law` reopen in the same session | ≤ 5000 ms | 3643.5 ms (4271 ms) | 2321.9 ms (2392.3 ms) | Pass |
| `idle:pendulum` (idle, no input) | — | 12059 draw calls/s, 43 frames/s, main thread 99% busy | 0 draw calls/s, 60 frames/s, main thread 3% busy | info |
| `control-feedback:pendulum-typed-value` | ≤ 200 ms | 116 ms (120 ms) | 44 ms (56 ms) | Pass |
| `control-feedback:pendulum-toggle` | ≤ 200 ms | 128 ms (160 ms) | 52 ms (56 ms) | Pass |
| `control-feedback:pendulum-run` (single sample) | ≤ 200 ms | 256 ms (256 ms) ✗ | 120 ms (120 ms) | Pass |
| `control-feedback:pendulum-drag-keys` | ≤ 200 ms | 112 ms (128 ms) | 44 ms (48 ms) | Pass |
| `live-update-rate:pendulum-stopwatch` DOM updates during a running trial | ≥ 10 /s | 9.3 /s (9.3 /s) ✗ | 14.3 /s (14.3 /s) | Pass |
| `live-update-rate:pendulum-3d-frames` animation frames during a running trial | ≥ 10 /s | 23.7 /s (23.7 /s) | 34 /s (34 /s) | Pass |
| `trial-comparison:pendulum` View all recorded data → table and plot painted | ≤ 1000 ms | 143.8 ms (205.6 ms) | 59 ms (77.1 ms) | Pass |
| `open-lab-feedback:pendulum-out-of-range` invalid length → message painted | ≤ 500 ms | 103.8 ms (124.4 ms) | 37.8 ms (48.2 ms) | Pass |
| `idle:ohms-law` (idle, no input) | — | 9833 draw calls/s, 41 frames/s, main thread 97% busy | 0 draw calls/s, 60 frames/s, main thread 3% busy | info |
| `control-feedback:ohm-voltage-preset` | ≤ 200 ms | 180 ms (208 ms) | 72 ms (80 ms) | Pass |
| `control-feedback:ohm-switch` | ≤ 200 ms | 172 ms (192 ms) | 108 ms (128 ms) | Pass |
| `open-lab-feedback:ohm-incomplete-circuit` close K on an unwired bench → message painted | ≤ 500 ms | 113.4 ms (116.9 ms) | 37.6 ms (40.2 ms) | Pass |
| `trial-comparison:ohm-series-tab` | ≤ 1000 ms | 112 ms (136 ms) | 40 ms (80 ms) | Pass |
| `trial-comparison:ohm-results-page` Results → I–U graph and tables painted | ≤ 1000 ms | 71.7 ms (819.6 ms) | 37.3 ms (52.1 ms) | Pass |

Worst single samples after the change, all within target:

- library search 442 ms (first keystroke after load; the other nine samples are ≤ 42 ms);
- pendulum first load 5.5 s;
- pendulum repeat load 2.7 s;
- control feedback 144 ms (Ohm switch);
- trial comparison 231 ms (first opening of the Ohm results page).

**Load times measured in isolation.** During the baseline run above, type-checking and linting were running at the same time, which inflated its load times. Both builds were therefore also measured with `--only lab-load` and nothing else running:

| Metric (median of 10, p90) | Before | After | Change |
| --- | --- | --- | --- |
| `lab-load-first:pendulum` | 3604 ms (4262) | 3568 ms (4330) | unchanged |
| `lab-load-repeat:pendulum` | 2281 ms (2934) | 1988 ms (2531) | −13% |
| `lab-load-first:ohms-law` | 3592 ms (3689) | 3606 ms (3897) | unchanged |
| `lab-load-repeat:ohms-law` | 2210 ms (2433) | 1939 ms (2026) | −12% |

First loads are dominated by downloading and parsing the 3D bundle and compiling shaders, which these changes do not touch. Repeat loads are faster because the static textures are no longer redrawn. (The isolated "after" build predates P-33-5 and P-33-6, which do not affect loading.)

## Accessibility checklist

| Check | Pendulum | Ohm's Law | Evidence |
| --- | --- | --- | --- |
| Every control is reachable with Tab in a logical order | Pass | Pass | E2E "Tab reaches the essential controls and each has a name" |
| Every focusable control has an accessible name | Pass | Pass | Same E2E: no unnamed control found during the Tab walk |
| Visible focus indicator | Pass | Pass | `index.css` `:focus-visible` rule, now also on composite fields, `select`, `textarea` and `summary` |
| 3D-only actions have a keyboard alternative | Pass: bob release angle is a `role="slider"` (arrow keys, Enter releases); the stopwatch is on T; length and mass have text fields and sliders | Partial: Guided wiring uses **Auto-wire**, and the switch, voltage presets, voltage slider and conductor have buttons. Wiring individual terminals in Open Lab is pointer-only (follow-up). | Code review; perf script "drag keys" metric |
| Assistant opens beside the bench, without covering essential elements (NFR-U8) | Pass (≥ 761 px wide) | n/a: no assistant in this lab (follow-up) | E2E geometry check at 1600 × 1000 and 1024 × 768: header actions, progress, 3D view, guidance panel and action bar end left of the panel, with no horizontal scroll |
| Assistant can be opened, used and closed by keyboard; focus returns to the trigger (NFR-U8) | Pass | n/a | E2E "Lab assistant is keyboard-operable…" |
| Status and errors are announced | Pass (`role="alert"` / `role="status"`) | Pass | Existing workspaces; the WebGL message is `role="alert"` |
| Missing WebGL 2.0 is explained, not blank | Pass | Pass | E2E "explains a missing WebGL 2.0 instead of a blank view" (×2) |
| Language of the message follows the VI/EN selector | Pass | Pass | `WebGLUnavailable` uses `useLocale` |

## Browser and rendering compatibility

| Browser / renderer | Performance targets | Accessibility & WebGL E2E | Notes |
| --- | --- | --- | --- |
| Chromium 156 (Playwright), Intel UHD via ANGLE D3D11 | All pass, 10 runs ([data](evidence/SCRUM-33/perf-after-chromium.json)) | 5/5 pass; full suite 12 pass, 1 skipped placeholder | Reference run for the tables above |
| Microsoft Edge 158, same GPU | All pass, 3 runs ([data](evidence/SCRUM-33/perf-after-msedge.json)): medians, first load 3.7 s / 4.0 s, repeat 1.8 s / 2.2 s, controls ≤ 112 ms, stopwatch 15/s | 5/5 pass | Idle draw calls 0/s in both labs |
| Browser without WebGL 2.0 (simulated: `getContext('webgl2')` returns null) | n/a | Pass in Chromium and Edge | Both labs show the named-capability message, the workspace controls stay usable, and no page errors occur |
| Firefox 128+, Safari 17+ | **Not verified** | **Not verified** | The Playwright Firefox/WebKit builds are not installed on the test machine. These browsers still need a manual check on real installations. |
| Renderer failure / context loss | Error boundary and `webglcontextlost` handler implemented | Not automated | A real GPU reset was not induced. The lost-context path was checked by code review only. |

Rendering stability: with demand rendering, a frame is drawn only for a state change, a label toggle, camera movement, or while an animation is settling. During a swing the pendulum renders continuously (34–50 frames/s in Chromium, 41–47 in Edge). In screenshots after **Auto-wire → close K → 6 V**, the LED is lit, the blade is closed, and the needles rest at 5.97 V and 298 mA, matching the readings panel.

## Regression tests

Run on 2026-12-02 on Windows 11 with Node 22.15.0, against the final working tree.

| Command (in `physix-platform/`) | Result |
| --- | --- |
| `npx tsc -b` | Pass |
| `npm run lint` | Pass |
| `npm test` | 8 files, 119 tests pass |
| `npx playwright test` (bundled Chromium; Chrome is not installed, so a local config cleared `channel`) | 12 pass, 1 skipped (`mvpDemoWalkthrough` is an intentional `test.skip` placeholder). This includes the Guided pendulum six-trial flow, the bob drag and Retry flow, the Guided Ohm's Law flow with reloads, locale switching, and the catalog. |
| `npx playwright test accessibility-rendering` (Edge 158) | 5 pass |
| `npx playwright test accessibility-rendering pendulum-guided` after the final header-compaction CSS and the 1024 px geometry check | 8 pass (Chromium) |
| `npm run perf` (Chromium, 10 runs; Edge, 3 runs) | All targets pass (tables above) |

The physics solvers, records and Guided state machines were not modified. The pendulum stepping still runs in the workspace clock at the fixed 1 ms timestep; only the UI refresh interval of the live readings changed.

## Not met, not verified and follow-ups

- **Reference computer (open):** The Vision targets apply to a Core i3 8th-gen laptop with 8 GB RAM and integrated graphics on 20 Mbps. These measurements come from a Core i7-10610U with 2× CPU throttling, which approximates but does not replace that machine. Run `npm run build && npm run perf` there (Chrome or Edge, `--cpu 1`) and add the results to this report.
- **Firefox and Safari (open):** Manual check of both labs, the assistant panel and the WebGL message.
- **Ohm's Law has no lab assistant:** Level 2 AI is required for both final demos, but only the pendulum workspace has the panel, so NFR-U8 could be verified only there. Adding the panel is a feature task, not part of SCRUM-33. *Update 03/Dec/2026: resolved after this report. Both labs now use the shared `AssistantPanel`, and `accessibility-rendering.spec.ts` checks the Ohm's Law panel for keyboard use and placement beside the bench at 1600 and 1024 px.*
- **Open Lab custom wiring is pointer-only:** Individual terminals are picked in the 3D view. Guided wiring has the keyboard alternative **Auto-wire**, but free wiring in Open Lab does not.
- **Phones (< 760 px):** The assistant panel covers the lab until it is closed, because there is no room for a second column. Desktop/laptop is the initial target.
- **Large 3D chunk:** The lazily loaded 3D chunk (three.js, R3F, drei) is about 1 MB minified and is the main part of first-load time. Splitting drei helpers or compressing assets could reduce it further; first loads already meet the ≤ 20 s target.
- **Not automated:** GPU context loss and renderer failure paths; screen-reader announcement wording (only roles were checked).
- **Update 07/Dec/2026 (laboratory UX update, commit d479490):** the layout measured in this report has since changed.
  - Both labs use a shared workspace shell: the instruction panel (`.guidance-panel`) and the control panel are docked columns that can be collapsed, and the action bar is docked under the 3D view instead of floating over it.
  - The pendulum camera can now be orbited during the measuring interval as well (orbiting pauses only while the bob is held).
  - The NFR-U8 geometry checks, keyboard reachability and WebGL 2.0 fallback specs in `accessibility-rendering.spec.ts` were re-run on a production build of that commit in Edge 158 and pass (with the full Playwright suite: 13 passed, 1 placeholder skipped).
  - An axe scan of the new layout found two serious issues, both fixed before the commit: a low-contrast "Expected result" heading (now 5.4:1), and a scrollable panel that keyboard users could not reach (panel bodies are now focusable regions).
  - The frame-time and load figures above were measured on the earlier layout and were **not** re-measured.
