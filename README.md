# PhysiX

PhysiX is an interactive 3D physics laboratory being developed by **Phy6 (Group 04)** for CS300 — Elements of Software Engineering. It aims to help students operate virtual apparatus, conduct guided experiments or explore supported setups in an Open Laboratory, record measurements, and compare trials. Optional AI assistance provides guidance and proposes equipment preparation with user confirmation.

**Status as of 26 October 2026:** the repository contains a working React/Vite starter and a partial architectural scaffold. The folder separation is reasonable, but the setup is **not complete**, and no functioning physics laboratory has been implemented. The roadmap below describes intended work, not shipped capabilities.

## Run the current starter

Use Node.js and npm. This audit used **Node 22.15.0 / npm 11.6.4**; the installed Vite and Vitest engine declarations support Node 22.12+ within the Node 22 line. A repository runtime pin has not yet been added.

From the repository root:

```powershell
cd physix-platform
npm ci
npm run dev
```

Open the URL printed by Vite. The current screen is the Vite/React counter starter, not the proposed lab. No backend credentials are required by that starter.

```powershell
npm run build
npm run preview
npm run lint
```

These commands run inside `physix-platform/`. `build` runs TypeScript and generates `dist/`; `preview` serves that build locally. There is no root npm package or configured npm workspace.

The `.env.dev.example` and `.env.prod.example` files are empty. They do not yet define a usable configuration. When configuration is implemented, align environment filenames with Vite modes: ordinary `dev` and `build` use development and production modes, while `dev`/`prod` mode names require explicit configuration. Keep private credentials server-side; `VITE_*` values are public browser configuration.

## Repository layout

```text
CS300-PhysiX/
├── AGENTS.md                    Contributor and agent instructions
├── README.md                    Project overview and setup audit
├── .github/                     Workflow and issue-template placeholders
├── Project Assignments/         PA0–PA2 rubrics and project artifacts
├── docs/                        Course documentation categories (.gitkeep only)
│   ├── management/
│   ├── requirements/
│   ├── analysis-and-design/
│   └── test/
├── Dockerfile                   Empty placeholder
├── docker-compose.dev.yml       Empty placeholder
├── docker-compose.prod.yml      Empty placeholder
└── physix-platform/             Single frontend application package
    ├── package.json / package-lock.json
    ├── src/
    │   ├── main.tsx / App.tsx    Actual starter entry points
    │   ├── app/                 Router/provider placeholders
    │   ├── content/             Empty JSON catalogs, schemas, and two lessons
    │   ├── simulation-core/     Empty contracts, solvers, loop, validators
    │   ├── experiments/         Empty registry and Ohm's Law module
    │   ├── rendering/           Empty canvas and scene components
    │   ├── store/               Empty state modules
    │   ├── services/            Empty external-service adapters
    │   ├── components/ / utils/ Placeholder application helpers
    │   └── assets/              Starter artwork
    ├── public/                  Starter assets; planned asset directories
    ├── tests/scientific/        Two empty test files
    ├── docs/                    Engineering documentation directories
    └── supabase/                Empty local migration/function directories
```

Some directories exist only locally: Git does not preserve empty directories. The tree is an orientation map, not a claim that every directory contains tracked implementation.

Keep `.github/` at the repository root, as it is now, rather than under `physix-platform/` as shown in the pasted example. Workflows will need `physix-platform` as their working directory and the nested lockfile as their cache dependency path. A single application package is sufficient at this stage; a monorepo/workspace is not necessary merely to separate code by responsibility.

The PA0 instructions prescribe root `/src`, `/docs`, and `/pa`. This repository instead uses `physix-platform/src` and `Project Assignments/`, and names the design category `analysis-and-design`. These serve similar purposes but are not a literal match. Align the structure with course expectations or obtain acceptance of this documented mapping. Keep submitted snapshots separate from living documents and link root course docs to application engineering docs.

## Architecture and intended scope

The proposed stack is React + TypeScript + Vite, Three.js through React Three Fiber/Drei, pure TypeScript scientific solvers, optional Rapier rigid-body behavior, Zustand state coordination, and eventual Supabase persistence/server functions. Those dependencies are declared; integrations are mostly absent. Both Recharts and uPlot are declared, but chart selection remains open. Tailwind's Vite package is declared but its plugin is not configured; shadcn/ui components are not scaffolded.

The central boundary is:

```text
User actions → validated experiment commands → authoritative simulation state
                                             ├→ 3D rendering
                                             └→ measurements → charts / trial snapshots
```

