# PhysiX SAD v2.7 — Sections 5 and 6 (released MVP)

| | |
| --- | --- |
| Source document | [PhysiX_SAD_v2.6.docx](<../../Project Assignments/PA4/PA4-Group04/PhysiX_SAD_v2.6.docx>) (PA4 submission; keep unchanged) |
| Jira | [SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34) · "Synchronize the deployment and implementation views in the SAD" |
| Author | Trần Thiên Phúc (Software Architect) |
| Status | Replacement text for the Word SAD v2.7 working copy. Apply it there **in blue** with the revision-history row below. This Markdown file does not by itself prove the Word formatting. |

## Revision history row (add to the SAD)

| Version | Date | Author | Description |
| --- | --- | --- | --- |
| 2.7 | ⟨date applied⟩ | Trần Thiên Phúc | SCRUM-34 (PA5 / Build 3). **Section 5** now describes the released deployment: one Cloudflare Worker deployed with Wrangler, with static assets at the edge, `/api/*` on the same origin, placement near the AI provider, the rate-limit binding, a server-only OpenAI key, HTTPS and caching headers, configuration artifacts, smoke tests, rollback and free-plan constraints. **Section 6** now matches the `mvp-1.0` source tree: the runtime-agnostic API handler shared by the Worker and the Node backend; rendering controls, materials, geometry and hooks; session persistence; the WebGL fallback; perf, smoke and deployment scripts; empty scaffolds marked; and the build, CI and release pipeline. The mail gateway is marked as not deployed. |

---

## 5. Deployment View

### 5.1 Overview and Deployment Strategy

PhysiX keeps Decision K1 (authoritative in-browser physics) and Decision K4 (two-tier lightweight data architecture), so all the following run in the student's browser:

- the RK4 pendulum integration, the DC circuit solver and the fixed 1 ms timestep;
- 3D rendering (Three.js, WebGL 2.0);
- Guided validation, measurements and trial records.

The server side is small: a health endpoint, the advisory Level 2 AI proxy, and an optional content-error store.

The released MVP is deployed as **one Cloudflare Worker named `physix`**, described by `wrangler.jsonc` at the repository root and published from the deployer's computer with the Wrangler CLI (`wrangler deploy`):

1. **Static assets.** `physix-platform/dist` (the SPA) is served by Workers Static Assets from the Cloudflare location nearest the visitor, without executing Worker code.
2. **API.** Requests to `/api/*` (`run_worker_first`) execute `physix-server/src/worker.js`, which delegates to the runtime-agnostic handler `physix-server/src/app.js`. The Worker is placed near the AI provider (`placement.region = aws:us-east-1`). It is the only component that holds a secret, the OpenAI key, stored as a Worker secret.

This topology was chosen over separately hosted frontend and backend containers for three reasons:

- **No cold start.** V8 isolates start in milliseconds, so the page and the API respond immediately even after idle periods.
- **One origin.** The page and the API share a host, so production needs no CORS, and the browser calls relative `/api/...` paths.
- **No dependency on the source-repository owner.** Deployment uses the deployer's own Cloudflare account and needs no Git integration.

**The laboratory never depends on the API.** If the API is slow, rate-limited or the AI provider fails, the client shows built-in guidance after at most 15 s. The experiment, stopwatch and records continue unaffected.

### 5.2 UML Deployment Diagram

Replace Figure 25 with a diagram generated from the PlantUML source below, or redraw it with the same nodes and links.

