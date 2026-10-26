# PhysiX contributor instructions

These instructions apply throughout this repository. Read the relevant source and assignment documents before changing behavior. The repository currently contains a Vite starter and an architectural scaffold; empty files are not implemented features.

## Project context and sources

PhysiX is the Phy6 / Group 04 CS300 project: a browser-based interactive physics laboratory with prepared Guided experiments, supported Open Laboratory assembly, measurements, repeated trials, and optional AI guidance. Desktop/laptop use is the initial target.

- Read [README.md](README.md) for the current setup audit, roadmap, and unresolved scope decisions.
- Course deliverables come from [PA0 instructions](<Project Assignments/PA0/PA0-24A01-Group registration-Tools setup.docx.md>), [PA1 rubric](<Project Assignments/PA1/PA1.pdf>), and [PA2 rubric](<Project Assignments/PA2/PA2.pdf>).
- Product evidence lives in [the PA0 proposal](<Project Assignments/PA0/PA0_PhysiX_Proposal.docx.md>), [PA2 Vision](<Project Assignments/PA2/02_Vision/PhysiX_Vision.docx.md>), [PA2 plan](<Project Assignments/PA2/01_Project_Plan/PhysiX_Project_Plan.docx.md>), and [PA2 use cases](<Project Assignments/PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.docx.md>).
- The supplied architecture roadmap proposes Ohm's Law and Simple Pendulum first, then Free Fall and Light Refraction. It is a proposed engineering direction, not evidence that the existing PA documents have been revised or approved.
- Surface conflicts between sources. Do not silently treat account management, classroom features, experiment choices, grade mappings, or numerical acceptance targets as settled when the documents disagree. Preserve assignment artifacts unless their revision is part of the task.

## Repository and commands

The application package is `physix-platform/`; this is currently a single-package repository, not an npm workspace. Run npm commands there. GitHub workflows belong in the repository-root `.github/workflows/` and must set the application working directory explicitly.

```powershell
cd physix-platform
npm ci
npm run dev
npm run build
npm run lint
```

Use the committed `package-lock.json`. The installed Vite/Vitest versions inspected on 2026-10-26 support Node 22.12+ within Node 22; the audit ran on Node 22.15.0. A shared runtime pin remains to be added.

Only `dev`, `build`, `lint`, and `preview` scripts currently exist. Vitest and Playwright are dependencies, but test scripts/configuration and meaningful tests are unfinished. `npx vitest run` currently fails because both scientific test files are empty. Do not report empty suites as passing. Docker, Compose, CI, and environment example files are also placeholders.

`src/main.tsx` currently mounts `src/App.tsx`. Do not create a second disconnected entry point under `src/app/`. Coordinate any move with `index.html` and imports.

## Architecture to maintain as implementation grows

- `src/simulation-core/`: authoritative pure TypeScript contracts, solvers, validation, and fixed-timestep stepping. No React, Three.js, DOM, Zustand, or external service dependencies. UI and meshes consume calculated state and measurements rather than calculating competing physics values.
- `src/experiments/`: concrete experiment implementations and registry. Keep mathematical behavior testable without a renderer.
- `src/rendering/`: Three.js / React Three Fiber / Drei scene presentation, cameras, instruments, and pointer interactions. Translate gestures into validated simulation actions.
- `src/store/`: application coordination and bounded telemetry buffers. Avoid tying numerical integration or high-frequency samples to React render frequency.
- `src/content/`: versioned curriculum, apparatus catalog, and schemas. Validate JSON and references; record actual textbook verification rather than copying example sign-offs.
- `src/services/` and `supabase/`: external adapters and eventual server functions/migrations. A service failure must not prevent an already-loaded local experiment from operating.
- Add `physics-rapier/`, feature modules, and assets when implemented. Rapier is optional for collision/joint behavior and should load only where needed; do not make it the unverified authority for scientific measurements.

The roadmap proposes `dt = 1 / 120 s`, independently of render frequency, with interpolation for presentation. Bound catch-up work and define pause/reset behavior. Use SI units internally, explicit display conversions, finite parameter bounds, and reproducible initial conditions. Seed noise when testing error-aware measurements.

Scientific tests must specify reference equations, assumptions, input ranges, and tolerances. The proposed <=1% error criterion needs an appropriate domain (for example, small-angle pendulum periods) and an absolute tolerance near zero. Do not claim it for every model without evidence. Report performance with hardware/browser details and measured frame/step statistics.

## Interaction and data contracts

- Guided Mode uses prepared apparatus and validated step progression; Open Lab permits only supported apparatus combinations and explains invalid setups.
- Preserve the detailed guided pendulum flow: confirm length, arm measurement, pull/release the bob, run, pause, record, then repeat or export. Block premature recording and bob manipulation during active oscillation.
- `Reset Trial` clears active motion/timing/unrecorded samples while preserving recorded trials. `Next Trial` preserves recorded data and returns to parameter setup. `Restart Experiment` clears recorded data only after the product's confirmation dialog.
- Measurements, graphs, and trial rows derive from the same simulation state. Recorded rows are snapshots. Label axes and units; compare only compatible quantities. Handle invalid samples and export failures without losing valid data.
- AI provides optional progressive hints. Proposed apparatus/parameter changes require explicit confirmation in the product before application. AI output is not verified curriculum or authoritative physics.
- Keep private AI keys and Supabase service-role credentials server-side. Treat all browser-exposed `VITE_*` values as public. If persistence is added, link records to exact curriculum versions and implement authorization/RLS with migrations.

## Validation and documentation

For code changes, run the build and lint checks, plus meaningful tests for affected behavior once available. For solver changes, include independent reference and edge-case checks; for user workflows, cover state transitions and reset/data preservation. Document commands run, failures, and untested behavior honestly.

For documentation-only edits, check local links and consistency with the repository. Distinguish planned, scaffolded, implemented, and verified work. Never invent benchmark scores, interview evidence, teacher approval, Jira progress, or test results.

Keep scope, use-case identifiers, UI labels, and acceptance criteria aligned across current working documents. Course artifacts must retain revision history; PA2 submission formatting requires blue text for revisions in the submitted documents. Markdown exports alone do not prove that formatting is present.

Use root `docs/` for course-oriented management, requirements, analysis/design, and test artifacts. Application engineering documentation currently has a separate home at `physix-platform/docs/`; link the two rather than maintain conflicting copies. Empty directories do not survive Git clones: add substantive files or deliberate `.gitkeep` markers where needed.
