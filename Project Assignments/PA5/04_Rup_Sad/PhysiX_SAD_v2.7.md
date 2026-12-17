# PhysiX — Software Architecture Document

| | |
| --- | --- |
| Version | **2.7.1** (PA5 / Build 3; minor revision of 2.7 — see the Revision History) |
| Date | 08/Dec/2026 documentation synchronization; architecture revision 07/Dec/2026 (2.7: 03/Dec/2026) |
| Previous version | [2.6, PA4 submission](<../../PA4/PA4-Group04/PhysiX_SAD_v2.6.docx>) |
| Team | Phy6 (Group 04), CS300 — Elements of Software Engineering |
| Software baselines | Published [mvp-1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1), code `50fc977`; subsequent inspected/deployed main `317e533` at <https://physix.physix.workers.dev>. Historical release/test sections retain their original dates; this metadata update grants no final acceptance |

> **About this file.** v2.7 was produced by converting the Word SAD v2.6 with pandoc 3.10.2 (text, tables, formulas and figures preserved; figures are in [media/](media/)) and then revising it. Every revised passage is marked “*[Revised in v2.7]*”, and Sections 5 and 6 are revised as a whole. The team keeps this Markdown file as the repository copy of the SAD; the formatted Word submission (with revisions in blue) is maintained separately on the team’s Google Drive.

## Revision History