```plantuml
@startuml PhysiX_Deployment_mvp-1.0
skinparam componentStyle rectangle
node "Client Workstation\n«device»\nWindows 10 22H2 / 11, macOS 14+" as client {
  node "Web Browser\n«executionEnvironment»\nChrome/Edge 120+, Firefox 128+, Safari 17+\n(ES2022, WebGL 2.0)" as browser {
    artifact "PhysiX SPA\n(index.html, assets/*.js|css)" as spa
    artifact "sessionStorage / localStorage\n(worksheet, Ohm session, unlocks, language)" as storage
  }
  node "GPU «device»\nWebGL 2.0" as gpu
}
cloud "Cloudflare global network" {
  node "Edge location nearest the visitor\n«executionEnvironment» Workers Static Assets" as edge {
    artifact "physix-platform/dist\n+ _headers" as dist
  }
  node "Worker 'physix'\n«executionEnvironment» V8 isolate (workerd)\nplacement: near aws:us-east-1" as worker {
    artifact "worker.js → app.js\n(health, AI proxy, feedback)" as api
    artifact "AI_RATE_LIMITER\n(20 req / 60 s per IP)" as rl
    artifact "FEEDBACK_KV\n(optional Workers KV)" as kv
  }
}
cloud "OpenAI" {
  node "Chat Completions API\ngpt-4o-mini" as openai
}
browser --> edge : HTTPS 443 (TLS)\nGET /, /assets/*
browser --> worker : HTTPS 443, same origin\n/api/* REST/JSON\n15 s timeout → built-in guidance
worker --> openai : HTTPS 443\nAuthorization: Bearer <Worker secret>
spa ..> gpu : WebGL 2.0 draw calls
spa ..> storage : Web Storage API
api ..> rl : limit({ key: CF-Connecting-IP })
api ..> kv : get / put (if bound)
@enduml
```

### 5.3 Physical Node and Execution Environment Specifications

| Node | Type / stereotype | Runtime | Artifacts | Role |
| --- | --- | --- | --- | --- |
| Client Workstation | «device» | Windows 10 (22H2, 64-bit) or Windows 11; macOS 14 Sonoma or later (Vision v2.6) | Web browser | Student and teacher workstation running the laboratory |
| Web Browser | «executionEnvironment» | Chrome/Edge 120+, Firefox 128+, Safari 17+ with WebGL 2.0, as in Vision v2.6. SAD v2.6 listed Firefox 125+ and macOS 12+, which are corrected here. Verified for mvp-1.0: Chromium 156 and Edge 158 | SPA bundle | Runs the SPA, the solvers (1 ms fixed step) and rendering; renders on demand when idle (SCRUM-33). Shows a named-capability message if WebGL 2.0 is missing |
| Client GPU | «device» | Integrated or dedicated GPU | WebGL 2.0 context | Hardware-accelerated rendering |
| Cloudflare edge location | «executionEnvironment» Workers Static Assets | Cloudflare global network; TLS for `*.workers.dev` | `physix-platform/dist` (`index.html`, content-hashed `assets/*`), `_headers` | Serves the SPA from the location nearest the visitor. HTTPS enforced by the browsers' HSTS preload of `.dev` (plus an HSTS header); headers from `_headers`; static requests are free and unlimited and never execute the Worker |
| Worker `physix` | «executionEnvironment» V8 isolate (workerd) | Cloudflare Workers Free plan; compatibility date 2026-10-20; placement hint `aws:us-east-1` | `physix-server/src/worker.js`, `app.js`, `config.js`, `ai.js`, `pii.js`, `validation.js`, `rateLimit.js`, `kvStore.js` (no dependencies) | `/api/health`, advisory AI proxy `/api/ai/assist`, content-error reports `/api/feedback`. Holds the `PHYSIX_AI_API_KEY` secret. Bindings: `ASSETS`, `AI_RATE_LIMITER`, optional `FEEDBACK_KV` |
| OpenAI Chat Completions | External service | Cloud API | — | Model `gpt-4o-mini`; called only by the Worker |
| Node runtime (non-production) | «executionEnvironment» | Node 22 (`physix-server/src/index.js`); Docker `node:22-alpine` as the unprivileged `node` user | Same `app.js` handler, `jsonStore.js` | Local development, CI tests and the optional self-hosted container stack (`docker-compose.prod.yml`) |
| Mail Gateway | External service | — | — | **Not deployed in mvp-1.0.** Planned for Release 2 together with accounts and password reset |

