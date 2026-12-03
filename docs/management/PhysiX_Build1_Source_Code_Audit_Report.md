# PhysiX — Build 1 Source Code Audit & Feature Recovery Report

**Project:** PhysiX — Interactive 3D Virtual Physics Laboratory  
**Document ID:** `AUDIT-B1-S4-20261122`  
**Jira Ticket:** [SCRUM-87: [S4] Audit PA3 Source Code and Recover Unfinished Build 1 Features](https://physix.atlassian.net/browse/SCRUM-87)  
**Audit Date:** 2026-11-22  
**Auditor / Assignee:** Trần Thiên Phúc (`ttphuc2438`)  
**Project Manager / Reporter:** Đặng Trần Tuấn Khôi  
**Status:** Historical Build 1 audit, superseded by `INTEG-B2-S4-20261122` (Build 2, 59/59 tests). For the current Build 3 / mvp-1.0 state, see the [PA5 register](<../../Project Assignments/PA5/README.md>).

---

## 1. Executive Summary

This audit assesses the state of the PhysiX source code following the conclusion of Sprint 3 (Build 1) and establishes the verified engineering baseline required for Sprint 4 (Build 2).

### Key Findings:

1. **Critical Branch Isolation Discovered & Resolved:** Key frontend implementations completed during Sprint 3 (`origin/Huy/ui-guided-pendulum`: Bilingual UI, full 17-experiment curriculum catalog, 3D laboratory scene, results worksheet, and PDF export service) were previously isolated on a remote feature branch and had not been integrated into `main`. The `main` branch previously contained only a skeleton single-component entry point.
2. **Build 1 Feature Recovery Completed:** `origin/Huy/ui-guided-pendulum` has been merged into `main` with **zero merge conflicts**.
3. **Quality Gate Status:**
   - **TypeScript Compilation & Vite Build:** `tsc -b && vite build` passed (`✓ built in 2.63s`, 0 errors).
   - **Static Analysis (Linting):** `eslint .` passed with **0 errors and 0 warnings**.
   - **Scientific & Physics Unit Tests:** **36/36 tests passed** (26 ODE solver tests + 10 Guided workflow tests, 0 failures).
   - **Runtime Dev Server:** Running on `http://localhost:5173/` (`HTTP 200 OK` verified).

---

## 2. Tested Environment & Git Metadata

| Parameter                          | Recorded Value                                     |
| :--------------------------------- | :------------------------------------------------- |
| **Tested Branch**                  | `main`                                             |
| **Initial Commit SHA (Pre-audit)** | `9a5941314f3da6ef0b4ae508120ecd322b88a09a`         |
| **Recovered Merge Commit SHA**     | `7ea506488d5e1ee76c28f09fa9be8a6cb57f4955`         |
| **Final Verification Commit SHA**  | `e1e0c27993a4ddff4be13917d5c7f8fbcfbb3886`         |
| **Node.js Runtime**                | `v22.15.0`                                         |
| **Package Manager**                | `npm 10.9.2` (using committed `package-lock.json`) |
| **Target Viewport / Browser**      | Google Chrome Desktop / Node.js headless JSDOM     |

---

## 3. Feature Implementation Status Matrix (Build 1)

Each core capability required for the approved Build 1 scope is classified into one of four verified states:

- **Implemented:** Code is authored, structured, and committed in the repository.
- **Runnable:** Feature can be executed interactively in the browser without runtime crashes.
- **Tested:** Behavior is covered by automated unit, scientific, or end-to-end test suites.
- **Incomplete:** Feature is partially drafted, stubbed, or missing critical integrations.

| #   | Feature / Component                               | Classification                                | Technical Evidence & Source Location                                                                                                                                 | Outstanding Defect / Scope Note                                                                                                                                                                           |
| :-- | :------------------------------------------------ | :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Experiment Library (17 GDPT 2018 Experiments)** | **Implemented, Runnable, Tested**             | `src/features/catalog/ExperimentGrid.tsx`<br>`src/features/catalog/ExperimentArtwork.tsx`<br>`tests/e2e/catalog.spec.ts`                                             | Displays full inventory, thematic chapter filter, bilingual metadata (VI/EN).                                                                                                                             |
| 2   | **Pre-Laboratory Experiment Introduction**        | **Implemented, Runnable**                     | `src/features/catalog/ExperimentIntroduction.tsx`                                                                                                                    | Apparatus specifications, learning objectives, and theory overview.                                                                                                                                       |
| 3   | **Simple Pendulum Physics Solver**                | **Implemented, Runnable, Tested**             | `src/experiments/simple-pendulum/pendulumSolver.ts`<br>`src/experiments/simple-pendulum/pendulumModel.ts`<br>`tests/scientific/pendulumOde.test.ts`                    | RK4 integration (fixed $dt = 1\,\text{ms}$, 1000 Hz). Conserves energy to $<10^{-8}$. Error $<0.01\%$ against elliptic oracle and $<1\%$ for $1^\circ\le\theta_0\le 10^\circ$. **26/26 tests passed**. |
| 4   | **Simple Pendulum 3D Laboratory Scene**           | **Implemented, Runnable**                     | `src/rendering/scenes/GuidedLabScene.tsx`<br>`src/rendering/scenes/LaboratoryRoom.tsx`<br>`src/rendering/scenes/LabEnvironment.tsx`                                  | Realistic workbench, stand, bob drag control and measurement labels. Timing is the manual stopwatch in the workspace HUD (no photogate, per UC03.1.2).                                                     |
| 5   | **Guided Pendulum UI & Procedural Flow**          | **Implemented, Runnable, Tested**             | `src/features/pendulum-workspace/PendulumWorkspace.tsx`<br>`src/experiments/simple-pendulum/pendulumGuidedSteps.ts`<br>`tests/scientific/pendulumGuidedFlow.test.ts` | 6-trial procedural sequence ($l=0.50/1.00\,\text{m}, m=50/200\,\text{g}, \theta_0=10^\circ/5^\circ$). Step gating enforced. **10/10 tests passed**.                                                       |
| 6   | **Trial Recording, Tables & Scientific Analysis** | **Implemented, Runnable, Tested**             | `src/features/worksheet/PendulumResults.tsx`<br>`src/features/worksheet/TrialDataTable.tsx`<br>`src/utils/plotPoints.ts`                                             | Data preservation across resets, period averaging, $T^2$ vs $l$ ratio comparison, experimental $g\approx 9.8\,\text{m/s}^2$ calculation.                                                                  |
| 7   | **Worksheet Export & PDF Generation**             | **Implemented, Runnable**                     | `src/features/worksheet/SessionSummaryExport.tsx`<br>`src/services/pdfReportService.ts`                                                                              | Client-side MOET-compliant PDF worksheet generation and raw CSV export.                                                                                                                                   |
| 8   | **Bilingual Localization (VI / EN)**              | **Implemented, Runnable, Tested**             | `src/content/vi.ts`<br>`src/content/labContent.ts`<br>`src/store/useLocaleStore.ts`<br>`tests/e2e/locale.spec.ts`                                                    | Instant toggle without session loss; verified terminology against SGK Kết nối tri thức.                                                                                                                   |
| 9   | **Shared State Architecture & Contracts**         | **Implemented, Runnable**                     | `src/simulation-core/contracts/`<br>`src/store/useSimulationStore.ts`<br>`src/store/useWorksheetStore.ts`                                                            | Authoritative simulation vector $\mathbf{y}(t)=[\theta(t), \omega(t)]$ cleanly isolated from rendering.                                                                                                   |
| 10  | **Ohm's Law Solver**                              | **Implemented, Incomplete (Testing Pending)** | `src/experiments/ohms-law/OhmsLawExperiment.ts`<br>`tests/scientific/ohmsLawSolver.test.ts`                                                                          | Analytical DC circuit solver written; reference unit test suite is marked `todo` for Sprint 4.                                                                                                            |
| 11  | **Ohm's Law 3D Scene & Wiring**                   | **Incomplete**                                | `src/rendering/controls/PortWireConnector.tsx`                                                                                                                       | 3D breadboard, meters, switch, and terminal wiring logic scheduled for Sprint 4 (`SCRUM-89`).                                                                                                             |
| 12  | **Experiment-Specific Open Lab Mode**             | **Implemented (Build 2 / SCRUM-92)**          | `src/store/useWorksheetStore.ts`<br>`src/features/pendulum-workspace/PendulumWorkspace.tsx`<br>`src/features/ohms-law-workspace/OhmsLawWorkspace.tsx`<br>`tests/integration/openLabAssembly.test.tsx` | Open Lab is a per-experiment mode switch (`/lab/:id/guided` ↔ `/lab/:id/open`), not a separate scene. Unlock follows a passed Guided assessment (Pendulum) or the completed Ohm guided sweep and is kept per experiment in `sessionStorage`; 9 integration tests passed. |
| 13  | **Contextual AI Assistant Service**               | **Incomplete (Client Fallback Active)**       | `src/features/ai-assistant/AiContextualChatSidebar.tsx`<br>`src/services/aiAssistantService.ts`                                                                      | UI drawer and confirmation modal implemented; serverless proxy key integration scheduled for Sprint 4 (`SCRUM-91`).                                                                                       |

---

## 4. Status Verification of PA3 Jira Tickets (SCRUM-18 to SCRUM-23)

| Jira Key     | Summary                                                               | Assignee            | Status on Jira | Audit Verification & Actual Status                                                                                              |
| :----------- | :-------------------------------------------------------------------- | :------------------ | :------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **SCRUM-18** | [PA3] Implement the First Experiment Scene and Apparatus Interactions | Phúc (`ttphuc2438`) | **Done**       | **Verified.** Three.js / R3F pendulum scene and bob drag interaction implemented and working; the photogate was removed in v2.3, so timing uses the manual stopwatch.                 |
| **SCRUM-19** | [PA3] Implement the first experiment physics model                    | Bảo (`nvlbao`)      | **Done**       | **Verified.** RK4 ODE integrator with fixed $1\,\text{ms}$ sub-stepping implemented and scientifically sound.                   |
| **SCRUM-20** | [PA3] Prepare physics reference tests                                 | Bảo (`nvlbao`)      | **Done**       | **Verified.** 26 automated tests passing in `pendulumOde.test.ts`, matching elliptic integral oracle within $\le 0.01\%$.       |
| **SCRUM-21** | [PA3] Implement laboratory controls and measurement display           | Huy (`tdlhuy`)      | **Done**       | **Recovered & Verified.** Guided UI, digital chronometer, and trial tables recovered from `Huy/ui-guided-pendulum` into `main`. |
| **SCRUM-22** | [PA3] Implement required backend interfaces                           | Linh (`vqlinh2433`) | **Done**       | **Verified.** Pure client-side PDF export (`pdfReportService.ts`) and structured local storage data persistence functional.     |
| **SCRUM-23** | [PA3] Test Build 1 workflows and record defects                       | Linh (`vqlinh2433`) | **Done**       | **Verified.** Playwright and Vitest test fixtures configured. Defect logs documented in PA3 QA submission.                      |

---

## 5. Outstanding Blockers & Responsible Owners for Sprint 4 (Build 2)

Based on the recovered codebase, the following tasks must be prioritized to complete PA4 requirements:

| Issue Key    | Work Item                                                 | Responsible Owner     | Target Deliverable & Acceptance Criteria                                                                                                                                                                             |
| :----------- | :-------------------------------------------------------- | :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **SCRUM-89** | [S4] Implement Ohm's Law 3D Circuit and Wiring Validation | **Trần Thiên Phúc**   | Interactive 3D electrical bench: DC power supply ($0\text{–}12\,\text{V}$), resistors ($10/20/50/100\,\Omega$), switch, ammeter in series, voltmeter in parallel, short-circuit detection.                           |
| **SCRUM-92** | [S4] Implement Experiment-Specific Open Lab Mode          | **Trần Thiên Phúc**   | Bounded Open Lab unlocked strictly after passing Guided assessment ($6$ trials for Pendulum; $2$ sets of $5$ points for Ohm). Decoupled free parameters ($1^\circ\text{–}45^\circ$, air damping).                    |
| **SCRUM-88** | [S4] Complete Ohm's Law Solver Reference Tests            | **Nguyễn Văn Lê Bảo** | Implement reference unit tests in `tests/scientific/ohmsLawSolver.test.ts` verifying $I = U / (R + R_A)$, internal resistance impact ($R_A = 0.05\,\Omega, R_V = 10\,\text{M}\Omega$), and linear regression slopes. |
| **SCRUM-90** | [S4] Implement Ohm's Law Guided UI & Measurement Table    | **Trần Đặng Lê Huy**  | Step-by-step guided instructions, dual-conductor testing (Conductor X and Conductor Y), voltage sweep ($5$ points each), $I\text{-}U$ characteristic curve plotting.                                                 |
| **SCRUM-91** | [S4] Deploy Contextual AI Assistant Proxy & Guardrails    | **Võ Quang Linh**     | Stateless serverless proxy holding LLM credentials, rate limiting, and client human confirmation guardrail enforcing advisory-only interaction.                                                                      |
| **SCRUM-30** | [S4] Integrate Build 2 and Resolve Blocking Defects       | **Trần Thiên Phúc**   | End-to-end integration of Pendulum and Ohm's Law into unified router; Playwright automated test regression.                                                                                                          |

---

## 6. Verification Commands & Execution Logs

### 6.1 Clean Build Verification

```powershell
cd physix-platform
npm run build
```

**Output:**

```text
> physix-platform@0.0.0 build
> tsc -b && vite build

vite v8.3.5 building client environment for production...
transforming...
✓ 2528 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                 0.46 kB │ gzip:   0.30 kB
dist/assets/PendulumWorkspace-BVk_xrx4.css     17.92 kB │ gzip:   4.41 kB
dist/assets/index-CKZ-vm6J.css                 33.61 kB │ gzip:   8.32 kB
dist/assets/index-DPkSpntU.js                 376.72 kB │ gzip: 120.23 kB
dist/assets/PendulumWorkspace-CbCdzmYr.js   1,030.39 kB │ gzip: 280.49 kB
✓ built in 2.63s
```

### 6.2 Lint Verification

```powershell
npm run lint
```

**Output:**

```text
> physix-platform@0.0.0 lint
> eslint .
(Exited with code 0 - 0 errors, 0 warnings)
```

### 6.3 Scientific Unit Test Suite

```powershell
npx vitest run
```

**Output:**

```text
 RUN  v5.0.5 C:/Users/Tran Thien Phuc/orca/workspaces/CS300-PhysiX/main/physix-platform

 ↓ tests/scientific/ohmsLawSolver.test.ts (0 test)
 ↓ tests/integration/openLabAssembly.test.tsx (0 test)
 ↓ tests/integration/guidedModeFlow.test.tsx (0 test)
 ✓ tests/scientific/pendulumOde.test.ts (26 tests) 134ms
 ✓ tests/scientific/pendulumGuidedFlow.test.ts (10 tests) 92ms

 Test Files  2 passed | 3 skipped (5)
      Tests  36 passed (36)
   Start at  17:55:06
   Duration  11.48s
```

### 6.4 Dev Server Smoke Test

```powershell
Invoke-WebRequest -Uri "http://localhost:5173/" -UseBasicParsing
```

**Output:**

```text
StatusCode        : 200
StatusDescription : OK
Content           : <!doctype html>...
```