<table>
<colgroup>
<col style="width: 15%" />
<col style="width: 10%" />
<col style="width: 58%" />
<col style="width: 15%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Date</strong></th>
<th style="text-align: center;"><strong>Version</strong></th>
<th style="text-align: center;"><strong>Description</strong></th>
<th style="text-align: center;"><strong>Author</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: center;">09/Nov/2026</td>
<td style="text-align: left;">1.0</td>
<td style="text-align: left;">Initial PA3 architecture document for the approved PhysiX demo scope.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">12/Nov/2026</td>
<td style="text-align: left;">2.0</td>
<td style="text-align: left;">Comprehensive architectural overhaul addressing instructor feedback: restructured Logical View using Simon Brown’s C4 Model (Context, Container, Component, Code/Class); unified 15+5 curriculum experiments under a standardized modular Experiment Framework; added detailed internal/external interface protocols; designed a dedicated lightweight File System &amp; JSON Data Architecture (explaining why no heavy RDBMS is required) with ERD and JSON schemas; separated and expanded high-detail modular Class Diagrams with complete attributes, methods, and relationships.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">13/Nov/2026</td>
<td style="text-align: left;">2.1</td>
<td style="text-align: left;">Architectural refinement aligning strictly with FIT HCMUS lecture slides LN06 (Architectural styles, formal design decision templates, NFR trade-offs), LN07 (UML standard notations, C4 best practices with diagram titles, typed nodes, protocol-annotated arrows, and diagram legends), Team Handbook VI (K1–K9 decisions, 8-question component checklist, 6-trial manual timing workflow), and Use-Case Specs v2.3. Tagged all components and classes with explicit implementation status ([Implemented], [Designed for Build 1], [Future / Deferred]). Added Guided Lab State Machine Diagram.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">14/Nov/2026</td>
<td style="text-align: left;">2.2</td>
<td style="text-align: left;">Full defect resolution and cross-document reconciliation: (1) Replaced Section 3 flowchart with standard UML Use-Case Diagram matching Use-Case Specs v2.3; added Teacher vs Student role differentiation and corrected Open Lab unlock criteria to 6 trials + assessment pass; (2) Redrew C4 Level 1 Context Diagram as a clean single system boundary with human actors, External AI, and Email Notification Service (moving CDN/Client OS boxes strictly to Container Level 2); (3) Synchronized Simple Pendulum parameters (l=0.5/1.0/0.8m, m=100/50/200g, angle=10°/5°, g=9.8, no mid-trial error feedback) and Ohm’s Law (Conductors X/Y, 5 points, DC 0-12V, dual realistic/ideal meter model); (4) Extended Section 4.5 Data Architecture with Release 2 server JSON store entities (USER_ACCOUNT, SAVED_EXPERIMENT_HISTORY, CONTENT_ERROR_REPORT, PASSWORD_RESET_TOKEN, GUIDED_COMPLETION_RECORD) and added Section 4.4 classes for Account, History, Report, and Export.</td>
<td style="text-align: left;">TTPhuc, NVLBao, VQLinh</td>
</tr>
<tr>
<td style="text-align: center;">15/Nov/2026</td>
<td style="text-align: left;">2.3</td>
<td style="text-align: left;">Consistency fixes after the Product Owner decisions of 15/Nov/2026: (1) re-baselined all implementation status tags against the main branch and added the [Prototype] status and the mapping table in §1.4.1; design elements without code were changed from [Implemented] to [Designed for Build 1]; (2) removed photogate and automatic cycle counting: the period is measured only with the manual stopwatch (UC03.1.2); (3) removed Teacher Demo Mode: teachers use the same interface and use cases as students; (4) Open Lab is unlocked per experiment for the current browser session, guests included; (5) reduced export scope to the PDF lab report (UC08, Release 2); CSV, PNG and .physix moved to proposed future scope; (6) corrected the storage wording against Decision K4, the React/Zustand versions, the reference links, the module numbering of Diagram 3.1, and replaced «precedes» with notes; (7) left Sections 5 and 6 blank for PA3 as required by the template.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">15/Nov/2026</td>
<td style="text-align: left;">2.3.1</td>
<td style="text-align: left;">Section 4.5.4: replaced the photogate/automatic cycle-count example with the six-trial plan and the manual Start timer → Stop timer → confirm-row flow; Section 4.4.2: replaced deleteTrial() with discardPendingTrial() so confirmed Guided rows cannot be deleted; Diagram 3.3 and Section 3.1.3: the AI confirmation step is an «extend» of UC05 that occurs only when the AI proposes a setting change.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">15/Nov/2026</td>
<td style="text-align: left;">2.3.2</td>
<td style="text-align: left;">Section 2.2 and Decision K3: stated one primary style (Layered, n-tier, client–server); the repository, publish–subscribe and pipes-and-filters patterns are described as tactics inside layers, and microservices was added as a rejected alternative. Section 4.3.5.7: redrew the Guided state machine without the 5% error gate (Retry, Next trial and Confirm measurements as in UC03.1.2); Sequence Diagram 3: corrected the trial 1 values and removed error display during collection. Section 4.5 renamed as the DB component. Module 5 diagram: experiment groups drawn as rectangles instead of use cases.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">15/Nov/2026</td>
<td style="text-align: left;">2.3.3</td>
<td style="text-align: left;">Section 3: aligned three use-case labels with the Use-Case Specification v2.5 and referenced its Section 2.24 for the included and extending use cases. Section 4: fixed Mermaid syntax so that all 18 diagrams render (quoted edge labels, line breaks as<br />
, no semicolons in sequence messages).</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">15/Nov/2026</td>
<td style="text-align: left;">2.4</td>
<td style="text-align: left;">Data persistence (Section 4.5): Tier 2 limited to the browser session (no guest history); ERD and dictionary extended with SAVED_TRIAL_SNAPSHOT and the relationships WORKSHEET_SESSION–SAVED_EXPERIMENT_HISTORY and TRIAL_RECORD–SAVED_TRIAL_SNAPSHOT; removed studentDisplayName and the cross-session Open Lab unlock; added the History read-back path with an example; moved the .physix format to proposed scope and removed exportToJson(). AI adapter (Sections 2.5, 4.3, 4.4.5): timeout aligned with UC05 (15 s), provider selection marked as pending, one rate limit (20 req/min/IP), added the request/response contract and three AI test scenarios. Ohm’s law (Section 3.3.2): fixed X = 20 Ω and Y = 100 Ω, the five source settings, a reference table of displayed readings and the assessment rule.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">22/Nov/2026</td>
<td style="text-align: left;">2.5</td>
<td style="text-align: left;">PA4 Architectural Completion: (1) Added Section 5 (Deployment View) with formal UML Deployment Diagram, physical node definitions, network protocols, hardware profiles, and runtime topologies; (2) Added Section 6 (Implementation View) documenting the verified source code structure, layer boundaries, unidirectional dependency flow, directory layout matching the working v2 software baseline, and Vite compilation pipeline.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">22/Nov/2026</td>
<td style="text-align: left;">2.5.1</td>
<td style="text-align: left;">Code-to-document reconciliation after the Sprint 4 source review: (1) fixed the simulation timestep to the committed value <span class="math inline"><em>d</em><em>t</em> = 1 <em>m</em><em>s</em></span> (1000 Hz) and removed the unsupported 120 Hz / 8.333 ms clock claims in Sections 1.4, 2.1-2.3, 4.3, 4.4 and 5; (2) corrected the implementation status of the Ohm’s Law circuit solver and experiment model from [Designed for Build 1] to [Implemented] (they are covered by tests/scientific/ohmsLawSolver.test.ts and tests/integration/guidedModeFlow.test.tsx), added the matching rows to the Section 1.4.1 baseline, and removed the obsolete note that the Ohm’s Law test file was only a placeholder; (3) corrected the file references (rk4Solver.ts, pendulumModel.ts, localize.tsx, aiAssistantService.ts, ExperimentGrid.tsx) in Sections 6.1-6.2; (4) repaired the broken reference links and version numbers in Section 1.5 and aligned the Use-Case Specification reference with v2.5.1; (5) rewrote the Section 6.2 directory tree against the files tracked on the main branch and marked every committed placeholder file as <em>(scaffold)</em>.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">23/Nov/2026</td>
<td style="text-align: left;">2.5.2</td>
<td style="text-align: left;">Replaced the rejected Supabase/BaaS direction with an implemented custom backend: added physix-server/ (Node.js 22, zero dependencies) with the contextual AI proxy (PII scrubbing, 20 req/min, provider fallback), atomic JSON error-report store and six node:test tests; added aiAssistantService.ts as the browser adapter with deterministic offline fallback; removed the Supabase dependency, empty scaffold and unused chart dependencies. Reconciled documentation: corrected AI proxy and backend status tags, container/deployment diagrams, PDF writer name and status, residual 8.333 ms/240 Hz claims, TypeScript 5.x references, curriculum JSON filenames (Grade 11), Open Lab scene wording, and the SAD §6.2 tree. Updated README and AGENTS.md to the Build 2 + custom-backend baseline.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">29/Nov/2026</td>
<td style="text-align: left;">2.6</td>
<td style="text-align: left;">Sprint 4 task “Connect AI Assistant to Live Experiment State”: (1) recorded the team decision of 29/Nov/2026 to use OpenAI GPT-4o mini (gpt-4o-mini) instead of the Google Gemini API in Decision K5, §1.3, §3.1.1, §4.1, §4.2, §4.4.5, §5.2–5.4 and Figures 8, 9, 13, 22 and 25; (2) replaced the step-index context with the live-experiment context contract (experiment, laboratory mode, current Guided step in Guided mode only, settings, readings, confirmed trials, pending reading, interaction state, language) and aligned the endpoint with the implemented POST /api/ai/assist; (3) added the per-experiment context mapping for the Simple Pendulum and Ohm’s Law, the AI interaction lock states, the suggestion allow-list and revalidation pipeline, the request/response state machine, grounding rules against fabricated values and the model configuration; (4) extended the AI test scenarios with T-AI-04 to T-AI-15, mapped to the task acceptance criteria; (5) updated the AI proxy rows of the container tables to the implemented physix-server (Node.js 22, built-in http) and added the AI panel row to the §1.4.1 baseline; (6) aligned the references with Vision 2.5 and Use-Case Specification 2.9.</td>
<td style="text-align: left;">Phy6 (Group 04)</td>
</tr>
<tr>
<td style="text-align: center;">03/Dec/2026</td>
<td style="text-align: left;">2.7</td>
<td style="text-align: left;">PA5 / Build 3 (SCRUM-34, with the Sprint 5 results of SCRUM-33 and SCRUM-96): (1) rewrote Section 5 for the released deployment: one Cloudflare Worker (static assets at the edge, /api/* on the same origin, placement near the AI provider, rate-limit binding, Worker secret for the OpenAI key, caching and security headers, automatic deployment from main, smoke tests, rollback, free-plan constraints) and replaced Figure 25 with a Mermaid deployment diagram, and redrew Figure 9 (container diagram) with the released containers and status tags; (2) re-baselined Section 6 against the mvp-1.0 source tree (runtime-agnostic API handler shared by the Worker and the Node backend, rendering controls/materials/geometry/hooks, Ohm's Law session persistence, WebGL 2.0 fallback, perf/smoke/deployment scripts, empty scaffolds marked) and the build, CI and release pipeline; (3) updated the implementation status baseline (§1.4, §1.4.1) to 03/Dec/2026, the static host, client storage and AI proxy rows of the container tables (§4.2, §4.3), Decision K5 implications, the Tier 2 browser storage keys (§4.5.2) and the references (§1.5) to the PA4 document set; (4) aligned client platforms and browser versions with Vision v2.6; (5) recorded the decisions of 03/Dec/2026: browser-session persistence for every experiment (Simple Pendulum added), assistant questions limited to 500 characters, the minimum hardware profile aligned with the Vision reference computer, per-tab rate limiting with a per-IP ceiling, and the Ohm’s Law assistant panel. Revised passages are marked “[Revised in v2.7]”.</td>
<td style="text-align: left;">Trần Thiên Phúc</td>
</tr>
<tr>
<td style="text-align: center;">07/Dec/2026</td>
<td style="text-align: left;">2.7.1</td>
<td style="text-align: left;">Minor revision for the laboratory UX update (commit d479490), marked *[Revised in v2.7.1]*: (1) Ohm's Law wiring is diagnosed by one node-based module, <code>circuitDiagnosis.ts</code>, used by both the readiness check and the solver; it names each specific fault (short circuit, bypass, ammeter in parallel, voltmeter in series, loose terminal, part missing from the loop, reversed ammeter or voltmeter, swapped source leads, misplaced voltmeter) and accepts any valid series order (Sections 1.4.1, 4.4.1, 6); (2) both 3D labs use one camera controller, <code>LabCameraControls</code> (free orbit, bounded pan, room collision, reset to the default view; orbiting pauses only while the bob is held), with a closer default pendulum view (Sections 1.4.1, 6); (3) both workspaces use one shared shell in <code>src/components/lab/workspace/</code> with collapsible instruction and control panels (Section 6); (4) updated the source tree and the test counts (415 Vitest tests).</td>
<td style="text-align: left;">Trần Thiên Phúc</td>
</tr>
<tr>
<td style="text-align: center;">08/Dec/2026</td>
<td style="text-align: left;">2.7.1 documentation synchronization</td>
<td style="text-align: left;">Updated release/main metadata and the current Test Plan reference; retained the 7 December architecture and historical execution baselines. Current UI implementation is described in the PA5 UI v1.5 draft. Agent/coverage evidence at 89b2e61 remains separate from main 317e533 and pending reviewer acceptance. No new architecture decision, measurement or customer approval is asserted.</td>
<td style="text-align: left;">AI-assisted preparation for Khôi; technical review remains with the responsible owners</td>
</tr>
<tr>
<td style="text-align: center;">13/Dec/2026</td>
<td style="text-align: left;">2.7.1 source-tree correction</td>
<td style="text-align: left;">Section 6.2 source tree: removed the two empty reserved placeholders, <code>src/simulation-core/error-models/</code> (instrument-uncertainty models, never scoped) and <code>tests/performance/</code> (performance is measured by <code>npm run perf</code>, see the SCRUM-33 report), which were deleted from the repository. No architecture or behaviour change.</td>
<td style="text-align: left;">Trần Thiên Phúc</td>
</tr>
</tbody>
</table>

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Scope](#12-scope)
  - [1.3 Architectural Approach (C4 Model & UML Standards)](#13-architectural-approach-c4-model--uml-standards)
  - [1.4 Definitions, Abbreviations and Status Conventions](#14-definitions-abbreviations-and-status-conventions)
  - [1.5 References and Traceability](#15-references-and-traceability)
- [2. Architectural Goals, Styles, and Decisions](#2-architectural-goals-styles-and-decisions)
  - [2.1 Architectural Goals](#21-architectural-goals)
  - [2.2 Architectural Style Classification (LN06 Alignment)](#22-architectural-style-classification-ln06-alignment)
  - [2.3 Formal Architectural Design Decisions (K1–K6)](#23-formal-architectural-design-decisions-k1k6)
  - [2.4 Non-Functional Requirements (NFR) Trade-Off Matrix](#24-non-functional-requirements-nfr-trade-off-matrix)
  - [2.5 Technical Constraints and Implementation Baselines](#25-technical-constraints-and-implementation-baselines)
- [3. Use-Case Model and Curriculum Framework](#3-use-case-model-and-curriculum-framework)
  - [3.1 Use-Case Model Overview & Actor Hierarchy](#31-use-case-model-overview--actor-hierarchy)
  - [3.2 Unified Experiment Architecture (“15+5” Reconciliation)](#32-unified-experiment-architecture-155-reconciliation)
  - [3.3 Core Demonstration Workflows & Scientific Protocols](#33-core-demonstration-workflows--scientific-protocols)
- [4. Logical View (C4 Architecture & Data Design)](#4-logical-view-c4-architecture--data-design)
  - [4.1 C4 Level 1: System Context Diagram](#41-c4-level-1-system-context-diagram)
  - [4.2 C4 Level 2: Container Diagram](#42-c4-level-2-container-diagram)
  - [4.3 C4 Level 3: Modular Component Diagrams](#43-c4-level-3-modular-component-diagrams)
  - [4.4 C4 Level 4: Code & Detailed Class Diagrams (8-Question Compliance)](#44-c4-level-4-code--detailed-class-diagrams-8-question-compliance)
  - [4.5 Component: Data Persistence — Database Design (ER Model, File System & JSON Store)](#45-component-data-persistence--database-design-er-model-file-system--json-store)
- [5. Deployment View](#5-deployment-view)
  - [5.1 Overview and Deployment Strategy](#51-overview-and-deployment-strategy)
  - [5.2 UML Deployment Diagram](#52-uml-deployment-diagram)
  - [5.3 Physical Node and Execution Environment Specifications](#53-physical-node-and-execution-environment-specifications)
  - [5.4 Network Protocols and Interface Constraints](#54-network-protocols-and-interface-constraints)
  - [5.5 Minimum and Recommended Hardware Profiles](#55-minimum-and-recommended-hardware-profiles)
  - [5.6 Deployment Configuration, Release and Operations](#56-deployment-configuration-release-and-operations)
- [6. Implementation View](#6-implementation-view)
  - [6.1 Source Code Architecture and Layer Boundaries](#61-source-code-architecture-and-layer-boundaries)
  - [6.2 Source Code Directory Tree (mvp-1.0)](#62-source-code-directory-tree-mvp-10)
  - [6.3 Build, Test and Release Pipeline](#63-build-test-and-release-pipeline)

# 1. Introduction
## 1.1 Purpose
> This **Software Architecture Document (SAD)** provides a comprehensive architectural description of **PhysiX**, an interactive browser-based 3D virtual physics laboratory designed for secondary education in Vietnam. It captures the critical architectural decisions, structural decompositions, interfaces, data storage models, and behavioral flows necessary for developers, system architects, instructors, and evaluators to understand how the system is organized, how its components interact, and how it satisfies its functional and non-functional requirements.

## 1.2 Scope
> PhysiX is tailored specifically to the Vietnamese **General Education Programme 2018 (GDPT 2018)** for Grade 11 Physics (*Kết nối tri thức với cuộc sống*). The software provides an authentic, mathematically sound laboratory environment accessible directly through modern desktop/laptop web browsers without requiring complex software installation.
>
> Key operational characteristics of PhysiX include: - **Guided Experiments (Primary Lab Mode):** A step-by-step interactive workflow where students interact with virtual apparatus on a lab bench, follow pedagogical instructions, adjust physical parameters, take live instrument measurements, record trial runs, plot graphs, and verify theoretical formulas. - **Open Laboratory (Secondary Lab Mode):** A bounded exploratory environment unlocked following successful guided trials, enabling students to configure supported apparatus freely within physical constraints. - **Approved Demonstration Experiments:** The committed executable demonstrations are **Simple Pendulum** (*Con lắc đơn*) and **Ohm’s Law** (*Định luật Ohm*). - **Mandatory Level 2 Contextual AI Assistant:** An integrated intelligent pedagogical assistant that observes the selected experiment and active guided step, provides explanations, suggests corrective actions, and requires explicit user confirmation before applying adjustments. The laboratory maintains 100% deterministic functionality when the AI service is disconnected. - **Architectural Footprint:** The application is engineered as a zero-installation, privacy-first single-page application. Release 1 keeps all laboratory data in the browser; the custom physix-server/ backend now implements the advisory AI proxy and atomic JSON error-report storage. Accounts, password reset tokens and cloud history remain Release 2 design (Decision K4). No RDBMS or BaaS is used. *[Revised in v2.7]* The released MVP runs as one Cloudflare Worker that serves the SPA and the backend API from the same origin (Section 5).

## 1.3 Architectural Approach (C4 Model & UML Standards)
> To bridge the gap between high-level stakeholder vision and low-level code implementation, this architecture is modeled using the **C4 Model** (devised by Simon Brown) alongside standard **UML diagrams** as taught in FIT HCMUS CS300 (*LN06 - Software Architecture* and *LN07 - UML and C4 Introduction*). Similar to Google Maps, the C4 model provides a hierarchical zooming mechanism that allows any reader—even someone who has never seen the codebase before—to understand the system across four coherent levels of abstraction: 1. **Level 1 - System Context:** The high-level view showing how PhysiX sits within the user’s world and connects to human actors and external cloud services. 2. **Level 2 - Container:** The high-level technical building blocks (web single-page application, static asset CDN, server-side AI proxy, and client storage). 3. **Level 3 - Component:** The internal architectural modules within each container and how they communicate. 4. **Level 4 - Code / Class:** Detailed UML Class Diagrams depicting the exact class structures, attributes, methods, types, and design patterns.
>
> All diagrams throughout this document adhere strictly to the notation good practices specified in LN07: - **Explicit Titles:** Stating diagram type and scope. - **Structured Node Labels:** \[Name\] \n \[Type: Technology\] \n \[Short Description\]. - **One-Directional Protocol-Annotated Arrows:** Indicating the exact communication mechanism and direction of data flow (e.g., \[In-Memory / Direct Call\], \[Zustand Selector\], \[WebGL 2.0 / GPU\], \[HTTPS / TLS 1.3 JSON\]). - **Diagram Legends:** Explicit visual keys explaining shape, color, and line semantics. - **Explicit Status Tags:** Every component, container, and class is marked with its implementation status: \[Implemented\], \[Prototype\], \[Designed for Build 1\], or \[Future / Deferred\] (see §1.4.1).

## 1.4 Definitions, Abbreviations and Status Conventions
| **Term** | **Meaning** |
|:---|:---|
| **C4 Model** | Context, Containers, Components, and Code hierarchical architectural modeling (Simon Brown). |
| **GDPT 2018** | Vietnam General Education Programme 2018 (*Chương trình Giáo dục phổ thông 2018*). |
| **Guided Lab** | Primary procedural mode featuring step-by-step instructions and action validation. |
| **Open Lab** | Secondary exploratory mode with freeform apparatus placement and wiring within bounded physical rules. |
| **Simulation State** | Authoritative mathematical state calculated deterministically by pure TypeScript physical solvers. |
| **Trial Snapshot** | Immutable frozen record of physical parameters and measurements saved during a valid experiment trial. |
| **Level 2 AI** | Contextual AI assistant aware of the active experiment, the laboratory mode (Guided or Open Lab), the current Guided step (Guided mode only), the current settings, the instrument readings and the confirmed trials; advisory only, cannot bypass physics validation. |
| **R3F / Drei** | React Three Fiber (React reconciler for Three.js) and Drei (helper library). |
| **Fixed Timestep (**$`dt`$**)** | Numerical physics integration step fixed at $`1\ ms`$ ($`1000\ Hz`$) independent of display refresh rate. |
| **SI Units** | International System of Units (meters, kilograms, seconds, amperes, volts, ohms, radians). |
| **\[Implemented\]** | Code exists on the main branch and is covered by automated tests (*[Revised in v2.7]* re-verified on 03/Dec/2026: 141 Vitest tests and 16 node:test backend tests passing; the mvp-1.0 commit had 121 and 14, and its 12 Playwright end-to-end specs passed against the deployed site, with 1 placeholder skipped). Design names may differ from code identifiers; see §1.4.1. |
| **\[Prototype\]** | Code exists on the main branch and runs in the browser, but has no automated test yet. |
| **\[Designed for Build 1\]** | Architecturally specified and scheduled for integration during Build 1 / Sprint 3. |
| **\[Future / Deferred\]** | Formally planned for future releases (Sprint 4+ / PA4). |

### 1.4.1 Implementation Status Baseline (verified 03/Dec/2026)

> *[Revised in v2.7]* Re-verified for PA5 against the mvp-1.0 commit 53337f7. Rows for the workspaces, the backend and the AI panel were updated, and rows for the Sprint 5 additions were appended.
> This table is the reference for every status tag in this document. Sections 4.3 and 4.4 describe the target structure; where code already exists, it may use a different identifier from the design name.

| **Design element in this SAD** | **Code on main** | **Evidence** | **Status** |
|:---|:---|:---|:---|
| PendulumExperimentModel (domain model, run lifecycle, stopwatch) | PendulumSimulation in src/experiments/simple-pendulum/PendulumExperiment.ts (setParameters, arm, setDragAngle, release, advance, startTimer, stopTimer, resetTrial) | tests/scientific/pendulumOde.test.ts, group “run lifecycle (UC03.1.2)” | \[Implemented\] |
| RungeKutta4Solver | rk4Step in src/simulation-core/solvers/ode/rk4Solver.ts; stepPendulum in src/experiments/simple-pendulum/pendulumSolver.ts | groups “simulated period” and “integrator quality” | \[Implemented\] |
| FixedTimestepRunner, StateInterpolator | FixedTimestepAccumulator in src/simulation-core/loop/FixedTimestepAccumulator.ts; lerp in src/simulation-core/loop/StateInterpolator.ts | group “frame loop”; frame-rate independence test | \[Implemented\] |
| ParameterBoundsValidator | checkBound, validateAgainstBounds in src/simulation-core/validation/parameterBounds.ts | group “input validation” | \[Implemented\] |
| Guided measurement assessment (part of the WorksheetStore design) | evaluateTrial, evaluatePair, assessGuidedMeasurements in src/experiments/simple-pendulum/pendulumAnalysis.ts; GUIDED_TRIAL_PLAN in pendulumModel.ts | group “Guided measurement assessment (UC03.1.4)” | \[Implemented\] |
| 3D viewport, orbit camera, pendulum apparatus mesh, bob drag, parameter sliders, pause | src/features/pendulum-workspace/PendulumWorkspace.tsx; src/rendering/scenes/GuidedLabScene.tsx (React Three Fiber); *[Revised in v2.7.1]* camera navigation in src/rendering/controls/LabCameraControls.tsx (free orbit, bounded pan, room collision, Default view), shared by both labs; there is no pause (by design) | *[Revised in v2.7]* tests/e2e/pendulum-guided.spec.ts (six-trial flow, bob drag, Retry, PDF, Open Lab), tests/e2e/accessibility-rendering.spec.ts, tests/integration/pendulumControls.test.ts | \[Implemented\] |
| NodalCircuitSolver (Ohm’s Law circuit analysis, fault detection) | solveOhmsLawCircuit, CONDUCTOR_SPECS in src/simulation-core/solvers/electrical/ohmsLawSolver.ts; *[Revised in v2.7.1]* wiring diagnosis in circuitDiagnosis.ts | tests/scientific/ohmsLawSolver.test.ts (conductors X = $`20\,\Omega`$ and Y = $`100\,\Omega`$, switch states, fault detection); *[Revised in v2.7.1]* tests/scientific/circuitDiagnosis.test.ts (every wiring fault, its fix text, solver and notice agreement) | \[Implemented\] |
| OhmsLawExperimentModel (wiring, switch, realistic/ideal meters, trial snapshots) | OhmsLawSimulation in src/experiments/ohms-law/OhmsLawExperiment.ts; guided steps in ohmsLawGuidedSteps.ts | tests/integration/guidedModeFlow.test.tsx, group “3. Ohms Law End-to-End Guided Workflow Integration” | \[Implemented\] |
| Ohm’s Law workspace, 3D bench, live meters, graph and trial table | src/features/ohms-law-workspace/OhmsLawWorkspace.tsx; src/rendering/scenes/OhmsLawLabScene.tsx | *[Revised in v2.7]* tests/e2e/ohms-law-guided.spec.ts (gated steps, both series, provisional rows, reloads, results and conclusions) | \[Implemented\] |
| Custom backend (ServerSideAIProxy + JSON file store) | *[Revised in v2.7]* physix-server/src/ (app.js shared handler; worker.js Cloudflare entry; index.js Node entry; ai.js, jsonStore.js, kvStore.js, rateLimit.js, pii.js, validation.js); browser adapter src/services/aiAssistantService.ts | physix-server/tests/api.test.js and worker.test.js (14 tests: health and AI mode, advisory fallback, validation, PII, CORS, rate limits, storage); deployment smoke test against the live Worker | \[Implemented\] |
| Client-side PDF report writer | src/services/pdfReportService.ts | manual browser download exercised by the Playwright walkthrough | \[Prototype\] |
| Contextual AI panel bound to the live experiment state (AIAssistantClient, context builder, suggestion card, lock gate) | *[Revised in v2.7]* Shared panel src/features/ai-assistant/AssistantPanel.tsx, opened from both workspaces: AiContextualChatSidebar.tsx (Simple Pendulum, with a confirm-before-apply setting suggestion) and OhmsLawAssistant.tsx (Ohm’s Law, advisory only; it reads the Guided step, wiring check, provisional and confirmed rows). Both show built-in answers; src/services/aiAssistantService.ts (askAssistant) exists but is not yet called by the panels (SCRUM-94); src/store/useAiAssistantStore.ts is an empty scaffold | tests/e2e/pendulum-guided.spec.ts and tests/e2e/accessibility-rendering.spec.ts (both panels: keyboard use, placement beside the bench); physix-server/tests (built-in answer). Integration tests T-AI-04 to T-AI-15 in §4.4.5 are designed, not yet written | \[Prototype\] |
| *[Revised in v2.7]* Browser-session persistence of confirmed data (every experiment) | Ohm’s Law: useOhmsLawStore and parseOhmsLawSession (key physix_ohms_law_session). Simple Pendulum: useWorksheetStore and parsePendulumSession in src/experiments/simple-pendulum/pendulumSession.ts (key physix_pendulum_session) | tests/scientific/ohmsLawGuidedFlow.test.ts and pendulumSession.test.ts (restore, tamper rejection, recomputed assessment); tests/e2e/ohms-law-guided.spec.ts and pendulum-guided.spec.ts (reload) | \[Implemented\] |
| *[Revised in v2.7]* WebGL 2.0 capability check and fallback message | GuardedCanvas and webglSupport in src/rendering/controls/ | tests/e2e/accessibility-rendering.spec.ts (both labs, Chromium and Edge) | \[Implemented\] |
| *[Revised in v2.7]* Production deployment (static host + AI proxy) | One Cloudflare Worker: wrangler.jsonc, physix-server/src/worker.js, .github/workflows/deploy-cloudflare.yml | physix-platform/scripts/smoke/deployment-smoke.mjs against https://physix.physix.workers.dev (21 passed on 03/Dec/2026); docs/test/evidence/SCRUM-34 | \[Implemented\] |
| All other components and classes in Sections 4.3-4.4 (session store, command dispatcher, guided-step machine, AI confirmation modal, accounts, cloud history) | not on main (empty scaffold files or absent) | \- | \[Designed for Build 1\] or \[Future / Deferred\] |

> Both final-demo solvers are covered by automated tests: tests/scientific/pendulumOde.test.ts, tests/scientific/pendulumGuidedFlow.test.ts, tests/scientific/ohmsLawSolver.test.ts, tests/integration/guidedModeFlow.test.tsx and tests/integration/openLabAssembly.test.tsx (59 tests passing on 22/Nov/2026; *[Revised in v2.7]* 141 Vitest tests and 16 backend tests passing on 03/Dec/2026; *[Revised in v2.7.1]* 415 Vitest tests, including the generated unit tests and circuitDiagnosis.test.ts, passing on 07/Dec/2026).

## 1.5 References and Traceability
- Faculty of Information Technology - HCMUS, *LN06: Software Architecture*, CS300 Software Engineering, 2026.

- Faculty of Information Technology - HCMUS, *LN07: UML and C4 Introduction*, CS300 Software Engineering, 2026.

- *[Revised in v2.7]* [PhysiX Vision Document, Version 2.6](<../../PA4/PA4-Group04/PhysiX_Vision_v2.6.docx>) (PA4 document set)

- *[Revised in v2.7]* [PhysiX Use-Case Specification, Version 3.0](<../../PA4/PA4-Group04/PhysiX_UseCase_Specification_v3.0.docx>) (PA4 document set)

- *[Revised in v2.7]* [PhysiX Software Development Plan, Version 2.5](<../../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx>) (PA4 document set)

- *[Revised in v2.7]* [PhysiX Master Test Plan, Version 1.1](<../../PA4/PA4-Group04/PhysiX_Test_Plan.docx>); [SCRUM-33 performance and accessibility report](../../../docs/test/SCRUM-33_Performance_Accessibility_Report.md); [SCRUM-96 Ohm's Law validation report](../../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md); [deployment guide](../../../docs/release/PhysiX_Deployment_Guide.md)

- Simon Brown, *Software Architecture for Developers* & C4 Model Guide ([C4Model.com](https://c4model.com/)).

# 2. Architectural Goals, Styles, and Decisions
## 2.1 Architectural Goals
1.  **Deterministic & Pure Scientific Computation:** Physical laws, differential equations, and electrical circuit network solutions are computed inside pure TypeScript modules (src/simulation-core/). These modules are completely decoupled from React, Three.js, DOM APIs, and network protocols, guaranteeing 100% reproducible scientific results across all execution platforms.

2.  **Single Authoritative Source of Truth:** The 3D graphics presentation, virtual instrument readouts, data tables, and graphs act strictly as passive visual consumers of the authoritative simulation state. No rendering layer or UI component is permitted to advance independent physics calculations.

3.  **Decoupled Simulation & Presentation Frequencies:** Physics integration executes on a strict fixed-frequency clock ($`1\ ms`$, $`1000\ Hz`$) using an accumulator pattern, while rendering executes at the browser’s native refresh rate ($`60\ Hz - 144\ Hz`$) with state interpolation ($`\alpha`$), preventing physics numerical instabilities during frame rate drops.

4.  **Resilient & Recoverable Interaction:** Every user interaction (slider movement, apparatus drag, cable connection) is modeled as a typed command that must pass through an authoritative validation pipeline. Invalid actions (e.g., negative length, short circuits) are rejected with constructive feedback, preserving the last known valid state.

5.  **Data Preservation Invariant:** Resetting a current trial run (Reset Current Trial) restores the initial apparatus setup but strictly preserves all previously confirmed and recorded trial snapshots.

6.  **Graceful Degradation & Network Independence:** If network connectivity drops or the external AI service encounters outages, the laboratory remains fully functional using built-in deterministic step guides and local validation.

7.  **Lightweight Data Architecture without an RDBMS:** Avoids the operational overhead and maintenance cost of a relational database. In Release 1, trial records and session state stay in the browser; in Release 2, a minimal server-side JSON file store holds accounts, experiment history and content error reports (Decision K4). Curriculum content is shipped as versioned JSON files.

## 2.2 Architectural Style Classification (LN06 Alignment)
> In accordance with FIT HCMUS software architecture foundations (*LN06 - Software Architecture*, slides 28–56), an architectural style defines a family of systems in terms of a pattern of structural organization—specifically a vocabulary of computational components, communication connectors, and topological constraints. PhysiX follows **one primary style: a Layered (n-tier) architecture**, deployed as a client–server system. The browser application is organized in four strict layers (Presentation, Application Coordination, Domain/Physics Core, and Data/Content), and each layer depends only on the layer below it. A thin server tier hosts the AI proxy and, in Release 2, the account and history JSON store. Inside individual layers, well-known patterns are used as local tactics rather than as additional architecture styles: an in-memory repository with publish–subscribe notifications in the Coordination layer, a pipes-and-filters validation chain at the entry of the Domain layer, and a non-agentic request–response connector to the AI proxy. The diagram below shows the layers and where each pattern is used:

*Figure 1*

<img src="media/image16.png" style="width:6.45in;height:5.48846in" alt="Architecture diagram 1 rendered from the corresponding SAD Mermaid or PlantUML source" />

1.  **Primary style — Layered (n-tier) Architecture (LN06 slides 30–33):**

    - The system is organized into four hierarchical layers with strict downward-only dependencies:

$`Presentation\ Layer \rightarrow Coordination\ Layer\  \rightarrow Domain\ Solver\ Layer \rightarrow Data\ /\ Content\ Layer\`$

- **Constraint:** Low-level calculation modules in src/simulation-core/ never import or reference higher-level UI, React, Three.js, or Zustand components. This ensures complete unit-testability of the physics engine in isolated headless environments (vitest).

2.  **Pattern inside the Coordination layer — In-Memory Repository (LN06 slides 34–37):**

    - The simulation state vector $`y(t) = \lbrack\theta(t),\omega(t)\rbrack`$ and active session data reside in a central in-memory repository (useSimulationStore).

    - The 3D scene meshes, digital chronometer readouts, data tables, and graph canvases operate as passive data accessors/observers of this repository. They do not compute independent physics trajectories, preventing visual desynchronization.

3.  **Pattern inside the Coordination layer — Publish–Subscribe (Selective Broadcasting) Connectors (LN06 slides 46–48):**

    - Zustand selector hooks (useSimulationStore(s =\> s.parameter)) serve as reactive event connectors.

    - When the numerical solver writes a new state, only components subscribed to changed slices are notified, preventing unnecessary React re-renders during 1 ms (1000 Hz) physics stepping.

4.  **Pattern at the entry of the Domain layer — Pipes and Filters (LN06 slides 41–44):**

    - Every physical parameter alteration undergoes a sequential data transformation pipeline:

$`Raw\ Input \rightarrow \lbrack Sanitize\ Filter\rbrack\  \rightarrow \lbrack Bounds\ Filter\rbrack \rightarrow \lbrack Constraint\ Filter\rbrack \rightarrow \lbrack Step\ Gating\ Filter\rbrack \rightarrow Committed\ Value\`$

- If any filter rejects the data, execution terminates immediately, generating a typed diagnostic issue without mutating state.

5.  **Connector to the server tier — Non-Agentic AI Request–Response (LN06 slides 49–56):**

    - PhysiX explicitly adopts a **Non-Agentic Contextual Assistant Architecture**.

    - Unlike an autonomous multi-agent system that executes tool loops or directly mutates application state, the PhysiX AI assistant operates strictly via a prompt-response advisory model.

    - Any physical parameter adjustment proposed by the AI is wrapped in a SuggestedAction that requires mandatory human student confirmation before being fed into the standard validation pipeline. The AI cannot bypass validation or override deterministic physics calculations.

## 2.3 Formal Architectural Design Decisions (K1–K6)
> In alignment with the IEEE/RUP architectural design decision template taught in LN06 (slides 19–21), the 6 foundational decisions governing PhysiX (internal baseline decisions K1–K6) are formalized below:

### Decision K1: Pure TypeScript In-Browser Authoritative Physics Solvers
- **Issue:** Where and how should physical laws and differential equations be solved to guarantee scientific precision, low latency, and zero installation?

- **Decision:** Implement all authoritative numerical ODE integrators (RK4, Euler-Cromer) and the DC circuit solver as pure TypeScript algorithms executing locally in the client browser.

- **Assumptions:** Target client machines run modern desktop browsers with hardware-accelerated JavaScript JIT engines (V8, SpiderMonkey, JavaScriptCore) capable of running $`120\ Hz`$ physics stepping with $`< 1\ ms`$ compute overhead per step.

- **Rationale:** Eliminates network round-trip latency ($`50–200\ ms`$) associated with server-side physics; eliminates compilation toolchain friction and binary payload overhead associated with WebAssembly (Wasm); allows 100% offline functionality in Vietnamese secondary school computer labs.

- **Alternatives Considered:**

  1.  *Server-Side Simulation Engine (Python/C++ via WebSockets):* Rejected due to network jitter, server hosting costs, and catastrophic latency degradation on school networks.

  2.  *WebAssembly (Rust/C++ compiled to Wasm):* Rejected as unnecessary over-engineering for 1D/2D educational physics (pendulum and DC circuits), which adds build complexity without measurable performance gains over modern JS engines.

- **Implications / Trade-offs:** Heavy rigid-body 3D mesh collisions must remain bounded. Rapier physics is kept optional and isolated strictly to visual effects, never serving as the scientific authority.

### Decision K2: In-Memory Repository & Fixed-Timestep Accumulator Loop
- **Issue:** How to prevent visual stuttering, simulation glitching, or numerical divergence across client displays with varying refresh rates ($`60\ Hz`$, $`120\ Hz`$, $`144\ Hz`$)?

- **Decision:** Decouple physics calculation from visual rendering using a Fixed-Timestep Accumulator loop ($`dt = 1\ ms`$, $`1000\ Hz`$) and linear state interpolation ($`\alpha`$) on the render thread.

- **Assumptions:** Browser supports requestAnimationFrame and high-resolution timing (performance.now()).

- **Rationale:** Variable timestep integration ($`\Delta t = frameTime`$) causes non-deterministic simulation paths and energy drift in non-linear ODEs. A fixed $`dt`$ guarantees that physics calculations are 100% reproducible regardless of screen frame rate.

- **Alternatives Considered:**

  1.  *Frame-Coupled Variable Timestep:* Rejected because frame drops cause numerical explosions (pendulum bobs fly off into infinity).

  2.  *Web Worker Multi-Threading:* Deferred for Build 1 because postMessage serialization overhead ($`0.5–2\ ms`$) exceeds the compute time of simple educational ODEs.

- **Implications / Trade-offs:** Leftover accumulator time requires state interpolation ($`\alpha`$) between previousState and currentState to avoid visual stuttering on high-refresh displays.

### Decision K3: Layered (n-tier) Primary Style with Local Patterns
- **Issue:** How to structure the frontend codebase to support complex 3D interactions, reactive UI controls, data tables, and AI guidance without architectural decay?

- **Decision:** Adopt a Layered (n-tier) architecture as the single primary style: Presentation → Application Coordination → Domain/Physics Core → Data/Content in the browser, plus a thin server tier for the AI proxy (and the Release 2 JSON store). Within layers, use an in-memory repository with publish–subscribe notifications (Zustand) for simulation state and a pipes-and-filters chain for parameter validation.

- **Assumptions:** Development team has strong familiarity with React 19 component models and TypeScript typing.

- **Rationale:** Maximizes separation of concerns; keeps the physics core 100% testable without a headless DOM or WebGL context.

- **Alternatives Considered:**

  1.  *Pure Model-View-Controller (MVC):* Insufficient for high-frequency 3D WebGL rendering loops.

  2.  *Monolithic React State (Context API):* Triggers massive re-render cascades across the entire component tree during 1 ms (1000 Hz) physics stepping.

  3.  *Microservices:* Rejected; one small team, one client application and a stateless AI proxy do not justify independently deployed services.

- **Implications / Trade-offs:** Developers must adhere strictly to import boundaries; UI components must use Zustand selectors rather than subscribing to the full simulation store.

### Decision K4: Two-Tier Lightweight Data Architecture (Local Browser Storage & Server JSON Store)
- **Issue:** How to persist student trial measurements, experiment progress, user accounts, and content defect reports securely, cheaply, and robustly without introducing bloated cloud database overhead?

- **Decision:** Adopt a lightweight two-tier storage model:

  1.  *Client-Side Session State (Release 1 / MVP):* No server-side storage for laboratory workflows. Guest users can run all experiments; confirmed trial snapshots and the per-experiment Open Lab unlock are stored in the browser's sessionStorage. They survive a page reload and are cleared when the tab or browser is closed (see Section 4.5.2).

  2.  *Server-Side Lightweight JSON File Store (Release 2 / Platform Services):* For registered user accounts, 30-minute password reset tokens, cloud experiment history synchronization, and content error reporting (R-2026-xxxx), PhysiX utilizes a minimal serverless backend persisting to flat, structured JSON files (as recommended by the course instructor/TA: small application footprint, no need for heavy enterprise RDBMS like PostgreSQL/MySQL).

- **Assumptions:** once loaded, Guided and Open Lab workflows need no network access except for the AI assistant (offline behaviour to be verified during PA4 testing); Release 2 features require network access for account authentication, history sync, and email notifications.

- **Rationale:** A full experiment session generates only $`15–50\ KB`$ of data; commercial cloud RDBMS introduces hosting costs, security liabilities, connection pool starvation, and compliance complexities under Vietnamese Decree 13/2023/ND-CP on Personal Data Protection. Local storage provides instantaneous read/writes and 100% offline reliability for schools, while atomic server JSON file persistence satisfies registered account and error reporting needs with zero operational overhead.

- **Alternatives Considered:**

  1.  *Commercial Cloud RDBMS (PostgreSQL / MySQL / Supabase):* Rejected due to high infrastructure cost, connection overhead in low-bandwidth school networks, and administrative maintenance complexity.

  2.  *SQLite in Browser (Wasm-SQLite):* Rejected as unnecessary overhead for storing simple key-value trial snapshot arrays.

- **Implications / Trade-offs:** Server JSON file storage utilizes atomic file write locks (fs.writeFile to temp file followed by atomic fs.rename) on the Node.js backend; guest data is not transferred between machines in Release 1. PDF report export (UC08) is planned for Release 2; CSV, PNG and .physix exports are proposed future scope.

### Decision K5: Non-Agentic Contextual AI with Human Confirmation Guard
- **Issue:** How to incorporate mandatory Level 2 AI assistance without risking hallucinated physics values or accidental corruption of experimental workflows?

- **Decision:** Deploy a stateless server-side proxy holding private API keys that connects to the OpenAI Chat Completions API with the GPT-4o mini model (gpt-4o-mini), selected by the team on 29/Nov/2026 in place of the Google Gemini API; the provider URL and the model name remain server configuration values, so the provider can be changed without a client release. The AI acts strictly as an advisory non-agentic assistant. Any recommended parameter change is returned as a SuggestedAction that requires explicit student approval through an inline confirmation card under the answer (‘Apply’ / ‘Ignore’, UC05-EXT3), after which the change is revalidated against the live experiment state.

- **Assumptions:** Teachers and students have internet access for AI features, but the lab must remain 100% operable with static fallback hints when offline.

- **Model selection (29/Nov/2026):** GPT-4o mini was chosen because (1) its latency fits the 15-second answer budget of UC05 with room for the proxy and network; (2) its per-token price is low enough for a zero-budget school deployment with a limit of 20 requests per minute per client; (3) it supports a JSON response format, which the proxy uses to separate the answer text from an optional SuggestedAction; (4) it answers in Vietnamese and English, the two interface languages. The proxy sends a low temperature (0.2) and a maximum answer length of about 200 words so that answers stay short and reproducible.

- **Rationale:** Enforces pedagogical integrity; ensures students remain active decision-makers rather than passive observers of an autonomous AI agent; prevents unauthorized API key exposure in client bundles.

- **Alternatives Considered:**

  1.  *Client-Direct API Calls:* Rejected because exposing secret API keys in browser bundles violates basic security practices.

  2.  *Autonomous Agentic AI (Auto-Tool Calling):* Rejected because letting AI mutate the simulation directly causes confusion and breaks educational learning objectives.

  3.  Google Gemini API: Considered and listed as the selected provider in SAD 2.3–2.5.2; replaced on 29/Nov/2026 by the team decision to standardise on OpenAI GPT-4o mini. The proxy keeps the provider behind PHYSIX_AI_PROVIDER_URL and PHYSIX_AI_MODEL, so the architecture does not depend on one vendor.

- **Implications / Trade-offs:** Requires the minimal physix-server proxy (no third-party dependencies). *[Revised in v2.7]* In production it runs as a Cloudflare Worker on the same origin as the SPA, with the key stored as a Worker secret and the Worker placed near the provider so requests leave from a supported region; the same handler also runs on Node.js 22 (local development and an optional Docker container). Outbound HTTPS to api.openai.com must be allowed from the host.

### Decision K6: Unified Modular Experiment Pipeline for “15+5” Reconciliation
- **Issue:** How to reconcile the 17 textbook experiments of GDPT 2018 with the 5 core platform features without building 17 disparate software architectures?

- **Decision:** Establish a unified modular experiment framework where every physical experiment implements a standardized contract (IExperimentDefinition) with 4 lifecycle facets (Introduction, Guided Execution, Open Lab, Results Analysis), while the platform provides 5 common infrastructure services (Session, Catalog, AI Adapter, Worksheet History, File Export).

- **Assumptions:** All secondary school physics experiments can be modeled through parameter setup, execution stepping, sensor readout, and tabular analysis.

- **Rationale:** Enables rapid scaling across the entire Grade 11 curriculum; allows new experiments to be added as isolated content plugins without altering core platform logic.

- **Alternatives Considered:**

  1.  *Independent Sub-Applications per Experiment:* Rejected due to massive code duplication and maintenance nightmares.

- **Implications / Trade-offs:** Solvers must adhere strictly to the IExperimentDefinition interface methods (validateParameters, getInitialState, step, measure).

## 2.4 Non-Functional Requirements (NFR) Trade-Off Matrix
> In system architecture design, satisfying one quality attribute often requires accepting trade-offs in competing attributes (LN06 slides 15–18). The table below documents the deliberate architectural trade-offs resolved in PhysiX:

| **Quality Attribute A** | **Quality Attribute B** | **Architectural Conflict & Resolution** | **Chosen Design Strategy** |
|:---|:---|:---|:---|
| **Physics Accuracy (**$`\leq 1\%`$ **error)** | **CPU Budget / Frame Rate (**$`60\ FPS`$**)** | High-order numerical solvers (RK4) require multiple derivative evaluations per step, competing with WebGL rendering for the single JavaScript thread. | Fixed $`dt = 1\ ms`$ with accumulator clamping (max $`250`$ sub-steps per frame) prevents CPU starvation while maintaining $`< 0.1\%`$ error for small-angle oscillations. |
| **Portability (Zero-Install)** | **Raw Numerical Performance** | Running in standard web browsers limits execution to JavaScript/WebGL, foregoing native C++ SIMD optimizations. | Pure TypeScript algorithms are heavily optimized with flat TypedArrays and zero memory allocations inside the hot integration loop. |
| **Real-Time Responsiveness (**$`< 100\ ms`$**)** | **Scientific Determinism** | Display refresh rates vary ($`60–144\ Hz`$). Stepping physics per frame creates non-deterministic results across devices. | Physics steps at a fixed 1 ms (1000 Hz); leftover time is smoothed via state interpolation ($`\alpha`$) on the GPU render thread. |
| **Student Privacy & Offline Capability** | **Cloud Synchronization** | Cloud databases enable seamless cross-device syncing but expose student data to privacy regulations and network failure in schools. | Release 1 keeps laboratory data in the browser session with no server storage; Release 2 stores only account-related data in a minimal server JSON store (Decision K4). |
| **AI Pedagogical Interactivity** | **Scientific & Educational Integrity** | Generative AI models can hallucinate physical constants or take over student problem-solving steps. | Non-agentic architecture with strict server sanitization and mandatory human confirmation guard prevents unverified state mutation. |

## 2.5 Technical Constraints and Implementation Baselines
- **Client Technology Stack:** Modern Single-Page Application (SPA) built with React 19, TypeScript 6, Vite, React Three Fiber (R3F), Three.js, and Zustand for state orchestration.

- **Rendering & Hardware:** Hardware-accelerated WebGL 2.0 targeting modern desktop/laptop browsers (Google Chrome 120+, Mozilla Firefox 120+, Microsoft Edge 120+, Apple Safari 17+). Mobile viewports are out of scope for the desktop lab MVP.

- **Server-Side AI Proxy:** A stateless custom Node.js service in physix-server/ holds external AI provider API keys, scrubs PII, enforces 20 requests/minute per client, and returns advisory guidance only. The browser adapter is src/services/aiAssistantService.ts; when the backend is unreachable or unconfigured the deterministic built-in guidance is authoritative. No student data is stored by the AI proxy.

- **Physics Engine Isolation:** Rapier physics is optional and isolated strictly to complex rigid-body collisions or cable sag visuals. Authoritative numerical measurements for educational experiments (e.g., pendulum period $`T`$, circuit current $`I`$) are calculated directly by dedicated analytical and Runge-Kutta 4th-order ODE solvers.

- **Verification and Quality Target Metrics:**

  - *Physics Accuracy:* $`\leq 1.0\%`$ error against theoretical equations across defined small-angle domains ($`1^{\circ} - 10^{\circ}`$).

  - *Rendering Performance:* Stable $`60\ FPS`$ on baseline school hardware (Intel Core i3 8th Gen, 8GB RAM, integrated GPU).

  - *Input Responsiveness:* Interaction latency $`\leq 100\ ms`$ from gesture to visual response.

  - *AI Reliability:* Server-side timeout ($`15\ s`$, matching UC05), client fallback to the built-in step instructions, confirmation before any suggested change.

  - *Privacy Compliance:* no server-side storage in Release 1 and a minimal server JSON store for accounts in Release 2 (K4); zero PII sent to AI provider; full compliance with Vietnamese Decree 13/2023/ND-CP on Personal Data Protection.

# 3. Use-Case Model and Curriculum Framework
## 3.1 Use-Case Model Overview & Actor Hierarchy
> In accordance with RUP architecture standards and FIT HCMUS CS300 coursework guidelines, the **Use-Case Model** establishes the behavioral boundaries of PhysiX by mapping user capabilities directly to the system features defined in the Vision document and specified in PhysiX_UseCase_Specs.md v2.5.1.

### 3.1.1 Actor Hierarchy and Differentiated Capabilities
> The system defines two human user roles (specializing an abstract User) and two external supporting software actors:

- **User (Abstract Actor / Generalization):** Represents any human user interacting with the unified laboratory workbench. Both Students and Teachers share the identical primary experiment workspace.

  - **Student (Specialization / Learner):** Primary user who performs step-by-step guided physics experiments, records manual instrument measurements into structured data tables, observes dynamic graph plotting, answers hypothesis and conclusion checks, explores virtual apparatus in Open Lab once earned, and queries the AI assistant for contextual hints.

  - **Physics Teacher (Specialization / Educator):** Inherits all Student capabilities and uses exactly the same interface. There is no separate teacher portal and no teacher-only mode (Vision §3.2). A typical use is a classroom demonstration on a computer connected to a projector, following the same Guided steps as students.

- **External AI Service (Supporting System Actor):** External large language model API (OpenAI API, model GPT-4o mini, selected on 29/Nov/2026) providing contextual conceptual explanations and troubleshooting suggestions. It operates as an advisory service and is strictly prohibited from altering authoritative simulation physics.

- **Email Notification Service (Supporting System Actor):** External transactional email delivery system (SMTP / SendGrid API) responsible for dispatching single-use password reset tokens (valid for 30 minutes) and transmitting official resolution feedback for content error reports within 7 working days.

### 3.1.2 Modular Use-Case Model Architecture
> In direct response to pedagogical evaluation and in compliance with UML software architecture guidelines (*LN07: UML and C4 Introduction*), the monolithic use-case model has been systematically decomposed into **5 dedicated functional modules** preceded by a **System-Level Functional Modules Overview Diagram**. This modular structure eliminates visual clutter, prevents cognitive overload, establishes unambiguous package boundaries, and clearly demonstrates how primary human actors (Student and Physics Teacher, specializing User) and external system actors (External AI Service and Email Notification Service) collaborate with the software.

#### 3.1.2.1 Diagram 3.1: System-Level Functional Modules Overview
> The high-level diagram captures the interactions between system actors and the 5 functional subsystems: - **Module 1 (User Accounts & History):** Session synchronization, authentication, password recovery, and past trial exploration (UC01.1, UC01.2, UC07). - **Module 2 (Experiment Library & Catalog):** Grade/topic catalog navigation, apparatus preview, and contextual Level 2 AI guidance (UC02, UC03.x.1, UC05). - **Module 3 (Virtual Laboratory & Simulation):** Core 3D laboratory bench, parameter controls, instrument measurement, and data tables (UC03.1, UC03.2). - **Module 4 (Results Export & Quality Feedback):** PDF lab report export and formal content defect reporting (UC08, UC09; Release 2). - **Module 5 (Unified GDPT 2018 Experiment Framework):** Standardized 4-facet execution pipeline across 17 secondary school experiments.

*Figure 2*

<img src="media/image14.png" style="width:5.552in;height:7.6in" alt="Architecture diagram 2 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 3.1.2.2 Diagram 3.2: Module 1 - User Accounts, Authentication & History Management
> Module 1 handles user account lifecycle, authentication, password recovery, session state synchronization, and historical trial review (UC01.1, UC01.2, UC07). - **Guest Mode Synchronization:** Unregistered students run experiments freely; creating an account (UC01.1) automatically includes syncing active in-memory trial data into the new profile. - **Credential Recovery:** UC01.2 is extended by password reset, which interfaces with Email Notification Service to transmit a 30-minute time-limited cryptographic token. - **Historical Analysis:** UC07 includes inspecting frozen parameter snapshots and graphs from past trials, with optional chapter filtering.

*Figure 3*

<img src="media/image6.png" style="width:6.45in;height:3.0639in" alt="Architecture diagram 3 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 3.1.2.3 Diagram 3.3: Module 2 - Experiment Library & Contextual AI Guidance
> Module 2 governs curriculum exploration (UC02), pre-lab preparation (UC03.x.1), and non-agentic AI assistance (UC05). - **Catalog Filtering:** UC02 is extended by Grade (10/11/12) and thematic topic filters, as well as keyword search for specific apparatus. - **Pre-Lab Orientation:** UC03.x.1 includes inspecting 3D apparatus models with technical tolerances and reviewing physical formulas. - **Level 2 AI Human Confirmation Guard:** UC05 communicates with External AI Service for procedural hints and physical anomaly explanations. Crucially, any parameter modification suggested by the AI must be confirmed by the student (Confirm apparatus parameter adjustment extends UC05 only when the AI proposes a setting change), preventing the AI from bypassing deterministic physics validation.

*Figure 4*

<img src="media/image2.png" style="width:6.45in;height:4.05in" alt="Architecture diagram 4 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 3.1.2.4 Diagram 3.4: Module 3 - Virtual Laboratory & Core Demonstration Workflows
> Module 3 models the committed flagship experiments: **Simple Pendulum (UC03.1)** and **Ohm’s Law (UC03.2)**. - **Simple Pendulum Workflow:** - UC03.1.2 includes setting the six prescribed trial conditions ($`l = 0.50/1.00/0.80\ m`$, $`m = 50/100/200\ g`$), displacing the bob to the release angle ($`10^{\circ}`$ or $`5^{\circ}`$, within $`1^{\circ}–10^{\circ}`$), and timing 10 oscillations with the manual stopwatch (no automatic stop). - Precedes UC03.1.4, where the six trials are assessed for individual deviation and pair-ratio deviation ($``$ law; independence of mass and angle) together with three conclusion groups. - Open Lab (UC03.1.3) is unlocked only after a passing assessment in UC03.1.4. The unlock covers this experiment and its apparatus only, lasts for the current browser session, and is available to guest users. - **Ohm’s Law Workflow:** - UC03.2.2 includes terminal wiring, voltage adjustment ($`0–12\ V`$, at least 5 distinct nonzero points for each of Conductors X and Y), and recording meter telemetry. - Precedes UC03.2.4 for $`I - U`$ graph plotting and regression slope analysis ($`R = U/I`$). - Open Lab (UC03.2.3) is unlocked for the current browser session only after passing the Guided assessment.

*Figure 5*

<img src="media/image7.png" style="width:6.24819in;height:7.6in" alt="Architecture diagram 5 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 3.1.2.5 Diagram 3.5: Module 4 - Results Export & Quality Feedback Subsystem
> Module 4 encapsulates academic worksheet export (UC08) and defect tracking (UC09). - **Export Scope:** UC08 exports a PDF laboratory report with the recorded data table, graph and conclusions (Release 2). CSV, PNG and .physix exports are proposed future scope and are not modeled as use cases. - **Content Defect Reporting:** UC09 includes automated capture of active simulation telemetry, generating a unique tracking code (format: R-2026-xxxx), and sending an email confirmation via Email Notification Service.

*Figure 6*

<img src="media/image15.png" style="width:6.45in;height:1.77072in" alt="Architecture diagram 6 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 3.1.2.6 Diagram 3.6: Module 5 - Unified GDPT 2018 Experiment Framework
> Module 5 reconciles the 17 GDPT 2018 experiment groups specified in the Use-Case Specification (UC03.1–UC03.17) with the core application architecture (the “15+5” design model). Every experiment across Mechanics, Oscillations, Electricity, and Thermodynamics inherits and realizes a standardized **4-Facet Lifecycle Interface**: 1. UC03.x.1 View Introduction & Theory: Pedagogical briefing, apparatus specifications, safety rules, and governing mathematical equations. 2. UC03.x.2 Perform Guided Experiment: Step-gated procedural workflow with real-time parameter validation and trial data recording. 3. UC03.x.3 Perform in Open Lab: Exploratory freeform sandbox with bounded physical rules, unlocked exclusively after completing guided trials. 4. UC03.x.4 View & Compare Results: Statistical analysis, ratio testing, deviation evaluation, and hypothesis verification.

*Figure 7*

<img src="media/image5.png" style="width:6.45in;height:4.7523in" alt="Architecture diagram 7 rendered from the corresponding SAD Mermaid or PlantUML source" />

### 3.1.3 UML Relationship and Governance Rules
1.  **Generalization:** Student and Physics Teacher specialize User. Both use the same interface and the same use cases; there is no teacher-only use case or mode.

2.  **Actor Associations:** Direct communication associations connect actors to use cases. Supporting system actors (External AI Service and Email Notification Service) connect directly to their respective use cases (UC05, UC01.2, UC09). In strict compliance with UML standards, no «include» or «extend» relationship connects directly to an actor.

3.  **Inclusion («include»):** Represents mandatory sub-routines executed whenever the base use case runs:

    - UC01.1 includes Sync active guest trial data to account.

    - UC03.x.1 includes Inspect virtual apparatus kit & 3D component specs and Review theoretical formulas & pedagogical objectives.

    - UC03.1.2 includes Adjust string length & bob mass, Displace bob to release angle, and Time 10 oscillations with the manual stopwatch.

    - UC03.2.2 includes Connect circuit wiring, Adjust DC voltage supply, and Record voltmeter & ammeter telemetry.

    - Every included and extending use case listed here is specified with its own main flow in Section 2.24 of the Use-Case Specification.

    - UC07 includes Inspect historical trial snapshot & graphs.

    - UC09 includes Capture active simulation telemetry and configuration snapshot, Generate unique tracking code, and Email the review result within 7 working days.

4.  **Extension («extend»):** Represents optional or conditional capabilities triggered under specific operational flows:

    - Request password reset token and Sign out extend UC01.2.

    - Filter by grade and Search by apparatus keyword or experiment title extend UC02.

    - Request procedure hint and Explain physical anomaly extend UC05.

    - Confirm apparatus parameter adjustment extends UC05 only when the AI proposes a setting change (extension condition); the change is applied only after the user confirms it and it passes the normal validation.

    - Filter history by grade or status extends UC07.

5.  **Open Lab Access Constraint:** UC03.n.3 Open Lab is initially locked. In strict alignment with PhysiX_UseCase_Specs.md v2.4, unlocking Open Lab requires the student to complete all required Guided trials (6 trials for Simple Pendulum; 2 five-point series for Ohm’s Law) and achieve a passing evaluation on individual deviation, pair ratio, and scientific conclusions in UC03.n.4. The unlock applies only to that experiment and its supported apparatus, lasts for the current browser session, and is available to guest users.

6.  **Notation:** The precedence between Guided execution and Results is a flow rule. It is shown with notes in the diagrams and is not drawn as a UML relationship.

## 3.2 Unified Experiment Architecture (“15+5” Reconciliation)
> A central requirement from the instructor is to clarify the relationship between the **17 Grade 11 textbook experiments** listed in the GDPT 2018 inventory and the **core platform features** (the “15+5” question). This is reconciled through a clean architectural separation:
>
> The system architecture cleanly separates **5 Platform Infrastructure Capabilities** from the **Standardized Modular Experiment Subsystem**: 1. **The 5 Platform Capabilities (“+5”):** - UC01 (UC01.1 & UC01.2): User Accounts (Guest mode by default for MVP; cloud synchronization, password reset, and session persistence in Release 2). - UC02: Experiment Library Catalog & Search Engine (hierarchical Grade → Chapter → Lesson taxonomy). - UC05: Contextual Level 2 AI Assistant Adapter (stateless server proxy with human confirmation guard). - UC07: Experiment History Manager (multi-session trial review and report archiving). - UC08: Results Export Engine (official summary PDF report, Release 2; CSV, PNG and .physix are proposed future scope). 2. **The Unified Experiment Framework (“15-17 Experiments”):** - In GDPT 2018, there are 17 experimental activities identified across the textbook curriculum (Simple Pendulum, Ohm’s Law, Measurement Uncertainty, Free Fall, Collisions, Resonance, Refraction, etc.). - Rather than designing 17 separate and disconnected architectures, PhysiX groups and unifies them into a **single, reusable, modular Experiment Pipeline (UC03.x)**. - Every single experiment $`x \in \lbrack 1..17\rbrack`$ implements the exact same 4 lifecycle facets: 1. UC03.x.1 - Introduction: Theory, learning objectives, apparatus list, and safety warnings. 2. UC03.x.2 - Guided Execution: Step-by-step state machine with validation and automated apparatus assembly. 3. UC03.x.3 - Open Lab Exploration: Freeform parameter adjustment and wiring with real-time feedback (unlocked only after completing guided trials and passing evaluation). 4. UC03.x.4 - Results & Analysis: Multi-trial data table, automated graph plotting, error calculation, and comparison. - Any new curriculum experiment is simply a content definition and solver plugin that implements the standardized IExperimentDefinition interface without altering core platform logic.

## 3.3 Core Demonstration Workflows & Scientific Protocols
> The two committed flagship experiments exemplify this unified architecture:

### 3.3.1 Simple Pendulum Investigation (UC03.1) — 6-Trial Scientific Protocol
- **Pedagogical Objective:** Investigate the relationship governing the period of a simple pendulum:

$`T = 2\pi`$

- Students systematically test the hypotheses: Does period depend on string length $`l`$? On bob mass $`m`$? On initial release angle $`\alpha_{0}`$?

<!-- -->

- **Controlled Variable Methodology (3 Pairs = 6 Trials):** In strict alignment with PhysiX_UseCase_Specs.md v2.5.1 (UC03.1.2), the guided workflow enforces a rigorous 6-trial protocol structured into 3 controlled pairs where $`g = 9.8{\ m/s}^{2}`$ (standard GDPT 2018 gravitational acceleration) and all angles remain within the small-angle domain ($`\alpha_{0} \in \lbrack 1^{\circ},10^{\circ}\rbrack`$):

| **Trial \#** | **Pair Group** | **Length** $`l`$ **(**$`m`$**)** | **Mass** $`m`$ **(**$`g`$**)** | **Release Angle** $`\alpha_{0}`$ | **Reference Period** $`T_{ref}`$ **(**$`s`$**)** | **Scientific Inquiry Purpose & Verification Rule** |
|:--:|:--:|:--:|:--:|:--:|:--:|:---|
| **Trial 1** | **Pair 1: Vary Length** | $`0.50`$ | $`100`$ | $`10^{\circ}`$ | $`1.420`$ | Baseline trial with shorter length. |
| **Trial 2** | **Pair 1: Vary Length** | $`1.00`$ | $`100`$ | $`10^{\circ}`$ | $`2.007`$ | Length doubled: verifies $`T \propto`$. Expected ratio $`R_{req} = \approx 1.414`$. |
| **Trial 3** | **Pair 2: Vary Mass** | $`0.80`$ | $`50`$ | $`10^{\circ}`$ | $`1.795`$ | Baseline trial with standard length and small mass. |
| **Trial 4** | **Pair 2: Vary Mass** | $`0.80`$ | $`200`$ | $`10^{\circ}`$ | $`1.795`$ | Mass quadrupled: verifies period is **independent** of mass ($`R_{req} = 1.0`$). |
| **Trial 5** | **Pair 3: Vary Angle** | $`0.80`$ | $`100`$ | $`10^{\circ}`$ | $`1.795`$ | Baseline trial with larger small-angle displacement. |
| **Trial 6** | **Pair 3: Vary Angle** | $`0.80`$ | $`100`$ | $`5^{\circ}`$ | $`1.795`$ | Angle halved: verifies period is **independent** of angle within small-angle domain ($`R_{req} = 1.0`$). |

- **Authentic Manual Timing Workflow:**

  1.  The student sets parameters via sliders or 3D manipulators. The **“Run”** button remains disabled until length and mass match the active trial requirements.

  2.  The student clicks **“Run”**, locking apparatus controls and enabling bob dragging.

  3.  The student drags the bob to the required initial angle $`\alpha_{0}`$ and releases it. Oscillation begins; the chronometer remains at 00:00.00.

  4.  The student clicks **“Start timer”** (or presses hotkey **‘T’**) at their chosen cycle transit point, mentally counts 10 complete oscillations, and clicks **“Stop timer”** (or presses **‘T’**).

  5.  **No Auto-Stop Invariant:** The system deliberately does *not* auto-stop the chronometer. Counting cycles and manual timing are core pedagogical learning goals in Vietnamese high schools.

  6.  **Data Collection Invariant:** During data collection, the system populates a provisional row in the data table showing trial settings, $`N = 10`$, measured elapsed time $`t`$, and $`T_{meas} = t/10`$. **The system deliberately does not show Pass/Fail flags, theoretical periods, or percentage errors during data collection**, allowing authentic student measurement.

  7.  **Data Preservation:** Clicking *“Retry”* clears only the provisional reading and resets the timer, strictly preserving all previously confirmed trial rows. Clicking *“Next trial”* confirms the measurement and advances to the next setup.

  8.  **Comprehensive Evaluation in UC03.1.4:** After trial 6, the user enters the results view where the system calculates:

      - Individual deviations: $`\frac{|T_{meas} - T_{ref}|}{T_{ref}} \times 100\% \leq 5\%`$ for all 6 trials.

      - Pair ratio deviations: $`|R_{meas} - R_{req}|/R_{req} \times 100\% \leq 5\%`$ for all 3 pairs.

      - Four conclusion groups answered correctly (Effect of length, Effect of mass, Effect of angle, Period formula).

      - **Only upon passing all individual, pair, and conclusion checks does the system award Guided completion and unlock Pendulum Open Lab for the current browser session.**

### 3.3.2 Ohm’s Law DC Circuit Investigation (UC03.2)
- **Pedagogical Objective:** Investigate the relationship between current, voltage, and electrical resistance in a DC circuit:

$`I = \frac{U}{R}`$

- Students compare the $`I - U`$ characteristics of two distinct conductors (Conductor X and Conductor Y) to verify Ohm’s law and determine resistance from the slope of the $`I - U`$ line.

<!-- -->

- **Virtual Apparatus Setup:**

  - Adjustable DC Power Supply: $`U \in \lbrack 0.0,12.0\rbrack\ V`$ (variable in increments of $`0.5\ V`$).

  - Conductor Test Board: Conductor X ($`R_{X} = 20\,\Omega`$) and Conductor Y ($`R_{Y} = 100\,\Omega`$), both ohmic resistors.

  - DC Voltmeter: Connected in parallel across the conductor ($`R_{V} = 10\ M\Omega`$).

  - DC Ammeter: Connected in series with the conductor ($`R_{A} = 0.05\,\Omega`$).

  - Knife Switch: Controls circuit continuity.

  - Flexible Terminal Wires: Red (positive) and Black (negative/ground) with snapping ports.

- **Dual Meter Shunt/Input Modeling & Circuit Protection:**

  - *Realistic Modeling:* In the physical simulation, the system models real-world meter resistances ($`R_{A} = 0.05\,\Omega`$, $`R_{V} = 10\ M\Omega`$). If a student connects the power supply directly across the ammeter without a load resistor, the virtual circuit breaker trips (CIRCUIT_SHORT_CIRCUIT), opens the knife switch, and presents an educational alert explaining the hazard of short circuits.

  - *Display Resolution:* Voltage is shown to $`0.1\ V`$ and current to $`1\ mA`$. Because the ammeter resistance is modeled, the displayed readings do not satisfy $`I = U/R`$ exactly; for the Guided settings the difference is at most $`0.33\%`$ (reference table below).

- **5-Point Measurement Series Protocol:**

  1.  The student connects the circuit for Conductor X with the switch open.

  2.  The circuit validation engine validates correct meter polarity and series/parallel topology before permitting switch closure.

  3.  The student closes the switch, sets the source to $`2.0`$, $`4.0`$, $`6.0`$, $`8.0`$ and $`10.0\ V`$, and at each setting records the voltmeter and ammeter readings as one $`(U,I)`$ snapshot.

  4.  The student opens the switch, replaces Conductor X with Conductor Y, revalidates connections, and collects 5 distinct snapshots for Conductor Y.

  5.  In UC03.2.4, the system plots the two $`I - U`$ series, applies the assessment rule below, and unlocks Ohm Open Lab for the current browser session when the measurements and conclusions pass.

- **Reference Values (meter model: ideal source,** $`R_{A} = 0.05\,\Omega`$ **in series,** $`R_{V} = 10\ M\Omega`$ **across the conductor; displayed to** $`0.1\ V`$ **and** $`1\ mA`$**):**

| **Source setting (V)** | **X:** $`U`$ **shown (V)** | **X:** $`I`$ **shown (mA)** | **X:** $`U/I`$ **(**$`\Omega`$**)** | **Y:** $`U`$ **shown (V)** | **Y:** $`I`$ **shown (mA)** | **Y:** $`U/I`$ **(**$`\Omega`$**)** |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| 2.0 | 2.0 | 100 | 20.00 | 2.0 | 20 | 100.0 |
| 4.0 | 4.0 | 200 | 20.00 | 4.0 | 40 | 100.0 |
| 6.0 | 6.0 | 299 | 20.07 | 6.0 | 60 | 100.0 |
| 8.0 | 8.0 | 399 | 20.05 | 8.0 | 80 | 100.0 |
| 10.0 | 10.0 | 499 | 20.04 | 10.0 | 100 | 100.0 |
| **Fitted** $`R`$ |  |  | **20.04** ($`0.22\%`$) |  |  | **100.0** ($`0.00\%`$) |

- **Assessment Rule (UC03.2.4):** The assessment uses the recorded readings exactly as they were displayed and recorded, because these are the student’s measurements. For each conductor: (a) every point with $`I > 0`$ has $`U/I`$ (with $`I`$ in A) within $`\pm 5\%`$ of the nominal resistance; (b) the resistance fitted through the origin, $`R_{fit} = \sum UI/\sum I^{2}`$, is within $`\pm 5\%`$ of the nominal resistance; (c) points with $`I = 0`$ are excluded from ratios and from the fit. The conclusions must also be answered correctly. The $`\pm 5\%`$ tolerance matches the Pendulum assessment and is far larger than the $`\leq 0.33\%`$ deviation caused by the meter model, so a correctly recorded series always passes.

# 4. Logical View (C4 Architecture & Data Design)
## 4.1 C4 Level 1: System Context Diagram
> The **System Context Diagram** establishes the boundary of PhysiX in relation to human users and external cloud infrastructure, formatted according to LN07 slide 49 notation standards. In strict accordance with Simon Brown’s C4 model, Level 1 treats PhysiX as a single black-box software system:

*Figure 8*

<img src="media/image25.png" style="width:4.88571in;height:7.6in" alt="Architecture diagram 8 rendered from the corresponding SAD Mermaid or PlantUML source" />

### System Boundaries and Interfaces Table
| **Interface Name** | **Source** | **Destination** | **Protocol / Connector** | **Data Payload** | **Security & Privacy Controls** | **Status** |
|:---|:---|:---|:---|:---|:---|:---|
| **Student Workbench Interaction** | Student | PhysiX Web App | DOM Events, Pointer Events, WebGL 2.0 | Apparatus drag coordinates, slider values, chronometer keystrokes (T), UI clicks | Client-side input bounds checking, sanitization of user text inputs | \[Prototype\] |
| **Contextual AI Query** | PhysiX Web App | External AI Provider | HTTPS POST (JSON / TLS 1.3) | Experiment ID, laboratory mode, current Guided step (Guided mode only), settings, readings and confirmed trials as displayed, student question, interface language | **Strict Privacy Boundary:** PII stripped; zero student personal data; server-side proxy holds secret API key | \[Designed for Build 1\] |
| **Transactional Email Notification** | PhysiX Web App | Email Notification Service | HTTPS POST (REST / SMTP API) | Recipient email, single-use password reset link (valid 30 min), error report acknowledgment | Ephemeral cryptographic token; rate-limited (max 10/day per IP); zero plaintext storage | \[Designed for Release 2\] |

## 4.2 C4 Level 2: Container Diagram
> The **Container Diagram** zooms into the PhysiX software boundary, illustrating the high-level executable and storage containers, technology choices, and inter-container communication channels:

*Figure 9*

> *[Revised in v2.7: Figure 9 redrawn with the released containers and status tags. The v2.6 image showed the static host as "Nginx / Vercel Edge CDN, Future / Deferred" and the AI proxy and client storage as "Designed for Build 1".]* Colours follow the v2.6 legend: blue = person, green = client container, orange = storage container, slate = hosting/server container, dark = external cloud.

```mermaid
flowchart TB
  classDef person fill:#0d47a1,color:#ffffff,stroke:#0d47a1
  classDef client fill:#00695c,color:#ffffff,stroke:#004d40
  classDef storage fill:#e65100,color:#ffffff,stroke:#bf360c
  classDef host fill:#455a64,color:#ffffff,stroke:#37474f
  classDef ext fill:#263238,color:#ffffff,stroke:#000000
  user["Student / Teacher<br/>[Person]"]:::person
  subgraph browser["Client Browser Execution Environment (desktop / laptop)"]
    spa["Single-Page Web Application<br/>[Container: React 19, TypeScript, Three.js, R3F, Zustand]<br/>3D lab, 1 ms physics loop, Guided validation, trial records<br/>[Status: Implemented]"]:::client
    store["Client Web Storage<br/>[Container: sessionStorage / localStorage]<br/>Ohm's Law session, Open Lab unlocks, language<br/>[Status: Implemented]"]:::storage
  end
  subgraph cf["Cloudflare Worker physix (physix.physix.workers.dev)"]
    assets["Static Assets<br/>[Container: Workers Static Assets]<br/>HTML, JS, CSS with immutable hashed chunks<br/>[Status: Implemented]"]:::host
    api["PhysiX Backend API<br/>[Container: Worker running physix-server app.js]<br/>AI proxy: PII scrub, rate limit, server-held key<br/>content-error reports; accounts and history are Release 2 design<br/>[Status: Implemented]"]:::host
  end
  subgraph ext["External Cloud Services"]
    ai["External AI Provider<br/>[OpenAI API, gpt-4o-mini]<br/>[Status: External Cloud]"]:::ext
    mail["Email Delivery Service<br/>[SMTP / SendGrid API]<br/>[Status: Release 2 design, not deployed]"]:::ext
  end
  user -->|"Opens the PhysiX URL (HTTPS 443)"| assets
  assets -->|"Delivers HTML, JS, CSS (HTTPS)"| spa
  user -->|"Mouse, keyboard, touch"| spa
  spa -->|"Sanitized context and question<br/>(HTTPS POST /api/ai/assist, same origin)"| api
  spa -.->|"Reads / writes session state (Web Storage API)"| store
  api -->|"Prompt with server-held key (HTTPS)"| ai
  api -.->|"Release 2: password reset and report emails"| mail
```

A PNG rendering for use outside GitHub (for example in the Drive document) is [media/figure09_containers_v2.7.png](media/figure09_containers_v2.7.png).

### Container Specification Table
<table style="width:100%;">
<colgroup>
<col style="width: 12%" />
<col style="width: 22%" />
<col style="width: 28%" />
<col style="width: 22%" />
<col style="width: 14%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Container Name</strong></th>
<th style="text-align: center;"><strong>Type &amp; Execution Technology</strong></th>
<th style="text-align: center;"><strong>Primary Responsibility &amp; Contents</strong></th>
<th style="text-align: center;"><strong>Communication Protocols</strong></th>
<th style="text-align: center;"><strong>Implementation Status</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><strong>Single-Page Application (SPA)</strong></td>
<td style="text-align: left;">Client Browser Web Application <em>(React 19, TypeScript, Three.js, R3F, Zustand)</em></td>
<td style="text-align: left;">Renders interactive 3D lab workbench, runs authoritative 1 ms (1000 Hz) physics simulation loop, handles user interactions, and renders charts/tables.</td>
<td style="text-align: left;">In-memory calls, WebGL 2.0 GPU pipeline, HTTPS outbound to AI proxy and static CDN.</td>
<td style="text-align: left;">[Prototype] (Pendulum and Ohm’s Law)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Client Storage &amp; File System</strong></td>
<td style="text-align: left;">Browser Client Storage <em>(sessionStorage, File System Access API)</em></td>
<td style="text-align: left;">Holds active session state and confirmed trial snapshots; generates the client-side PDF lab report (Release 2). <em>[Revised in v2.7]</em> Released: the confirmed data of both experiments (Ohm's Law and Simple Pendulum sessions) and the Open Lab unlocks are kept in sessionStorage, and the language in localStorage (§4.5.2).</td>
<td style="text-align: left;">Web Storage API, HTML5 Blob API, direct memory serialization.</td>
<td style="text-align: left;">[Implemented] (<em>[Revised in v2.7]</em>)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Static Host / Edge CDN</strong></td>
<td style="text-align: left;"><em>[Revised in v2.7]</em> Cloudflare Workers Static Assets (Worker <em>physix</em>, https://physix.physix.workers.dev)</td>
<td style="text-align: left;">Delivers the compiled HTML/JS/CSS assets with immutable caching for content-hashed chunks. <em>[Revised in v2.7]</em> The 3D apparatus and textures are procedural and the curriculum catalog JSON files are still scaffolds, so no glTF/GLB or catalog files are served.</td>
<td style="text-align: left;">HTTPS / HTTP/2 over TLS (Port 443).</td>
<td style="text-align: left;">[Implemented] (<em>[Revised in v2.7]</em>)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Server-Side AI Proxy Adapter</strong></td>
<td style="text-align: left;">Custom Node.js 22 service (physix-server/, built-in http module, no third-party dependencies)</td>
<td style="text-align: left;">Securely proxies AI requests, injects private API keys, validates rate limits (max 20 req/min/IP), strips telemetry PII, and returns pedagogical hints. <em>[Revised in v2.7]</em> Production: Cloudflare Worker on the same origin as the SPA (physix-server/src/worker.js → app.js).</td>
<td style="text-align: left;">HTTPS POST JSON (REST, POST /api/ai/assist) from SPA; HTTPS REST outbound to external LLM provider.</td>
<td style="text-align: left;">[Implemented] (<em>[Revised in v2.7]</em>; the in-lab panel connection is SCRUM-94)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Server Backend &amp; JSON File Store</strong></td>
<td style="text-align: left;">Custom Node.js 22 service &amp; file storage <em>(physix-server/, built-in http, flat JSON files)</em></td>
<td style="text-align: left;"><strong>Implemented:</strong> contextual AI proxy (PII scrub, rate limit, key handling) and content error report persistence. <strong>Designed for Release 2:</strong> registration, password reset tokens and cloud history sync.</td>
<td style="text-align: left;">HTTPS REST (JSON) from SPA (VITE_PHYSIX_API_URL); optional outbound LLM provider call.</td>
<td style="text-align: left;">[Implemented] (AI proxy + reports)<br />
[Designed for Release 2] (accounts/history)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>External AI Provider</strong></td>
<td style="text-align: left;">Cloud AI Service <em>(</em>OpenAI API, model GPT-4o mini (gpt-4o-mini); the model name is a server configuration value<em>)</em></td>
<td style="text-align: left;">Generates context-aware conceptual explanations and pedagogical guidance based on verified lab state summaries.</td>
<td style="text-align: left;">HTTPS REST API over TLS 1.3 (Port 443).</td>
<td style="text-align: left;">[External Cloud]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Email Notification Service</strong></td>
<td style="text-align: left;">Transactional Email Service <em>(SendGrid API / Postmark / SMTP)</em></td>
<td style="text-align: left;">Dispatches password reset emails and official email acknowledgments for content error reports.</td>
<td style="text-align: left;">HTTPS REST API over TLS 1.3 (Port 443).</td>
<td style="text-align: left;">[External Cloud]</td>
</tr>
</tbody>
</table>

## 4.3 C4 Level 3: Modular Component Diagrams
> Zooming into the **Single-Page Web Application** container reveals four specialized, decoupled subsystems: 1. Client Application & Lab Workspace Container 2. Authoritative Simulation Core & Solvers 3. 3D Presentation & Visual Interaction Engine 4. Server-Side Contextual AI Adapter Container

### Component Connection, Technology & Programming Language Master Matrix
> To directly answer the mandatory coursework requirements in PA3.pdf (*“How components are connected, which languages are used for each component are two questions that need to be answered in this PA. If AI agents are developed, the architecture needs to specify AI agents and how they can communicate”*), the master architectural matrix below specifies every system component, its execution container, programming language, communication connectors, and implementation status:

<table style="width:100%;">
<colgroup>
<col style="width: 20%" />
<col style="width: 11%" />
<col style="width: 13%" />
<col style="width: 21%" />
<col style="width: 18%" />
<col style="width: 15%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Component Name</strong></th>
<th style="text-align: center;"><strong>Architectural Layer &amp; Container</strong></th>
<th style="text-align: center;"><strong>Programming Language &amp; Standards</strong></th>
<th style="text-align: center;"><strong>Communication Connectors &amp; Protocols</strong></th>
<th style="text-align: center;"><strong>Interconnected Components</strong></th>
<th style="text-align: center;"><strong>Implementation Status</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><strong>Lab Workspace Views</strong> (AppNavigation, ExperimentCatalogView, LabWorkspaceLayout, GuidedStepTracker, DataTablePlotter)</td>
<td style="text-align: left;">Presentation Layer<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6 + TSX</strong><br />
<em>(React 19, Tailwind CSS, KaTeX)</em></td>
<td style="text-align: left;">• React props &amp; DOM pointer events<br />
• Zustand reactive selector subscriptions (useSimulationStore, useWorksheetStore)</td>
<td style="text-align: left;">Subscribes to ExperimentSessionStore, dispatches actions to CommandDispatcher</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>3D Lab Viewport &amp; Apparatus Meshes</strong> (LabViewportCanvas, CameraRigController, PendulumStandMesh, CircuitBreadboardMesh, PortWireConnector)</td>
<td style="text-align: left;">3D Presentation Engine<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6 + TSX</strong><br />
<em>(Three.js r128+, React Three Fiber, Drei)</em></td>
<td style="text-align: left;">• WebGL 2.0 GPU pipeline<br />
• Direct GPU matrix transform in useFrame() (RAF 60–144Hz)<br />
• Three.js Raycaster for pointer hit-tests</td>
<td style="text-align: left;">Reads interpolated state <span class="math inline"><em>θ</em><sub><em>r</em><em>e</em><em>n</em><em>d</em><em>e</em><em>r</em></sub></span> from StateInterpolator; emits pointer events to DragManipulator</td>
<td style="text-align: left;">[Prototype] (Pendulum PendulumWorkspace.tsx; Ohm’s Law OhmsLawWorkspace.tsx, OhmsLawLabScene.tsx)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Interaction Manipulators</strong> (DragManipulator, TerminalSnapDetector)</td>
<td style="text-align: left;">Gesture Adapter Layer<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6</strong><br />
<em>(Three.js Math, Plane Projection)</em></td>
<td style="text-align: left;">• Synchronous in-memory event dispatching<br />
• Bounding-box snapping calculations</td>
<td style="text-align: left;">Translates 2D pointer coordinates into 3D world deltas; emits SetParameter to CommandDispatcher</td>
<td style="text-align: left;">[Prototype] (bob drag only)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Digital Readout Instruments</strong> (DigitalTimerMesh, MultimeterLCDMesh)</td>
<td style="text-align: left;">Instrument Presentation<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6</strong><br />
<em>(HTML5 2D CanvasTexture projection)</em></td>
<td style="text-align: left;">• Synchronous in-memory state query<br />
• Zero visual interpolation (reads un-interpolated authoritative state)</td>
<td style="text-align: left;">Reads directly from MeasurementProjector in simulation-core</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Experiment Session &amp; State Hub</strong> (ExperimentSessionStore, useLabModeStore)</td>
<td style="text-align: left;">Coordination Layer<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Zustand 5.x state manager)</em></td>
<td style="text-align: left;">• Synchronous in-memory pub-sub<br />
• Shallow-equality selector broadcasting</td>
<td style="text-align: left;">Bridges UI views, guided step machine, and domain simulation models</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Guided Step State Machine</strong> (GuidedStepStateMachine, guidedStepEvaluator)</td>
<td style="text-align: left;">Pedagogical Coordination<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Finite State Machine pattern)</em></td>
<td style="text-align: left;">• Synchronous in-memory condition evaluation<br />
• Step prerequisite gating</td>
<td style="text-align: left;">Validates active step rules loaded from CatalogEngine; gates student commands</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Central Command Dispatcher</strong> (CommandDispatcher)</td>
<td style="text-align: left;">Gateway &amp; Validation Router<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Pipes-and-Filters pattern)</em></td>
<td style="text-align: left;">• Synchronous typed command invocation<br />
• Sequential filter pipeline execution</td>
<td style="text-align: left;">Receives commands from UI/AI; pipes through ParameterBoundsValidator to domain model</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Worksheet &amp; Trial Repository</strong> (WorksheetStore, useWorksheetStore)</td>
<td style="text-align: left;">In-Memory Repository<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Immutable data store)</em></td>
<td style="text-align: left;">• In-memory array append<br />
• Browser sessionStorage serialization (JSON)<br />
• Blob download triggering</td>
<td style="text-align: left;">Stores confirmed TrialSnapshot records; preserves rows across trial resets</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Fixed-Timestep Simulation Runner</strong> (FixedTimestepRunner, StateInterpolator)</td>
<td style="text-align: left;">Simulation Clock Loop<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Zero framework dependencies)</em></td>
<td style="text-align: left;">• Invoked via browser requestAnimationFrame<br />
• Fixed <span class="math inline"><em>d</em><em>t</em> = 1 <em>m</em><em>s</em></span> (<span class="math inline">1000 <em>H</em><em>z</em></span>)<br />
• Accumulator pattern with temporal remainder <span class="math inline"><em>α</em></span></td>
<td style="text-align: left;">Advances domain solvers; feeds interpolated pose to 3D scene meshes</td>
<td style="text-align: left;">[Implemented]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Parameter &amp; Constraint Validators</strong> (ParameterBoundsValidator, PhysicalConstraintChecker)</td>
<td style="text-align: left;">Validation Pipeline<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Zero framework dependencies)</em></td>
<td style="text-align: left;">• Pure functional validation algorithms<br />
• Floating-point <span class="math inline"><em>ϵ</em> = 10<sup>−9</sup></span> interval checks</td>
<td style="text-align: left;">Filters parameters; returns typed ValidationResult with diagnostic issues</td>
<td style="text-align: left;">[Implemented] (bounds)<br />
[Designed for Build 1] (constraints)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Numerical Physical Solvers</strong> (RungeKutta4Solver, EulerCromerSolver, NodalCircuitSolver)</td>
<td style="text-align: left;">Authoritative Mathematics Core<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Zero framework dependencies)</em></td>
<td style="text-align: left;">• Pure algorithmic function calls<br />
• Flat typed vector operations (<span class="math inline"><em>O</em>(<em>d</em><em>t</em><sup>4</sup>)</span> error for RK4)</td>
<td style="text-align: left;">Evaluates non-linear ODEs (<span class="math inline">$\theta'' = - \frac{g}{l}\sin\theta$</span>) and series-circuit Ohm/Kirchhoff analysis with topology fault detection</td>
<td style="text-align: left;">[Implemented] (RK4 and circuit solver)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Domain Experiment Models</strong> (PendulumExperimentModel, OhmsLawExperimentModel)</td>
<td style="text-align: left;">Scientific Domain Logic<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>Pure TypeScript 6</strong><br />
<em>(Realizes IExperimentDefinition)</em></td>
<td style="text-align: left;">• Pure functional state transitions: step(state, dt) -&gt; state<br />
• SI unit standard calculations</td>
<td style="text-align: left;">Owns authoritative physics state vector <span class="math inline"><em>y</em>(<em>t</em>)</span>; projects measurements</td>
<td style="text-align: left;">[Implemented] (Pendulum and Ohm’s Law)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Curriculum Content Engine</strong> (CatalogEngine, SchemaValidator)</td>
<td style="text-align: left;">Curriculum Data Service<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6 + JSON</strong><br />
<em>(JSON Schema Draft 2020-12)</em></td>
<td style="text-align: left;">• Static file asset import / HTTP/2 fetch<br />
• Ajv JSON Schema validation</td>
<td style="text-align: left;">Supplies validated experiment rules, bounds, and 3D apparatus registries</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Contextual AI Client &amp; Modal Guard</strong> (AIAssistantClient, ConfirmationModalController)</td>
<td style="text-align: left;">AI Adapter Layer<br />
<em>(Client Browser SPA)</em></td>
<td style="text-align: left;"><strong>TypeScript 6 + TSX</strong><br />
<em>(Human-in-the-Loop pattern)</em></td>
<td style="text-align: left;">• Asynchronous HTTPS POST (JSON) over TLS 1.3<br />
• Modal dialog promise-based user confirmation</td>
<td style="text-align: left;">Transmits sanitized context to AI proxy; routes confirmed SuggestedAction to CommandDispatcher</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Server-Side AI Proxy Adapter</strong> (ServerSideAIProxy)</td>
<td style="text-align: left;"><em>[Revised in v2.7]</em> Cloudflare Worker (production, physix-server/src/worker.js)<br />
<em>(</em>Node.js entry physix-server/src/index.js for local use and an optional Docker container<em>)</em></td>
<td style="text-align: left;">JavaScript (ES modules) on Node.js 22<br />
<em>(</em>built-in http module<em>)</em></td>
<td style="text-align: left;">• Inbound: HTTPS POST (REST JSON, POST /api/ai/assist) on Port 443<br />
• Outbound: HTTPS REST (TLS 1.3) to the OpenAI Chat Completions API (https://api.openai.com/v1/chat/completions, model gpt-4o-mini)<br />
• In-memory token bucket rate limiter</td>
<td style="text-align: left;">Scrubs PII; binds system prompts; injects private server API secrets; strips raw state mutations</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Client Storage &amp; File Exporter</strong> (useWorksheetStore, pdfReportService.ts)</td>
<td style="text-align: left;">Local Storage &amp; File Container<br />
<em>(Browser Sandbox &amp; Disk)</em></td>
<td style="text-align: left;"><strong>TypeScript 6</strong><br />
<em>(Browser Web Storage &amp; File API)</em></td>
<td style="text-align: left;">• Synchronous Web Storage API (sessionStorage)<br />
• Browser Blob URL generation for the PDF report download</td>
<td style="text-align: left;">Persists active session state; generates export files directly on student client disk</td>
<td style="text-align: left;">[Prototype] (client-side PDF writer; server-backed history/accounts export remains deferred)</td>
</tr>
</tbody>
</table>

### 4.3.1 Client Application & Lab Workspace Container
> This subsystem manages application routing, user screen composition, lab modes, guided step transitions, and trial recording.

*Figure 10*

<img src="media/image20.png" style="width:6.45in;height:5.52933in" alt="Architecture diagram 10 rendered from the corresponding SAD Mermaid or PlantUML source" />

### 4.3.2 Authoritative Simulation Core & Solvers
> The **Simulation Core** (src/simulation-core/) is the pure mathematical heart of PhysiX. It contains zero UI or graphics dependencies and computes all physics deterministically.

*Figure 11*

<img src="media/image17.png" style="width:6.45in;height:4.65418in" alt="Architecture diagram 11 rendered from the corresponding SAD Mermaid or PlantUML source" />

### 4.3.3 3D Presentation & Visual Interaction Engine
> This engine (src/rendering/) translates the interpolated simulation state into high-fidelity 3D WebGL scenes using React Three Fiber, Drei, and Three.js.

*Figure 12*

<img src="media/image23.png" style="width:6.45in;height:2.36853in" alt="Architecture diagram 12 rendered from the corresponding SAD Mermaid or PlantUML source" />

### 4.3.4 Server-Side AI Adapter Container
> The **Contextual AI Adapter** ensures that student questions are answered accurately within the context of the active experiment while preventing any hallucinated physical values from corrupting simulation state.

*Figure 13*

<img src="media/image1.png" style="width:3.31194in;height:6.8in" alt="Architecture diagram 13 rendered from the corresponding SAD Mermaid or PlantUML source" />

### 4.3.5 Dynamic Component Collaboration & Operational Flows
> To bridge the gap between static component diagrams and real-time runtime execution, this section details the exact operational mechanics of PhysiX. It provides concrete answers and contracts for command payloads, validation rules, error handling, solver data ingestion, rendering pipelines, lifecycle state machines, and reset invariants.

#### 4.3.5.1 Typed Command Interfaces & Data Payloads
> Every state mutation in PhysiX is dispatched as an immutable, strongly typed command through the central coordination pipeline. The table below specifies the exact payloads, types, units, and preconditions for core commands:

<table>
<colgroup>
<col style="width: 8%" />
<col style="width: 10%" />
<col style="width: 10%" />
<col style="width: 12%" />
<col style="width: 38%" />
<col style="width: 19%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Command Type</strong></th>
<th style="text-align: center;"><strong>Payload Field</strong></th>
<th style="text-align: center;"><strong>TypeScript Type</strong></th>
<th style="text-align: center;"><strong>SI Unit</strong></th>
<th style="text-align: center;"><strong>Description &amp; Example Values</strong></th>
<th style="text-align: center;"><strong>Status</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;">SetParameter</td>
<td style="text-align: left;">parameterKey<br />
value<br />
unit<br />
source</td>
<td style="text-align: left;">string<br />
number<br />
string<br />
'UI' \| 'AI'</td>
<td style="text-align: left;">SI unit (m, kg, rad, V, ohm)</td>
<td style="text-align: left;">Changes a physical parameter before running.<br />
Example: { parameterKey: 'lengthM', value: 0.80, unit: 'm', source: 'UI' }. Allowed keys: 'lengthM', 'massKg', 'initialAngleDeg', 'sourceVoltageV', 'resistanceOhms'.</td>
<td style="text-align: left;">[Implemented] (Pendulum keys)</td>
</tr>
<tr>
<td style="text-align: left;">Run / ReleaseBob</td>
<td style="text-align: left;">timestamp<br />
initialAngleRad</td>
<td style="text-align: left;">number<br />
number</td>
<td style="text-align: left;">s<br />
rad</td>
<td style="text-align: left;">Transitions simulation status from 'armed' to 'swinging'. Releases bob from displaced angle <span class="math inline"><em>θ</em><sub>0</sub></span>.</td>
<td style="text-align: left;">[Implemented]</td>
</tr>
<tr>
<td style="text-align: left;">StartTimer</td>
<td style="text-align: left;">timestamp</td>
<td style="text-align: left;">number</td>
<td style="text-align: left;">s</td>
<td style="text-align: left;">Starts the virtual stopwatch chronometer at student’s chosen cycle crossing.</td>
<td style="text-align: left;">[Implemented]</td>
</tr>
<tr>
<td style="text-align: left;">StopTimer</td>
<td style="text-align: left;">timestamp</td>
<td style="text-align: left;">number</td>
<td style="text-align: left;">s</td>
<td style="text-align: left;">Stops the virtual chronometer when student clicks “Dừng đo” after 10 cycles; captures elapsed duration <span class="math inline"><em>t</em><sub>10</sub></span>.</td>
<td style="text-align: left;">[Implemented]</td>
</tr>
<tr>
<td style="text-align: left;">Pause</td>
<td style="text-align: left;">timestamp</td>
<td style="text-align: left;">number</td>
<td style="text-align: left;">s</td>
<td style="text-align: left;">Temporarily halts fixed-timestep stepping; apparatus retains current position and velocity vectors.</td>
<td style="text-align: left;">[Prototype]</td>
</tr>
<tr>
<td style="text-align: left;">RecordTrial</td>
<td style="text-align: left;">trialNumber<br />
studentNotes</td>
<td style="text-align: left;">number<br />
string</td>
<td style="text-align: left;">N/A</td>
<td style="text-align: left;">Takes an immutable snapshot of current validated parameters and measurements, appending a row to WorksheetStore.recordedTrials.</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;">ResetCurrentTrial</td>
<td style="text-align: left;">preserveParameters</td>
<td style="text-align: left;">boolean</td>
<td style="text-align: left;">N/A</td>
<td style="text-align: left;">Restores the simulation clock to <span class="math inline"><em>t</em> = 0</span>, resets apparatus pose to initial conditions, clears unrecorded readings, and strictly preserves all previously recorded trials.</td>
<td style="text-align: left;">[Implemented] (simulation reset)<br />
[Designed for Build 1] (trial table)</td>
</tr>
<tr>
<td style="text-align: left;">RestartExperiment</td>
<td style="text-align: left;">confirmWipe</td>
<td style="text-align: left;">boolean</td>
<td style="text-align: left;">N/A</td>
<td style="text-align: left;">Requests user confirmation; upon confirmation, clears all recorded trials and resets to Step 1.</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
</tbody>
</table>

#### 4.3.5.2 Validation Pipeline & Step Gating Responsibilities
> Validation in PhysiX operates as a two-stage filter before any command reaches domain solvers:

1.  **Stage 1 — Domain Parameter Bounds Validation (parameterBounds.ts):**

    - **Responsible Component:** ParameterBoundsValidator (\[Implemented\]).

    - **Validation Rules:** Inspects numerical parameters against defined closed intervals $`\lbrack min,max\rbrack`$. To prevent floating-point rounding errors (e.g., $`10^{\circ} \rightarrow 0.17453292519943295\ rad`$) from falsely failing validation, comparisons apply a relative tolerance $`\epsilon = 10^{- 9}`$:

$`valid \Leftrightarrow (min - \epsilon) \leq value \leq (max + \epsilon)`$

- **Allowed Bounds in MVP:**

  - Simple Pendulum String Length: $`l \in \lbrack 0.2,1.5\rbrack\ m`$ (Step $`0.05\ m`$).

  - Simple Pendulum Bob Mass: $`m \in \lbrack 0.05,0.2\rbrack\ kg`$ (Step $`0.01\ kg`$).

  - Simple Pendulum Release Angle: $`|\theta_{0}| \in \lbrack 1^{\circ},10^{\circ}\rbrack`$ (Small-angle approximation domain).

  - Ohm’s Law Source Voltage: $`U \in \lbrack 0.0,12.0\rbrack\ V`$ (Step $`0.5\ V`$).

  - Ohm’s Law Resistor Board: $`R \in \lbrack 5.0,100.0\rbrack\,\Omega`$.

2.  **Stage 2 — Guided Workflow Step Gating (guidedStepEvaluator.ts):**

    - **Responsible Component:** GuidedStepStateMachine (\[Designed for Build 1\]).

    - **Validation Rules:** Ensures the user performs actions in pedagogical order:

      - In Step 1 (*Set String Length*), modifying lengthM is accepted; attempting to release the bob triggers an out-of-order guidance alert.

      - In Step 2 (*Displace Bob*), dragging the bob to angle $`\theta_{0}`$ is enabled.

      - In Step 3 (*Release and Time*), releasing is allowed; modifying lengthM while the bob is actively swinging is rejected with a WRONG_STATUS error code.

#### 4.3.5.3 Error Recovery & Diagnostic Feedback Format
> When a parameter or action fails validation, the system **never throws unhandled exceptions, never corrupts simulation state, and never crashes the 3D scene**. Instead, it returns a structured ValidationResult object:
>
> **export** **interface** ValidationIssue {\
> **readonly** key: string; *// e.g., 'lengthM'*\
> **readonly** code: 'NOT_A_NUMBER' \| 'BELOW_MIN' \| 'ABOVE_MAX' \| 'WRONG_STATUS';\
> **readonly** value: number; *// e.g., 0.1*\
> **readonly** min?: number; *// 0.2*\
> **readonly** max?: number; *// 1.5*\
> **readonly** unit?: string; *// 'm'*\
> **readonly** message: string; *// Localized diagnostic explanation*\
> }\
> \
> **export type** ValidationResult =\
> \| { **readonly** ok: **true** }\
> \| { **readonly** ok: **false**; **readonly** issues: **readonly** ValidationIssue\[\] };
>
> **UI Feedback Flow:** 1. The UI slider or input field receives { ok: false, issues: \[...\] }. 2. The input field border turns red (border-red-500), and an inline diagnostic tooltip displays: \> *“Giá trị chiều dài dây treo 0.10 m nằm ngoài giới hạn cho phép \[0.20 m – 1.50 m\]. Vui lòng điều chỉnh lại.”* \> (English UI: *“The string length 0.10 m is outside the allowed range \[0.20 m – 1.50 m\]. Please adjust it.”*) 3. The command is dropped. The domain model retains the **last valid accepted value** (e.g., $`0.80\ m`$), preventing corrupted values from propagating to numerical solvers.