### 5.4 Network Protocols and Interface Constraints

**Static delivery link (Client ↔ Cloudflare edge)**
- HTTPS (TLS) on port 443. The `.dev` TLD of `workers.dev` is on the browsers' HSTS preload list, so browsers never use plain HTTP. `Strict-Transport-Security: max-age=31536000` covers a custom domain.
- Caching policy (`physix-server/cloudflare/_headers`):
  - `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (content-hashed Vite chunks);
  - `/` and `/index.html`: `no-cache`, so a new release takes effect on the next visit;
  - ETags are generated by Cloudflare.
- Security headers on all static paths:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- The SPA uses hash routing (`/#/lab/...`). Unknown paths fall back to the SPA (`not_found_handling: single-page-application`).

**AI assistance link (Client ↔ Worker)**
- HTTPS REST with JSON payloads on port 443, on the **same origin** as the page.
- The production bundle is built in the `cloudflare` Vite mode, where `VITE_PHYSIX_API_URL=same-origin` (from the committed, public `physix-platform/.env.cloudflare`), so requests go to the relative `/api/...` path.
- CORS is not needed in production. Only origins in `PHYSIX_ALLOWED_ORIGINS` (the local Vite dev server) receive `Access-Control-Allow-Origin`.
- API responses carry:
  - `Cache-Control: no-store`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: no-referrer`
  - `Vary: Origin`
- Timeout and failure handling: strict 15 s timeout. On an error, HTTP 429 or a provider failure, the client shows deterministic built-in guidance without blocking the laboratory.
- Rate limiting: 20 assistant requests per 60 s per client IP, using the Workers Rate Limiting binding keyed on `CF-Connecting-IP`, which Cloudflare sets and clients cannot forge.
  - The count is approximate and kept per Cloudflare location.
  - **[NEEDS-VERIFICATION]** A school computer room usually shares one public IP, so a class shares the limit. Decide on a per-browser key or a higher limit (SCRUM-94).
- Payload limits enforced by the released handler:
  - request body ≤ 64 KB (HTTP 413);
  - question 1–2,000 characters;
  - `stepIndex` 0–50;
  - answer truncated to 2,000 characters.

  **[NEEDS-VERIFICATION]** SAD v2.6 specified question ≤ 500 characters and context ≤ 16 KB. Align the handler or the SAD as part of SCRUM-94.
- `/api/health` reports:
  - `ai: provider | built-in`, and the model when a provider is configured;
  - `storage: none | workers-kv | json-files`;
  - the deployed commit (`release`).

  It never reports the key. The response header `cf-placement` shows where the Worker ran.

**Upstream link (Worker ↔ OpenAI)**
- HTTPS (TLS 1.2+) on port 443 to `https://api.openai.com/v1/chat/completions`, model `gpt-4o-mini`.
- The key is read from the Worker secret and sent only in the `Authorization` header.
- The question and state summary are scrubbed of PII (email addresses, phone numbers, student IDs) before forwarding.
- Placement: OpenAI rejects traffic from unsupported territories (for example Hong Kong), so the Worker's fetch handler is placed near `aws:us-east-1` instead of the visitor's location.
  - Cloudflare documents where the Worker runs, not its egress IP, so each deployment is verified with the smoke test (`source=provider`).
  - A provider error or timeout degrades to built-in guidance (`degraded: true`).
- Waiting for the provider does not count toward the Worker's CPU limit.

**Client-internal interfaces**
- WebGL 2.0 context: driver calls for meshes and shaders. Frames are drawn on demand (state, label or camera changes, and settling animations), and continuously only while the pendulum swings.
- Web Storage API: `sessionStorage` holds the worksheet, the Ohm's Law session (confirmed rows, progress, answers) and the Open Lab unlocks; `localStorage` holds the language preference.

### 5.5 Minimum and Recommended Hardware Profiles

The table in SAD v2.6 §5.5 is unchanged.

