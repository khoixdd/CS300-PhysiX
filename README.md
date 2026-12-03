# PhysiX

**Current release — MVP 1.0 / Build 3 (PA5, Sprint 5):** a browser-based 3D laboratory with the **Simple Pendulum** and **Ohm's Law** Guided labs, an Open Lab for each one (unlocked by passing the Guided assessment), live measurements, tables, graphs and trial comparison, and VI/EN copy. A custom backend (`physix-server/`) proxies the Level 2 assistant to OpenAI `gpt-4o-mini` and keeps the key server-side; the lab falls back to built-in guidance whenever the AI service is unavailable. Connecting the in-lab assistant panels to that proxy is [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94); until it merges, the panel shows built-in guidance. Production is one Cloudflare Worker ([`wrangler.jsonc`](wrangler.jsonc)) at <https://physix.physix.workers.dev>, deployed automatically from `main`. See the [deployment guide](docs/release/PhysiX_Deployment_Guide.md) and the [mvp-1.0 release notes](docs/release/mvp-1.0-release-notes.md), which also list the known limitations.

**Current course documents:**
- The [PA5 document register](<Project Assignments/PA5/README.md>) covers SAD v2.7, the mvp-1.0 release, the Sprint 5 reports and the deliverables still pending.
- The [PA4 document register](<Project Assignments/PA4/README.md>) covers Vision v2.6, Use-Case Specification v3.0, final UI Design, test planning, tracking and Week 7–8 reports. These have no PA5 revision yet.
- See also the [documentation index](docs/README.md).

Earlier coursework and implementation reports remain historical records.

**Historical implementation snapshot — 23 November 2026 (before release v0.2.0):** the current app opens an experiment library plus working **Simple Pendulum** and **Ohm's Law** Guided workspaces in 3D laboratory rooms. The pendulum uses six manually timed trials, a results panel and three conclusion groups (length, mass, release angle); the Ohm's Law lab supports circuit wiring, realistic/ideal meters, a voltage sweep and a live $I\text{-}U$ graph. Vietnamese is the default and the VI/EN selector remembers the preference. `npm test` runs 59 automated tests; `npm run lint` and `npm run build` pass. Level 2 AI, accounts and persistence are not implemented. Run `npm.cmd run dev` inside `physix-platform` on Windows PowerShell. The audit snapshot and roadmap below remain historical context. See also the [Build 1 UI design and limitations](docs/analysis-and-design/PhysiX_UI_Design_Build1.md).

PhysiX is an interactive 3D physics laboratory being developed by **Phy6 (Group 04)** for CS300 — Elements of Software Engineering. It aims to help students operate virtual apparatus, conduct guided experiments or explore supported setups in an Open Laboratory, record measurements, and compare trials. The approved final demo requires Level 2 contextual AI assistance (with confirmation before supported changes and a fallback when the AI service is unavailable).

**Historical repository audit snapshot as of 26 October 2026 (superseded):** at that date the repository contained a working React/Vite starter and a partial architectural scaffold, with no functioning physics laboratory. **Current status is the Build 2 baseline** described at the top of this file and in [the Build 2 integration report](docs/management/PhysiX_Build2_Integration_Report.md); the audit below is retained only as a record of what was incomplete.

## Run the application

Use Node.js **22.15.0** (pinned in [`.nvmrc`](.nvmrc); the Vite and Vitest engine declarations accept Node 22.12+ within the Node 22 line) and npm 10 or later.

From the repository root:

```powershell
cd physix-platform
npm ci
npm run dev
```

Open the URL printed by Vite to reach the experiment library. No backend credentials are required to run the laboratory: built-in guidance works offline. Start `physix-server/` separately (see its README) and set `VITE_PHYSIX_API_URL` to enable the optional live AI proxy and error-report endpoint.

```powershell
npm run build
npm run preview
npm run lint
```

These commands run inside `physix-platform/`. `build` runs TypeScript and generates `dist/`; `preview` serves that build locally. There is no root npm package or configured npm workspace.