#### 4.3.5.4 Solver Data Ingestion & State Vector Initialization
> When SetParameter passes validation: 1. CommandDispatcher invokes ExperimentDefinition.setParameters(params). 2. The experiment model converts display values to pure SI units:

$`l = 0.80\ m,\quad m = 0.05\ kg,\quad\theta_{0} = 5^{\circ} \times \frac{\pi}{180} \approx 0.087266\ rad`$

> 3\. The model constructs the canonical state vector $`y_{0}`$ for numerical integration:

$`y_{0} = \left\lbrack \theta(0)\ \omega(0)\  \right\rbrack = \left\lbrack \theta_{0}\ 0\  \right\rbrack`$

> 4\. The solver precomputes physical constant ratios:

$`\frac{g}{l} = \frac{9.8{\ m/s}^{2}}{0.80\ m} = 12.25{\ s}^{- 2}`$

> 5\. The FixedTimestepAccumulator is reset ($`t_{accumulated} = 0`$). The simulation status is updated to 'armed', ready for release.

#### 4.3.5.5 End-to-End Pipeline: From Solver to 3D Scene, Digital Instruments, and Graphs
> A frequent point of architectural failure in web labs is coupling physics stepping to the browser’s render loop. PhysiX strictly isolates these frequencies through a three-stage pipeline:
>
> \[Browser RAF 60-144Hz\] ──▶ \[Accumulator consume()\] ──▶ \[Fixed Steps 1 ms / 1000 Hz (RK4)\] ──▶ \[State Interpolator α\]\
> │ │\
> ▼ (Authoritative State) ▼ (Visual Transform)\
> \[Digital Instruments 3D\] \[Three.js Meshes\]\
> \[DataTable & Graph Plotter\]