**[NEEDS-VERIFICATION]** The Vision v2.6 performance reference environment is a Core i3 8th gen with 8 GB RAM, integrated graphics and 20 Mbps, while §5.5 lists a Core i3 6th gen with 4 GB as the minimum. Reconcile the two. Measured performance for mvp-1.0 is in the [SCRUM-33 report](../test/SCRUM-33_Performance_Accessibility_Report.md).

### 5.6 Deployment Configuration, Release and Operations (new)

| Artifact | Purpose |
| --- | --- |
| `wrangler.jsonc` | Worker definition: entry, compatibility date, static assets (directory, binding, `run_worker_first`, SPA fallback), placement, public `vars`, rate-limit binding, optional KV, observability, build command |
| `physix-server/scripts/build-cloudflare-assets.mjs` | Build step run by Wrangler: `npm run build:cloudflare`, copies `_headers`, refuses to deploy if the bundle contains a credential pattern, the key variable or the provider endpoint |
| `physix-server/cloudflare/_headers` | Static response headers (caching and security) |
| `physix-platform/.env.cloudflare` | Public Vite mode file: `VITE_PHYSIX_API_URL=same-origin` |
| `Dockerfile`, `physix-server/Dockerfile`, `docker-compose.prod.yml`, `.dockerignore` files | Optional self-hosted container stack (NGINX with the same headers, plus the Node API); also built and health-checked in CI |
| `physix-server/.env.example`, `physix-platform/.env.*.example` | Variable names only. Real `.env*` and `.dev.vars` files are git-ignored |
| `.nvmrc` | Node 22.15.0 |
| `physix-platform/scripts/smoke/deployment-smoke.mjs` | Deployment smoke test (`npm run smoke:deploy`) |
| `docs/release/PhysiX_Deployment_Guide.md` | Step-by-step deployment, configuration reference, verification, rollback, key rotation and limits |

**Environments**

| Environment | Page | API | AI |
| --- | --- | --- | --- |
| Development | `npm run dev` (Vite, port 5173) | `wrangler dev` (Worker, port 8787) or `npm start` (Node, port 8787), optional | Built-in, or provider via `.dev.vars` / shell variables |
| Self-hosted (optional) | NGINX container (port 80) | Node API container (port 8787) | Built-in, or provider via shell variable |
| Production (mvp-1.0) | Worker `physix` static assets (`https://physix.<account>.workers.dev`) | Same Worker, `/api/*` | Provider (`gpt-4o-mini`); key set with `wrangler secret put` |

**Secrets:** `PHYSIX_AI_API_KEY` exists only as an encrypted Worker secret. Every `VITE_*` value is public by design.

**Release:**
1. A reviewed pull request is merged to `main` and CI passes.
2. The deployer checks out that commit and runs `wrangler deploy --var PHYSIX_RELEASE:<commit>`.
3. The smoke test runs against the public URL.
4. The tested commit is tagged `mvp-1.0` and published as a GitHub release.

**Rollback:** `wrangler rollback [version-id]` (versions listed by `wrangler deployments list`).

**Workers Free-plan constraints (accepted for the MVP):**
- 100,000 Worker requests per day; static asset requests are free, unlimited and not counted.
- 10 ms CPU per request; provider waiting time is not CPU time.
- Content-error reports are stored only when a KV namespace is bound; otherwise `/api/feedback` returns 503.

---

## 6. Implementation View

### 6.1 Source Code Architecture and Layer Boundaries

The layered architecture (Decision K3) and its unidirectional dependencies are unchanged:

```text
[Simulation Core] ◄── [Experiment Domain] ◄── [Store & Adapters] ◄── [3D Rendering & UI Features]
```

Changes since SAD v2.6:

- **Experiment domain (`src/experiments/`):**
  - `ohms-law/ohmsLawSession.ts` serializes and validates the Ohm's Law session for `sessionStorage`; a malformed or inconsistent session is rejected as a whole.
  - `ohms-law/ohmsLawAnalysis.ts` evaluates the assessment.
  - `simple-pendulum/pendulumControls.ts` holds the control-locking rules.