`simulation-core` must stay independent of React, Three.js, and external services. The proposed simulation timestep is 1/120 s, independent of rendering. Renderers and meters consume solver output. Rapier is reserved for labs needing collisions or joints and should load on demand.

The supplied roadmap prioritizes **Ohm's Law and Simple Pendulum**, with **Free Fall and Light Refraction** secondary. Both Guided and Open Lab workflows should share the same scientific model. Real-time readings, multi-trial comparisons, textbook worksheets, and optional contextual hints follow the core experiment implementation. Classroom/assignment management and unrestricted natural-language scenario generation are outside that proposed MVP.

Proposed engineering targets are <=1% numerical error under documented model assumptions, median >=60 FPS, p95 frame time <=20 ms, and physics step time <=4 ms on recorded target hardware. These are roadmap targets, not measured results or finalized PA2 Vision requirements. Define tolerances near zero, small-angle limits, and benchmark conditions before treating them as release gates.

## Setup audit against the supplied roadmap

| Area | Evidence in this checkout | Remaining work |
| --- | --- | --- |
| Frontend tooling | Package/lockfile, TypeScript, Vite, ESLint, React starter | Replace starter with the application; name package appropriately (`name` is currently `src`); pin shared Node/npm versions; decide strict TypeScript settings |
| Runtime integration | `src/main.tsx` mounts `src/App.tsx` | Router/providers are empty; planned `src/app/` layout must be connected without duplicate entry points |
| Simulation and 3D | All domain `.ts`/`.tsx` scaffold files are empty | Implement contracts, deterministic solvers, fixed-step loop, validation, scenes, interactions, and tests |
| Curriculum | Three schema files, two catalogs, two experiment JSON files exist but contain zero bytes | Write valid schemas/content, add the other two lessons, validate references and grade mappings, record actual textbook reviews |
| Scientific testing | Vitest dependency and two empty files | Add test scripts/configuration and meaningful reference tests; isolate scientific, integration, and browser suites |
| Browser testing | Playwright dependency | Add configuration, browser installation instructions, server startup, WebGL smoke test, and lab flow tests |
| CI and issue reporting | Three workflow files and two issue templates are empty | Write executable workflows/templates; include build/lint, scientific tests, browser tests, and defined JS/WASM budgets |
| Performance and ADRs | No tracked ADR or benchmark results; reference log is empty | Record engine decision, comparison methodology, hardware, raw measurements, and scorecard |
| Assets and localization | Only starter public assets are tracked | Supply GLB models or procedural apparatus, port conventions, loading/error states, and locale resources; validate Rapier loading strategy |
| Persistence and AI | Supabase/AI dependencies or directories and empty adapters | Resolve account scope, then add config, migrations, authorization/RLS, versioned reports, functions, and network-failure behavior |
| Docker and environment | Dockerfile, both Compose files, and both environment examples are empty | Implement if needed; Docker is not needed to run the current Vite starter. Add a `.dockerignore` before building an image |
| Documentation and handoff | Assignment exports and five PA1 screenshots exist | Populate working docs, reconcile scope, add verification evidence, and update the nested starter README |

The app `.gitignore` excludes `.env` and `*.local`, but does not generally exclude `.env.dev`, `.env.prod`, `.env.development`, or `.env.production`. Establish an ignore policy that excludes credential-bearing files while retaining examples before introducing those files. There is no root `.gitignore` covering future root-level local configuration.

Verification during this audit: **`npm run build` and `npm run lint` passed** for the starter. **`npx vitest run` failed** with “No test suite found” in both scientific files (zero tests). Build success does not establish simulation correctness, WebGL behavior, persistence, or roadmap completion. No fresh dependency install, browser suite, deployment, or target-hardware benchmark was performed.

## Assignment alignment and unresolved decisions

The [PA2 rubric](<Project Assignments/PA2/PA2.pdf>) is due **1 November 2026**. It requires revised plan and Vision documents with revision history and blue-font changes, a use-case model aligned with the Vision, detailed flows for each modeled use case, UI for at least three key use cases, weekly reports, and collaboration/tracking evidence. The submission directory/archive should follow `PA2-Group04` naming.

The following gaps are visible in the local artifacts:

- **Scope conflicts:** the PA2 plan still identifies Pendulum/Projectile Motion and excludes user account management; the pasted roadmap prioritizes Ohm's Law/Pendulum and introduces authentication/roles. The use-case diagram includes classes and administration despite the roadmap's scope exclusion. Reconcile these before implementing or claiming PA2 alignment.
- **Audience and navigation:** the Vision covers Grades 6–12 while the roadmap focuses on 10–12. The detailed guided use case has a distinct Open Lab entry, whereas the roadmap proposes a mode selector. Record the chosen release scope and navigation.
- **Use-case consistency:** diagram IDs, the UC-01–UC-22 list, and detailed UC02/UC04 sections use inconsistent mappings. Many listed use cases have headings only. The table of contents still contains shopping-cart/account template titles. Consolidate the model and provide flows for every use case retained in scope.
- **Pendulum bounds:** the large-angle alternative is titled >15° but its trigger says >20°. Agree one behavior and document the nonlinear model's limits. Preserve the explicit distinction between Reset Trial (keep recorded rows) and Restart Experiment (confirm before clearing rows).
- **Revision evidence:** the PA2 plan retains an 18 October revision history and the Vision still calls itself an initial PA1 document. Record actual PA2 changes and TA feedback resolutions. Blue-font submission formatting cannot be verified from these Markdown exports.
- **Reports and prototypes:** Week03/Week04 reports still show 5–11 and 12–18 October, rather than Sprint 2 weeks 19–25 October and 26 October–1 November. No revised PA2 UI files are present; the five tracked screenshots are under PA1. Link or include the revised screens and show their mapping to at least three key use cases.
- **Interview evidence:** PA0 asks for at least five interviews; the proposal lists four interview participants plus a 25-response survey. A survey is not automatically a fifth interview. Add the missing evidence or record the course staff's accepted alternative.

These are repository findings. External Jira activity, shared-drive artifacts, TA approval, and submission status were not verified.

## Roadmap and next steps

The pasted five-phase engineering sequence is useful, but its “Weeks 1–2 / PA2” label does not match the course calendar: PA2 is in Sprint 2. Use the dated course milestones when planning the remaining work.

| Course sprint | Dates (2026) | Planned milestone |
| --- | --- | --- |
| S1 — Inception | 5–18 October | PA0/PA1: proposal, initial plan/Vision, UI sketches |
| S2 — Elaboration | 19 October–1 November | PA2: reconcile scope, use cases and UI; implement runnable feasibility prototype and tooling |
| S3 — Elaboration | 2–15 November | PA3 / Build 1: architecture, first working experiment, controls, measurements, reference tests |
| S4 — Construction | 16–29 November | PA4 / Build 2: agreed Guided/Open Lab subset, instruments, graphs, integration tests |
| S5 — Construction | 30 November–13 December | PA5 / Build 3: regression, usability/performance evidence, stable demo and handoff |

PA3–PA5 descriptions above follow the local project plan; their assignment rubrics are not included in this checkout.

Recommended execution order:

1. Finish the PA2 scope/ID/UI/report reconciliation and record engine-selection evidence. Treat classroom features and accounts as explicit scope decisions.
2. Complete minimum engineering setup: runtime pin, build/lint/test scripts, meaningful scientific tests, Playwright smoke test, and functioning CI. Populate environment examples only for integrations actually used.
3. Implement one vertical experiment flow: curriculum → validated solver → 3D interaction → measurements → preserved multi-trial data → CSV export. Extend to the second flagship experiment once that works.
4. Add worksheets, versioned persistence, optional AI, secondary labs, and optimized assets within remaining capacity. Keep already-loaded core experiments usable when AI or network requests fail.

There is no need to reproduce every filename in the proposed tree immediately. Implemented boundaries and demonstrated behavior are stronger completion evidence than empty files.

## Team and project references

| Member | Primary role |
| --- | --- |
| Đặng Trần Tuấn Khôi | Project Manager, Business Analyst |
| Trần Thiên Phúc | Software Architect, Developer |
| Võ Quốc Linh | Backend Developer, Tester |
| Trần Đặng Lê Huy | UI/UX Designer, Frontend Developer |
| Nguyễn Văn Lê Bảo | Developer, Tester |

- [PA0 proposal and user research](<Project Assignments/PA0/PA0_PhysiX_Proposal.docx.md>)
- [PA2 project plan](<Project Assignments/PA2/01_Project_Plan/PhysiX_Project_Plan.docx.md>)
- [PA2 Vision](<Project Assignments/PA2/02_Vision/PhysiX_Vision.docx.md>)
- [PA2 use cases](<Project Assignments/PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.docx.md>)
- [PA1 UI screenshots](<Project Assignments/PA1/03_UI_Prototyping/screens/>)
- [Contributor instructions](AGENTS.md)