1.  **High-Frequency Physics Stepping (**$`1\ ms`$ **/** $`1000\ Hz`$**):**

    - In each browser animation frame, FixedTimestepAccumulator.consume(realDeltaS) receives the elapsed wall-clock time $`\Delta t`$.

    - The accumulator computes the integer number of fixed steps to execute:

$`steps = min\left( \lfloor\frac{t_{accumulated}}{dt}\rfloor,maxStepsPerFrame \right)`$

- For each step, the Runge-Kutta 4th Order solver advances the non-linear equation $`\theta'' = - \frac{g}{l}\sin\theta`$:

$`y_{n + 1} = y_{n} + \frac{dt}{6}\left( k_{1} + 2k_{2} + 2k_{3} + k_{4} \right)`$

- The resulting state is stored as currentState, while the previous step is retained as previousState.

2.  **3D Mesh Rendering with State Interpolation (**$`\alpha`$**):**

    - The leftover fraction $`\alpha = \frac{t_{accumulated}}{dt} \in \lbrack 0,1)`$ represents the exact temporal position of the render frame between physics steps.

    - StateInterpolator.lerp(previousState.angleRad, currentState.angleRad, alpha) computes:

$`\theta_{render} = \theta_{previous} + \alpha \cdot \left( \theta_{current} - \theta_{previous} \right)`$

- The R3F useFrame() hook updates the Three.js mesh transform directly on the GPU render thread:

<!-- -->

- stringMesh.rotation.z = interpolatedAngleRad;\
  bobMesh.position.set(lengthM \* Math.sin(interpolatedAngleRad), -lengthM \* Math.cos(interpolatedAngleRad), 0);

<!-- -->

- This bypasses React component re-rendering, sustaining a silky-smooth $`60–144\ FPS`$ with zero jitter.

3.  **Virtual Instruments Projection:**

    - Virtual instruments (digital stopwatch, DC multimeter LCD) **never use interpolated values**. They read strictly from MeasurementProjector.deriveReadings(currentState).

    - The stopwatch is started and stopped only by the student (StartTimer / StopTimer, button or key T). The system never detects oscillations or stops the clock automatically; while running, the stopwatch shows the elapsed simulated time until the student clicks “Stop timer” (“Dừng đo”).

4.  **Data Tables & Graphs:**

    - Discrete recorded trials are appended as immutable TrialSnapshot objects to WorksheetStore.recordedTrials.

    - The $`T^{2}`$ vs $`l`$ line chart renders these confirmed data points alongside the theoretical curve ($`T^{2} = \frac{4\pi^{2}}{g}l`$) using uPlot/Recharts.

#### 4.3.5.6 Reset Semantics & Data Preservation Invariant
> To satisfy academic honesty and prevent accidental data loss, PhysiX enforces an explicit architectural boundary between resetting a trial run and restarting the entire lab:

<table>
<colgroup>
<col style="width: 6%" />
<col style="width: 10%" />
<col style="width: 19%" />
<col style="width: 11%" />
<col style="width: 19%" />
<col style="width: 18%" />
<col style="width: 14%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Operation</strong></th>
<th style="text-align: center;"><strong>Trigger</strong></th>
<th style="text-align: center;"><strong>Simulation Clock &amp; Apparatus</strong></th>
<th style="text-align: center;"><strong>Active Step</strong></th>
<th style="text-align: center;"><strong>Confirmed Trial Snapshots (recordedTrials)</strong></th>
<th style="text-align: center;"><strong>Confirmation Required?</strong></th>
<th style="text-align: center;"><strong>Status</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><strong>Reset Current Trial</strong></td>
<td style="text-align: left;">User clicks “Làm lại lượt đo”</td>
<td style="text-align: left;"><span class="math inline"><em>t</em><sub><em>s</em><em>i</em><em>m</em></sub> ← 0</span>; bob returns to initial release angle <span class="math inline"><em>θ</em><sub>0</sub></span>; timer resets to <span class="math inline">0.00 <em>s</em></span>.</td>
<td style="text-align: left;">Preserved at current step</td>
<td style="text-align: left;"><strong>STRICTLY PRESERVED</strong> (all previously recorded rows 1, 2, 3 remain intact in table &amp; graph).</td>
<td style="text-align: left;">No (instant, non-destructive).</td>
<td style="text-align: left;">[Implemented] (simulation reset)<br />
[Designed for Build 1] (trial table)</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Next Trial</strong></td>
<td style="text-align: left;">User records data and advances</td>
<td style="text-align: left;">Returns apparatus to setup state; unlocks parameter sliders for next trial configuration.</td>
<td style="text-align: left;">Advances or repeats parameter setup</td>
<td style="text-align: left;"><strong>STRICTLY PRESERVED</strong></td>
<td style="text-align: left;">No</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
<tr>
<td style="text-align: left;"><strong>Restart Experiment</strong></td>
<td style="text-align: left;">User clicks “Bắt đầu lại từ đầu”</td>
<td style="text-align: left;">All apparatus, wires, meters reset to original factory defaults.</td>
<td style="text-align: left;">Resets to Step 1</td>
<td style="text-align: left;"><strong>PERMANENTLY CLEARED</strong> (recordedTrials = []).</td>
<td style="text-align: left;"><strong>YES</strong> (blocking modal: <em>“Toàn bộ dữ liệu đo đạc sẽ bị xóa. Bạn có chắc chắn?”</em>).</td>
<td style="text-align: left;">[Designed for Build 1]</td>
</tr>
</tbody>
</table>

#### 4.3.5.7 Guided Lab Lifecycle State Machine Diagram
> In accordance with UML state machine modeling standards (LN07 slide 11), the execution lifecycle of a guided experiment trial is formally modeled below:

*Figure 14*

<img src="media/image8.png" style="width:5.91638in;height:7.6in" alt="Architecture diagram 14 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 4.3.5.8 Sequence Diagram 1: Parameter Modification & Validation Flow
*Figure 15*

<img src="media/image10.png" style="width:6.45in;height:3.51061in" alt="Architecture diagram 15 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 4.3.5.9 Sequence Diagram 2: High-Frequency Stepping & Presentation Interpolation Flow
*Figure 16*

<img src="media/image18.png" style="width:6.45in;height:2.8155in" alt="Architecture diagram 16 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### 4.3.5.10 Sequence Diagram 3: Measurement Recording & Trial Reset Lifecycle
*Figure 17*

<img src="media/image22.png" style="width:6.45in;height:2.84462in" alt="Architecture diagram 17 rendered from the corresponding SAD Mermaid or PlantUML source" />

## 4.4 C4 Level 4: Code & Detailed Class Diagrams (8-Question Compliance)
> This section provides the concrete object-oriented design and detailed structural specifications for all core components in PhysiX. Each subsystem includes a comprehensive Mermaid Class Diagram followed by an in-depth breakdown of key classes, attributes, methods, types, and behavioral patterns.

### 4.4.1 Component: Authoritative Simulation Core & Solvers
#### Architectural Role & Responsibilities
> The **Simulation Core** (src/simulation-core/) is a pure TypeScript domain library. It has zero dependencies on React, Three.js, DOM APIs, or external network adapters. It provides the mathematical foundation of PhysiX: numerical integration of non-linear differential equations, DC circuit analysis, parameter bounds enforcement, and decoupled fixed-frequency execution.

##### 8-Question Architectural Alignment Summary
| **\#** | **Architectural Question** | **Authoritative Design Answer in PhysiX Simulation Core** |
|:--:|:---|:---|
| **Q1** | **Single Responsibility** | Deterministic numerical solution of physical laws and boundary condition enforcement in pure TypeScript without UI coupling. |
| **Q2** | **Input Payloads & Types** | Strongly typed parameter maps in SI units: lengthM: number ($`\lbrack 0.2,1.5\rbrack\ m`$), massKg: number ($`\lbrack 0.05,0.2\rbrack\ kg`$), initialAngleDeg: number ($`\lbrack 1^{\circ},10^{\circ}\rbrack`$), dt: number ($`0.001\ s`$). |
| **Q3** | **Validation Rules & Gating** | Closed intervals with floating-point tolerance $`\epsilon = 10^{- 9}`$; Kirchhoff loop closure checks; small-angle regime checks. |
| **Q4** | **Error Handling & Feedback** | Returns structured ValidationResult with ValidationIssue\[\]; non-destructive rejection preserving last valid state. |
| **Q5** | **Computation Pipeline** | Classical 4th-order Runge-Kutta ODE integration for pendulum; analytical series-circuit Ohm/Kirchhoff solver with topology validation for DC circuits. |
| **Q6** | **Downstream Propagation** | Un-interpolated state to digital instruments; temporal remainder $`\alpha`$ to visual interpolator; discrete snapshots to WorksheetStore. |
| **Q7** | **State Preservation / Reset** | Clock and pose reset on ResetCurrentTrial; all confirmed rows in recordedTrials preserved permanently. |
| **Q8** | **Class & Type Design** | Standardized IExperimentDefinition strategy interface, RungeKutta4Solver, FixedTimestepRunner (see UML below). |

*Figure 18*

<img src="media/image21.png" style="width:6.45in;height:4.30591in" alt="Architecture diagram 18 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Detailed Class Specifications
##### 1. IExperimentDefinition (Interface)
- **Design Role:** Strategy pattern interface. Defines the unified contract that every physics experiment in GDPT 2018 must implement.

- **Key Methods:**

  - validateParameters(params: Map\<string, any\>): ValidationResult: Checks input parameters against physical boundaries. Returns { ok: true } or a list of issues.

  - getInitialState(): SimulationState: Instantiates the default mathematical state vector at $`t = 0`$.

  - step(current: SimulationState, dt: number): SimulationState: Pure functional transition step. Advances state by $`dt`$ seconds. Never mutates input state.

  - measure(state: SimulationState): Map\<string, number\>: Projects authoritative physical readings (period $`T`$, current $`I`$, voltage $`U`$) in SI units.

##### 2. FixedTimestepAccumulator (Class)
- **Design Role:** Numerical clock decoupler. Ensures simulation determinism across variable hardware refresh rates ($`60\ Hz - 144\ Hz`$).

- **Attributes:**

  - stepS: number (SI: s): Fixed timestep duration ($`0.001\ s`$ for the pendulum). Circuit analysis is analytical and runs on parameter change, not on a time step.

  - maxStepsPerConsume: number: Upper safety clamp (default: $`250`$) preventing the browser from freezing (“spiral of death”) when waking from a background tab.

  - accumulatedS: number (SI: s): Residual unconsumed time buffer.

- **Methods:**

  - consume(realDeltaS: number): number: Takes wall-clock delta, accumulates time, and returns the exact integer count of fixed steps to advance.

  - get alpha(): number: Computes temporal remainder ratio $`\alpha = \frac{t_{accumulated}}{dt} \in \lbrack 0,1\rbrack`$ for visual interpolation.

  - reset(): void: Flushes accumulated time buffer to zero.

##### 3. RungeKutta4Solver (Class realizing ISolver)
- **Design Role:** High-precision numerical ODE solver. Implements the classical Runge-Kutta 4th-order algorithm with local truncation error $`O(dt^{5})`$ and global error $`O(dt^{4})`$.

- **Methods:**

  - integrate(f: DerivativeFunction, y0: readonly number\[\], t0: number, dt: number): number\[\]: Computes the weighted average of four vector slopes:

$`k_{1} = f(t,y),\quad k_{2} = f(t + \frac{dt}{2},y + \frac{dt}{2}k_{1}),\quad k_{3} = f(t + \frac{dt}{2},y + \frac{dt}{2}k_{2}),\quad k_{4} = f(t + dt,y + dtk_{3})`$

- Returns $`y_{n + 1} = y_{n} + \frac{dt}{6}(k_{1} + 2k_{2} + 2k_{3} + k_{4})`$.

##### 4. PendulumExperimentModel (Class realizing IExperimentDefinition)
- **Design Role:** Domain model for the Simple Pendulum experiment (UC03.1).

- **Attributes:**

  - lengthM: number (SI: m, bounds: $`\lbrack 0.2,1.5\rbrack`$): Suspension string length.

  - massKg: number (SI: kg, bounds: $`\lbrack 0.05,0.2\rbrack`$): Bob mass.

  - gravityG: number (SI: m/s², default: $`9.8`$): Standard GDPT 2018 gravitational acceleration.

  - status: PendulumRunStatus: State machine ('setup' \| 'armed' \| 'swinging' \| 'frozen' \| 'error').

  - state: PendulumState: Vector $`\lbrack\theta(t),\omega(t)\rbrack`$.

- **Methods:**

  - setParameters(length: number, mass: number): ValidationResult: Validates and commits parameters before release.

  - releaseBob(initialAngleDeg: number): void: Transitions to 'swinging', starts stopwatch at $`t_{sim} = 0`$.

  - computeDerivatives(t: number, y: readonly number\[\]): number\[\]: Evaluates $`\theta' = \omega`$, $`\omega' = - \frac{g}{l}\sin\theta`$.

##### 5. OhmsLawExperimentModel (Class realizing IExperimentDefinition)
- **Design Role:** Domain model for the Ohm’s Law DC circuit experiment (UC03.2).

- **Attributes:**

  - sourceVoltageV: number (SI: V, bounds: $`\lbrack 0.0,12.0\rbrack`$): Adjustable DC power supply voltage.

  - resistanceOhms: number (SI: $`\Omega`$, bounds: $`\lbrack 5.0,100.0\rbrack`$): Test resistor value.

  - switchClosed: boolean: State of the physical knife switch on the breadboard.

  - circuitSolver: NodalCircuitSolver: Matrix nodal solver solving Kirchhoff’s Current Law (KCL).

- **Methods:**

  - setSourceVoltage(volts: number): ValidationResult: Validates and applies power supply voltage.

  - setResistorValue(ohms: number): ValidationResult: Validates and swaps test resistor.

  - toggleSwitch(closed: boolean): void: Opens/closes circuit; re-evaluates branch currents immediately.

  - measureCurrent(): number: Returns current $`I = U/R`$ in Amperes ($`A`$).

##### 6. NodalCircuitSolver (Class)
- **Design Role:** Pure DC circuit analysis solver. Validates the wiring topology, then applies Ohm’s law and Kirchhoff’s voltage law to the resulting series loop. It is implemented as solveOhmsLawCircuit in src/simulation-core/solvers/electrical/ohmsLawSolver.ts.
- *[Revised in v2.7.1]* **Wiring diagnosis:** diagnoseCircuit(wires) in circuitDiagnosis.ts joins terminals into electrical nodes (union–find), follows the loop from the source’s + terminal, and returns the problems in the order a student should fix them. A correct circuit is one series loop of source, switch K, ammeter and conductor in any order, with current entering the ammeter at red (+) and the voltmeter across the conductor with red (+) on its higher-potential side. The same result feeds the Guided readiness check (switch K can close only on a correct circuit) and the solver’s fault code, so the status, the circuit check and the meters never disagree. A reversed ammeter reads a negative current.

- **Methods (implemented as pure functions):**

  - solveOhmsLawCircuit(params): CircuitAnalysisResult: Returns the supply voltage, measured voltage, current, power, equivalent resistance and a bilingual diagnostic for the seven fault states (open circuit, open switch, short circuit, ammeter in parallel, voltmeter in series, reversed polarity, incomplete wiring).

  - getStandardValidWires(): CircuitWire\[\]: Returns the reference series wiring used by the Guided flow.

### 4.4.2 Component: Experiment Coordination & State Engine
#### Architectural Role & Responsibilities
> The **Experiment Coordination** subsystem (src/store/, src/features/) manages the application runtime: it coordinates active lab modes, evaluates guided step conditions, processes user commands, and accumulates immutable trial snapshots without data loss.

##### 8-Question Architectural Alignment Summary
| **\#** | **Architectural Question** | **Authoritative Design Answer in PhysiX Experiment Coordination** |
|:--:|:---|:---|
| **Q1** | **Single Responsibility** | Application session lifecycle, command dispatching, guided step state machine gating, and immutable trial snapshot persistence. |
| **Q2** | **Input Payloads & Types** | Typed command objects (SetParameterCommand, RunCommand, RecordTrialCommand, ResetCurrentTrialCommand). |
| **Q3** | **Validation Rules & Gating** | Precondition verification: step ordering prerequisites (canAdvance), status guards (cannot alter length during active swing). |
| **Q4** | **Error Handling & Feedback** | Returns CommandResult { accepted: false, reason: string }; triggers instructional popups without modifying state. |
| **Q5** | **Computation Pipeline** | Finite State Machine transitions; trial error calculations $`Error = |T_{meas} - T_{theo}|/T_{theo} \times 100\%`$, computed only in the final assessment (UC03.1.4), never during data collection. |
| **Q6** | **Downstream Propagation** | Selective Zustand store subscriptions emit shallow equality notifications to React UI panels, tables, and charts. |
| **Q7** | **State Preservation / Reset** | **Data Preservation Invariant:** ResetCurrentTrial clears temporary telemetry but keeps WorksheetStore.recordedTrials 100% intact. |
| **Q8** | **Class & Type Design** | ExperimentSessionStore, GuidedStepStateMachine, CommandDispatcher, WorksheetStore (see UML below). |

*Figure 19*

<img src="media/image13.png" style="width:6.45in;height:2.77905in" alt="Architecture diagram 19 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Detailed Class Specifications
##### 1. ExperimentSessionStore (Zustand Store)
- **Design Role:** Central state hub for the active experiment session.

- **Attributes:**

  - activeExperimentId: string: Machine ID of active experiment (e.g. 'grade11-oscillations-pendulum').

  - currentMode: LabMode: Enum (GUIDED_EXPERIMENT \| OPEN_LAB_EXPLORATION).

  - lifecycle: SimulationLifecycleState: Enum (IDLE_READY \| RUNNING \| PAUSED \| TRIAL_COMPLETED).

- **Methods:**

  - dispatchCommand(cmd: IExperimentCommand): CommandResult: Validates and routes commands through CommandDispatcher.

  - resetCurrentTrial(): void: Invokes trial reset while preserving all worksheet rows.

##### 2. GuidedStepStateMachine (Class)
- **Design Role:** State machine governing pedagogical progression in Guided Lab mode.

- **Attributes:**

  - currentStepIndex: number: Zero-indexed active step.

  - steps: List\<GuidedStepDefinition\>: Ordered list of step rules loaded from curriculum JSON.

- **Methods:**

  - canAdvance(state: SimulationState): boolean: Evaluates whether current simulation state fulfills active step criteria.

  - advanceStep(): boolean: Advances currentStepIndex to next step and unlocks next set of controls.

##### 3. WorksheetStore (Zustand Store)
- **Design Role:** Immutable trial repository. Implements the **data preservation invariant**.

- **Attributes:**

  - recordedTrials: List\<TrialSnapshot\>: Immutable array of confirmed experiment trials.

- **Methods:**

  - recordSnapshot(snapshot: TrialSnapshot): void: Appends a new frozen trial record.

  - discardPendingTrial(): void: Discards only the unconfirmed provisional reading (Retry). Confirmed Guided rows cannot be deleted individually; they are cleared only by a confirmed RestartExperiment.

  - clearAllTrials(): void: Wipes table (called **only** via confirmed RestartExperiment).

##### 4. CommandDispatcher (Class)
- **Design Role:** Central command router and validation gateway. All user actions (from UI or AI) must pass through here.

- **Attributes:**

  - validators: Map\<string, ICommandValidator\>: Registry mapping command names to specialized validation strategies.

- **Methods:**

  - dispatch(command: IExperimentCommand, state: SimulationState): CommandResult: Validates command against bounds and step rules; if accepted, executes state transition; if rejected, returns diagnostic failure result.

##### 5. GuidedStepDefinition (Data Model)
- **Design Role:** Represents one discrete pedagogical step in the Guided Lab.

- **Attributes:**

  - stepNumber: number: 1-based sequential step index.

  - title: string: Short title (e.g. *“Adjust String Length”*).

  - instructionText: string: Step guidance displayed to the student.

  - requiredActionType: string: Expected command type ('SET_PARAMETER', 'RUN_SIMULATION').

  - expectedCondition: Map\<string, any\>: Target criteria (e.g., { targetKey: 'lengthM', targetValue: 0.8 }).

- **Methods:**

  - isMet(state: SimulationState): boolean: Evaluates whether current simulation state fulfills the step requirement.

##### 6. TrialSnapshot (Value Object)
- **Design Role:** Immutable snapshot of an individual experiment trial.

- **Attributes:**

  - trialId: string: Unique UUID.

  - trialNumber: number: Sequential index (Trial 1, 2, …).

  - timestamp: number: Creation epoch millisecond.

  - inputParameters: Map\<string, number\>: Independent variables in SI units ({ lengthM: 0.80, massKg: 0.10 }).

  - outputMeasurements: Map\<string, number\>: Dependent variables ({ measuredPeriodT: 1.795, theoreticalPeriodT: 1.793 }).

  - relativeErrorPercent: number: Discrepancy percentage $`\frac{|T_{meas} - T_{theo}|}{T_{theo}} \times 100\%`$. Computed and shown only in the final assessment (UC03.1.4); it is not shown and does not block recording during data collection.

  - studentNotes: string: Optional observations recorded by the student.

### 4.4.3 Component: 3D Presentation & Visual Interaction
#### Architectural Role & Responsibilities
> The **3D Presentation** subsystem (src/rendering/) renders the interactive laboratory bench in WebGL using React Three Fiber, Drei, and Three.js. It converts user pointer gestures into typed simulation commands and renders interpolated simulation states at native display refresh rates.

##### 8-Question Architectural Alignment Summary
| **\#** | **Architectural Question** | **Authoritative Design Answer in PhysiX 3D Presentation Engine** |
|:--:|:---|:---|
| **Q1** | **Single Responsibility** | Hardware-accelerated 3D WebGL rendering, camera control, lighting, and gesture-to-command translation. |
| **Q2** | **Input Payloads & Types** | Interpolated simulation states $`(\theta_{render},\omega_{render},\alpha)`$, pointer drag coordinates $`(x,y)`$, snap terminal IDs. |
| **Q3** | **Validation Rules & Gating** | Raycast intersection testing; bounding volume hierarchy (BVH); snap radius gating ($`r \leq 0.05\ m`$). |
| **Q4** | **Error Handling & Feedback** | Visual snap indicators (green outline on valid terminal, red bounce-back on invalid wire loop). |
| **Q5** | **Computation Pipeline** | R3F useFrame() matrix updates: $`(x = lsin\theta,y = - lcos\theta)`$; Catmull-Rom spline cubic interpolation for wires. |
| **Q6** | **Downstream Propagation** | Dispatches SetParameter commands to CommandDispatcher; renders LCD dynamic textures on instruments. |
| **Q7** | **State Preservation / Reset** | Meshes return to initial transform upon trial reset; camera presets remain user-controlled. |
| **Q8** | **Class & Type Design** | LabViewportCanvas, AbstractApparatusMesh, PendulumStandMesh, DragManipulator (see UML below). |

*Figure 20*

<img src="media/image19.png" style="width:6.45in;height:4.17524in" alt="Architecture diagram 20 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Detailed Class Specifications
##### 1. LabViewportCanvas (Component)
- **Design Role:** Host canvas for the 3D scene. Configures shadows, tonemapping, sRGB encoding, and pixel ratio.

- **Attributes:**

  - glRenderer: WebGLRenderer: Three.js renderer instance targeting WebGL 2.0.

  - camera: PerspectiveCamera: Primary viewport camera ($`45^{\circ}\ FOV`$).

##### 2. PendulumStandMesh (Class extending AbstractApparatusMesh)
- **Design Role:** 3D assembly of the pendulum apparatus.

- **Methods:**

  - updateStringAngle(angleRad: number, lengthM: number): void: Updates Three.js string mesh rotation and bob world coordinate matrix $`(x = lsin\theta,y = - lcos\theta)`$ directly on the GPU render thread.

##### 3. PortWireConnector (Class)
- **Design Role:** Dynamic electrical cable renderer for Ohm’s Law circuit wiring.

- **Attributes:**

  - wireCurve: CatmullRomCurve3: Cubic spline computing realistic cable droop/catenary physics between terminals.

##### 4. DragManipulator (Class)
- **Design Role:** Translates pointer mouse/touch drag gestures on the 2D viewport into 3D world coordinates and parameter deltas.

- **Attributes:**

  - raycaster: Raycaster: Three.js raycaster calculating intersection with virtual interaction planes.

  - dragPlane: Plane: Mathematical plane constrained parallel to apparatus movement axes.

- **Methods:**

  - onPointerDown(e: PointerEvent): void: Initiates raycasting, tests apparatus hit-boxes.

  - onPointerMove(e: PointerEvent): void: Projects pointer ray to intersection plane; calculates delta angle $`\Delta\theta`$ or length $`\Delta l`$.

  - onPointerUp(e: PointerEvent): void: Emits SetParameter command via CommandDispatcher.

##### 5. DigitalInstrument3D (Class extending AbstractApparatusMesh)
- **Design Role:** 3D digital readout instrument (e.g., digital stopwatch, digital multimeter).

- **Attributes:**

  - instrumentType: string: Identifies instrument mode ('CHRONOMETER' \| 'VOLTMETER' \| 'AMMETER').

  - displayTexture: CanvasTexture: Off-screen 2D dynamic canvas rendering segmented LCD numerical text onto the 3D instrument faceplate.

- **Methods:**

  - updateReading(value: number, unit: string): void: Formats SI numerical values into educational display notation (e.g. 17.95 s or 0.24 A) and flags texture refresh.

### 4.4.4 Component: Curriculum Content & Catalog Engine
#### Architectural Role & Responsibilities
> The **Curriculum Content Engine** (src/content/) provides validated, read-only pedagogical datasets conforming to the Vietnamese GDPT 2018 curriculum.

##### 8-Question Architectural Alignment Summary
| **\#** | **Architectural Question** | **Authoritative Design Answer in PhysiX Content Engine** |
|:--:|:---|:---|
| **Q1** | **Single Responsibility** | Static curriculum loading, schema validation, apparatus metadata cataloging, and experiment discovery. |
| **Q2** | **Input Payloads & Types** | Static JSON curriculum schema documents (topics-index.json, apparatus-registry.json, experiment definitions). |
| **Q3** | **Validation Rules & Gating** | Strict JSON Schema draft-2020-12 validation; verification that apparatus IDs reference valid registry items. |
| **Q4** | **Error Handling & Feedback** | Schema validation exceptions caught during build/CI; runtime fallback to bundled cached definitions. |
| **Q5** | **Computation Pipeline** | In-memory index caching; query filtering by grade level, topic chapter, and MVP implementation flag. |
| **Q6** | **Downstream Propagation** | Provides initial configurations to ExperimentSessionStore and 3D mesh references to LabSceneComposer. |
| **Q7** | **State Preservation / Reset** | Read-only static data; immutable throughout session lifecycle. |
| **Q8** | **Class & Type Design** | CatalogEngine, TopicCatalogGroup, ExperimentContentDoc, ApparatusCatalogEntry (see UML below). |

*Figure 21*

<img src="media/image9.png" style="width:6.45in;height:3.04555in" alt="Architecture diagram 21 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Detailed Class Specifications
##### 1. CatalogEngine (Singleton Service)
- **Design Role:** Service loader and cache for curriculum JSON documents.

- **Methods:**

  - getExperiment(id: string): ExperimentContentDoc: Retrieves validated metadata, step definitions, and bounds for the specified experiment ID.

### 4.4.5 Component: Contextual AI Adapter & Proxy
#### Architectural Role & Responsibilities
> The **Contextual AI Adapter** (src/services/aiAssistantService.ts and server proxy) connects students to pedagogical LLM intelligence without compromising student privacy or physics determinism.

##### 8-Question Architectural Alignment Summary
| **\#** | **Architectural Question** | **Authoritative Design Answer in PhysiX Contextual AI Adapter** |
|:--:|:---|:---|
| **Q1** | **Single Responsibility** | Contextual pedagogical guidance, prompt sanitization, serverless API proxying, and human confirmation gating. |
| **Q2** | **Input Payloads & Types** | AIExperimentContext { experimentId, experimentVersion, labMode, guidedStep? (Guided mode only), settings, readings, confirmedTrials, pendingReading?, interactionState, contextRevision, locale }, user question string. |
| **Q3** | **Validation Rules & Gating** | Origin validation (CORS); rate limiting (20 req/min/IP); PII detection filter; mandatory user confirmation. Schema validation of the context (guidedStep is rejected when labMode is open-lab); suggestion allow-list and revalidation against the live store on Apply; AI interaction lock states (Table AI-B). |
| **Q4** | **Error Handling & Feedback** | 15-second timeout (UC05 requires an answer within 15 s); fallback to the built-in step instructions; non-blocking error message. The request never blocks the simulation loop; a late answer whose contextRevision no longer matches the store is shown with the note “This answer refers to an earlier state of the experiment.” and its suggestion is discarded. |
| **Q5** | **Computation Pipeline** | Prompt template assembly $`\rightarrow`$ OpenAI Chat Completions query (gpt-4o-mini, JSON response format, temperature 0.2) $`\rightarrow`$ JSON response parsing $`\rightarrow`$ action extraction. |
| **Q6** | **Downstream Propagation** | Confirmed suggested actions are dispatched through the standard CommandDispatcher into simulation-core. |
| **Q7** | **State Preservation / Reset** | Chat history is retained during trial reset; AI suggested actions are dismissed unless explicitly confirmed. The conversation is cleared when the user leaves the workspace or restarts the experiment; a displayed suggestion is disabled while the experiment is in a lock state and is discarded when the state it was computed for changes. |
| **Q8** | **Class & Type Design** | AIAssistantClient, ServerSideAIProxy, ConfirmationModalController, SuggestedAction (see UML below). |

*Figure 22*

<img src="media/image3.png" style="width:6.45in;height:2.51315in" alt="Architecture diagram 22 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Detailed Class Specifications
##### 1. AIAssistantClient (Service)
- **Methods:**

  - askQuestion(question: string, context: AIExperimentContext): Promise\<AIAssistantResponse\>: Dispatches sanitized payload to serverless AI proxy.

  - buildContext(store: ExperimentStoreSnapshot): AIExperimentContext: Reads the shared experiment store of the open workspace (useWorksheetStore for the Simple Pendulum, useOhmsLawStore for Ohm’s Law) and copies only the fields of Table AI-A; it never computes or estimates a value.

  - validateSuggestion(action: SuggestedAction, snapshot): ValidationResult: Applies the allow-list of Table AI-C, the parameter bounds, the lock states of Table AI-B and the Guided step gate; returns { ok } or { ok: false, reason } shown as “This change cannot be applied: \<reason\>”.

##### 2. ConfirmationModalController (Controller)
- **Design Role:** Safety barrier. Ensures AI suggestions **never** mutate domain state automatically.

- **Methods:**

  - presentAction(action: SuggestedAction): Promise\<boolean\>: Displays confirmation modal requiring explicit student approval before dispatching action to CommandDispatcher.

##### 3. ServerSideAIProxy (Node.js Service)
- **Design Role:** Secure server-side edge function proxy. Protects cloud provider API keys and scrubs PII.

- **Attributes:**

  - providerApiKey: string: Private server environment secret (OpenAI API key, environment variable PHYSIX_AI_API_KEY).

  - model: string: LLM model identifier, gpt-4o-mini (environment variable PHYSIX_AI_MODEL; default value in physix-server/src/config.js).

  - providerUrl: string: Chat Completions endpoint (PHYSIX_AI_PROVIDER_URL, https://api.openai.com/v1/chat/completions). When the key or URL is missing, the proxy answers with deterministic built-in guidance (source = built-in).

  - timeoutMs: number: Upstream timeout, 15 000 ms (PHYSIX_AI_TIMEOUT_MS).

  - rateLimitMaxRequests: number: Enforces token-bucket rate limit (e.g. 20 queries/minute/IP).

- **Methods:**

  - handleIncomingRequest(req: ClientRequest): ServerResponse: Validates CORS origin, unpacks payload, verifies schema.

  - scrubPersonalData(text: string): string: Strips student names, emails, and phone numbers from user queries.

  - assembleSystemPrompt(context: AIExperimentContext): string: Binds pedagogical rules, GDPT 2018 learning goals, current step, and apparatus bounds into an authoritative prompt. The prompt states the experiment, the mode and, in Guided mode only, the step number and title; in Open Lab it states “Open Lab – no Guided step”. It lists only the values present in the context and instructs the model to answer “not measured yet” for any value that is not in the context.

  - queryLLM(prompt: string): LLMResult: Dispatches prompt over TLS 1.3 to external cloud API and parses structured completion.

##### 4. SuggestedAction (Value Object)
- **Design Role:** Structured parameter proposal generated by the AI assistant.

- **Attributes:**

  - actionType: string: Target command type ('SET_PARAMETER').

  - description: string: Student-friendly explanation of why the change is suggested.

  - parametersToSet: Map\<string, any\>: Proposed key-value pairs ({ lengthM: 0.80 }).

  - experimentId and contextRevision: identify the experiment and the store revision for which the suggestion was produced; a suggestion for another experiment or an older revision is discarded.

  - unit and reason: the SI unit of the value and a one-sentence student-friendly reason shown on the suggestion card.

- **Methods:**

  - requiresConfirmation(): boolean: Always returns true (architectural invariant: AI can never bypass user confirmation).

#### AI Request/Response Contract and Test Scenarios
> **Request** (client → POST /api/ai/assist, JSON): experimentId, experimentVersion, labMode (guided \| open-lab), guidedStep (Guided only), settings and readings as displayed (with units), confirmedTrials (values only), question (≤ 500 characters), locale (vi / en). No name, email or account identifier is included. The client also sends pendingReading (an unconfirmed reading, flagged as provisional), interactionState (the lock state of Table AI-B) and contextRevision (a counter of the experiment store). The Build 2 server still accepts the earlier body { experimentId, stepIndex, question, verifiedStateSummary }; in this design stepIndex is replaced by labMode + guidedStep so that an Open Lab request never carries an invented Guided step.
>
> **Response** (JSON): answer (text in the requested language) and an optional suggestedAction { actionType: "SET_PARAMETER", parameterKey, value, unit, reason }. The client never applies suggestedAction directly; it goes through UC05-EXT3 and the normal validation pipeline. The proxy returns source = provider, built-in or unavailable and degraded = true when the answer is built-in guidance; a suggestedAction whose parameterKey is not in the allow-list of Table AI-C is removed by the proxy and the answer text is still returned.
>
> **Errors:** TIMEOUT (no answer within 15 s), PROVIDER_ERROR, RATE_LIMITED, INVALID_REQUEST. For every error the client shows “The AI assistant is unavailable” together with the built-in instructions of the current step, and the experiment continues unchanged. On the client, LOCKED (interaction not allowed in the current state) and INVALID_SUGGESTION (suggestion rejected by validateSuggestion) are shown inside the panel only and never change the experiment.
>
> **Secrets:** the provider API key exists only as a server environment variable of the proxy; it is never placed in a VITE\_\* variable or in the client bundle.

| **Test ID** | **Scenario** | **Input / condition** | **Expected result** |
|:---|:---|:---|:---|
| T-AI-01 | Normal answer | Guided Pendulum, step “Start timer”, question “When should I press Start timer?” | Answer about the current step within 15 s, in the interface language, with the note “AI answers can be wrong…”; no setting changes. |
| T-AI-02 | Suggested change | Answer contains suggestedAction for a setting: (a) a value inside the bounds, (b) a value outside the bounds | \(a\) Change applied only after the user clicks Apply and validation passes; (b) “This change cannot be applied: Allowed range …”; confirmed trials unchanged in both cases. |
| T-AI-03 | Connection lost | Network disconnected or proxy returns TIMEOUT | Message “The AI assistant is unavailable”, built-in step instructions shown; the stopwatch, controls and recorded trials keep working. |
| T-AI-04 | Active experiment identified | Open the panel in the Simple Pendulum and then in Ohm’s Law | Panel header and request experimentId match the open workspace (simple-pendulum / ohms-law). |
| T-AI-05 | Pendulum context | Guided Pendulum with two confirmed trials, question “Why did the period change?” | Request contains labMode = guided, the active trial and both confirmed trials with their values; no Ohm’s Law fields. |
| T-AI-06 | Ohm’s Law context | Guided Ohm’s Law, step 3, conductor X, three confirmed U–I rows | Request contains conductor X, the source voltage, the meter readings and exactly the three rows; no pendulum fields. |
| T-AI-07 | Correct Guided step | Advance Ohm’s Law from step 2 to step 3 and ask again | The second request has guidedStep.index = 3 and the step 3 title; the first had 2. |
| T-AI-08 | No invented step in Open Lab | Ask a question in Open Lab of each experiment; send a crafted request with labMode = open-lab and a guidedStep | guidedStep is absent and the prompt says Open Lab; the crafted request is rejected with INVALID_REQUEST. |
| T-AI-09 | Actual measurements only | No reading yet, question “What is my period?”; then after one confirmed trial | First request has empty readings and the answer says not measured yet; second request carries the confirmed value exactly as displayed. |
| T-AI-10 | Accept a suggestion | Guided Pendulum in setup, suggestion lengthM = prescribed value, click Apply | Length changes through the normal SetParameter path, “Change applied.” is shown, confirmed trials unchanged. |
| T-AI-11 | Reject a suggestion | Same suggestion, click Ignore | Card closes; settings and records unchanged. |
| T-AI-12 | Invalid suggestion blocked | \(a\) lengthM = 2.0 m; (b) action Record; (c) suggestion while timing; (d) Ohm’s Law conductor change with K closed | \(a\) “Allowed range: 0.20–1.50 m”; (b) removed as INVALID_SUGGESTION; (c) Apply disabled (LOCKED); (d) blocked; the experiment state is unchanged in every case. |
| T-AI-13 | Delayed or failed AI | Mocked provider delays 20 s or returns HTTP 500 while the stopwatch is running | Loading within 200 ms; unavailable message and ‘Try again’ at 15 s; the stopwatch, the 3D view and the controls keep running; no state change. |
| T-AI-14 | Outdated answer | Change a setting while a request is pending | Answer shown with the earlier-state note; its suggestion is discarded (contextRevision mismatch). |
| T-AI-15 | Supported modes | Run T-AI-04, T-AI-07/08 and T-AI-13 for Pendulum Guided, Pendulum Open Lab, Ohm’s Law Guided and Ohm’s Law Open Lab | All four combinations pass; planned as tests/integration/aiAssistantContext.test.tsx (mocked fetch) and physix-server/tests/api.test.js. |

#### Live Experiment Context (Table AI-A)
> The AI panel never asks the student to describe the experiment. On every Send, AIAssistantClient.buildContext reads the shared experiment store of the open workspace and builds the context below. The same snapshot is used for the request and for later revalidation, and its contextRevision identifies it.

| **Context field** | **Simple Pendulum** | **Ohm’s Law** | **Rule** |
|:---|:---|:---|:---|
| experimentId | simple-pendulum | ohms-law | Taken from the route /lab/:experimentId/:mode of the open workspace, never from the question text. |
| experimentVersion | Version of the Simple Pendulum definition JSON | Version of the Ohm’s Law definition JSON | Lets a reported answer be traced to the content version. |
| labMode | guided or open-lab | guided or open-lab | Taken from the route; these are the only supported values. |
| guidedStep | Guided: current step, active trial n of 6 and its prescribed length and mass (e.g. Trial 3 of 6 – 0.80 m, 100 g). Open Lab: field absent. | Guided: step 1–6 with its title (e.g. 3 – Measure conductor X at 2, 4, 6, 8, 10 V) and the voltage points already recorded in that step. Open Lab: field absent. | Read from the guided-step state of the store. When labMode = open-lab the field is not sent, and the proxy rejects a request that contains it (INVALID_REQUEST). |
| settings | String length l (0.20–1.50 m), bob mass m (50–200 g), release angle once the bob is released | Conductor on the board (X = 20 Ω or Y = 100 Ω), source voltage (0–12 V), switch K open/closed, wiring complete or the detected fault, meter model (realistic/ideal) | Values and units exactly as displayed by the controls. |
| readings | Stopwatch reading (s) and the number of oscillations of the current run | Voltmeter U (V) and ammeter I (A) as displayed | Only values currently shown on an instrument; omitted when no reading exists. Never estimated or computed for the AI. |
| pendingReading | Stopped but unconfirmed stopwatch reading (provisional result) | Pending U–I row awaiting Confirm / Measure again | Flagged as provisional so the AI does not present it as a result. |
| confirmedTrials | Confirmed trials: l, m, time for 10 oscillations, period T | Confirmed U–I rows per conductor | Values only, from the immutable trial records of the current session. |
| interactionState | Trial phase (setup, armed, released, timing, provisional, complete) and locked flag | Pending row, switch state, Guided completion and locked flag | Drives Table AI-B in the panel and the prompt. |
| locale, question | vi or en; question ≤ 500 characters | vi or en; question ≤ 500 characters | PII is scrubbed by the proxy; no name, email or account identifier is sent. |

#### AI Interaction Lock States (Table AI-B)
> AI interaction is limited while a measurement must not be disturbed. The lock is read from the experiment store, so the panel, the suggestion card and the Apply action always agree with the controls of the workspace.

| **Experiment** | **Experiment state** | **AI panel** | **Suggestions (Apply)** |
|:---|:---|:---|:---|
| Simple Pendulum (Guided and Open Lab) | armed, released, timing (from Run until Stop timer) | ‘Ask AI’ is disabled; if the panel is open, the question box, Send and Apply are disabled with “Measurement in progress. The assistant is available again after you stop the stopwatch.” | Any suggestion is blocked (LOCKED). An answer that arrives during the lock is shown, but its suggestion stays disabled and is revalidated after the lock ends. |
| Simple Pendulum | provisional (reading stopped, not confirmed) | Questions allowed. | Setting changes blocked: “Confirm or retry the current reading first.” |
| Ohm’s Law | pending U–I row awaiting Confirm / Measure again | Questions allowed. | All suggestions blocked: “Confirm or measure again the pending row first.” |
| Ohm’s Law | switch K closed | Questions allowed. | Conductor change and rewiring blocked (switch must be open); a voltage suggestion is allowed only if it passes the Guided step gate. |
| Both | Guided procedure completed, results page or assessment submitted | Questions allowed; the answer may refer to the confirmed results. | All suggestions blocked; confirmed records are never changed. |
| Both | AI service unavailable, offline or rate-limited | Built-in guidance of the current step; ‘Try again’; offline state disables the question box (UC05 alternative flows 4, 5, 7). | No suggestion is shown. |

#### Suggestion Allow-list and Validation Pipeline (Table AI-C)
> A suggestion is applied through five steps: (1) the proxy keeps a suggestedAction only if its JSON matches the schema and its parameterKey is in Table AI-C; (2) the panel shows it as “Suggested change: \<setting\> \<current\> → \<value\>” with ‘Apply’ and ‘Ignore’; (3) on Apply, validateSuggestion checks the experiment, the contextRevision, the bounds, the lock state and the Guided step gate against the live store; (4) a valid change is dispatched as the normal SetParameter command, exactly as if the student had typed the value; (5) the panel shows “Change applied.” or “This change cannot be applied: \<reason\>”. Ignore closes the card and changes nothing. Confirmed trial records are never modified by any step.

| **Experiment** | **parameterKey** | **Allowed values** | **Additional checks on Apply** |
|:---|:---|:---|:---|
| Simple Pendulum | lengthM | 0.20–1.50 m | Guided: must equal the prescribed length of the active trial; not in a lock state of Table AI-B. |
| Simple Pendulum | massKg | 0.050–0.200 kg (50–200 g) | Guided: must equal the prescribed mass of the active trial; not in a lock state. |
| Ohm’s Law | sourceVoltageV | 0–12 V | Guided steps 3 and 5: one of 2, 4, 6, 8, 10 V not yet recorded for the current conductor; no pending row. |
| Ohm’s Law | conductor | X (20 Ω) or Y (100 Ω) | Switch K open; Guided: X in step 1, Y in step 4 only. |
| Both | any other key or action (release angle, Run, Start/Stop timer, Record, Confirm, delete or edit a trial, close the switch, open another experiment) | – | Always rejected as INVALID_SUGGESTION; the answer text is still shown. The release angle is set only by dragging the bob. |

#### Request States and Failure Handling
> Each question moves through the states idle → sending → answered, degraded or unavailable. The loading indicator appears within 200 ms of Send. The request runs asynchronously outside the 1 ms simulation loop, so the 3D view, the stopwatch and all controls keep working while waiting. After 15 s without an answer, or on a provider error, the panel shows “The AI lab assistant is not available right now. Your experiment is not affected.” with ‘Try again’ and the built-in instructions of the current step (degraded). Leaving the workspace cancels a pending request; a duplicate Send is ignored while a request is pending.

#### Grounding Rules Against Fabricated Values
> The assistant may quote only values that are in the context. When readings or confirmedTrials are empty, the prompt says “no measurement yet”, and the expected answer explains how to measure instead of giving a number. A pending reading is always described as provisional. The answer is shown with the note “AI answers can be wrong. Check with your textbook or teacher.” and can be reported through UC09.

### 4.4.6 Component: User Accounts, History, Content Error Reporting & Export Services
#### Architectural Role & Responsibilities
> The **Platform Services & Account Management** subsystem (src/services/) manages user identity, session authentication, cross-device experiment history archiving, content defect reporting, and multi-format lab report generation. It operates across two tiers: a client-side adapter for offline Guest sessions, and a serverless REST adapter connected to the lightweight Server JSON File Store for registered accounts.

*Figure 23*

<img src="media/image11.png" style="width:6.45in;height:3.9013in" alt="Architecture diagram 23 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Key Class Specifications
1.  **UserAccountService:** Manages user authentication lifecycle. When offline, seamlessly falls back to Guest session handling. In Release 2, transmits hashed credentials over TLS 1.3 to the Server Backend.

2.  **ExperimentHistoryManager:** Handles persistence and retrieval of completed student experiment sessions. Enforces the *Data Preservation Invariant* by ensuring local trials are synchronized to the user account upon sign-in without overwriting previous sessions.

3.  **ContentErrorReportService:** Formats and transmits student/teacher bug and scientific error reports. Automatically gathers active laboratory telemetry (active experiment ID, step number, apparatus coordinates, instrument readings), generates a formatted report tracking ID (R-2026-xxxx), and dispatches email notification triggers.

4.  **ReportExportEngine:** Client-side document synthesizer. Produces the structured, printable PDF lab report (Release 2). CSV, PNG and .physix exports are proposed future scope.

## 4.5 Component: Data Persistence — Database Design (ER Model, File System & JSON Store)
> This section is the **DB component** of the architecture. It corresponds to the *Client Web Storage* container (Release 1) and the *Server JSON Data Store* (Release 2) in Section 4.2, and contains the ER model of the application data (Section 4.5.3).

### 4.5.1 Storage Rationale: Why a Lightweight File/JSON Architecture?
> A fundamental architectural requirement from the instructor is to explicitly describe the data that the software must persist and articulate why **PhysiX does not require a traditional Relational Database Management System (RDBMS like PostgreSQL or MySQL)**.
>
> The persistence layer for PhysiX is deliberately designed as a **Two-Tier Lightweight Architecture: Local-First Browser Web Storage (MVP) & Lightweight Server JSON File Store (Release 2)** based on five rigorous engineering justifications: 1. **Application Scale and Kilobyte Data Volume:** A student conducting a standard physics lab records between 3 and 10 trials per session. A complete set of 10 trial snapshots with full high-frequency telemetry aggregates to approximately $`15\ KB - 50\ KB`$ **of structured JSON data**. Running an enterprise cloud database instance (RDBMS) to persist kilobyte-scale session records represents massive architectural over-engineering, unnecessary operational overhead, and high hosting costs. 2. **Student Privacy & Regulatory Compliance:** Under Vietnamese law (Decree 13/2023/ND-CP on Personal Data Protection) and international educational guidelines, storing student identities, school affiliations, and telemetry in an external cloud database requires stringent data protection officers, third-party audits, and parental consent infrastructure. By prioritizing client-side storage for the MVP and storing only minimal hashed credentials (name, email, grade) in isolated server JSON files, PhysiX achieves privacy-by-design. 3. **Infrastructure Resilience for Secondary Schools:** Secondary school computer laboratories in Vietnam frequently suffer from intermittent or low-bandwidth internet connectivity (as low as 10–20 Mbps shared across 40 workstations). A cloud database dependency would cause lab sessions to freeze or fail during network drops. A local-first file-system model guarantees **100% offline survivability**: once loaded, students can conduct experiments, record trials, plot graphs, and export reports with zero network connection. 4. **Teacher Recommendation Alignment:** As directly observed by the instructor and teaching assistants (*“app của em nhỏ, không cần phải lưu trong DB System -\> file system / JSON store”*), a lightweight file system and JSON document architecture perfectly satisfies all educational and data preservation requirements without the bloat of relational database management systems. 5. **Atomic File-System Persistence on Serverless Backend:** For Release 2 features (user accounts, password reset tokens, cross-device history, and content error reports), the backend utilizes a lightweight Node.js serverless REST API persisting to flat, structured JSON files. Concurrency is handled cleanly via atomic file-write patterns (fs.writeFile to a temporary file followed by an atomic fs.rename), providing sub-millisecond query performance, zero database connection pool starvation, and zero monthly maintenance costs.

### 4.5.2 Data Categories and File-System Hierarchy
> The application partitions data into four distinct tiers:
>
> physix-platform/\
> ├── src/content/ \<-- Tier 1: Static Read-Only Curriculum Data (Pre-packaged JSON)\
> │ ├── catalog/\
> │ │ ├── topics-index.json \<-- Curriculum hierarchy (Grades, Chapters, Lessons)\
> │ │ └── apparatus-registry.json \<-- 3D apparatus hardware specs & anchor points\
> │ ├── schemas/\
> │ │ ├── experiment-curriculum.schema.json \<-- JSON Schema for curriculum validation\
> │ │ ├── apparatus-catalog.schema.json \<-- JSON Schema for apparatus definitions\
> │ │ └── worksheet-template.schema.json \<-- JSON Schema for student lab worksheets\
> │ └── experiments-json/\
> │ ├── grade-11-simple-pendulum.v1.json \<-- Guided steps, bounds, formulas for Pendulum\
> │ └── grade-11-ohms-law.v1.json \<-- Guided steps, bounds, formulas for Ohm's Law\
> │\
> ├── Client Session State (sessionStorage, Release 1) \<-- Tier 2: Active session and confirmed trials (Client Browser)\
> │ ├── "physix_active_session" \<-- Active experiment ID, mode, current step, Open Lab unlocks of this session\
> │ ├── "physix_trials\_{experimentId}" \<-- Array of confirmed trial snapshot JSON records\
> │ └── "physix_user_preferences" \<-- Interface language, theme, camera sensitivity\
> │\
> ├── User Local File System \<-- Tier 3: Portable Export Files (Student Disk)\
> │ └── "PhysiX_Pendulum_Report_20261112.pdf" \<-- Official printable lab report with tables & graphs\
> │\
> └── Server JSON Data Store (Release 2 Backend) \<-- Tier 4: Server-Side JSON File Store (Node.js Flat Files)\
> ├── data/users.json \<-- Registered accounts, hashed passwords, grade levels\
> ├── data/password_tokens.json \<-- Ephemeral 30-min password reset tokens\
> ├── data/experiment_history.json \<-- History entries with server copies of confirmed trial snapshots\
> ├── data/completion_records.json \<-- Guided assessment results of saved attempts (no cross-session unlock)\
> └── data/error_reports.json \<-- User-submitted content error reports (R-2026-xxxx)
>
> *[Revised in v2.7]* **Keys used by the released MVP.** The tree above is the design. The release stores the following:
>
> - `physix_ohms_law_session` (sessionStorage): the Ohm's Law confirmed rows, Guided step and lock, wiring, conductor, meter model and conclusion answers;
> - `physix_pendulum_session` (sessionStorage): the Simple Pendulum confirmed Guided and Open Lab trials and the conclusion answers; the assessment is recomputed on restore;
> - `physix_unlocked_experiments` (sessionStorage): the per-experiment Open Lab unlocks;
> - `physix.locale` (localStorage): the interface language.
>
> Decision of 03/Dec/2026: the restore-after-refresh requirement (Use-Case Specification v3.0, section 5 point 6) applies to every experiment. A provisional reading is never stored, and stored data is validated as a whole: a malformed or inconsistent session is discarded rather than partially restored. The implemented server store writes `content-error-reports.json` (Node entry) or the Workers KV key `content-error-reports` (Cloudflare entry), in place of `data/error_reports.json`.
>
> Tier 2 is stored in the browser's sessionStorage. Data survives a page reload and is cleared when the tab or browser is closed, protecting user privacy on shared school computers. No guest history is kept, because History (UC07) requires a signed-in account. Tier 4 is used only in Release 2 and only for signed-in users.

### 4.5.3 Entity-Relationship & Data Object Diagram
> The complete logical structure of all persistent data entities across both client and server tiers is modeled below:

*Figure 24*

<img src="media/image12.png" style="width:6.45in;height:4.40619in" alt="Architecture diagram 24 rendered from the corresponding SAD Mermaid or PlantUML source" />

#### Data Entity Dictionary and Relationship Specification
> To satisfy requirement **d** of PA3 (*“design ER models for the database of the application. The model should include entities, attributes, and relationships among the entities”*), each entity and association in the ER diagram is formally detailed below:

<table style="width:100%;">
<colgroup>
<col style="width: 8%" />
<col style="width: 8%" />
<col style="width: 17%" />
<col style="width: 25%" />
<col style="width: 21%" />
<col style="width: 18%" />
</colgroup>
<thead>
<tr>
<th style="text-align: center;"><strong>Entity Name</strong></th>
<th style="text-align: center;"><strong>Primary Key</strong></th>
<th style="text-align: center;"><strong>Foreign Keys</strong></th>
<th style="text-align: center;"><strong>Key Attributes &amp; Types</strong></th>
<th style="text-align: center;"><strong>Relationship &amp; Multiplicity</strong></th>
<th style="text-align: center;"><strong>Storage Tier &amp; Physical Representation</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><strong>CURRICULUM_TOPIC</strong></td>
<td style="text-align: left;">topicId (string)</td>
<td style="text-align: left;">None</td>
<td style="text-align: left;">• title: string<br />
• gradeLevel: int (11)<br />
• chapterNumber: int</td>
<td style="text-align: left;">1 topic contains <span class="math inline">0..*</span> experiment definitions (1 : N).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Static JSON catalog (topics-index.json).</td>
</tr>
<tr>
<td style="text-align: left;"><strong>EXPERIMENT_DEFINITION</strong></td>
<td style="text-align: left;">experimentId (string)</td>
<td style="text-align: left;">topicId <span class="math inline">→</span> CURRICULUM_TOPIC</td>
<td style="text-align: left;">• title: string<br />
• lessonReference: string<br />
• theoreticalFormula: string<br />
• independentVariable: string<br />
• dependentVariable: string</td>
<td style="text-align: left;">Master entity for physics experiments. Has <span class="math inline">1..*</span> bounds, <span class="math inline">1..*</span> steps, and <span class="math inline">0..*</span> sessions (1 : N).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Static JSON files (grade-11-simple-pendulum.v1.json).</td>
</tr>
<tr>
<td style="text-align: left;"><strong>PARAMETER_BOUND</strong></td>
<td style="text-align: left;">boundId (string)</td>
<td style="text-align: left;">experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• parameterKey: string<br />
• minValue: float<br />
• maxValue: float<br />
• stepValue: float<br />
• unitSI: string</td>
<td style="text-align: left;">Owned by an experiment definition via composition (N : 1).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Embedded array inside experiment JSON.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>GUIDED_STEP</strong></td>
<td style="text-align: left;">stepId (string)</td>
<td style="text-align: left;">experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• stepNumber: int<br />
• title: string<br />
• instructionText: string<br />
• requiredActionType: string<br />
• verificationRule: string</td>
<td style="text-align: left;">Defines the pedagogical sequence for guided lab trials (N : 1).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Embedded array inside experiment JSON.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>APPARATUS_REGISTRY</strong></td>
<td style="text-align: left;">apparatusId (string)</td>
<td style="text-align: left;">None</td>
<td style="text-align: left;">• modelName: string<br />
• meshFileUri: string<br />
• category: string</td>
<td style="text-align: left;">Satisfies apparatus requirements for multiple experiments (1 : N).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Static catalog (apparatus-registry.json).</td>
</tr>
<tr>
<td style="text-align: left;"><strong>APPARATUS_REQUIREMENT</strong></td>
<td style="text-align: left;">requirementId (string)</td>
<td style="text-align: left;">• experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION<br />
• apparatusId <span class="math inline">→</span> APPARATUS_REGISTRY</td>
<td style="text-align: left;">• quantity: int</td>
<td style="text-align: left;">Junction association specifying apparatus needed per lab setup (N : 1 to both parents).</td>
<td style="text-align: left;"><strong>Tier 1:</strong> Embedded inside experiment JSON.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>WORKSHEET_SESSION</strong></td>
<td style="text-align: left;">sessionId (string)</td>
<td style="text-align: left;">experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• experimentVersion: string<br />
• labMode: string (GUIDED / OPEN_LAB)<br />
• startedAt, completedAt: ISO 8601 string<br />
• guidedPassed: boolean<br />
• openLabUnlocked: boolean (valid for this browser session only)</td>
<td style="text-align: left;">The current lab session in the browser. Contains <span class="math inline">0..*</span> trial records (1 : N) and may be saved as <span class="math inline">0..1</span> history entry. No student name is stored; a name typed on the PDF export form is not persisted.</td>
<td style="text-align: left;"><strong>Tier 2:</strong> Client session state (physix_active_session).</td>
</tr>
<tr>
<td style="text-align: left;"><strong>TRIAL_RECORD</strong></td>
<td style="text-align: left;">trialId (string)</td>
<td style="text-align: left;">sessionId <span class="math inline">→</span> WORKSHEET_SESSION</td>
<td style="text-align: left;">• trialNumber: int<br />
• recordedAt: ISO 8601 string<br />
• experimentalValue: float<br />
• theoreticalValue, relativeErrorPercent: float (filled only by the final assessment, UC03.n.4)<br />
• studentNote: string</td>
<td style="text-align: left;">Immutable record of one confirmed trial. Holds <span class="math inline">1..*</span> measurement samples (1 : N); copied to <span class="math inline">0..1</span> saved trial snapshot.</td>
<td style="text-align: left;"><strong>Tier 2:</strong> Client session state (physix_trials_{id}); copied to Tier 4 for signed-in users (Release 2).</td>
</tr>
<tr>
<td style="text-align: left;"><strong>MEASUREMENT_SAMPLE</strong></td>
<td style="text-align: left;">sampleId (string)</td>
<td style="text-align: left;">trialId <span class="math inline">→</span> TRIAL_RECORD</td>
<td style="text-align: left;">• quantityKey: string<br />
• numericValue: float<br />
• unitSymbol: string</td>
<td style="text-align: left;">Granular measurement point (e.g. <span class="math inline"><em>t</em><sub>10</sub> = 17.95 <em>s</em></span>, <span class="math inline"><em>I</em> = 0.24 <em>A</em></span>). Owned by a trial (N : 1).</td>
<td style="text-align: left;"><strong>Tier 2:</strong> Embedded in the trial snapshot JSON; copied with it to Tier 4.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>USER_ACCOUNT</strong></td>
<td style="text-align: left;">userId (string)</td>
<td style="text-align: left;">None</td>
<td style="text-align: left;">• email: string<br />
• passwordHash: string (bcrypt)<br />
• fullName: string<br />
• gradeLevel: string<br />
• createdAt: ISO 8601 string<br />
• lastLoginAt: ISO 8601 string</td>
<td style="text-align: left;">Registered user profile. Owns <span class="math inline">0..*</span> histories, reports, and completions (1 : N).</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> data/users.json.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>PASSWORD_RESET_TOKEN</strong></td>
<td style="text-align: left;">tokenId (string)</td>
<td style="text-align: left;">userId <span class="math inline">→</span> USER_ACCOUNT</td>
<td style="text-align: left;">• tokenHash: string<br />
• expiresAt: ISO 8601 string (30 min)<br />
• isUsed: boolean</td>
<td style="text-align: left;">Ephemeral single-use token for password recovery (N : 1).</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> data/password_tokens.json.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>GUIDED_COMPLETION_RECORD</strong></td>
<td style="text-align: left;">completionId (string)</td>
<td style="text-align: left;">• userId <span class="math inline">→</span> USER_ACCOUNT<br />
• experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• completedAt: ISO 8601 string<br />
• passed: boolean</td>
<td style="text-align: left;">Result of the Guided assessment of a saved attempt, shown in History (N : 1 to both parents). It does not unlock Open Lab in another session.</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> data/completion_records.json.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>SAVED_EXPERIMENT_HISTORY</strong></td>
<td style="text-align: left;">historyId (string)</td>
<td style="text-align: left;">• userId <span class="math inline">→</span> USER_ACCOUNT<br />
• experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• sourceSessionId: string (reference to the browser session it came from; not resolvable on the server)<br />
• experimentVersion: string<br />
• savedAt: ISO 8601 string<br />
• trialCount: int<br />
• completionStatus: string (Finished / Not finished)</td>
<td style="text-align: left;">One History entry (UC07). Contains <span class="math inline">1..*</span> saved trial snapshots (1 : N). Read-only for the user except Delete.</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> data/experiment_history.json.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>SAVED_TRIAL_SNAPSHOT</strong></td>
<td style="text-align: left;">snapshotId (string)</td>
<td style="text-align: left;">historyId <span class="math inline">→</span> SAVED_EXPERIMENT_HISTORY</td>
<td style="text-align: left;">• trialNumber: int<br />
• labMode: string<br />
• settings: JSON object (settings as recorded, SI units)<br />
• readings: JSON object (readings as displayed, with units)<br />
• recordedAt: ISO 8601 string</td>
<td style="text-align: left;">Server copy of one confirmed TRIAL_RECORD (N : 1 to history). Values are copied, never recalculated, so History shows exactly what was recorded.</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> embedded array in data/experiment_history.json.</td>
</tr>
<tr>
<td style="text-align: left;"><strong>CONTENT_ERROR_REPORT</strong></td>
<td style="text-align: left;">reportId (string)</td>
<td style="text-align: left;">• userId <span class="math inline">→</span> USER_ACCOUNT<br />
• experimentId <span class="math inline">→</span> EXPERIMENT_DEFINITION</td>
<td style="text-align: left;">• stepIndex: int<br />
• errorCategory: string<br />
• description: string<br />
• systemSnapshotJson: string<br />
• reportedAt: ISO 8601 string<br />
• status: string (SUBMITTED, IN_REVIEW, RESOLVED)</td>
<td style="text-align: left;">Tracks user-reported scientific and UI defects (N : 1 to User &amp; Experiment). Primary key format: R-2026-xxxx.</td>
<td style="text-align: left;"><strong>Tier 4 (Server JSON Store):</strong> data/error_reports.json.</td>
</tr>
</tbody>
</table>

#### History Read-Back Path (Release 2): from a confirmed trial to History on another computer
> The ER model above answers where History reads its data from: **the server keeps its own copy of every confirmed trial of a signed-in user** (SAVED_TRIAL_SNAPSHOT), so History never depends on the browser in which the trial was recorded. Status: \[Designed for Release 2\].

1.  A signed-in student confirms Trial 1 of the Guided Simple Pendulum (Next trial). The client appends the TRIAL_RECORD to the session state (Tier 2).

2.  Because the user is signed in, the client sends the confirmed snapshot to the server (POST /api/history/{sourceSessionId}/trials). On the first confirmed trial of a session the server creates a SAVED_EXPERIMENT_HISTORY entry with completionStatus = "Not finished"; every confirmed trial is appended as a SAVED_TRIAL_SNAPSHOT. Retry and unconfirmed readings are never sent.

3.  A guest sends nothing. When the guest signs up or signs in, UC01.1-INC1 uploads the confirmed trials of the current session in the same way.

4.  When the Guided assessment passes, the server sets completionStatus = "Finished" and stores a GUIDED_COMPLETION_RECORD with passed = true. The Open Lab unlock itself stays in the browser session (WORKSHEET_SESSION.openLabUnlocked).

5.  Later, on a different computer, the student signs in and opens History. The client calls GET /api/history (list: experiment, date, trialCount, status) and then GET /api/history/{historyId}, which returns the entry with its SAVED_TRIAL_SNAPSHOT array. UC07-INC1 rebuilds the read-only table and graph from these copies.

6.  If the upload in step 2 fails (offline), the snapshot stays in Tier 2 and is retried; sign-out warns about unsynchronized results (UC01.2-EXT2).

> Example entry in data/experiment_history.json after two confirmed trials:
>
> {\
> "historyId": "hist_7c21",\
> "userId": "usr_0192",\
> "experimentId": "grade11-oscillations-pendulum",\
> "experimentVersion": "1.0",\
> "sourceSessionId": "sess_8f3a9b1c-92e1",\
> "savedAt": "2026-11-15T08:20:31.000Z",\
> "trialCount": 2,\
> "completionStatus": "Not finished",\
> "trials": \[\
> { "snapshotId": "snap_01", "trialNumber": 1, "labMode": "GUIDED",\
> "settings": { "lengthM": 0.50, "massKg": 0.100, "releaseAngleDeg": 10.0 },\
> "readings": { "oscillationCount": 10, "elapsedTimeS": 14.20, "measuredPeriodS": 1.420 },\
> "recordedAt": "2026-11-15T08:14:02.000Z" },\
> { "snapshotId": "snap_02", "trialNumber": 2, "labMode": "GUIDED",\
> "settings": { "lengthM": 1.00, "massKg": 0.100, "releaseAngleDeg": 10.0 },\
> "readings": { "oscillationCount": 10, "elapsedTimeS": 20.10, "measuredPeriodS": 2.010 },\
> "recordedAt": "2026-11-15T08:20:31.000Z" }\
> \]\
> }

### 4.5.4 Concrete JSON Schemas and Data Formats
#### 1. Curriculum Experiment Definition Schema (grade-11-simple-pendulum.v1.json)
> {\
> "\$schema": "https://json-schema.org/draft/2020-12/schema",\
> "experimentId": "grade11-oscillations-pendulum",\
> "title": "Simple Pendulum Investigation",\
> "curriculum": {\
> "standard": "GDPT 2018",\
> "grade": 11,\
> "chapter": "Chapter 1: Oscillations",\
> "lesson": "Lesson 3: Simple Pendulum Experiment"\
> },\
> "physicsModel": {\
> "governingEquation": "T = 2 \* pi \* sqrt(l / g)",\
> "gravityDefault": 9.8,\
> "smallAngleThresholdDeg": 10.0\
> },\
> "parameterBounds": \[\
> { "key": "lengthM", "min": 0.20, "max": 1.50, "step": 0.05, "unit": "m", "default": 0.80 },\
> { "key": "massKg", "min": 0.05, "max": 0.20, "step": 0.05, "unit": "kg", "default": 0.10 },\
> { "key": "initialAngleDeg", "min": 1.0, "max": 10.0, "step": 1.0, "unit": "deg", "default": 10.0 }\
> \],\
> "trialPlan": \[\
> { "trial": 1, "pair": "length", "lengthM": 0.50, "massKg": 0.100, "releaseAngleDeg": 10.0 },\
> { "trial": 2, "pair": "length", "lengthM": 1.00, "massKg": 0.100, "releaseAngleDeg": 10.0 },\
> { "trial": 3, "pair": "mass", "lengthM": 0.80, "massKg": 0.050, "releaseAngleDeg": 10.0 },\
> { "trial": 4, "pair": "mass", "lengthM": 0.80, "massKg": 0.200, "releaseAngleDeg": 10.0 },\
> { "trial": 5, "pair": "angle", "lengthM": 0.80, "massKg": 0.100, "releaseAngleDeg": 10.0 },\
> { "trial": 6, "pair": "angle", "lengthM": 0.80, "massKg": 0.100, "releaseAngleDeg": 5.0 }\
> \],\
> "requestedOscillationCount": 10,\
> "guidedSteps": \[\
> {\
> "stepIndex": 1,\
> "title": "Set Trial Conditions",\
> "instruction": "Set the string length and bob mass to the values of the active trial, then select Run.",\
> "requiredAction": "SET_PARAMETERS_AND_RUN",\
> "targetSource": "trialPlan\[activeTrial\]"\
> },\
> {\
> "stepIndex": 2,\
> "title": "Displace and Release the Bob",\
> "instruction": "Drag the bob to the release angle of the active trial and release it. The stopwatch stays at zero.",\
> "requiredAction": "RELEASE_BOB",\
> "targetKey": "initialAngleDeg"\
> },\
> {\
> "stepIndex": 3,\
> "title": "Start the Stopwatch",\
> "instruction": "Select Start timer (or press T) when the bob passes your chosen reference point.",\
> "requiredAction": "START_TIMER"\
> },\
> {\
> "stepIndex": 4,\
> "title": "Count 10 Oscillations and Stop",\
> "instruction": "Count 10 complete oscillations yourself, then select Stop timer (or press T). The system never stops the stopwatch automatically.",\
> "requiredAction": "STOP_TIMER",\
> "completionTrigger": "USER_STOPPED_TIMER"\
> },\
> {\
> "stepIndex": 5,\
> "title": "Confirm or Retry the Reading",\
> "instruction": "Review the provisional row. Retry discards only this reading; Next trial (or Confirm measurements after trial 6) records it as a snapshot.",\
> "requiredAction": "CONFIRM_OR_RETRY",\
> "completionTrigger": "USER_CONFIRMED_ROW"\
> }\
> \]\
> }

#### 2. Proposed Future Format: Workspace Archive (.physix)
> **Proposed scope only.** The committed export is the PDF lab report (UC08, Release 2). This format is kept as a design proposal for a later release (Vision Feature 8); it is not implemented and not required for the MVP.
>
> {\
> "fileFormatVersion": "1.0",\
> "exportedAt": "2026-11-12T07:15:00.000Z",\
> "application": "PhysiX Virtual Lab v1.0",\
> "session": {\
> "sessionId": "sess_8f3a9b1c-92e1",\
> "experimentId": "grade11-oscillations-pendulum",\
> "labMode": "GUIDED_EXPERIMENT"\
> },\
> "trials": \[\
> {\
> "trialId": "trial_01",\
> "trialIndex": 1,\
> "timestamp": "2026-11-12T07:10:14.210Z",\
> "parameters": {\
> "lengthM": 0.80,\
> "massKg": 0.10,\
> "initialAngleDeg": 5.0\
> },\
> "measurements": {\
> "duration10CyclesS": 17.952,\
> "measuredPeriodT": 1.7952,\
> "theoreticalPeriodT": 1.7938,\
> "relativeErrorPercent": 0.078\
> },\
> "status": "VALID",\
> "studentNotes": "Small angle oscillation within 1% theoretical tolerance."\
> },\
> {\
> "trialId": "trial_02",\
> "trialIndex": 2,\
> "timestamp": "2026-11-12T07:13:42.502Z",\
> "parameters": {\
> "lengthM": 0.60,\
> "massKg": 0.10,\
> "initialAngleDeg": 5.0\
> },\
> "measurements": {\
> "duration10CyclesS": 15.548,\
> "measuredPeriodT": 1.5548,\
> "theoreticalPeriodT": 1.5534,\
> "relativeErrorPercent": 0.090\
> },\
> "status": "VALID",\
> "studentNotes": "Shorter length produces shorter period as predicted."\
> }\
> \]\
> }

#### 3. Server User Accounts Store (data/users.json)
> \[\
> {\
> "userId": "usr_9b1c-8f3a-4e21",\
> "email": "student11a@highschool.edu.vn",\
> "passwordHash": "\$2b\$12\$e8Y7zQ5V2K9m... (bcrypt hash)",\
> "fullName": "Nguyen Van A",\
> "gradeLevel": "Grade 11",\
> "createdAt": "2026-11-01T08:00:00.000Z",\
> "lastLoginAt": "2026-11-14T14:30:00.000Z"\
> }\
> \]

#### 4. Content Error Report Store (data/error_reports.json)
> \[\
> {\
> "reportId": "R-2026-0142",\
> "userId": "usr_9b1c-8f3a-4e21",\
> "experimentId": "grade11-oscillations-pendulum",\
> "stepIndex": 5,\
> "errorCategory": "INCORRECT_INSTRUCTION",\
> "description": "The instruction on step 5 says bob can be released at 15 degrees, but small-angle domain is strictly 10 degrees.",\
> "systemSnapshotJson": "{\\lengthM\\:0.80,\\massKg\\:0.10,\\activeTrial\\:5}",\
> "reportedAt": "2026-11-14T09:15:22.000Z",\
> "status": "IN_REVIEW",\
> "responseFeedback": **null**\
> }\
> \]

#### 5. Ephemeral Password Reset Token Store (data/password_tokens.json)
> \[\
> {\
> "tokenId": "tok_4f9a-11bc-992a",\
> "userId": "usr_9b1c-8f3a-4e21",\
> "tokenHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",\
> "expiresAt": "2026-11-14T15:00:00.000Z",\
> "isUsed": **false**\
> }\
> \]

# 5. Deployment View

> *[Revised in v2.7: §5 rewritten for the released Build 3 / mvp-1.0 deployment.]*

## 5.1 Overview and Deployment Strategy

PhysiX keeps Decision K1 (authoritative in-browser physics) and Decision K4 (two-tier lightweight data architecture), so all the following run in the student's browser:

- the RK4 pendulum integration, the DC circuit solver and the fixed 1 ms timestep;
- 3D rendering (Three.js, WebGL 2.0);
- Guided validation, measurements and trial records.

The server side is small: a health endpoint, the advisory Level 2 AI proxy, and an optional content-error store.

The released MVP is deployed as **one Cloudflare Worker named `physix`** at <https://physix.physix.workers.dev>. It is described by `wrangler.jsonc` at the repository root:

1. **Static assets.** `physix-platform/dist` (the SPA) is served by Workers Static Assets from the Cloudflare location nearest the visitor, without executing Worker code.
2. **API.** Requests to `/api/*` (`run_worker_first`) execute `physix-server/src/worker.js`, which delegates to the runtime-agnostic handler `physix-server/src/app.js`. The Worker is placed near the AI provider (`placement.region = aws:us-east-1`). It is the only component that holds a secret, the OpenAI key, stored as an encrypted Worker secret.

This topology replaces the separately hosted static site and backend container considered in v2.6, for three reasons:

- **No cold start.** V8 isolates start in milliseconds, so the page and the API respond immediately even after idle periods.
- **One origin.** The page and the API share a host, so production needs no CORS, and the browser calls relative `/api/...` paths.
- **No dependency on a hosting Git integration.** Deployments run from GitHub Actions (§5.6) or from a team member's Wrangler CLI.

**The laboratory never depends on the API.** If the API is slow, rate-limited or the AI provider fails, the client shows built-in guidance after at most 15 s. The experiment, stopwatch and records continue unaffected.

## 5.2 UML Deployment Diagram

*Figure 25 (v2.7). PhysiX deployment for mvp-1.0.* The diagram is a Mermaid rendering of the UML deployment view: nodes are «device» or «executionEnvironment», boxes inside them are deployed artifacts, and arrows are communication paths with their protocol. A PNG rendering for use outside GitHub (for example in the Drive document) is [media/figure25_deployment_v2.7.png](media/figure25_deployment_v2.7.png).

```mermaid
flowchart TB
  subgraph client["«device» Client Workstation"]
    subgraph browser["«executionEnvironment» Web Browser"]
      spa["«artifact» PhysiX SPA<br/>index.html, assets/*.js, *.css"]
      store["«artifact» Web Storage<br/>sessionStorage / localStorage"]
    end
    gpu["«device» GPU<br/>WebGL 2.0"]
  end
  subgraph cf["Cloudflare global network"]
    subgraph edge["«executionEnvironment» Static Assets (nearest edge)"]
      dist["«artifact» physix-platform/dist + _headers"]
    end
    subgraph worker["«executionEnvironment» Worker physix (near aws:us-east-1)"]
      api["«artifact» worker.js → app.js<br/>health · AI proxy · feedback"]
      rl["«binding» AI_RATE_LIMITER / AI_IP_RATE_LIMITER<br/>20 req / 60 s per tab · 120 per IP"]
      kv["«binding» FEEDBACK_KV<br/>optional Workers KV"]
    end
  end
  subgraph openai["«external» OpenAI"]
    llm["Chat Completions API<br/>gpt-4o-mini"]
  end
  spa -->|"HTTPS: GET /, /assets/*"| dist
  spa -->|"HTTPS: /api/* (same origin, 15 s timeout)"| api
  api -->|"HTTPS + Bearer key (Worker secret)"| llm
  spa -.->|"WebGL 2.0 draw calls"| gpu
  spa -.->|"Web Storage API"| store
  api -.->|"limit(IP + tab id), limit(IP)"| rl
  api -.->|"get / put (if bound)"| kv
```

## 5.3 Physical Node and Execution Environment Specifications

| Node | Type / stereotype | Runtime | Artifacts | Role |
| --- | --- | --- | --- | --- |
| Client Workstation | «device» | Windows 10 (22H2, 64-bit) or Windows 11; macOS 14 Sonoma or later (Vision v2.6) | Web browser | Student and teacher workstation running the laboratory |
| Web Browser | «executionEnvironment» | Chrome/Edge 120+, Firefox 128+, Safari 17+ with WebGL 2.0, as in Vision v2.6. v2.6 of this document listed Firefox 125+ and macOS 12+. Verified for mvp-1.0: Chromium 156 and Edge 158 | SPA bundle | Runs the SPA, the solvers (1 ms fixed step) and rendering; renders on demand when idle (SCRUM-33). Shows a named-capability message if WebGL 2.0 is missing |
| Client GPU | «device» | Integrated or dedicated GPU | WebGL 2.0 context | Hardware-accelerated rendering |
| Cloudflare edge location | «executionEnvironment» Workers Static Assets | Cloudflare global network; TLS for `*.workers.dev` | `physix-platform/dist` (`index.html`, content-hashed `assets/*`), `_headers` | Serves the SPA from the location nearest the visitor. Headers come from `_headers`. Static requests are free and unlimited and never execute the Worker |
| Worker `physix` | «executionEnvironment» V8 isolate (workerd) | Cloudflare Workers Free plan; compatibility date 2026-10-20; placement hint `aws:us-east-1` (verified `cf-placement: remote-IAD`) | `physix-server/src/worker.js`, `app.js`, `config.js`, `ai.js`, `pii.js`, `validation.js`, `rateLimit.js`, `kvStore.js` (no dependencies) | `/api/health`, advisory AI proxy `/api/ai/assist`, content-error reports `/api/feedback`. Holds the `PHYSIX_AI_API_KEY` secret. Bindings: `ASSETS`, `AI_RATE_LIMITER`, `AI_IP_RATE_LIMITER`, optional `FEEDBACK_KV` |
| OpenAI Chat Completions | External service | Cloud API | — | Model `gpt-4o-mini`; called only by the Worker |
| Node runtime (non-production) | «executionEnvironment» | Node 22 (`physix-server/src/index.js`); Docker `node:22-alpine` as the unprivileged `node` user | Same `app.js` handler, `jsonStore.js` | Local development, CI tests and the optional self-hosted container stack (`docker-compose.prod.yml`) |
| Email notification service | External service | — | — | **Not deployed in mvp-1.0.** Planned for Release 2 together with accounts and password reset |

## 5.4 Network Protocols and Interface Constraints

**Static delivery link (Client ↔ Cloudflare edge)**
- HTTPS (TLS) on port 443.
  - The `.dev` TLD of `workers.dev` is on the browsers' HSTS preload list, so browsers never use plain HTTP.
  - `Strict-Transport-Security: max-age=31536000` covers a future custom domain.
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
- Rate limiting (decided 03/Dec/2026; v2.6 specified 20 requests/min per IP). A school computer room usually shares one public IP, so a per-IP limit alone would throttle a whole class as one user. Two Workers Rate Limiting bindings apply:
  - `AI_RATE_LIMITER`: 20 requests per 60 s per browser tab, keyed on `CF-Connecting-IP` plus the anonymous `X-PhysiX-Client` header. That header is a random UUID kept in `sessionStorage`, with no personal data. Requests without a valid id share one 20/min allowance per IP.
  - `AI_IP_RATE_LIMITER`: 120 requests per 60 s per IP, as a ceiling. The client id can be forged, so this bounds the total load and cost per address.
  - `CF-Connecting-IP` is set by Cloudflare and cannot be forged by clients. The counts are approximate and kept per Cloudflare location. The Node entry applies the same two limits in memory (`PHYSIX_AI_RATE_MAX`, `PHYSIX_AI_IP_RATE_MAX`).
- Payload limits enforced by the released handler:
  - request body ≤ 64 KB (HTTP 413), as the transport ceiling;
  - live experiment context (`verifiedStateSummary`) ≤ 16 KB measured as UTF-8 JSON (HTTP 400; decided 03/Dec/2026, as specified in v2.6). The browser adapter applies the same check and answers from built-in guidance instead of sending an oversized request;
  - question 1–500 characters (decided 03/Dec/2026, as specified in v2.6; the browser input and adapter apply the same limit);
  - `stepIndex` 0–50;
  - answer truncated to 2,000 characters.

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
  - Cloudflare documents where the Worker runs, not its egress IP, so each deployment is verified with the smoke test (`source=provider` once the key is configured).
  - A provider error or timeout degrades to built-in guidance (`degraded: true`).
- Waiting for the provider does not count toward the Worker's CPU limit.

**Client-internal interfaces**
- WebGL 2.0 context: driver calls for meshes and shaders. Frames are drawn on demand (state, label or camera changes, and settling animations), and continuously only while the pendulum swings.
- Web Storage API: see §4.5.2 for the keys used by the release.

## 5.5 Minimum and Recommended Hardware Profiles

*[Revised in v2.7]* Decision of 03/Dec/2026: the minimum profile **is** the Vision v2.6 performance reference environment, because the performance targets are defined and accepted only there. The earlier minimum (Core i3 6th gen, 4 GB, HD Graphics 520, 2 Mbps) was never measured and is withdrawn.

| Resource Specification | Minimum (Vision v2.6 reference environment) | Recommended |
| --- | --- | --- |
| Display Resolution | 1366×768 (standard school laptop) | 1920×1080 (Full HD desktop monitor) |
| Processor (CPU) | Intel Core i3 8th Gen or equivalent | Intel Core i5 10th Gen or newer / Apple M1 or newer |
| Graphics (GPU) | Integrated graphics with hardware-accelerated WebGL 2.0 (for example Intel UHD Graphics 620) | Recent integrated or dedicated GPU |
| System Memory (RAM) | 8 GB | 16 GB |
| Network Bandwidth | 20 Mbps (a lab downloads about 0.42–0.43 MB gzip-compressed, measured on the build of 03/Dec/2026) | 20 Mbps or higher |
| Browser | Chrome/Edge 120+, Firefox 128+, Safari 17+ | Latest stable release |
| Input Devices | Mouse or trackpad and a standard keyboard | Scroll-wheel mouse and keyboard |

Measured performance is in the [SCRUM-33 report](../../../docs/test/SCRUM-33_Performance_Accessibility_Report.md). It was measured on a Core i7-10610U with 2× CPU throttling to approximate this profile; **[NEEDS-VERIFICATION]** a measurement on a real reference computer is still open.

## 5.6 Deployment Configuration, Release and Operations

| Artifact | Purpose |
| --- | --- |
| `wrangler.jsonc` | Worker definition: entry, compatibility date, static assets (directory, binding, `run_worker_first`, SPA fallback), placement, public `vars`, rate-limit binding, optional KV, observability, build command |
| `physix-server/scripts/build-cloudflare-assets.mjs` | Build step run by Wrangler: `npm run build:cloudflare`, copies `_headers`, refuses to deploy if the bundle contains a credential pattern, the key variable or the provider endpoint |
| `physix-server/cloudflare/_headers` | Static response headers (caching and security) |
| `physix-platform/.env.cloudflare` | Public Vite mode file: `VITE_PHYSIX_API_URL=same-origin` |
| `.github/workflows/deploy-cloudflare.yml` | Automatic production deployment on every push to `main`: verify → `wrangler deploy` → live smoke test |
| `.github/workflows/cloudflare-worker-check.yml` | `wrangler deploy --dry-run` on pushes and pull requests (configuration check, no upload) |
| `Dockerfile`, `physix-server/Dockerfile`, `docker-compose.prod.yml`, `.dockerignore` files | Optional self-hosted container stack (NGINX with the same headers, plus the Node API); also built and health-checked in CI |
| `physix-server/.env.example`, `physix-platform/.env.*.example`, `.dev.vars.example` | Variable names only. Real `.env*` and `.dev.vars` files are git-ignored |
| `.nvmrc` | Node 22.15.0 |
| `physix-platform/scripts/smoke/deployment-smoke.mjs` | Deployment smoke test (`npm run smoke:deploy`) |
| [`docs/release/PhysiX_Deployment_Guide.md`](../../../docs/release/PhysiX_Deployment_Guide.md) | Step-by-step deployment, configuration reference, verification, rollback, key rotation and limits |

**Environments**

| Environment | Page | API | AI |
| --- | --- | --- | --- |
| Development | `npm run dev` (Vite, port 5173) | `wrangler dev` (Worker, port 8787) or `npm start` (Node, port 8787), optional | Built-in, or provider via `.dev.vars` / `physix-server/.env` |
| Self-hosted (optional) | NGINX container (port 80) | Node API container (port 8787) | Built-in, or provider via shell variable |
| Production (mvp-1.0) | Worker `physix` static assets, <https://physix.physix.workers.dev> | Same Worker, `/api/*` | Provider (`gpt-4o-mini`) once `PHYSIX_AI_API_KEY` is set with `wrangler secret put`; built-in until then |

**Secrets**
- `PHYSIX_AI_API_KEY` exists only as an encrypted Worker secret.
- `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` exist only as GitHub Actions repository secrets, used by the deployment workflow.
- Every `VITE_*` value is public by design.

**Release**
1. A reviewed pull request is merged to `main`.
2. `deploy-cloudflare.yml` runs lint, Vitest and the `physix-server` tests.
3. It deploys with `wrangler deploy --var PHYSIX_RELEASE:<commit>` and waits until `/api/health` reports that commit.
4. It runs the smoke test against the live URL.
5. A released version is tagged and published on GitHub. `mvp-1.0` names commit `53337f7`, which was deployed and tested on 03/Dec/2026.

**Rollback:** `wrangler rollback [version-id]` (versions listed by `wrangler deployments list`), or revert the commit on `main`.

**Workers Free-plan constraints (accepted for the MVP):**
- 100,000 Worker requests per day; static asset requests are free, unlimited and not counted.
- 10 ms CPU per request; provider waiting time is not CPU time.
- Content-error reports are stored only when a KV namespace is bound; otherwise `/api/feedback` returns 503.

# 6. Implementation View

> *[Revised in v2.7: §6 re-baselined against the mvp-1.0 source tree.]*

## 6.1 Source Code Architecture and Layer Boundaries

The layered architecture (Decision K3) and its unidirectional dependencies are unchanged:

```text
[Simulation Core] ◄── [Experiment Domain] ◄── [Store & Adapters] ◄── [3D Rendering & UI Features]
```

- **Authoritative Simulation Core (`src/simulation-core/`):**
  - pure TypeScript, decoupled from React, Three.js, the DOM, Zustand and network APIs;
  - holds the integrators (`rk4Step`), the DC circuit solver (`ohmsLawSolver.ts`), the fixed-timestep accumulator and the parameter validators.
- **Experiment Domain Models (`src/experiments/`):**
  - experiment lifecycles, states, fault detection and step validation for `simple-pendulum/` and `ohms-law/`, with a central `registry.ts`;
  - new since v2.6:
    - `ohms-law/ohmsLawSession.ts` serializes and validates the Ohm's Law session; a malformed or inconsistent session is rejected as a whole;
    - `ohms-law/ohmsLawAnalysis.ts` evaluates the assessment;
    - `simple-pendulum/pendulumControls.ts` holds the control-locking rules.
- **State Coordination (`src/store/`):**
  - `useWorksheetStore.ts`: confirmed pendulum records and answers (persisted per browser session, validated by `simple-pendulum/pendulumSession.ts`) and the Open Lab unlocks;
  - `useOhmsLawStore.ts`: confirmed rows, Guided progress and answers per browser session (SCRUM-96);
  - `useLocaleStore.ts`: the remembered language.
- **3D Presentation Engine (`src/rendering/`)** is split by responsibility:
  - `controls/`: *[Revised in v2.7.1]* `LabCameraControls` (shared navigation: free orbit, bounded pan, home state, reset) and `useCameraInteraction` (pauses orbiting while the bob is dragged), camera fit and room constraint, wire routing, `GuardedCanvas` (WebGL 2.0 probe, error boundary, context-loss handling), `SceneReadyMark` (User Timing mark for load measurement);
  - `instruments/`: procedural apparatus and labels;
  - `materials/`: procedural canvas textures, cached per page;
  - `geometry/`: lathe and slab builders;
  - `hooks/`: `useDisposable`;
  - `scenes/`: rooms, lighting and the two lab scenes.

  Rendering reads the simulation state; it does not compute physics.
- **Interactive Feature Workspaces (`src/features/`):** catalog, the two workspaces, worksheets and results, and the AI sidebar.
- **Services and Infrastructure Adapters (`src/services/`):**
  - `pdfReportService.ts`: client-side PDF lab report;
  - `aiAssistantService.ts`: the only network adapter.
    - It resolves `VITE_PHYSIX_API_URL`: unset means offline, `same-origin` means relative `/api`, and any other value is a base URL.
    - It returns built-in guidance when the variable is unset or a request fails.
    - Connecting it to the assistant panels is SCRUM-94.
- **Backend (`physix-server/`)** has one implementation and two entries:
  - `app.js`: the Fetch-API handler with routes, validation, PII scrubbing, rate-limit and storage injection, security headers and the health report;
  - `worker.js`: the Cloudflare entry, using the `CF-Connecting-IP` key, the rate-limit binding, `KvStore` and the static-asset fallthrough;
  - `index.js`: the Node `http` adapter, using the trusted-proxy client address, `JsonStore` and graceful `SIGTERM` handling.

  `config.js` imports no Node-only modules, so both runtimes share it.

## 6.2 Source Code Directory Tree (mvp-1.0)

Files marked *(scaffold)* are committed but empty: they hold no implementation and are not part of the release behavior.

```text
CS300-PhysiX/
├── wrangler.jsonc                      # Production deployment: Cloudflare Worker (assets + /api)
├── Dockerfile / .dockerignore          # Optional self-hosted frontend image (NGINX)
├── docker-compose.prod.yml / docker-compose.dev.yml
├── .nvmrc                              # Node 22.15.0
├── .dev.vars.example                   # Local Worker secret template (wrangler dev)
├── .github/workflows/                  # lint-and-format, ci-scientific-tests (incl. physix-server),
│                                       # ci-e2e-playwright, bundle-size-check, docker-build-and-push,
│                                       # cloudflare-worker-check, deploy-cloudflare
├── docs/                               # Course working docs, test reports, release/deployment guide
├── Project Assignments/                # Submitted coursework snapshots (PA0–PA5)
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
│   │   ├── components/lab/workspace/ LabWorkspace.tsx, lab-workspace.css  # shared lab shell (v2.7.1)
│   │   ├── components/math/KatexFormula.tsx                            # (scaffold)
│   │   ├── content/
│   │   │   ├── labContent.ts, plannedExperiments.ts, localize.tsx, vi.ts
│   │   │   ├── catalog/{topics-index,apparatus-registry}.json           # (scaffold)
│   │   │   ├── experiments-json/grade-11-{ohms-law,simple-pendulum}.v1.json   # (scaffold)
│   │   │   └── schemas/*.schema.json                                   # (scaffold)
│   │   ├── experiments/
│   │   │   ├── registry.ts
│   │   │   ├── simple-pendulum/ index, pendulumModel, pendulumSolver, PendulumExperiment,
│   │   │   │                    pendulumAnalysis, pendulumGuidedSteps, pendulumControls, pendulumSession
│   │   │   ├── ohms-law/ index, OhmsLawExperiment, ohmsLawAnalysis, ohmsLawFaults,
│   │   │   │             ohmsLawGuidedSteps, ohmsLawSession
│   │   │   ├── free-fall/FreeFallExperiment.ts                         # (scaffold)
│   │   │   └── light-refraction/RefractionExperiment.ts                # (scaffold)
│   │   ├── rendering/
│   │   │   ├── canvas/{CameraRig,GuidedSpotlightEffect,LabViewportCanvas}.tsx   # (scaffold)
│   │   │   ├── controls/ LabCameraControls, useCameraInteraction, AspectCameraFit,
│   │   │   │             RoomCameraConstraint, PortWireConnector, wirePath,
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
│   │   │   ├── ai-assistant/AssistantPanel.tsx (shared), AiContextualChatSidebar.tsx (pendulum),
│   │   │   │                OhmsLawAssistant.tsx; AiFloatingTrigger.tsx,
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
│   │   │   ├── solvers/electrical/ohmsLawSolver.ts, circuitDiagnosis.ts
│   │   │   ├── solvers/analytical/kinematicsSolver.ts, optics/snellsLawRaytracer.ts (scaffold)
│   │   │   └── validation/parameterBounds.ts; compatibilityMatrix.ts, guidedStepEvaluator.ts (scaffold)
│   │   ├── store/ useWorksheetStore, useOhmsLawStore, useLocaleStore;
│   │   │          useAiAssistantStore, useLabModeStore, useSimulationStore, useTelemetryStore (scaffold)
│   │   └── utils/plotPoints.ts; performanceLogger.ts, unitsFormatter.ts (scaffold)
│   ├── docs/ physics/simple-pendulum-model.md, rendering/lab-scene-layout.md,
│   │         ui/design-system.md, verification/textbook-reference-log.md
│   └── tests/
│       ├── scientific/ pendulumOde, pendulumGuidedFlow, pendulumSession, ohmsLawSolver, ohmsLawGuidedFlow,
│       │               circuitDiagnosis
│       ├── integration/ guidedModeFlow, openLabAssembly, labSceneLayout, pendulumControls,
│       │                aiAssistantService
│       └── e2e/ catalog, locale, pendulum-guided, ohms-law-guided, accessibility-rendering,
│                mvpDemoWalkthrough (skipped placeholder); support/{frameThrottle,bobControl}.ts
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

## 6.3 Build, Test and Release Pipeline

- **Compilation:** `tsc -b && vite build`. Strict multi-project type checking runs before the Vite 8 (Rolldown) bundle is emitted. `npm run build:cloudflare` produces the same bundle in the `cloudflare` mode (same-origin API).
- **Code splitting:** the two lab workspaces and the Ohm's Law results are loaded with `React.lazy()`. Three.js, React Three Fiber and Drei sit in a shared lazily loaded chunk (about 1 MB minified) that only the lab routes fetch.
- **Assets:** textures are procedural canvases generated in the browser and cached per page, so there are no external image or font downloads.
- **Continuous integration** (`.github/workflows/`, working directories set explicitly):
  - lint and format;
  - scientific and integration tests (Vitest), plus the `physix-server` node:test suite (Node and Worker entries);
  - Playwright E2E against the production preview;
  - bundle-size check;
  - Docker build with container smoke tests for both images;
  - Wrangler dry run.
- **Deployment:** `deploy-cloudflare.yml` runs on every push to `main`:
  1. verify (lint and tests);
  2. `wrangler deploy --var PHYSIX_RELEASE:<commit>`, which runs the build step, uploads only changed static assets and publishes a new Worker version;
  3. a smoke test of the live URL.

  The OpenAI key is managed separately with `wrangler secret put`.
- **Verification after deployment:**
  - `npm run smoke:deploy -- --app <URL> [--expect-ai provider]` runs the HTTPS, health/AI-mode, secret-exposure, lab-launch, Open Lab guard and AI-unavailable checks;
  - `PHYSIX_E2E_BASE_URL=<URL> npx playwright test` runs the full E2E suites against the deployment;
  - `npm run perf` measures the Vision performance targets.
- **Release:** the deployed and tested commit is tagged and published as a GitHub release. See the [mvp-1.0 release notes](../../../docs/release/mvp-1.0-release-notes.md).
