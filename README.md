# PhysiX — Interactive 3D Physics Laboratory

[![Status](https://img.shields.io/badge/Status-Build%203%20%2F%20PA5-blue.svg)](#status)
![Course](https://img.shields.io/badge/Course-CS300-green.svg)
[![Group](https://img.shields.io/badge/Group-04-orange.svg)](#team)
[![Release](https://img.shields.io/badge/Release-MVP%201.1-0B573F.svg)](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1)

> A browser-based physics laboratory where students operate 3D apparatus, take measurements and compare experimental results.

Developed by **Phy6 / Group 04** for **CS300 — Elements of Software Engineering**, Advanced Program in Computer Science (APCS), Faculty of Information Technology, University of Science, VNU-HCM.

PhysiX targets **Grade 11 Physics — Kết nối tri thức với cuộc sống**. The runnable MVP covers **Simple Pendulum** and **Ohm's Law**. Students and teachers use the same laboratory interface, with Vietnamese as the default language and a remembered VI/EN selector.

## Quick Links

- **Live application:** [physix.physix.workers.dev](https://physix.physix.workers.dev) (Cloudflare Access sign-in required)
- **PA5 presentation, 29 December 2026:** [Slides](<Project Assignments/PA5/presentation/PhysiX_PA5_Presentation.pdf>) · [Speaking scripts and oral exam guides](<Project Assignments/PA5/presentation/talk-scripts/README.md>) · [Demo runbook](<Project Assignments/PA5/presentation/presentation-runbook.md>)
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

Both labs use the [assistant panel](physix-platform/src/features/ai-assistant/AssistantPanel.tsx) to send the question and current experiment context to `POST /api/ai/assist`. The [backend](physix-server/src/app.js) calls the configured provider. Built-in instructions remain available if the provider is unavailable.

The protected PA5 demo uses **Google Gemini Helium**. To match [the Worker configuration](wrangler.jsonc) locally, set `PHYSIX_AI_PROVIDER=gemini` and replace the model in `physix-server/.env` with `PHYSIX_AI_MODEL=gemini-helium`. Set `PHYSIX_AI_API_KEY` on the server and restart it. The [Gemini adapter](physix-server/src/config.js) builds its own endpoint. The local template defaults to a separate Chat Completions adapter that requires `PHYSIX_AI_PROVIDER_URL` and a key for live replies. Keep secrets in the server environment or Cloudflare secrets. Every `VITE_*` value is public.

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
| **Trial data and session recovery** | The browser stores confirmed trials in `sessionStorage` for same-tab recovery. See [SESSION-51](#pa5-test-results) for a known limit in long Pendulum sessions. |
| **Shared workspace and camera** | Common instruction/control panels, workspace actions and bounded camera navigation across both labs. |
| **VI/EN interface** | The app remembers the selected language. Both Pendulum modes lock switching from Run until Stop. Students can switch after stopping, before confirming the reading. |
| **Contextual guidance** | Both labs offer built-in instructions and a backend-connected assistant. Students must confirm supported setting changes, and the lab validates them before applying them. |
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
    UI --> Panel[Assistant panel]
    Panel <-->|Question and reply| Adapter[Browser service adapter]
    Adapter <-->|POST /api/ai/assist| API[Custom backend]
    API <--> Provider[Google Gemini Helium]
```

The [browser adapter](physix-platform/src/services/aiAssistantService.ts) sends the lab context to the backend. The assistant can explain a step or suggest an action. The deterministic solvers and experiment rules control the measurements and decide which actions are valid.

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
| **External AI** | Google Gemini Helium (`gemini-helium`) for the PA5 demo | The backend sends the question and lab context to Gemini. Live verification across both modes remains open under [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94). |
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
| `npm run test:e2e:ai` | Exercise the assistant UI and real backend with a simulated provider. No API key is needed. These tests do not verify live Gemini replies. |
| `npm run coverage:system` | Run Playwright against a source-mapped build and collect frontend system coverage separately from unit coverage. Pass `-- --no-ai` to skip assistant scenarios. |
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

Run backend tests with `npm test` from **`physix-server/`**. To exercise a running local server configured with a real provider, run `node scripts/ai-live-smoke.mjs http://localhost:8787` from the same directory. This sends live requests and writes a JSON evidence file. Check the in-lab UI separately. For the Cypress classroom exercise, follow the [Cypress guide](labs/cypress-physix/README.md).

**Generated reports:** `test:unit` writes `physix-platform/reports/unit/` and regenerates the tracked frontend/backend unit cases. `coverage:system` writes `physix-platform/reports/system/`. Read the [unit-agent guide](physix-platform/scripts/test-agents/README.md) and [coverage scope](docs/test/PhysiX_Code_Coverage_Scope.md) before interpreting the results.

### PA5 test results

The [SCRUM-32 v0.13 report](https://physix.atlassian.net/browse/SCRUM-32) dated 28 December 2026 keeps the original case results separate from later retests. Jira attachments require project access.

| Build | Scope | Recorded result |
| --- | --- | --- |
| `4bc5508` | [264 selected cases](docs/test/SCRUM-32_Execution_v0.12.md) | 186 passed, 38 failed and 40 were blocked. Of the 224 cases with local results, 59 require a Windows recheck. |
| `c185b8e` | [Deployed P24 retests and separate coverage runs](docs/test/SCRUM-32_Execution_2026-12-28.md) | The last two angles of 10° then 10° kept Open Lab locked. Using 10° then 5° unlocked it. Statement coverage reached 92.02% for unit tests and 84.56% for browser system tests. |
| `d601e01` | Local Linux retest, v0.13 rows 370–378 | Both P24 angle checks passed. **SESSION-51** still failed. Reloading after 50 Open Lab saves preserved all readings. After save 51, both the Guided and Open Lab tables were empty while Open Lab remained unlocked. |

Linh recorded the local retest observations in `Retest.csv`. A session reset removed the raw logs. The team still needs to verify session recovery on the deployed candidate. The approved test scope covers 264 cases. Release acceptance remains open.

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
| **Weekly reports and execution tracking** | [Week 9](<Project Assignments/PA5/Week09_Report.md>), [Week 10](<Project Assignments/PA5/Week10_Report.md>), [Week 11](<Project Assignments/PA5/Week11_Report.md>), [Week 12](<Project Assignments/PA5/Week12_Report.md>) and [Tracking](<Project Assignments/PA5/Project_Execution_and_Tracking.md>) |
| **Student and teacher resources** | [Student guide](docs/guides/Student.md), [teacher guide](docs/guides/Teacher.md) and [learner feedback](docs/guides/Walkthrough.md) |
| **PA5 rehearsal based on SCRUM-32 v0.13** | [20 slides and editable sources](<Project Assignments/PA5/presentation/README.md>), [team script](<Project Assignments/PA5/presentation/talk-scripts/PhysiX_PA5_Full_Team_Script.md>) and [shared Word materials](<Project Assignments/PA5/presentation/talk-scripts/Word/>) |
| **Submission and individual interview preparation** | [Submission Checklist](<Project Assignments/PA5/PhysiX_PA5_Submission_Checklist.md>) and [Interview Preparation](<Project Assignments/PA5/PhysiX_PA5_Individual_Interview_Preparation.md>) |
| **Release and operations** | [MVP 1.1 release notes](docs/release/mvp-1.1-release-notes.md) and [Deployment Guide](docs/release/PhysiX_Deployment_Guide.md) |
| **Documentation library** | [docs/README.md](docs/README.md) |
| **Contributor guidance** | [AGENTS.md](AGENTS.md) |

PA0–PA4 submissions retain their history. The team maintains coursework in Markdown and prepares formatted submissions separately on Google Drive. The presentation folder includes the PDF slides and shared Word rehearsal materials.

## Status

**Current stage:** Build 3 / PA5, with published release baseline **MVP 1.1** and subsequent changes on `main`. Use the [PA5 register](<Project Assignments/PA5/README.md>) for dated code, test and document checkpoints.

- [x] Proposal, requirements and design artifacts for PA0–PA3.
- [x] Two 3D experiment workspaces and the Build 2 / PA4 baseline.
- [x] Published MVP 1.1, custom backend and Cloudflare deployment workflow.
- [x] Unit-testing agents, browser automation and separate coverage tooling.
- [x] Connect both assistant panels to the backend and configure Gemini for the PA5 demo.
- [x] Prepare the slide deck, five speaking scripts and team oral exam materials.
- [ ] Verify live requests and context (F28/F29) in Guided and Open Lab for both experiments.
- [ ] Reconcile final use-case/scenario execution and coverage evidence on the accepted build.
- [ ] Review outstanding scientific and usability findings, including first-time use of Help.
- [ ] Time the team rehearsal, verify demo access and finalize the PA5 submission package.

The [scope matrix](<Project Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md>) records the provider change on 20 December. [Local Guided checks](docs/test/evidence/SCRUM-104-2026-12-19/README.md) cover both experiments. The team still needs live evidence for the full set of lab and mode combinations. See [scientific validation](docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and [PA5 tracking](<Project Assignments/PA5/Project_Execution_and_Tracking.md>) for the remaining checks.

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
