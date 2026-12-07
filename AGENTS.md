# PhysiX contributor instructions

These instructions apply throughout this repository. Read the relevant source and assignment documents before changing behavior. The current baseline is the Build 3 / mvp-1.0 release. It is a browser application with two 3D experiment workspaces and a custom backend, deployed as one Cloudflare Worker (https://physix.physix.workers.dev). Some empty placeholder files remain and are not implemented features.

## Project context and sources

PhysiX is the Phy6 / Group 04 CS300 project: a browser-based interactive physics laboratory with prepared Guided experiments, supported Open Laboratory assembly, measurements, repeated trials, and mandatory Level 2 contextual AI assistance for the final demo. Guided Lab is primary; a bounded Open Lab is secondary. The target audience is Grade 11 Physics (Kết nối tri thức), with teachers using the same experiment UI for demonstrations. Desktop/laptop use is the initial target.

- The PA5 (Build 3 / MVP 1.0) document set is indexed in [Project Assignments/PA5/README.md](<Project Assignments/PA5/README.md>), and its current architecture is SAD v2.7 (`Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md`). Artifacts without a PA5 revision (Vision v2.6, Use-Case Specification v3.0, SDP v2.5, UI Design, Master Test Plan) remain in [Project Assignments/PA4/README.md](<Project Assignments/PA4/README.md>). [docs/README.md](docs/README.md) links course artifacts and application engineering notes. Consult the current documents before using older PA2/PA3 copies, and verify implementation claims against source and tests.
- Read [README.md](README.md) for the 2026-10-26 setup audit, roadmap, and unresolved technical decisions.
- The approved product-direction baseline is **`PHYSIX_PA2_SKILL.md` v1.1 (2026-10-27)**, provided by the Product Owner. Confirm its canonical shared location before adding a repository link. The official PA2 brief and RUP templates still govern submission requirements. Apply newer explicit approved decisions if they supersede it. Mark unresolved claims `[NEEDS-VERIFICATION]` rather than guessing.
- Course deliverables come from [PA0 instructions](<Project Assignments/PA0/PA0-24A01-Group-Registration-Tools-Setup.md>), [PA1 rubric](<Project Assignments/PA1/PA1.pdf>), and [PA2 rubric](<Project Assignments/PA2/PA2.pdf>).
- Product evidence lives in [the PA0 proposal](<Project Assignments/PA0/PA0_PhysiX_Proposal.md>), [PA2 Vision](<Project Assignments/PA2/02_Vision/PhysiX_Vision.md>), [PA2 plan](<Project Assignments/PA2/01_Project_Plan/PhysiX_Project_Plan.md>), and [PA2 use cases](<Project Assignments/PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.md>).
- **[APPROVED]** The final executable demos are **Simple Pendulum and Ohm's Law**. Free Fall and Light Refraction are not committed final-demo requirements. PA2 documentation must cover all *verified* experimental activities in Grade 11 Kết nối tri thức, but that does not require implementing every documented experiment.
- **[APPROVED]** No account registration, class management, grading, LMS, homework submission, or CSV export in the current core. Teachers use the same lab UI, not a separate portal. Vietnamese is the default UI language with a remembered VI/EN selector; source copy stays localization-friendly.
- Surface conflicts with the approved baseline and official coursework instead of treating historical PA1 statements or unapproved drafts as current decisions. Preserve assignment artifacts unless their revision is part of the task.

## Repository and commands

Two packages exist without an npm workspace: the browser application in `physix-platform/` and the custom backend in `physix-server/`. Run npm commands inside each package. GitHub workflows belong in the repository-root `.github/workflows/` and must set the working directory explicitly.

```powershell
cd physix-platform
npm ci
npm run dev
npm run build
npm run lint
```

Use the committed `package-lock.json` and Node 22.15.0 (pinned in the root `.nvmrc`). The installed Vite/Vitest versions support Node 22.12+ within Node 22.

Only `dev`, `build`, `lint`, `preview`, `perf`, `smoke:deploy`, and the test/format scripts defined in `physix-platform/package.json` exist. `npm run smoke:deploy -- --app <site> --api <api>` checks a deployment (see the [deployment guide](docs/release/PhysiX_Deployment_Guide.md)). `npm run perf` (after `npm run build`) measures the Vision performance targets with Playwright; see [the SCRUM-33 report](docs/test/SCRUM-33_Performance_Accessibility_Report.md) for the method and the reference-environment caveat. `npm run test:unit` is the single unit-testing command (SCRUM-100): agents in `scripts/test-agents/` generate cases from reviewed oracles, Vitest and `node:test` run the unit tests of both packages with coverage, and `reports/unit/unit-test-report.md` lists every case; see [the agents README](physix-platform/scripts/test-agents/README.md). `npm run coverage:system` measures system-test coverage separately by running the Playwright suite against a source-mapped build (`PHYSIX_E2E_CHANNEL=msedge` when Chrome is not installed); scope and results are in [the coverage document](docs/test/PhysiX_Code_Coverage_Scope.md). `npm test` (Vitest) currently passes 388 tests across `tests/scientific`, `tests/unit` (generated) and `tests/integration` (including the 3D scene spatial contract in `tests/integration/labSceneLayout.test.ts`); `tests/e2e` holds Playwright specs (including `accessibility-rendering.spec.ts` for the assistant panel, keyboard reachability and the WebGL 2.0 fallback) that are not part of the default run; set `PHYSIX_E2E_BASE_URL` to run them against a deployment. Do not report suites as passing without running them. Production deployment is one Cloudflare Worker defined in the root `wrangler.jsonc` and deployed with the Wrangler CLI. Static assets come from `physix-platform/dist`, built by `npm run build:cloudflare` with `VITE_PHYSIX_API_URL=same-origin`. `/api/*` runs `physix-server/src/worker.js`, which calls the same Fetch-API handler (`src/app.js`) as the Node entry. The OpenAI key is the Worker secret `PHYSIX_AI_API_KEY` (`wrangler secret put`) and never belongs in `wrangler.jsonc` or any `VITE_*` value. Local keys go in the git-ignored `.dev.vars` (`wrangler dev`) or `physix-server/.env` (loaded by `npm start`). Pushes to `main` deploy automatically through `.github/workflows/deploy-cloudflare.yml` (tests → `wrangler deploy` → live smoke test; secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`). Docker, Compose and the other GitHub workflows under `.github/workflows/` are implemented. `src/services/aiAssistantService.ts` reads the public `VITE_PHYSIX_API_URL`; real `.env*` files are git-ignored and only `*.example` templates are committed.

`src/main.tsx` currently mounts `src/App.tsx`. Do not create a second disconnected entry point under `src/app/`. Coordinate any move with `index.html` and imports.

## Architecture to maintain as implementation grows

- `src/simulation-core/`: authoritative pure TypeScript contracts, solvers, validation, and fixed-timestep stepping. No React, Three.js, DOM, Zustand, or external service dependencies. UI and meshes consume calculated state and measurements rather than calculating competing physics values.
- `src/experiments/`: concrete experiment implementations and registry. Keep mathematical behavior testable without a renderer.
- `src/rendering/`: Three.js / React Three Fiber / Drei scene presentation, cameras, instruments, and pointer interactions. Translate gestures into validated simulation actions.
- `src/store/`: application coordination and bounded telemetry buffers. Avoid tying numerical integration or high-frequency samples to React render frequency.
- `src/content/`: versioned curriculum, apparatus catalog, and schemas. Validate JSON and references; record actual textbook verification rather than copying example sign-offs.
- `src/services/`: external adapters — client-side PDF writing and the custom-backend adapter (`aiAssistantService.ts`). The backend lives in `physix-server/`: one Fetch-API handler (`src/app.js`) with a Cloudflare Worker entry for production and a Node.js built-in http entry for local use and Docker, providing the AI proxy and the content-error store (JSON files, or Workers KV); Supabase/BaaS was rejected by SAD Decision K4 and removed from dependencies and scaffolds. Provider keys stay in server environment variables only.
- Add `physics-rapier/`, feature modules, and assets when implemented. Rapier is optional for collision/joint behavior and should load only where needed; do not make it the unverified authority for scientific measurements.

The committed pendulum solver steps at a fixed `dt = 1 ms` (1000 Hz), independently of render frequency, with interpolation for presentation; keep the stepping time source consistent across models. Bound catch-up work and define pause/reset behavior. Use SI units internally, explicit display conversions, finite parameter bounds, and reproducible initial conditions. Seed noise when testing error-aware measurements.

Scientific tests must specify reference equations, assumptions, input ranges, and tolerances. The proposed <=1% error criterion needs an appropriate domain (for example, small-angle pendulum periods) and an absolute tolerance near zero. Do not claim it for every model without evidence. Report performance with hardware/browser details and measured frame/step statistics.

## Interaction and data contracts

- **[APPROVED]** Guided Lab is the default entry; each experiment has its own prepared 3D workspace. Validate step-by-step completion and give recoverable feedback for invalid/out-of-order actions. Show the bounded Open Lab option at the bottom-right; allow exploration after the Guided flow and never promise arbitrary apparatus combinations.
- **[NEEDS-VERIFICATION]** Pendulum and Ohm need different apparatus, steps, parameters, error cases, and physical assumptions. Confirm detailed flows against verified experiment procedures and approved use-case specifications before enforcing step names or restrictions. Do not require CSV export.
- **[APPROVED invariant]** Recorded trials needed for comparison must not be silently lost on trial reset. **[PROPOSED]** `Reset Trial` retains recorded trials; `Next Trial` returns to parameter setup; `Restart Experiment` requests confirmation before clearing recorded data. Final labels, exact transitions, and reset semantics need agreement in experiment-specific specs.
- **[APPROVED]** Both demos must provide live measurements, labeled data tables, relevant graphs, and multi-trial comparison derived from the same authoritative simulation state. Recorded rows are snapshots. Label units, compare compatible quantities, and handle invalid samples without losing valid data. Export is future scope.
- **[APPROVED]** Level 2 AI is mandatory for the final demo: it must know the selected experiment and current Guided step, explain concepts/procedures, assist with troubleshooting, and request confirmation before supported changes. AI output cannot override deterministic physics or validation. If the provider fails, keep the lab usable with built-in instructions. Provider/model/API architecture and acceptance tests remain `[NEEDS-VERIFICATION]`.
- Keep private AI keys and any future service-role credentials server-side. Treat all browser-exposed `VITE_*` values as public. If persistence is later approved, design privacy and access controls explicitly; do not introduce authentication as a current core requirement.

## Validation and documentation

For code changes, run the build and lint checks, plus meaningful tests for affected behavior once available. For solver changes, include independent reference and edge-case checks; for user workflows, cover state transitions and reset/data preservation. Document commands run, failures, and untested behavior honestly.

For documentation-only edits, check local links and consistency with the repository. **Sprint 2** was for requirements, prototypes, research and spikes; implementation now follows the Build 1/Build 2 baselines. Two 3D experiment workspaces and the custom backend are implemented; distinguish planned, scaffolded, implemented and verified work. Never invent benchmark scores, interview evidence, teacher approval, Jira progress, or test results.

Keep scope, use-case identifiers, UI labels, and acceptance criteria aligned across current working documents. Course artifacts must retain revision history. Course documents in this repository are Markdown only. The formatted Word submissions, with revisions in blue as the course requires, are prepared on the team's Google Drive and submitted separately, so do not add `.docx` exports or claim Word formatting from Markdown.

Use root `docs/` for course-oriented management, requirements, analysis/design, and test artifacts. Application engineering documentation currently has a separate home at `physix-platform/docs/`; link the two rather than maintain conflicting copies. Empty directories do not survive Git clones: add substantive files or deliberate `.gitkeep` markers where needed.