| Command (in `physix-platform/`) | Purpose |
| --- | --- |
| `npm test` | Vitest scientific and integration suites |
| `npm run test:e2e` | Playwright suites against a production preview. Requires Chrome, or run `npx playwright install chromium` and clear `channel` locally. Set `PHYSIX_E2E_BASE_URL` to test a deployment instead |
| `npm run perf` | Vision performance targets, after `npm run build` (see the [SCRUM-33 report](docs/test/SCRUM-33_Performance_Accessibility_Report.md)) |
| `npm run smoke:deploy -- --app <site URL> --api <API URL>` | Deployment smoke test (see the [deployment guide](docs/release/PhysiX_Deployment_Guide.md)) |

### Run the backend (optional)

```powershell
cd physix-server
npm test        # node:test suite
npm start       # http://localhost:8787 — built-in guidance unless an AI key is set
```

The backend has no dependencies. To use the live assistant locally, copy `physix-server/.env.example` to `physix-server/.env` and set `PHYSIX_AI_PROVIDER_URL=https://api.openai.com/v1/chat/completions` and `PHYSIX_AI_API_KEY`. `npm start` loads that file, and `.env*` files are git-ignored. For `wrangler dev`, put the key in `.dev.vars` (see `.dev.vars.example`). The [deployment guide](docs/release/PhysiX_Deployment_Guide.md#which-values-you-must-provide-and-where-they-come-from) lists every value and where to get it. Then build or run the frontend with `VITE_PHYSIX_API_URL=http://localhost:8787`. See [physix-server/README.md](physix-server/README.md).

### Deploy

Production is one Cloudflare Worker, `physix`, defined in [`wrangler.jsonc`](wrangler.jsonc):
- **Page:** Workers Static Assets serve the SPA from the edge location nearest the visitor.
- **API:** `/api/*` runs the same API handler as `physix-server` on the same origin. Isolates have no cold start, so the API is never asleep.

Deploy from your own machine; no Git integration or repository-owner access is needed:

```powershell
wrangler login
wrangler deploy --var "PHYSIX_RELEASE:$(git rev-parse HEAD)"   # builds physix-platform, uploads, prints the URL
wrangler secret put PHYSIX_AI_API_KEY                          # OpenAI key, stored only as a Worker secret
```

Run `wrangler dev` to try the production Worker locally. The self-hosted alternative is `docker compose -f docker-compose.prod.yml up --build` (frontend on http://localhost, API on :8787).

Follow the [deployment guide](docs/release/PhysiX_Deployment_Guide.md) for setup, verification, rollback and key rotation.

The `.env.dev.example` and `.env.prod.example` files document the single public browser variable `VITE_PHYSIX_API_URL`. Its value is the backend URL, `same-origin` (used by the committed `.env.cloudflare` for the Worker build, `npm run build:cloudflare`), or empty for offline built-in guidance. Keep private credentials server-side in `physix-server/.env.example`; `VITE_*` values are public browser configuration.

## Repository layout

```text
CS300-PhysiX/
├── AGENTS.md                    Contributor and agent instructions
├── README.md                    Project overview and setup audit
├── .github/workflows/           Seven workflows: lint, tests, E2E, bundle size, Docker, Worker dry run, Cloudflare deploy
├── Project Assignments/         PA0–PA5 briefs and coursework (PA5 = Build 3 / MVP 1.0 set)
├── docs/                        Course management, requirements, analysis, tests, release
├── wrangler.jsonc               Production deployment (Cloudflare Worker: static assets + /api)
├── .nvmrc                       Node 22.15.0
├── Dockerfile / docker-compose.*.yml   NGINX + Vite build and local orchestration
├── physix-server/               Custom backend (AI proxy + content-error store), no dependencies
│   ├── src/                     app.js shared handler; worker.js (Cloudflare) and index.js (Node) entries
│   ├── cloudflare/, scripts/    Static-asset headers and the Worker build step
│   ├── tests/                   node:test suites for the Node and Worker entries
│   ├── .env.example             Server-only configuration names
│   └── README.md                Backend run guide and boundaries
└── physix-platform/             Frontend application package
    ├── package.json / package-lock.json
    ├── src/
    │   ├── main.tsx / App.tsx    React entry and router
    │   ├── simulation-core/     Pure solvers, loop, validation, contracts
    │   ├── experiments/         Pendulum and Ohm's Law domain modules + registry
    │   ├── rendering/           R3F scenes, camera, wiring controls
    │   ├── features/            Workspaces, catalog, worksheet, AI sidebar
    │   ├── store/               Zustand stores (worksheet, locale, lab mode)
    │   ├── services/            PDF report writer + custom-backend adapter
    │   ├── content/             Curriculum metadata and EN/VI localization
    │   └── utils/               Plotting and formatting helpers
    ├── tests/{scientific,integration,e2e}   Vitest and Playwright suites
    ├── docs/                    Physics model and textbook verification log
    └── playwright.config.ts     Production-preview E2E configuration
```

Some directories exist only locally: Git does not preserve empty directories. The tree is an orientation map, not a claim that every directory contains tracked implementation.

Keep `.github/` at the repository root, as it is now. Every workflow step sets its working directory explicitly (`physix-platform`, `physix-server` or the repository root for Wrangler), and Node caching uses the `physix-platform` lockfile. Two packages exist without an npm workspace: the browser application (`physix-platform/`) and the custom backend (`physix-server/`). This separation keeps the pure TypeScript physics core independent of any server concern.

The PA0 instructions prescribe root `/src`, `/docs`, and `/pa`. This repository instead uses `physix-platform/src` and `Project Assignments/`, and names the design category `analysis-and-design`. These serve similar purposes but are not a literal match. Align the structure with course expectations or obtain acceptance of this documented mapping. Keep submitted snapshots separate from living documents and link root course docs to application engineering docs.

## Approved scope and proposed architecture

**[APPROVED — PHYSIX_PA2_SKILL.md v1.1, 27 October 2026]** PhysiX targets **Grade 11 Physics — Kết nối tri thức với cuộc sống**. PA2 documentation should specify all verified textbook experimental activities once the inventory is approved; the **final runnable demo** is limited to **Simple Pendulum and Ohm's Law**. A separate, pre-arranged 3D **Guided Lab** is the primary experience. A **bounded Open Lab** is secondary and available after completing the Guided flow, with its option at the bottom-right of the experiment UI. Both demos need live measurements, tables, graphs, and multi-trial comparison. **Level 2 contextual AI is mandatory**, with deterministic fallback if the provider fails. Teachers use the same UI; accounts, class management, grading, unrestricted apparatus assembly and CSV export are not current core. **Vietnamese is the default UI language** with a remembered VI/EN selector; source copy stays localization-friendly.

**Baseline availability:** The approved `PHYSIX_PA2_SKILL.md` v1.1 is team-provided; its canonical shared URL/path has not yet been confirmed for this repository. For course submission, the official PA2 instructions and RUP templates take precedence over this product baseline.

### Technical direction

**[APPROVED technical direction]** React + TypeScript, Three.js through React Three Fiber (R3F), pure TypeScript experiment-specific scientific solvers independent from rendering, Zustand coordination, and Rapier only where rigid-body behavior warrants it. **Backend:** a custom Node.js service (`physix-server/`) for the contextual AI proxy and atomic JSON file storage. Supabase / cloud RDBMS is **rejected** by SAD Decision K4 and its dependency and empty scaffold have been removed. Charts and UI libraries are plain SVG/CSS plus Lucide icons; no BaaS is used. The 26 October audit below is historical — verify against the current checkout before asserting those findings are still current.

The central boundary is:

```text
User actions → validated experiment commands → authoritative simulation state
                                             ├→ 3D rendering
                                             └→ measurements → charts / trial snapshots
```

`simulation-core` must stay independent of React, Three.js, external services and the backend. The committed pendulum solver steps at a fixed 1 ms (1000 Hz), independent of rendering; renderers and meters consume solver output. Rapier is reserved for labs needing collisions or joints and should load on demand.

**[APPROVED]** The demo experiments are **Simple Pendulum and Ohm's Law**. Free Fall and Light Refraction are **[FUTURE / PROPOSED]**, not committed demo scope. Each experiment has a specific Guided workflow, supported interactions, validation, and scientific model; Open Lab may reuse the same model within supported bounds. Measurements, data tables, graphs, multi-trial comparisons, and contextual Level 2 AI are **core requirements**, not optional follow-ups. Worksheets and persistence are unapproved proposals. No classroom/assignment management or unrestricted natural-language experiment generation in the current core.

Proposed engineering targets are <=1% numerical error under documented model assumptions, median >=60 FPS, p95 frame time <=20 ms, and physics step time <=4 ms on recorded target hardware. These are roadmap targets, not measured results or finalized PA2 Vision requirements. Define tolerances near zero, small-angle limits, and benchmark conditions before treating them as release gates.

## Historical setup audit — 26 October 2026 (superseded)

The table below records the *original* audit findings in the present tense of that date. It is not a description of the current checkout: the demos, solvers, tests, CI, Docker and backend have since been implemented.

| Area | Evidence in this checkout | Remaining work |
| --- | --- | --- |
| Frontend tooling | Package/lockfile, TypeScript, Vite, ESLint, React starter | Replace starter with the application; name package appropriately (`name` is currently `src`); pin shared Node/npm versions; decide strict TypeScript settings |
| Runtime integration | `src/main.tsx` mounts `src/App.tsx` | Router/providers are empty; planned `src/app/` layout must be connected without duplicate entry points |
| Simulation and 3D | All domain `.ts`/`.tsx` scaffold files are empty | Implement contracts, deterministic solvers, fixed-step loop, validation, scenes, interactions, and tests |
| Curriculum | Three schema files, two catalogs, two experiment JSON files existed but contained zero bytes at audit | Write validated schemas/content for approved demos; document all verified Grade 11 textbook experiments in the PA2 inventory, without treating additional lesson implementations as committed scope |
| Scientific testing | Vitest dependency and two empty files | Add test scripts/configuration and meaningful reference tests; isolate scientific, integration, and browser suites |
| Browser testing | Playwright dependency | Add configuration, browser installation instructions, server startup, WebGL smoke test, and lab flow tests |
| CI and issue reporting | Three workflow files and two issue templates are empty | Write executable workflows/templates; include build/lint, scientific tests, browser tests, and defined JS/WASM budgets |
| Performance and ADRs | No tracked ADR or benchmark results; reference log is empty | Record engine decision, comparison methodology, hardware, raw measurements, and scorecard |
| Assets and localization | Only starter public assets are tracked | Supply GLB models or procedural apparatus, port conventions, loading/error states, and locale resources; validate Rapier loading strategy |
| Persistence and AI | Supabase/AI dependencies or directories and empty adapters at audit | Implement mandatory contextual Level 2 AI with secure server-side keys, confirmation and fallback. Treat persistence/authentication as future proposals requiring approval |
| Docker and environment | Dockerfile, both Compose files, and both environment examples are empty | Implement if needed; Docker is not needed to run the current Vite starter. Add a `.dockerignore` before building an image |
| Documentation and handoff | Assignment exports and five PA1 screenshots exist | Populate working docs, reconcile scope, add verification evidence, and update the nested starter README |

The app `.gitignore` excludes `.env` and `*.local`, but does not generally exclude `.env.dev`, `.env.prod`, `.env.development`, or `.env.production`. Establish an ignore policy that excludes credential-bearing files while retaining examples before introducing those files. There is no root `.gitignore` covering future root-level local configuration.

Verification during this audit: **`npm run build` and `npm run lint` passed** for the starter. **`npx vitest run` failed** with “No test suite found” in both scientific files (zero tests). Build success does not establish simulation correctness, WebGL behavior, persistence, or roadmap completion. No fresh dependency install, browser suite, deployment, or target-hardware benchmark was performed.

## Assignment alignment and unresolved decisions

The [PA2 rubric](<Project Assignments/PA2/PA2.pdf>) was reported in the 26 October audit as due **1 November 2026**; verify against the latest LMS announcement. It requires revised plan and Vision documents with revision history and blue-font changes, a use-case model aligned with the Vision, detailed flows for each modeled use case, UI for at least three key use cases, weekly reports, and collaboration/tracking evidence. The submission directory/archive should follow `PA2-Group04` naming.

The **26 October 2026 audit** identified the following document gaps; they are historical findings that must be re-checked against the latest Google Drive/Jira documents, not claims of their current status:

- **Scope conflicts:** older PA2 drafts listed Pendulum/Projectile Motion, broad Grade 6–12 audiences, class administration, and account features. The approved baseline instead targets Grade 11 Kết nối tri thức, with Pendulum and Ohm final demos and no administrative core. Update the document owners' current artifacts and revision histories, not the submitted PA1 snapshots.
- **Use-case coverage:** the old UC01–UC06 and UC-01–UC-22 mappings cannot be treated as the approved registry. Linh and Bao must verify the Grade 11 textbook experiment inventory, and Khoi must approve the candidate list before Phuc freezes IDs and assigns experiment-specific execution UCs. Student is the primary actor; Teacher follows the same flows.
- **Scientific and UI details:** the earlier pendulum `>15°` versus `>20°` discrepancy, reset semantics, apparatus parameters, UI labels, and exact experiment steps still require evidence or agreement. Do not turn historical drafts into approved physical constraints.
- **PA2 formatting and evidence:** check exact RUP requirements, blue-font changes, specific revision history, traceability, updated weekly reports, peer review, and UI prototypes against the current official rubric and shared documents. The 26 October checkout cannot prove that newer Drive artifacts remain incomplete.
- **Interview evidence:** the older PA0 proposal listed four interviews and a survey; check the required interview count and any TA-approved alternative rather than treating the survey as a fifth interview.

The audit did not verify external Jira updates, current Drive revisions, or final submission acceptance.

## Roadmap and next steps

The pasted five-phase engineering sequence is useful, but its “Weeks 1–2 / PA2” label does not match the course calendar: PA2 is in Sprint 2. Use the dated course milestones when planning the remaining work.

| Course sprint | Dates (2026) | Planned milestone |
| --- | --- | --- |
| S1 — Inception | 5–18 October | PA0/PA1: proposal, initial plan/Vision, UI sketches |
| S2 — Elaboration | 19 October–1 November | PA2: requirements, approved scope, verified textbook inventory, use cases, UI prototypes, research, architecture comparison, and small feasibility spikes (not official feature implementation) |
| S3 — Elaboration | 2–15 November | PA3 / Build 1: start official implementation, architecture/interfaces, first Guided experiment, controls, measurements, reference tests |
| S4 — Construction | 16–29 November | PA4 / Build 2: agreed Guided/Open Lab subset, instruments, graphs, integration tests |
| S5 — Construction | 30 November–13 December | PA5 / Build 3: regression, usability/performance evidence, stable demo and handoff |

PA4 contains its own SAD; PA3 and PA4 assignment PDFs and artifacts are present in `Project Assignments/`. The original audit's recommended order below is retained as historical planning, not current work.

Recommended execution order:

1. Sync repository guidance with the approved baseline; reconcile PA2 scope, approved experiment inventory, UC IDs/UI/report details, and engine-selection spike evidence. Account/classroom features are excluded from the current core unless a newer explicit Product Owner decision supersedes this.
2. Complete minimum engineering setup: runtime pin, build/lint/test scripts, meaningful scientific tests, Playwright smoke test, and functioning CI. Populate environment examples only for integrations actually used.
3. Starting Sprint 3, implement the two approved Guided experiment flows: curriculum → validated solver → 3D interaction → live measurements → data table/graph → preserved multi-trial comparison, with experiment-specific tests. CSV export is future scope.
4. Integrate **mandatory Level 2 contextual AI** (with confirmation and deterministic fallback) into the final demo; implement only the approved bounded Open Lab subset. Worksheets, persistence, extra experiments, and unrestricted sandbox features require separate approval.

There is no need to reproduce every filename in the proposed tree immediately. Implemented boundaries and demonstrated behavior are stronger completion evidence than empty files.

## Team and project references

| Member | Primary role |
| --- | --- |
| Đặng Trần Tuấn Khôi | Project Manager, Business Analyst |
| Trần Thiên Phúc | Software Architect, Developer |
| Võ Quốc Linh | Backend Developer, Tester |
| Trần Đặng Lê Huy | UI/UX Designer, Frontend Developer |
| Nguyễn Văn Lê Bảo | Developer, Tester |

- [PA0 proposal and user research](<Project Assignments/PA0/PA0_PhysiX_Proposal.md>)
- [PA2 project plan](<Project Assignments/PA2/01_Project_Plan/PhysiX_Project_Plan.md>)
- [PA2 Vision](<Project Assignments/PA2/02_Vision/PhysiX_Vision.md>)
- [PA2 use cases](<Project Assignments/PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.md>)
- [PA1 UI screenshots](<Project Assignments/PA1/03_UI_Prototyping/>)
- [Contributor instructions](AGENTS.md)
