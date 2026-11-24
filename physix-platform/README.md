# PhysiX Platform (application package)

Browser application for **PhysiX** (Phy6 — Group 04, CS300). The repository [README](../README.md) covers the project overview, approved scope and setup audit; [AGENTS.md](../AGENTS.md) covers contributor rules.

## Commands

Run every command from this directory:

```powershell
npm ci
npm run dev          # Vite dev server
npm run build        # tsc -b && vite build
npm run preview      # serve the production build
npm run lint         # ESLint
npm test             # Vitest: scientific + integration suites (76 tests)
npm run test:scientific
npm run test:e2e     # Playwright browser walkthroughs (not part of the default run)
```

## Layout

- `src/simulation-core/` — pure TypeScript solvers, fixed-timestep loop and validation; no React, Three.js or DOM imports.
- `src/experiments/` — Simple Pendulum and Ohm's Law domain modules plus the experiment registry.
- `src/rendering/` — React Three Fiber scenes, the metric laboratory room, apparatus models and wiring controls; see `docs/rendering/lab-scene-layout.md`.
- `src/features/` — experiment workspaces, catalog screens and worksheet panels.
- `src/store/` — Zustand coordination stores.
- `src/content/` — curriculum metadata and EN/VI localization.
- `src/services/` — client-side PDF report writer and the browser adapter for the custom backend (`aiAssistantService.ts`); without a configured backend URL the lab uses deterministic built-in guidance.
- `tests/scientific/`, `tests/integration/`, `tests/e2e/` — verification suites.
- `docs/` — engineering notes (pendulum model, 3D scene layout, UI design system, textbook reference log).

## Stack

React 19, TypeScript 6, Vite 8, Three.js 0.186 through React Three Fiber 9, Zustand 5, Tailwind CSS 4, Vitest 5 and Playwright. The committed physics step is a fixed 1 ms (1000 Hz) accumulator; see `docs/physics/simple-pendulum-model.md`. The optional backend is the separate `../physix-server/` Node.js package.
