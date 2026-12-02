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
| 2.7 | ⟨date applied⟩ | Trần Thiên Phúc | SCRUM-34 (PA5 / Build 3): Section 5 now describes the released Render deployment: static site + Docker API service, HTTPS, CORS and caching headers, proxy-aware rate limiting, server-only OpenAI key, configuration artifacts, smoke tests, rollback, and free-plan constraints. Section 6 now matches the `mvp-1.0` source tree: rendering controls, materials, geometry and hooks; session persistence; WebGL fallback; perf and smoke scripts; empty scaffolds marked; build, CI and release pipeline. The mail gateway is marked as not deployed. |

---

## 5. Deployment View

### 5.1 Overview and Deployment Strategy

PhysiX keeps Decision K1 (authoritative in-browser physics) and Decision K4 (two-tier lightweight data architecture), so all the following run in the student's browser:

- the RK4 pendulum integration, the DC circuit solver and the fixed 1 ms timestep;
- 3D rendering (Three.js, WebGL 2.0);
- Guided validation, measurements and trial records.

The released MVP is therefore deployed as two independent units from one infrastructure-as-code file, `render.yaml` (a Render Blueprint) at the repository root:

1. **`physix` (Render Static Site).** Serves the compiled SPA (`physix-platform/dist`) from Render's global CDN over HTTPS. It has no server-side state and does not sleep.
2. **`physix-api` (Render Web Service, Docker, Singapore region).** Runs the custom Node.js 22 backend (`physix-server`): health, the advisory Level 2 AI proxy to OpenAI `gpt-4o-mini`, and the JSON content-error store. It is the only component that holds a secret (the OpenAI key).

**The laboratory never depends on the API.** If the API is asleep (free plan), unreachable or rate-limited, the client falls back to built-in guidance after at most 15 s, and the experiment, stopwatch and records continue unaffected. Both services deploy automatically from the `main` branch, but only for commits whose GitHub checks passed (`autoDeployTrigger: checksPass`). Each service rebuilds only when its own package changes (`buildFilter`).

### 5.2 UML Deployment Diagram

Replace Figure 25 with a diagram generated from the PlantUML source below, or redraw it with the same nodes and links.

```plantuml
@startuml PhysiX_Deployment_mvp-1.0
skinparam componentStyle rectangle
node "Client Workstation\n«device»\nWindows 10 22H2 / 11, macOS 14+" as client {
  node "Web Browser\n«executionEnvironment»\nChrome/Edge 120+, Firefox 128+, Safari 17+\n(ES2022, WebGL 2.0)" as browser {
    artifact "PhysiX SPA\n(dist: index.html, assets/*.js|css)" as spa
    artifact "sessionStorage\n(worksheet, Ohm session, unlock)" as storage
  }
  node "GPU «device»\nWebGL 2.0" as gpu
}
cloud "Render" {
  node "physix\n«Static Site»\nGlobal CDN, TLS" as cdn {
    artifact "physix-platform/dist" as dist
  }
  node "physix-api\n«Web Service» Docker\nnode:22-alpine, Singapore, free plan" as api {
    artifact "physix-server\n(src/index.js)" as server
    artifact "/app/data\n(JSON store, ephemeral)" as data
  }
}
cloud "OpenAI" {
  node "Chat Completions API\ngpt-4o-mini" as openai
}
browser --> cdn : HTTPS 443 (TLS)\nGET /, /assets/*
browser --> api : HTTPS 443 REST/JSON\nCORS: site origin only\n15 s timeout → built-in guidance
api --> openai : HTTPS 443\nAuthorization: Bearer <server-only key>
spa ..> gpu : WebGL 2.0 draw calls
spa ..> storage : Web Storage API
server ..> data : atomic temp file + rename
@enduml
```

### 5.3 Physical Node and Execution Environment Specifications

| Node | Type / stereotype | Runtime | Artifacts | Role |
| --- | --- | --- | --- | --- |
| Client Workstation | «device» | Windows 10 (22H2, 64-bit) or Windows 11; macOS 14 Sonoma or later (Vision v2.6) | Web browser | Student and teacher workstation running the laboratory |
| Web Browser | «executionEnvironment» | Chrome/Edge 120+, Firefox 128+, Safari 17+ with WebGL 2.0, as in Vision v2.6. SAD v2.6 listed Firefox 125+ and macOS 12+, which are corrected here. Verified for mvp-1.0: Chromium 156 and Edge 158 | `physix-platform/dist` | Runs the SPA, the solvers (1 ms fixed step) and rendering; renders on demand when idle (SCRUM-33). Shows a named-capability message if WebGL 2.0 is missing |
| Client GPU | «device» | Integrated or dedicated GPU | WebGL 2.0 context | Hardware-accelerated rendering |
| `physix` (Render Static Site) | «device» Edge CDN | Render CDN, TLS for `*.onrender.com` | `index.html`, content-hashed `assets/*` | Static delivery; HTTP→HTTPS redirect; response headers from `render.yaml`. Build: `npm ci && npm run build` on Node 22.15.0 |
| `physix-api` (Render Web Service) | «device» container | Docker `node:22-alpine`, unprivileged `node` user, port 10000, Singapore, free plan (sleeps after 15 min idle) | `physix-server/src/*` (no third-party dependencies) | Health (`/api/health`), advisory AI proxy (`/api/ai/assist`), content-error reports (`/api/feedback`). Holds `PHYSIX_AI_API_KEY` |
| OpenAI Chat Completions | External service | Cloud API | — | Model `gpt-4o-mini`; called only by `physix-api` |
| Mail Gateway | External service | — | — | **Not deployed in mvp-1.0.** Planned for Release 2 together with accounts and password reset |