- **Store (`src/store/`):** `useOhmsLawStore.ts` keeps confirmed rows, Guided progress and answers per browser session (SCRUM-96).
- **3D presentation (`src/rendering/`)** is now split by responsibility:
  - `controls/`: camera fit and room constraint, wire routing, `GuardedCanvas` (WebGL 2.0 probe, error boundary, context-loss handling), `SceneReadyMark` (User Timing mark for load measurement);
  - `instruments/`: procedural apparatus and labels;
  - `materials/`: procedural canvas textures, cached per page;
  - `geometry/`: lathe and slab builders;
  - `hooks/`: `useDisposable`.

  Rendering reads the simulation state; it does not compute physics.
- **Services (`src/services/`):** `aiAssistantService.ts` is the only network adapter.
  - It resolves `VITE_PHYSIX_API_URL`: unset means offline, `same-origin` means relative `/api`, and any other value is a base URL.
  - It returns built-in guidance when the variable is unset or a request fails.
  - Connecting it to the assistant panels is SCRUM-94.
- **Backend (`physix-server/`)** has one implementation and two entries:
  - `app.js`: the Fetch-API handler with routes, validation, PII scrubbing, rate-limit and storage injection, security headers and the health report;
  - `worker.js`: the Cloudflare entry, using the `CF-Connecting-IP` key, the rate-limit binding, `KvStore` and the static-asset fallthrough;
  - `index.js`: the Node `http` adapter, using the trusted-proxy client address, `JsonStore` and graceful `SIGTERM` handling.

  `config.js` imports no Node-only modules, so both runtimes share it.

### 6.2 Source Code Directory Tree (mvp-1.0)

Files marked *(scaffold)* are committed but empty: they hold no implementation and are not part of the release behavior.

