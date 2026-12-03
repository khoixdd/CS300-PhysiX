# PhysiX — Build 2 Integration & Defect Resolution Report

**Project:** PhysiX — Interactive 3D Virtual Physics Laboratory  
**Document ID:** `INTEG-B2-S4-20261122`  
**Jira Ticket:** [SCRUM-30: [S4] Integrate Build 2 and Resolve Blocking Defects](https://physix.atlassian.net/browse/SCRUM-30)  
**Integration Date:** 2026-11-22  
**Integration Lead / Assignee:** Trần Thiên Phúc (`ttphuc2438`)  
**Project Manager / Reporter:** Đặng Trần Tuấn Khôi  
**Status:** Build 2 record (22–23 Nov 2026, release v0.2.0). Figures below are at that baseline. For Build 3 / mvp-1.0, see the [PA5 register](<../../Project Assignments/PA5/README.md>).

---

## 1. Executive Summary

This report documents the end-to-end integration of **PhysiX Working Software v2 (Build 2)** and the resolution of blocking defects across component interfaces, physics solvers, 3D scenes, routing, and curriculum metadata.

### Key Milestones Achieved:

1. **Full Dual-Experiment Integration:** Both approved demo experiments — **Simple Pendulum (Con lắc đơn - UC03.1)** and **Ohm's Law (Định luật Ohm - UC03.2)** — are fully operational in the unified application, navigable from the Experiment Library, and backed by authoritative domain solvers.
2. **Interactive 3D Ohm's Law Workspace:** Delivered interactive 3D laboratory scene with adjustable DC power supply (0–12V), pivoting knife switch, conductor board ($R_X = 20\,\Omega, R_Y = 100\,\Omega$), series ammeter, parallel voltmeter, flexible Catmull-Rom spline banana plug wiring, and real-time SVG $I\text{-}U$ characteristic curve plotting.
3. **Comprehensive Quality Gate Verification:**
   - **Static Analysis (Linting):** `eslint .` passed with **0 errors and 0 warnings**.
   - **TypeScript Compilation & Production Build:** `tsc -b && vite build` built all client bundles cleanly in **1.61s**.
   - **Automated Test Suite:** **59/59 tests passed** (47 scientific solver tests + 3 cross-experiment integration tests + 9 Open Lab integration tests).
4. **Architecture Documentation Completed:** Updated **SAD Section 5 (Deployment View)** with formal UML Deployment Diagram and **SAD Section 6 (Implementation View)** with verified source code structure matching `PA4.pdf` requirements.
5. **Custom Backend (23 Nov 2026):** Added `physix-server/`, a zero-dependency Node.js 22 service that replaces the rejected Supabase/BaaS direction. It provides the advisory AI proxy (PII scrubbing, 20 req/min, deterministic offline fallback) and atomic JSON content-error reports, with 6 `node:test` tests passing. The browser adapter `aiAssistantService.ts` keeps the laboratory usable when the API is unavailable; Docker Compose and CI now include the backend.
6. **E2E hardening:** the pendulum fixed-step loop now runs in the workspace clock instead of `useFrame`, so meshes and instruments are pure consumers of authoritative state. Headless tests use a no-WebGL render mode for the long six-trial walkthrough; all 6 active Playwright tests pass in ~4 minutes.

---

## 2. Environment & Repository Baseline

| Parameter              | Recorded Value                                                    |
| :--------------------- | :---------------------------------------------------------------- |
| **Integration Branch** | `phuc/integrate-build-2` (branched from `phuc/ohms-law-3d-scene`) |
| **Node.js Runtime**    | `v22.15.0` (Node 22 LTS)                                          |
| **Package Manager**    | `npm 10.9.2` (using committed `package-lock.json`)                |
| **Frontend Framework** | React 19.3.1 + Vite 8.3.5                                         |
| **3D Graphics Engine** | Three.js 0.186.1 + React Three Fiber 9.8.2 + Drei 10.7.9          |
| **State Management**   | Zustand 5.0.16 (reactive state, zero-cloud transient persistence) |
| **Test Runner**        | Vitest 5.0.5 (JSDOM environment) + Playwright 1.64.1              |

---

## 3. Component Integration Matrix (Working Software v2)

| #   | System Component                    | Status                           | Source Location                                                                                          | Verification & Integration Evidence                                                                                                                                                         |
| :-- | :---------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Experiment Library (Catalog)**    | **Integrated, Runnable, Tested** | `src/features/catalog/ExperimentGrid.tsx`<br>`src/content/labContent.ts`                                      | Displays full 17-experiment curriculum; enables Simple Pendulum and Ohm's Law; bilingual search (VI/EN).                                                                                    |
| 2   | **Experiment Registry**             | **Integrated, Runnable, Tested** | `src/experiments/registry.ts`                                                                            | Central registry exposing `/lab/pendulum/guided` and `/lab/ohms-law/guided`. Verified via `guidedModeFlow.test.tsx`.                                                                        |
| 3   | **Simple Pendulum Solver**          | **Integrated, Runnable, Tested** | `src/experiments/simple-pendulum/pendulumSolver.ts`<br>`tests/scientific/pendulumOde.test.ts`            | Pure TS Runge-Kutta 4 solver ($dt = 1\,\text{ms}$). Energy conserved $<10^{-8}$. **26/26 tests passed**.                                                                                    |
| 4   | **Simple Pendulum 3D Scene**        | **Integrated, Runnable**         | `src/rendering/scenes/GuidedLabScene.tsx`<br>`src/rendering/scenes/LaboratoryRoom.tsx`                   | Procedural laboratory room, realistic workbench, bob drag interaction, digital timer.                                                                                                       |
| 5   | **Simple Pendulum Guided Workflow** | **Integrated, Runnable, Tested** | `src/features/pendulum-workspace/PendulumWorkspace.tsx`<br>`tests/scientific/pendulumGuidedFlow.test.ts` | 6-trial scientific protocol, stopwatch timing, 3 conclusion groups, assessment passing, open lab unlock. **10/10 tests passed**.                                                            |
| 6   | **Ohm's Law Authoritative Solver**  | **Integrated, Runnable, Tested** | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts`<br>`tests/scientific/ohmsLawSolver.test.ts`    | Nodal/equivalent loop DC solver; realistic internal meter resistances ($R_A = 0.05\,\Omega, R_V = 10\,\text{M}\Omega, R_{wire} = 0.01\,\Omega$); 7-fault detection. **11/11 tests passed**. |
| 7   | **Ohm's Law 3D Scene & Wiring**     | **Integrated, Runnable**         | `src/rendering/scenes/OhmsLawLabScene.tsx`<br>`src/rendering/controls/PortWireConnector.tsx`             | 3D apparatus, Catmull-Rom spline wires, terminal socket rings, needle deflections, animated knife switch.                                                                                   |
| 8   | **Ohm's Law Guided Workflow**       | **Integrated, Runnable, Tested** | `src/features/ohms-law-workspace/OhmsLawWorkspace.tsx`<br>`tests/integration/guidedModeFlow.test.tsx`    | 6-step procedure, dual-conductor sweeps ($2\text{--}10\,\text{V}$), interactive SVG $I\text{-}U$ plot, trial data table.                                                                    |
| 9   | **Cross-Experiment Integration**    | **Integrated, Runnable, Tested** | `tests/integration/guidedModeFlow.test.tsx`                                                              | Full end-to-end simulation of both experiments in a single automated integration suite. **3/3 tests passed**.                                                                               |
| 10  | **PDF Report Service**              | **Integrated, Runnable, Tested** | `src/services/pdfReportService.ts`                                                                       | Zero-dependency client-side vector PDF report generator. Verified in `guidedModeFlow.test.tsx`.                                                                                             |

---

## 4. Defect Tracking and Resolutions

| Defect ID  | Severity | Category            | Description                                                                                                                | Root Cause                                                                                                                                       | Resolution Implemented                                                                                                          | Status       |
| :--------- | :------- | :------------------ | :------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ | :----------- |
| **DEF-01** | Medium   | Testing / E2E       | `catalog.spec.ts` failed when Ohm's Law became available (`available: true`).                                              | The test hard-coded an expected count of 1 available card for Build 1.                                                                           | Updated expected available count to 2, asserting both "Con lắc đơn" and "Định luật Ohm" are visible.                            | **Resolved** |
| **DEF-02** | High     | Rendering / Build   | Type mismatch `TS2739` and `TS2322` in `OhmsLawLabScene.tsx` when calling `LabEnvironment`.                                | `LabEnvironment` required `quality: SceneQuality` and `wireframe: boolean`; default value `'medium'` did not match union `'standard' \| 'high'`. | Added `quality: SceneQuality = 'standard'` and `wireframe = false` props to `OhmsLawLabSceneProps`.                             | **Resolved** |
| **DEF-03** | Medium   | Code Quality / Lint | `simple-import-sort` reported unsorted exports in `src/experiments/ohms-law/index.ts` and imports in test files.           | Exports were sorted manually instead of alphabetically by path.                                                                                  | Ran automated `eslint . --fix` and aligned all module index exports.                                                            | **Resolved** |
| **DEF-04** | Low      | Physics / Assertion | Wire resistance caused slight deviation ($\approx 0.55\,\text{mA}$) in sweep tests against idealized equation $I = U / R$. | In realistic mode, $R_{total} = R + R_A + N_{wires} R_{wire} = 20 + 0.05 + 0.06 = 20.11\,\Omega$.                                                | Documented educational behavior: realistic meters reflect physical lab reality; assertions updated to test against $R_{total}$. | **Resolved** |
| **DEF-05** | High     | Architecture Docs   | SAD Sections 5 and 6 were blank placeholders in `PhysiX_rup_sad.md`.                                                       | PA3 template left Sections 5 & 6 blank; PA4 requires full Deployment View and Implementation View.                                               | Authored UML Deployment Diagram, physical node specs, network protocols, and Windows directory tree matching code.              | **Resolved** |

---

## 5. Automated Test Results Summary

```text
 RUN  v5.0.5 C:/Users/Tran Thien Phuc/orca/workspaces/CS300-PhysiX/main/physix-platform

 ✓ tests/scientific/ohmsLawSolver.test.ts (11 tests)
 ✓ tests/scientific/pendulumGuidedFlow.test.ts (10 tests)
 ✓ tests/scientific/pendulumOde.test.ts (26 tests)
 ✓ tests/integration/guidedModeFlow.test.tsx (3 tests)
 ✓ tests/integration/openLabAssembly.test.tsx (9 tests)

 Test Files  5 passed (5)
      Tests  59 passed (59)
   Duration  7.15s
```

All 59 unit and integration tests passed with **zero failures**.

---

## 6. Build 2 Demonstration & Reproducibility Guide

Follow these verified steps to reproduce the Build 2 demonstration independently:

### Step 1: Clone and Install

```powershell
git checkout phuc/integrate-build-2
cd physix-platform
npm ci
```

### Step 2: Run Quality Gates

```powershell
# 1. Static code analysis (0 errors, 0 warnings)
npm run lint

# 2. Production build compilation (1.61s)
npm run build

# 3. Scientific and integration automated test suite (59 passed)
npx vitest run
```

### Step 3: Launch Interactive Application

```powershell
npm run dev
```

Open your browser at `http://localhost:5173/`:

- **Experiment Library:** Observe both "Con lắc đơn" and "Định luật Ohm" marked as available. Toggle language to English/Vietnamese.
- **Simple Pendulum Guided Lab:** Click "Con lắc đơn" $\to$ "Start Guided" (`/lab/pendulum/guided`). Adjust length to $0.50\,\text{m}$, arm, release, count 10 oscillations, and confirm readings.
- **Ohm's Law Guided Lab:** Click "Định luật Ohm" $\to$ "Start Guided" (`/lab/ohms-law/guided`). Click "Nối dây tự động" (Auto-Wire), close knife switch, sweep voltages from 2V to 10V, record points, swap to Conductor Y ($100\,\Omega$), and observe the real-time $I\text{-}U$ characteristic curve.