### 5.4 Network Protocols and Interface Constraints

**Static delivery link (Client ↔ `physix`)**
- HTTPS (TLS) on port 443. Render redirects HTTP to HTTPS.
- Caching policy (from `render.yaml`):
  - `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (content-hashed Vite chunks);
  - `/` and `/index.html`: `no-cache`, so every visit revalidates the entry point and a new release takes effect immediately.
- Security headers on all paths:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- The SPA uses hash routing (`/#/lab/...`), so the host needs no rewrite rules.

**AI assistance link (Client ↔ `physix-api`)**
- HTTPS REST with JSON payloads on port 443.
- The browser learns the API address from the public build variable `VITE_PHYSIX_API_URL`. Render sets it from the API's `RENDER_EXTERNAL_URL`.
- CORS: only the origins in `PHYSIX_ALLOWED_ORIGINS` (the site's `RENDER_EXTERNAL_URL`) receive `Access-Control-Allow-Origin`. Responses carry `Vary: Origin`, `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
- Timeout and failure handling: strict 15 s timeout. If the API is unreachable, waking up, rate-limited (HTTP 429) or failing, the client shows deterministic built-in guidance without blocking the laboratory.
- Rate limiting: 20 assistant requests per minute per student. Behind Render's proxy every request arrives from the proxy address, so `PHYSIX_TRUST_PROXY=true` keys the limit on the first `X-Forwarded-For` hop. Without that setting the header is ignored, so it cannot be forged to bypass the limit.
- Payload limits enforced by the released server:
  - request body ≤ 64 KB;
  - question 1–2,000 characters;
  - `stepIndex` 0–50;
  - answer truncated to 2,000 characters.

  **[NEEDS-VERIFICATION]** SAD v2.6 specified question ≤ 500 characters and context ≤ 16 KB. Align the server or the SAD as part of SCRUM-94.
- `/api/health` reports `ai: provider | built-in`, the model when a provider is configured, and the deployed commit (`release`). It never reports the key.

**Upstream link (`physix-api` ↔ OpenAI)**
- HTTPS (TLS 1.2+) on port 443 to `https://api.openai.com/v1/chat/completions`, model `gpt-4o-mini`.
- The key is read from the server environment and sent only in the `Authorization` header.
- The question and state summary are scrubbed of PII (email addresses, phone numbers, student IDs) before forwarding.
- A provider error or timeout degrades to built-in guidance (`degraded: true`).

**Client-internal interfaces**
- WebGL 2.0 context: driver calls for meshes and shaders. Frames are drawn on demand (state, label or camera changes, and settling animations), and continuously only while the pendulum swings.
- Web Storage API: `sessionStorage` holds the worksheet, the Ohm's Law session (confirmed rows, progress, answers) and the Open Lab unlocks; `localStorage` holds the language preference.

### 5.5 Minimum and Recommended Hardware Profiles

The table in SAD v2.6 §5.5 is unchanged.

**[NEEDS-VERIFICATION]** The Vision v2.6 performance reference environment is a Core i3 8th gen with 8 GB RAM, integrated graphics and 20 Mbps, while §5.5 lists a Core i3 6th gen with 4 GB as the minimum. Reconcile the two. Measured performance for mvp-1.0 is in the [SCRUM-33 report](../test/SCRUM-33_Performance_Accessibility_Report.md).

### 5.6 Deployment Configuration, Release and Operations (new)

| Artifact | Purpose |
| --- | --- |
| `render.yaml` | Blueprint for both services: region, plan, branch, auto-deploy, build filters, health check, environment variables and static headers |
| `physix-server/Dockerfile`, `physix-server/.dockerignore` | API image: `node:22-alpine`, `NODE_ENV=production`, unprivileged user; keeps `.env` and `data/` out of the image |
| `Dockerfile`, `.dockerignore`, `docker-compose.prod.yml` | Local or self-hosted production-like stack (NGINX with the same caching and security headers, plus the API) |
| `physix-server/.env.example`, `physix-platform/.env.*.example` | Variable names only. Real `.env*` files are git-ignored |
| `.nvmrc` | Node 22.15.0 for development and the static build |
| `physix-platform/scripts/smoke/deployment-smoke.mjs` | Deployment smoke test against the public URLs (`npm run smoke:deploy`) |
| `docs/release/PhysiX_Deployment_Guide.md` | Step-by-step deployment, configuration reference, verification, rollback and key rotation |

**Environments**

| Environment | Frontend | API | AI |
| --- | --- | --- | --- |
| Development | `npm run dev` (Vite, port 5173) | `npm start` in `physix-server` (port 8787), optional | Built-in, or provider via shell variables |
| Local production-like | NGINX container (port 80) | API container (port 8787) | Built-in, or provider via shell variable |
| Production (mvp-1.0) | Render Static Site `physix` | Render Web Service `physix-api` | Provider (`gpt-4o-mini`); key in the Render dashboard |

**Secrets:** `PHYSIX_AI_API_KEY` exists only as a Render environment variable (`sync: false`), so it is entered in the dashboard and never stored in Git. Every `VITE_*` value is public by design.

**Release:** a reviewed pull request is merged to `main` and CI passes. Render then deploys automatically. The smoke test runs against the public URLs, and the tested commit is tagged `mvp-1.0` and published as a GitHub release.

**Rollback:** redeploy an earlier deploy from the Render dashboard, or revert on `main`.

**Free-plan constraints (accepted for the MVP):**
- The API cold start takes about 30–60 s after 15 minutes idle. The lab is unaffected and the assistant falls back to built-in guidance.
- `/app/data` is ephemeral (no persistent disk), so content-error reports do not survive a restart. Durable storage requires a paid disk.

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
- **Services (`src/services/`):** `aiAssistantService.ts` is the only network adapter. It normalizes `VITE_PHYSIX_API_URL` and returns built-in guidance when the variable is unset or a request fails. Connecting it to the assistant panels is SCRUM-94.
- **Backend (`physix-server/`):** proxy-aware client address for rate limiting, origin normalization, health that reports AI mode and release, security headers, and graceful shutdown on `SIGTERM`.

### 6.2 Source Code Directory Tree (mvp-1.0)

Files marked *(scaffold)* are committed but empty: they hold no implementation and are not part of the release behavior.

```text
CS300-PhysiX/
├── render.yaml                         # Production deployment (Render Blueprint)
├── Dockerfile / .dockerignore          # Frontend NGINX image (local/self-hosted production)
├── docker-compose.prod.yml / docker-compose.dev.yml
├── .nvmrc                              # Node 22.15.0
├── .github/workflows/                  # lint-and-format, ci-scientific-tests, ci-e2e-playwright,
│                                       # bundle-size-check, docker-build-and-push
├── docs/                               # Course artifacts, test reports, release/deployment guide
├── physix-platform/
│   ├── package.json / package-lock.json   # dev, build, lint, preview, test, test:e2e, perf, smoke:deploy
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
└── physix-server/                      # Node 22 ESM, zero dependencies
    ├── Dockerfile / .dockerignore / .env.example / package.json / README.md
    ├── src/ index.js (routes, CORS, security headers, proxy-aware client address, SIGTERM),
    │        config.js (server-only env, origin normalization), ai.js (provider + built-in),
    │        pii.js, rateLimit.js, jsonStore.js, validation.js
    └── tests/api.test.js               # node:test: API, health/AI mode, CORS, proxy rate limit, store
```

### 6.3 Build, Test and Release Pipeline

- **Compilation:** `tsc -b && vite build`. Strict multi-project type checking runs before the Vite 8 (Rolldown) bundle is emitted.
- **Code splitting:** the two lab workspaces and the Ohm's Law results are loaded with `React.lazy()`. Three.js, React Three Fiber and Drei sit in a shared lazily loaded chunk (about 1 MB minified) that only the lab routes fetch.
- **Assets:** textures are procedural canvases generated in the browser and cached per page, so there are no external image or font downloads.
- **Continuous integration** (`.github/workflows/`, working directories set explicitly):
  - lint and format;
  - scientific and integration tests (Vitest), plus the `physix-server` node:test suite;
  - Playwright E2E against the production preview;
  - bundle-size check;
  - Docker build with a container smoke test.
- **Deployment:** Render builds the static site (`npm ci && npm run build`, Node 22.15.0) and the API image (`physix-server/Dockerfile`) when a commit on `main` has passed its checks. `buildFilter` limits rebuilds to the changed package.
- **Verification after deployment:**
  - `npm run smoke:deploy` runs the HTTPS, health/AI-mode, CORS, secret-exposure, lab-launch, Open Lab guard and AI-unavailable checks;
  - optionally, `PHYSIX_E2E_BASE_URL=<site> npx playwright test` runs the full E2E suites against the deployment;
  - `npm run perf` measures the Vision performance targets.
- **Release:** the tested commit is tagged `mvp-1.0` and published as a GitHub release with the [release notes](../release/mvp-1.0-release-notes.md).