```text
CS300-PhysiX/
├── wrangler.jsonc                      # Production deployment: Cloudflare Worker (assets + /api)
├── Dockerfile / .dockerignore          # Optional self-hosted frontend image (NGINX)
├── docker-compose.prod.yml / docker-compose.dev.yml
├── .nvmrc                              # Node 22.15.0
├── .github/workflows/                  # lint-and-format, ci-scientific-tests (incl. physix-server),
│                                       # ci-e2e-playwright, bundle-size-check, docker-build-and-push
├── docs/                               # Course artifacts, test reports, release/deployment guide
├── physix-platform/
│   ├── package.json / package-lock.json   # dev, build, build:cloudflare, lint, preview, test, test:e2e,
│   │                                      # perf, smoke:deploy
│   ├── .env.cloudflare                 # Public Vite mode file: VITE_PHYSIX_API_URL=same-origin
│   ├── vite.config.ts / vitest.config.ts / playwright.config.ts (PHYSIX_E2E_BASE_URL)
│   ├── tsconfig*.json / eslint.config.js / .prettierrc
│   ├── index.html
│   ├── scripts/
│   │   ├── perf/measure-performance.mjs        # Vision performance targets (SCRUM-33)
│   │   ├── smoke/deployment-smoke.mjs          # Deployment smoke test (SCRUM-34)
│   │   └── capture-ui-option-b.mjs, collect-ui-copy.mjs   # UI documentation helpers
│   ├── src/
│   │   ├── main.tsx / App.tsx / App.css / index.css
│   │   ├── app/router.tsx, app/providers/{Auth,Telemetry}Provider.tsx   # (scaffold)
│   │   ├── components/lab/{LanguageSwitcher,Modal,PeriodPlot}.tsx
│   │   ├── components/math/KatexFormula.tsx                            # (scaffold)
│   │   ├── content/
│   │   │   ├── labContent.ts, plannedExperiments.ts, localize.tsx, vi.ts
│   │   │   ├── catalog/{topics-index,apparatus-registry}.json           # (scaffold)
│   │   │   ├── experiments-json/grade-11-{ohms-law,simple-pendulum}.v1.json   # (scaffold)
│   │   │   └── schemas/*.schema.json                                   # (scaffold)
│   │   ├── experiments/
│   │   │   ├── registry.ts
│   │   │   ├── simple-pendulum/ index, pendulumModel, pendulumSolver, PendulumExperiment,
│   │   │   │                    pendulumAnalysis, pendulumGuidedSteps, pendulumControls
│   │   │   ├── ohms-law/ index, OhmsLawExperiment, ohmsLawAnalysis, ohmsLawFaults,
│   │   │   │             ohmsLawGuidedSteps, ohmsLawSession
│   │   │   ├── free-fall/FreeFallExperiment.ts                         # (scaffold)
│   │   │   └── light-refraction/RefractionExperiment.ts                # (scaffold)
│   │   ├── rendering/
│   │   │   ├── canvas/{CameraRig,GuidedSpotlightEffect,LabViewportCanvas}.tsx   # (scaffold)
│   │   │   ├── controls/ AspectCameraFit, RoomCameraConstraint, PortWireConnector, wirePath,
│   │   │   │             GuardedCanvas, webglSupport, SceneReadyMark
│   │   │   ├── geometry/labGeometry.ts
│   │   │   ├── hooks/useDisposable.ts
│   │   │   ├── instruments/ CircuitApparatus, PendulumApparatus, LabelSprite
│   │   │   ├── materials/labTextures.ts
│   │   │   └── scenes/ GuidedLabScene, OhmsLawLabScene, LaboratoryRoom, LabEnvironment,
│   │   │               BenchContactShadows, SceneDebug, sceneDebugModes,
│   │   │               labSceneConfig, ohmsLawLabConfig
│   │   ├── features/
│   │   │   ├── catalog/ ExperimentGrid, ExperimentIntroduction, ExperimentArtwork
│   │   │   ├── pendulum-workspace/ PendulumWorkspace.tsx, pendulum-workspace.css
│   │   │   ├── ohms-law-workspace/ OhmsLawWorkspace, OhmsIUPlot, OhmsSeriesTable,
│   │   │   │                       ohmsLawCopy.ts, ohms-law-workspace.css
│   │   │   ├── worksheet/ PendulumResults, OhmsLawResults, TrialDataTable, SessionSummaryExport;
│   │   │   │              SgkWorksheetDrawer.tsx (scaffold)
│   │   │   ├── ai-assistant/AiContextualChatSidebar.tsx; AiFloatingTrigger.tsx,
│   │   │   │                AiEquipmentPrepModal.tsx (scaffold)
│   │   │   ├── feedback/ReportFormulaIssueModal.tsx                    # (scaffold)
│   │   │   └── telemetry-charts/LiveMeasurementSidebar.tsx             # (scaffold)
│   │   ├── physics-rapier/ RapierWorldAdapter, collisions/contactEvents,
│   │   │                   constraints/jointBuilders                    # (scaffold)
│   │   ├── services/ pdfReportService.ts, aiAssistantService.ts;
│   │   │             experimentHistoryService.ts, supabaseClient.ts (scaffold, empty)
│   │   ├── simulation-core/
│   │   │   ├── contracts/Solver.ts; ApparatusGraph.ts, Experiment.ts (scaffold)
│   │   │   ├── loop/FixedTimestepAccumulator.ts (1 ms), StateInterpolator.ts
│   │   │   ├── solvers/ode/rk4Solver.ts; ode/verletSolver.ts (scaffold)
│   │   │   ├── solvers/electrical/ohmsLawSolver.ts
│   │   │   ├── solvers/analytical/kinematicsSolver.ts, optics/snellsLawRaytracer.ts (scaffold)
│   │   │   ├── validation/parameterBounds.ts; compatibilityMatrix.ts, guidedStepEvaluator.ts (scaffold)
│   │   │   └── error-models/                                           # (.gitkeep)
│   │   ├── store/ useWorksheetStore, useOhmsLawStore, useLocaleStore;
│   │   │          useAiAssistantStore, useLabModeStore, useSimulationStore, useTelemetryStore (scaffold)
│   │   └── utils/plotPoints.ts; performanceLogger.ts, unitsFormatter.ts (scaffold)
│   ├── docs/ physics/simple-pendulum-model.md, rendering/lab-scene-layout.md,
│   │         ui/design-system.md, verification/textbook-reference-log.md
│   └── tests/
│       ├── scientific/ pendulumOde, pendulumGuidedFlow, ohmsLawSolver, ohmsLawGuidedFlow
│       ├── integration/ guidedModeFlow, openLabAssembly, labSceneLayout, pendulumControls,
│       │                aiAssistantService
│       ├── e2e/ catalog, locale, pendulum-guided, ohms-law-guided, accessibility-rendering,
│       │        mvpDemoWalkthrough (skipped placeholder); support/{frameThrottle,bobControl}.ts
│       └── performance/                                                # (.gitkeep)
└── physix-server/                      # Node 22 / Workers ESM, zero runtime dependencies
    ├── Dockerfile / .dockerignore / .env.example / package.json / README.md
    ├── src/
    │   ├── app.js          # Fetch-API handler shared by both runtimes (routes, CORS, headers, health)
    │   ├── worker.js       # Cloudflare Worker entry (CF-Connecting-IP, rate-limit binding, KV, assets)
    │   ├── index.js        # Node http adapter (trusted-proxy client address, JsonStore, SIGTERM)
    │   ├── config.js       # Shared server-only configuration, origin normalization
    │   ├── ai.js           # OpenAI provider adapter + deterministic built-in guidance
    │   ├── pii.js, validation.js, rateLimit.js
    │   ├── jsonStore.js    # Node: atomic temp file + rename
    │   └── kvStore.js      # Worker: Workers KV collection store
    ├── cloudflare/_headers                 # Static-asset caching and security headers
    ├── scripts/build-cloudflare-assets.mjs # Wrangler build step (SPA build, headers, credential check)
    └── tests/ api.test.js (Node entry), worker.test.js (Worker entry with fake bindings)
```

