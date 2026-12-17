# PhysiX — Interactive 3D Physics Laboratory

[![Status](https://img.shields.io/badge/Status-Build%203%20%2F%20PA5-blue.svg)](#status)
![Course](https://img.shields.io/badge/Course-CS300-green.svg)
[![Group](https://img.shields.io/badge/Group-04-orange.svg)](#team)
[![Release](https://img.shields.io/badge/Release-MVP%201.1-0B573F.svg)](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1)

> A browser-based physics laboratory where students operate 3D apparatus, take measurements and compare experimental results.

Developed by **Phy6 / Group 04** for **CS300 — Elements of Software Engineering**, Advanced Program in Computer Science (APCS), Faculty of Information Technology, University of Science, VNU-HCM.

PhysiX targets **Grade 11 Physics — Kết nối tri thức với cuộc sống**. The runnable MVP covers **Simple Pendulum** and **Ohm's Law**. Students and teachers use the same laboratory interface, with Vietnamese as the default language and a remembered VI/EN selector.

## Quick Links

- **Live application:** [physix.physix.workers.dev](https://physix.physix.workers.dev)
- **Source code:** [khoixdd/CS300-PhysiX](https://github.com/khoixdd/CS300-PhysiX)
- **Jira board:** [PhysiX / SCRUM](https://physix.atlassian.net/jira/software/projects/SCRUM/boards/1)
- **Published release baseline:** [MVP 1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1) and [release notes](docs/release/mvp-1.1-release-notes.md)
- **Getting started:** [Quickstart](#quickstart)
- **Current coursework and acceptance tracking:** [PA5 document register](<Project Assignments/PA5/README.md>)

## Quickstart

### 1. Prerequisites

- **Node.js 22.15.0**, pinned in [`.nvmrc`](.nvmrc), and **npm 10+**.
- **Git** to clone the repository.
- A desktop/laptop browser with **WebGL 2.0** for the 3D workspaces.

The basic laboratory runs without accounts, API keys or a separately running backend. Local installation requires access to the npm registry.

### 2. Clone and install

```bash
git clone https://github.com/khoixdd/CS300-PhysiX.git
cd CS300-PhysiX/physix-platform
npm ci
```

The application has two packages, `physix-platform/` and `physix-server/`, without a root npm workspace. Run each command in its indicated directory. The Cypress classroom exercise is a separate package under `labs/`.

### 3. Start the frontend

```bash
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`. Start from the experiment library and choose **Simple Pendulum** or **Ohm's Law**.

To build and preview the production frontend locally:

```bash
npm run build
npm run preview
```

### 4. Run the backend when needed

In another terminal, from the repository root:

```bash
cd physix-server
npm start
```

The API runs on `http://localhost:8787`; check `/api/health` for its configured mode. It uses Node's built-in modules and requires no dependency installation.

For local configuration, copy `physix-server/.env.example` to `physix-server/.env`. To point the browser adapter at this API, copy `physix-platform/.env.dev.example` to `physix-platform/.env.local`, retain `VITE_PHYSIX_API_URL=http://localhost:8787`, and restart Vite. See the [backend guide](physix-server/README.md) for endpoints and storage.

**Assistant integration status:** the backend proxy and browser adapter exist, but the current in-lab panels answer from built-in guidance. Connecting those panels to the live provider remains [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94). Configuring a key alone does not complete that UI integration.

The backend can call the provider when `PHYSIX_AI_PROVIDER_URL` and `PHYSIX_AI_API_KEY` are configured. Keep private keys in the server environment or Cloudflare secrets. Every `VITE_*` value is public browser configuration.

## Overview

PhysiX gives learners a prepared experiment workspace with instructions, apparatus and controls. They conduct the procedure, record measurements, inspect tables and graphs, and compare trials before drawing conclusions.

**Guided Lab** is the primary experience. A **bounded Open Lab** unlocks after the experiment's Guided assessment, allowing exploration of supported parameters and apparatus configurations. It does not support arbitrary combinations of equipment.

The MVP uses guest access. Accounts, cloud history, class management, grading, LMS integration and CSV export are outside the current scope. Other curriculum entries do not imply additional runnable experiments.

## Key Features

| Feature | Current implementation |
| --- | --- |
| **Experiment library** | Browse the curriculum catalog and enter the two implemented experiments. |
| **Simple Pendulum** | A prepared 3D workspace, manual release and stopwatch timing, six Guided trials, results and comparisons of length, mass and release angle. |
| **Ohm's Law** | A 3D circuit bench, wiring validation, ideal/realistic meter behavior, voltage sweeps, confirmed measurements and I–U graphs. |
| **Guided workflows** | Experiment-specific steps, parameter bounds and recoverable feedback for invalid or out-of-order actions. |
| **Open Lab** | Supported exploration within each experiment after its Guided assessment. |
| **Trial data and session recovery** | Recorded trial snapshots and same-tab reload recovery through browser `sessionStorage`. This is not cloud history. |
| **Shared workspace and camera** | Common instruction/control panels, workspace actions and bounded camera navigation across both labs. |
| **VI/EN interface** | Vietnamese default, a remembered language preference and localized experiment content; final language review remains tracked. |
| **Contextual guidance** | Both labs provide built-in instructions based on experiment state. The Pendulum setting suggestion requires confirmation and validation. Live AI panel integration remains incomplete. |
| **Custom backend** | Health endpoint, an advisory AI proxy and content-error report endpoints. Node stores reports in JSON files; production persistence requires an optional Workers KV binding. |

See the [PA5 Scope and Acceptance Matrix](<Project Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md>) for feature boundaries, use-case mapping and owners. Implementation does not by itself establish final acceptance.

## How It Works

```mermaid
flowchart LR
    User[Student or teacher] --> UI[Guided Lab / Open Lab]
    UI --> Validation[Validated experiment actions]
    Validation --> State[Authoritative simulation state]
    State --> Scene[3D apparatus and instruments]
    State --> Results[Measurements, tables and graphs]
    UI --> Guidance[Built-in contextual guidance]
    Adapter[Browser service adapter] --> API[Custom backend]
    API --> Provider[External AI provider]
```

The diagram shows the implemented boundaries. The in-lab guidance panels still need their live-provider connection. External AI cannot override the deterministic solvers or experiment validation.

### Primary user journeys

1. **Simple Pendulum:** choose the experiment, prepare a trial, release the bob, manually time the required oscillations, review/confirm the reading, then compare the recorded trials.
2. **Ohm's Law:** prepare a valid circuit, follow the Guided voltage sequence, inspect U and I, confirm measurements and compare the two conductors using the I–U results.
3. **Open Lab:** pass the experiment's Guided assessment, enter Open Lab and explore the supported setup while continuing to record measurements.

Detailed procedures and acceptance requirements are linked from the [PA4 baseline](<Project Assignments/PA4/README.md>) and [PA5 register](<Project Assignments/PA5/README.md>).

## Platform and Services

| Component | Technology | Responsibility |
| --- | --- | --- |
| **Browser application** | React, TypeScript, Vite, React Router | Experiment selection, Guided/Open Lab UI and workspace coordination. |
| **3D presentation** | Three.js, React Three Fiber, Drei | Laboratory scenes, cameras, apparatus and pointer interactions. |
| **Scientific core** | Pure TypeScript solvers and validation | Authoritative physics and measurements, independent of React and rendering. The pendulum uses a fixed 1 ms timestep. |
| **State and results** | Zustand, browser `sessionStorage`, SVG | Workflow state, trial snapshots, same-tab recovery and graphs. |
| **Backend** | Shared Fetch-API handler, Node.js local entry, Cloudflare Worker production entry | AI proxy, request validation, rate limits and content-error storage. |
| **External AI** | OpenAI-compatible API, configured for `gpt-4o-mini` | Provider adapter implemented; final live assistant integration and acceptance remain open. |
| **Production hosting** | Cloudflare Workers Static Assets and `/api/*` on one Worker | SPA and backend share one origin. Configuration: [`wrangler.jsonc`](wrangler.jsonc). |
| **Verification** | Vitest, `node:test`, Playwright, generated unit-testing agents | Scientific/unit/integration tests, browser workflows and separate unit/system coverage. |
| **Classroom UI exercise** | Cypress | Standalone 15-case / five-feature exercise, separate from the PA5 coverage requirements. |

Rapier is available for supported rigid-body use; it is not the authority for scientific measurements. Package manifests and lockfiles record the exact dependency versions.

## Testing and Quality Checks

After `npm ci`, run these commands from **`physix-platform/`**:

| Command | Purpose |
| --- | --- |
| `npm run lint` | ESLint checks. |
| `npm run format:check` | Formatting checks for frontend TypeScript source. |
| `npm run build` | TypeScript compilation and production build. |
| `npm test` | Default Vitest scientific, generated unit and integration suites. |
| `npm run test:scientific` | Scientific reference tests only. |
| `npm run test:unit` | Generate, run and report unit tests for both application packages, including unit coverage. |
| `npm run test:e2e` | Playwright browser workflows; starts a local production preview unless a deployment URL is configured. |
| `npm run test:e2e:ai` | Live AI assistant system scenarios (SCRUM-94): builds with a backend URL, starts `physix-server` and a stub OpenAI endpoint, then runs `tests/e2e/ai-assistant-live.spec.ts`. No key needed. |
| `npm run coverage:system` | Run Playwright against a source-mapped build and collect frontend system coverage separately from unit coverage. Includes the live AI scenarios; add `-- --no-ai` to skip them. |
| `npm run perf` | Measure performance after `npm run build`; record the environment when interpreting results. |
| `npm run smoke:deploy -- --app https://physix.physix.workers.dev` | Check the deployed site and its same-origin API. |

The browser suites default to installed Google Chrome. To use Playwright Chromium instead:

```bash
npx playwright install chromium
PHYSIX_E2E_CHANNEL=chromium npm run test:e2e
PHYSIX_E2E_CHANNEL=chromium npm run coverage:system
```

In **PowerShell**, set the environment variable separately:

```powershell
$env:PHYSIX_E2E_CHANNEL = "chromium"
npm run test:e2e
npm run coverage:system
```

Use `msedge` for installed Microsoft Edge. Set `PHYSIX_E2E_BASE_URL` to run `test:e2e` against a deployment. `coverage:system` runs its own local instrumented build.

Run the backend's direct tests from **`physix-server/`** with `npm test`. To check the real GPT-4o mini through a running server (deployed or local with the key in your shell only), run `node scripts/ai-live-smoke.mjs <base URL>` from `physix-server/`; it writes a JSON evidence file. For the separate Cypress exercise, follow [its install/run guide](labs/cypress-physix/README.md).

**Generated reports:** `test:unit` writes `physix-platform/reports/unit/` and regenerates the tracked frontend/backend unit cases. `coverage:system` writes `physix-platform/reports/system/`. Read the [unit-agent guide](physix-platform/scripts/test-agents/README.md) and [coverage scope](docs/test/PhysiX_Code_Coverage_Scope.md) before interpreting the results.

Recorded test counts and coverage belong to the commit and environment named in each report. They are not fresh results for the current checkout, and designed test cases are not automatically executed cases.

## Deployment

Production serves the frontend and `/api/*` through one Cloudflare Worker. Pushes to `main` trigger [verification, deployment and a live smoke test](.github/workflows/deploy-cloudflare.yml) when the required Cloudflare repository secrets are configured.

For local deployment setup, Wrangler commands, Worker secrets, optional feedback storage, Docker alternatives and rollback, follow the [Deployment Guide](docs/release/PhysiX_Deployment_Guide.md). The [backend guide](physix-server/README.md) explains the Node/Worker entries and their storage differences.

## Project Layout

```text
CS300-PhysiX/
├── .github/workflows/             CI, browser tests, Docker and Cloudflare deployment
├── Project Assignments/           PA0–PA5 coursework and document registers
├── docs/                          Management, requirements, design, test and release records
├── physix-platform/               Browser application package
│   ├── src/
│   │   ├── main.tsx / App.tsx     React entry and routing
│   │   ├── simulation-core/      Pure physics, validation and fixed-step loop
│   │   ├── experiments/          Pendulum and Ohm domain modules and registry
│   │   ├── rendering/            3D scenes, cameras and interaction controls
│   │   ├── components/lab/       Shared workspace components
│   │   ├── features/            Catalog, experiment workspaces and assistant panels
│   │   ├── store/                Application state and trial/session coordination
│   │   ├── content/              Curriculum metadata and localization
│   │   └── services/             Backend adapter and PDF report writer
│   ├── tests/                    Scientific, unit, integration and E2E suites
│   ├── scripts/                  Testing agents, coverage, performance and smoke tools
│   └── docs/                     Application engineering and physics notes
├── physix-server/                 Custom backend package
│   ├── src/                      Shared handler, Node/Worker entries and storage adapters
│   ├── tests/                    Backend tests and generated unit cases
│   ├── scripts/                  Cloudflare asset build tooling
│   └── README.md                 Backend configuration and API guide
├── labs/cypress-physix/           Standalone classroom automation exercise
├── wrangler.jsonc                Cloudflare production configuration
├── Dockerfile                    Frontend container build
├── docker-compose.*.yml           Local and production container alternatives
├── .nvmrc                        Shared Node.js version
├── AGENTS.md                     Contributor instructions
└── README.md                     Project overview, setup and navigation
```

## Documentation Index

| Deliverable / artifact | Location |
| --- | --- |
| **Project proposal and user research** | [PA0 proposal](<Project Assignments/PA0/PA0_PhysiX_Proposal.md>) |
| **Vision, Use Cases, SDP and test-design baseline** | [PA4 document register](<Project Assignments/PA4/README.md>) |
| **Current PA5 deliverables and remaining acceptance work** | [PA5 document register](<Project Assignments/PA5/README.md>) |
| **Software Architecture Document v2.7.1** | [SAD](<Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md>) |
| **PA5 scope and use-case/feature mapping** | [Scope and Acceptance Matrix](<Project Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md>) |
| **UI implementation update** | [UI Design v1.5 draft](<Project Assignments/PA5/PhysiX_UI_Design_v1.5.md>) |
| **System test report** | [Working report](<Project Assignments/PA5/PhysiX_System_Test_Report.md>) |
| **Automated testing report** | [Working report](<Project Assignments/PA5/PhysiX_Automated_Testing_Report.md>) |
| **Scientific validation** | [SCRUM-97 report](docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) |
| **Unit-testing agents and coverage** | [SCRUM-100 report](docs/test/SCRUM-100_Unit_Testing_Agents_Report.md) and [coverage scope/results](docs/test/PhysiX_Code_Coverage_Scope.md) |
| **Weekly reports and execution tracking** | [Week 9](<Project Assignments/PA5/Week09_Report.md>), [Week 10](<Project Assignments/PA5/Week10_Report.md>) and [Tracking](<Project Assignments/PA5/Project_Execution_and_Tracking.md>) |
| **Submission and individual interview preparation** | [Submission Checklist](<Project Assignments/PA5/PhysiX_PA5_Submission_Checklist.md>) and [Interview Preparation](<Project Assignments/PA5/PhysiX_PA5_Individual_Interview_Preparation.md>) |
| **Release and operations** | [MVP 1.1 release notes](docs/release/mvp-1.1-release-notes.md) and [Deployment Guide](docs/release/PhysiX_Deployment_Guide.md) |
| **Documentation library** | [docs/README.md](docs/README.md) |
| **Contributor guidance** | [AGENTS.md](AGENTS.md) |

Existing PA0–PA4 submissions retain their history. Current repository course updates are Markdown; formatted Word/Excel submissions are prepared separately on the team's Google Drive. Drafts and published releases do not establish customer or instructor acceptance.

## Status

**Current stage:** Build 3 / PA5, with published release baseline **MVP 1.1** and subsequent changes on `main`. Use the [PA5 register](<Project Assignments/PA5/README.md>) for dated code, test and document checkpoints.

- [x] Proposal, requirements and design artifacts for PA0–PA3.
- [x] Two 3D experiment workspaces and the Build 2 / PA4 baseline.
- [x] Published MVP 1.1, custom backend and Cloudflare deployment workflow.
- [x] Unit-testing agents, browser automation and separate coverage tooling.
- [ ] Complete and accept live Level 2 AI in both laboratory panels.
- [ ] Reconcile final use-case/scenario execution and coverage evidence on the accepted build.
- [ ] Close or document remaining scientific/usability findings and complete the user/teacher guides.
- [ ] Complete final presentation, individual preparation and the PA5 submission package.

Known boundaries include incomplete live AI integration, reference-hardware performance and Firefox/Safari verification still requiring evidence, and optional production feedback persistence. See the [release limitations](docs/release/mvp-1.1-release-notes.md#known-limitations), [scientific validation findings](docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and [PA5 tracking](<Project Assignments/PA5/Project_Execution_and_Tracking.md>) for their dated context.

### Historical setup audit

The **26 October 2026** starter/scaffold audit and earlier roadmap remain available in the [README snapshot before this rewrite](https://github.com/khoixdd/CS300-PhysiX/blob/a293860145588a7193c0095e39af0f44c846f429/README.md#historical-setup-audit--26-october-2026-superseded). For implementation history, see the [Build 1 source audit](docs/management/PhysiX_Build1_Source_Code_Audit_Report.md) and [Build 2 integration report](docs/management/PhysiX_Build2_Integration_Report.md). Those records describe their original dates, not the current application's readiness.

## Team

**Phy6 / Group 04 — CS300, APCS, University of Science, VNU-HCM**

| Student ID | Name | Primary responsibility |
| --- | --- | --- |
| `24125034` | Đặng Trần Tuấn Khôi | Project Manager, Product Owner and Business Analyst |
| `24125076` | Trần Thiên Phúc | Software Architecture, 3D Development, Integration and Deployment |
| `24125057` | Trần Đặng Lê Huy | UI/UX Design and Frontend Development |
| `24125053` | Nguyễn Văn Lê Bảo | Physics Development and Scientific Testing |
| `24125065` | Võ Quốc Linh | Backend/AI Development and Quality Assurance |

*Faculty of Information Technology — Advanced Program in Computer Science (APCS)*

*University of Science, VNU-HCM*