### 6.3 Build, Test and Release Pipeline

- **Compilation:** `tsc -b && vite build`. Strict multi-project type checking runs before the Vite 8 (Rolldown) bundle is emitted. `npm run build:cloudflare` produces the same bundle in the `cloudflare` mode (same-origin API).
- **Code splitting:** the two lab workspaces and the Ohm's Law results are loaded with `React.lazy()`. Three.js, React Three Fiber and Drei sit in a shared lazily loaded chunk (about 1 MB minified) that only the lab routes fetch.
- **Assets:** textures are procedural canvases generated in the browser and cached per page, so there are no external image or font downloads.
- **Continuous integration** (`.github/workflows/`, working directories set explicitly):
  - lint and format;
  - scientific and integration tests (Vitest), plus the `physix-server` node:test suite (Node and Worker entries);
  - Playwright E2E against the production preview;
  - bundle-size check;
  - Docker build with container smoke tests for both images.
- **Deployment:** from the repository root, `wrangler deploy --var PHYSIX_RELEASE:<commit>` runs the build step, uploads only changed static assets, and publishes a new Worker version. The OpenAI key is managed separately with `wrangler secret put`.
- **Verification after deployment:**
  - `npm run smoke:deploy -- --app <URL> --expect-ai provider` runs the HTTPS, health/AI-mode, secret-exposure, lab-launch, Open Lab guard and AI-unavailable checks;
  - optionally, `PHYSIX_E2E_BASE_URL=<URL> npx playwright test` runs the full E2E suites against the deployment;
  - `npm run perf` measures the Vision performance targets.
- **Release:** the deployed and tested commit is tagged `mvp-1.0` and published as a GitHub release with the [release notes](../release/mvp-1.0-release-notes.md).
