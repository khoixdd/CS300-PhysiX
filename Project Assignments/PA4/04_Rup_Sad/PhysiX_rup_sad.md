> Repository reference note: this is the historical working SAD v2.5.2. The current supplied PA4 architecture document is [PhysiX_SAD_v2.6.docx](../PA4-Group04/PhysiX_SAD_v2.6.docx), listed in the [PA4 document register](../README.md). Its Word revisions are not automatically reflected in this Markdown copy.

# **PhysiX**

# **Software Architecture Document**

# **Version 2.5.2**

# **Revision History**

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 09/Nov/2026 | 1.0 | Initial PA3 architecture document for the approved PhysiX demo scope. | Phy6 (Group 04) |
| 12/Nov/2026 | 2.0 | Comprehensive architectural overhaul addressing instructor feedback: restructured Logical View using Simon Brown's C4 Model (Context, Container, Component, Code/Class); unified 15+5 curriculum experiments under a standardized modular Experiment Framework; added detailed internal/external interface protocols; designed a dedicated lightweight File System & JSON Data Architecture (explaining why no heavy RDBMS is required) with ERD and JSON schemas; separated and expanded high-detail modular Class Diagrams with complete attributes, methods, and relationships. | Phy6 (Group 04) |
| 13/Nov/2026 | 2.1 | Architectural refinement aligning strictly with FIT HCMUS lecture slides LN06 (Architectural styles, formal design decision templates, NFR trade-offs), LN07 (UML standard notations, C4 best practices with diagram titles, typed nodes, protocol-annotated arrows, and diagram legends), Team Handbook VI (K1–K9 decisions, 8-question component checklist, 6-trial manual timing workflow), and Use-Case Specs v2.3. Tagged all components and classes with explicit implementation status ([Implemented], [Designed for Build 1], [Future / Deferred]). Added Guided Lab State Machine Diagram. | Phy6 (Group 04) |
| 14/Nov/2026 | 2.2 | Full defect resolution and cross-document reconciliation: (1) Replaced Section 3 flowchart with standard UML Use-Case Diagram matching Use-Case Specs v2.3; added Teacher vs Student role differentiation and corrected Open Lab unlock criteria to 6 trials + assessment pass; (2) Redrew C4 Level 1 Context Diagram as a clean single system boundary with human actors, External AI, and Email Notification Service (moving CDN/Client OS boxes strictly to Container Level 2); (3) Synchronized Simple Pendulum parameters (l=0.5/1.0/0.8m, m=100/50/200g, angle=10°/5°, g=9.8, no mid-trial error feedback) and Ohm's Law (Conductors X/Y, 5 points, DC 0-12V, dual realistic/ideal meter model); (4) Extended Section 4.5 Data Architecture with Release 2 server JSON store entities (USER_ACCOUNT, SAVED_EXPERIMENT_HISTORY, CONTENT_ERROR_REPORT, PASSWORD_RESET_TOKEN, GUIDED_COMPLETION_RECORD) and added Section 4.4 classes for Account, History, Report, and Export. | TTPhuc, NVLBao, VQLinh |
| 15/Nov/2026 | 2.3 | Consistency fixes after the Product Owner decisions of 15/Nov/2026: (1) re-baselined all implementation status tags against the `main` branch and added the [Prototype] status and the mapping table in §1.4.1; design elements without code were changed from [Implemented] to [Designed for Build 1]; (2) removed photogate and automatic cycle counting: the period is measured only with the manual stopwatch (UC03.1.2); (3) removed Teacher Demo Mode: teachers use the same interface and use cases as students; (4) Open Lab is unlocked per experiment for the current browser session, guests included; (5) reduced export scope to the PDF lab report (UC08, Release 2); CSV, PNG and .physix moved to proposed future scope; (6) corrected the storage wording against Decision K4, the React/Zustand versions, the reference links, the module numbering of Diagram 3.1, and replaced «precedes» with notes; (7) left Sections 5 and 6 blank for PA3 as required by the template. | Phy6 (Group 04) |
| 15/Nov/2026 | 2.3.1 | Section 4.5.4: replaced the photogate/automatic cycle-count example with the six-trial plan and the manual Start timer → Stop timer → confirm-row flow; Section 4.4.2: replaced `deleteTrial()` with `discardPendingTrial()` so confirmed Guided rows cannot be deleted; Diagram 3.3 and Section 3.1.3: the AI confirmation step is an «extend» of UC05 that occurs only when the AI proposes a setting change. | Phy6 (Group 04) |
| 15/Nov/2026 | 2.3.2 | Section 2.2 and Decision K3: stated one primary style (Layered, n-tier, client–server); the repository, publish–subscribe and pipes-and-filters patterns are described as tactics inside layers, and microservices was added as a rejected alternative. Section 4.3.5.7: redrew the Guided state machine without the 5% error gate (Retry, Next trial and Confirm measurements as in UC03.1.2); Sequence Diagram 3: corrected the trial 1 values and removed error display during collection. Section 4.5 renamed as the DB component. Module 5 diagram: experiment groups drawn as rectangles instead of use cases. | Phy6 (Group 04) |
| 15/Nov/2026 | 2.3.3 | Section 3: aligned three use-case labels with the Use-Case Specification v2.5 and referenced its Section 2.24 for the included and extending use cases. Section 4: fixed Mermaid syntax so that all 18 diagrams render (quoted edge labels, line breaks as <br/>, no semicolons in sequence messages). | Phy6 (Group 04) |
| 15/Nov/2026 | 2.4 | Data persistence (Section 4.5): Tier 2 limited to the browser session (no guest history); ERD and dictionary extended with SAVED_TRIAL_SNAPSHOT and the relationships WORKSHEET_SESSION–SAVED_EXPERIMENT_HISTORY and TRIAL_RECORD–SAVED_TRIAL_SNAPSHOT; removed studentDisplayName and the cross-session Open Lab unlock; added the History read-back path with an example; moved the .physix format to proposed scope and removed exportToJson(). AI adapter (Sections 2.5, 4.3, 4.4.5): timeout aligned with UC05 (15 s), provider selection marked as pending, one rate limit (20 req/min/IP), added the request/response contract and three AI test scenarios. Ohm's law (Section 3.3.2): fixed X = 20 Ω and Y = 100 Ω, the five source settings, a reference table of displayed readings and the assessment rule. | Phy6 (Group 04) |
| 22/Nov/2026 | 2.5 | PA4 Architectural Completion: (1) Added Section 5 (Deployment View) with formal UML Deployment Diagram, physical node definitions, network protocols, hardware profiles, and runtime topologies; (2) Added Section 6 (Implementation View) documenting the verified source code structure, layer boundaries, unidirectional dependency flow, directory layout matching the working v2 software baseline, and Vite compilation pipeline. | Phy6 (Group 04) |
| 22/Nov/2026 | 2.5.1 | Code-to-document reconciliation after the Sprint 4 source review: (1) fixed the simulation timestep to the committed value $dt = 1\,\text{ms}$ (1000 Hz) and removed the unsupported 120 Hz / 8.333 ms clock claims in Sections 1.4, 2.1-2.3, 4.3, 4.4 and 5; (2) corrected the implementation status of the Ohm's Law circuit solver and experiment model from [Designed for Build 1] to [Implemented] (they are covered by `tests/scientific/ohmsLawSolver.test.ts` and `tests/integration/guidedModeFlow.test.tsx`), added the matching rows to the Section 1.4.1 baseline, and removed the obsolete note that the Ohm's Law test file was only a placeholder; (3) corrected the file references (`rk4Solver.ts`, `pendulumModel.ts`, `localize.tsx`, `aiAssistantService.ts`, `ExperimentGrid.tsx`) in Sections 6.1-6.2; (4) repaired the broken reference links and version numbers in Section 1.5 and aligned the Use-Case Specification reference with v2.5.1; (5) rewrote the Section 6.2 directory tree against the files tracked on the `main` branch and marked every committed placeholder file as *(scaffold)*. | Phy6 (Group 04) |
| 23/Nov/2026 | 2.5.2 | Replaced the rejected Supabase/BaaS direction with an implemented custom backend: added `physix-server/` (Node.js 22, zero dependencies) with the contextual AI proxy (PII scrubbing, 20 req/min, provider fallback), atomic JSON error-report store and six `node:test` tests; added `aiAssistantService.ts` as the browser adapter with deterministic offline fallback; removed the Supabase dependency, empty scaffold and unused chart dependencies. Reconciled documentation: corrected AI proxy and backend status tags, container/deployment diagrams, PDF writer name and status, residual 8.333 ms/240 Hz claims, `TypeScript 5.x` references, curriculum JSON filenames (Grade 11), Open Lab scene wording, and the SAD §6.2 tree. Updated README and AGENTS.md to the Build 2 + custom-backend baseline. | Phy6 (Group 04) |

# **Table of Contents**

- [**PhysiX**](#physix)
- [**Software Architecture Document**](#software-architecture-document)
- [**Version 2.5.2**](#version-252)
- [**Revision History**](#revision-history)
- [**Table of Contents**](#table-of-contents)
- [**Software Architecture Document**](#software-architecture-document-1)
  - [1. **Introduction** {#introduction}](#1-introduction-introduction)
    - [1.1 Purpose](#11-purpose)
    - [1.2 Scope](#12-scope)
    - [1.3 Architectural Approach (C4 Model \& UML Standards)](#13-architectural-approach-c4-model--uml-standards)
    - [1.4 Definitions, Abbreviations and Status Conventions](#14-definitions-abbreviations-and-status-conventions)
      - [1.4.1 Implementation Status Baseline (verified 22/Nov/2026)](#141-implementation-status-baseline-verified-22nov2026)
    - [1.5 References and Traceability](#15-references-and-traceability)
  - [2. **Architectural Goals, Styles, and Decisions** {#architectural-goals-and-constraints}](#2-architectural-goals-styles-and-decisions-architectural-goals-and-constraints)
    - [2.1 Architectural Goals](#21-architectural-goals)
    - [2.2 Architectural Style Classification (LN06 Alignment) {#22-architectural-style-classification}](#22-architectural-style-classification-ln06-alignment-22-architectural-style-classification)
    - [2.3 Formal Architectural Design Decisions (K1–K6) {#23-formal-architectural-design-decisions}](#23-formal-architectural-design-decisions-k1k6-23-formal-architectural-design-decisions)
      - [Decision K1: Pure TypeScript In-Browser Authoritative Physics Solvers](#decision-k1-pure-typescript-in-browser-authoritative-physics-solvers)
      - [Decision K2: In-Memory Repository \& Fixed-Timestep Accumulator Loop](#decision-k2-in-memory-repository--fixed-timestep-accumulator-loop)
      - [Decision K3: Layered (n-tier) Primary Style with Local Patterns](#decision-k3-layered-n-tier-primary-style-with-local-patterns)
      - [Decision K4: Two-Tier Lightweight Data Architecture (Local Browser Storage \& Server JSON Store)](#decision-k4-two-tier-lightweight-data-architecture-local-browser-storage--server-json-store)
      - [Decision K5: Non-Agentic Contextual AI with Human Confirmation Guard](#decision-k5-non-agentic-contextual-ai-with-human-confirmation-guard)
      - [Decision K6: Unified Modular Experiment Pipeline for "15+5" Reconciliation](#decision-k6-unified-modular-experiment-pipeline-for-155-reconciliation)
    - [2.4 Non-Functional Requirements (NFR) Trade-Off Matrix {#24-non-functional-requirements-trade-off-matrix}](#24-non-functional-requirements-nfr-trade-off-matrix-24-non-functional-requirements-trade-off-matrix)
    - [2.5 Technical Constraints and Implementation Baselines {#25-technical-constraints-and-decisions}](#25-technical-constraints-and-implementation-baselines-25-technical-constraints-and-decisions)
  - [3. **Use-Case Model and Curriculum Framework** {#use-case-model-and-curriculum-framework}](#3-use-case-model-and-curriculum-framework-use-case-model-and-curriculum-framework)
    - [3.1 Use-Case Model Overview \& Actor Hierarchy {#31-use-case-model-overview}](#31-use-case-model-overview--actor-hierarchy-31-use-case-model-overview)
      - [3.1.1 Actor Hierarchy and Differentiated Capabilities](#311-actor-hierarchy-and-differentiated-capabilities)
      - [3.1.2 Modular Use-Case Model Architecture](#312-modular-use-case-model-architecture)
        - [3.1.2.1 Diagram 3.1: System-Level Functional Modules Overview](#3121-diagram-31-system-level-functional-modules-overview)
        - [3.1.2.2 Diagram 3.2: Module 1 - User Accounts, Authentication \& History Management](#3122-diagram-32-module-1---user-accounts-authentication--history-management)
        - [3.1.2.3 Diagram 3.3: Module 2 - Experiment Library \& Contextual AI Guidance](#3123-diagram-33-module-2---experiment-library--contextual-ai-guidance)
        - [3.1.2.4 Diagram 3.4: Module 3 - Virtual Laboratory \& Core Demonstration Workflows](#3124-diagram-34-module-3---virtual-laboratory--core-demonstration-workflows)
        - [3.1.2.5 Diagram 3.5: Module 4 - Results Export \& Quality Feedback Subsystem](#3125-diagram-35-module-4---results-export--quality-feedback-subsystem)
        - [3.1.2.6 Diagram 3.6: Module 5 - Unified GDPT 2018 Experiment Framework](#3126-diagram-36-module-5---unified-gdpt-2018-experiment-framework)
      - [3.1.3 UML Relationship and Governance Rules](#313-uml-relationship-and-governance-rules)
    - [3.2 Unified Experiment Architecture ("15+5" Reconciliation) {#32-unified-experiment-architecture-155-reconciliation}](#32-unified-experiment-architecture-155-reconciliation-32-unified-experiment-architecture-155-reconciliation)
    - [3.3 Core Demonstration Workflows \& Scientific Protocols {#33-core-demonstration-workflows-simple-pendulum-and-ohms-law}](#33-core-demonstration-workflows--scientific-protocols-33-core-demonstration-workflows-simple-pendulum-and-ohms-law)
      - [3.3.1 Simple Pendulum Investigation (`UC03.1`) — 6-Trial Scientific Protocol](#331-simple-pendulum-investigation-uc031--6-trial-scientific-protocol)
      - [3.3.2 Ohm's Law DC Circuit Investigation (`UC03.2`)](#332-ohms-law-dc-circuit-investigation-uc032)
  - [4. **Logical View (C4 Architecture \& Data Design)** {#logical-view}](#4-logical-view-c4-architecture--data-design-logical-view)
    - [4.1 C4 Level 1: System Context Diagram](#41-c4-level-1-system-context-diagram)
      - [System Boundaries and Interfaces Table](#system-boundaries-and-interfaces-table)
    - [4.2 C4 Level 2: Container Diagram](#42-c4-level-2-container-diagram)
      - [Container Specification Table](#container-specification-table)
    - [4.3 C4 Level 3: Modular Component Diagrams](#43-c4-level-3-modular-component-diagrams)
      - [Component Connection, Technology \& Programming Language Master Matrix](#component-connection-technology--programming-language-master-matrix)
      - [4.3.1 Client Application \& Lab Workspace Container](#431-client-application--lab-workspace-container)
      - [4.3.2 Authoritative Simulation Core \& Solvers](#432-authoritative-simulation-core--solvers)
      - [4.3.3 3D Presentation \& Visual Interaction Engine](#433-3d-presentation--visual-interaction-engine)
      - [4.3.4 Server-Side AI Adapter Container](#434-server-side-ai-adapter-container)
      - [4.3.5 Dynamic Component Collaboration \& Operational Flows {#435-dynamic-component-collaboration--operational-flows}](#435-dynamic-component-collaboration--operational-flows-435-dynamic-component-collaboration--operational-flows)
        - [4.3.5.1 Typed Command Interfaces \& Data Payloads](#4351-typed-command-interfaces--data-payloads)
        - [4.3.5.2 Validation Pipeline \& Step Gating Responsibilities](#4352-validation-pipeline--step-gating-responsibilities)
        - [4.3.5.3 Error Recovery \& Diagnostic Feedback Format](#4353-error-recovery--diagnostic-feedback-format)
        - [4.3.5.4 Solver Data Ingestion \& State Vector Initialization](#4354-solver-data-ingestion--state-vector-initialization)
        - [4.3.5.5 End-to-End Pipeline: From Solver to 3D Scene, Digital Instruments, and Graphs](#4355-end-to-end-pipeline-from-solver-to-3d-scene-digital-instruments-and-graphs)
        - [4.3.5.6 Reset Semantics \& Data Preservation Invariant](#4356-reset-semantics--data-preservation-invariant)
        - [4.3.5.7 Guided Lab Lifecycle State Machine Diagram {#4357-guided-lab-lifecycle-state-machine-diagram}](#4357-guided-lab-lifecycle-state-machine-diagram-4357-guided-lab-lifecycle-state-machine-diagram)
        - [4.3.5.8 Sequence Diagram 1: Parameter Modification \& Validation Flow](#4358-sequence-diagram-1-parameter-modification--validation-flow)
        - [4.3.5.9 Sequence Diagram 2: High-Frequency Stepping \& Presentation Interpolation Flow](#4359-sequence-diagram-2-high-frequency-stepping--presentation-interpolation-flow)
        - [4.3.5.10 Sequence Diagram 3: Measurement Recording \& Trial Reset Lifecycle](#43510-sequence-diagram-3-measurement-recording--trial-reset-lifecycle)
    - [4.4 C4 Level 4: Code \& Detailed Class Diagrams (8-Question Compliance) {#44-c4-level-4-code--detailed-class-diagrams}](#44-c4-level-4-code--detailed-class-diagrams-8-question-compliance-44-c4-level-4-code--detailed-class-diagrams)
      - [4.4.1 Component: Authoritative Simulation Core \& Solvers {#441-component-authoritative-simulation-core--solvers}](#441-component-authoritative-simulation-core--solvers-441-component-authoritative-simulation-core--solvers)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities)
          - [8-Question Architectural Alignment Summary](#8-question-architectural-alignment-summary)
        - [Detailed Class Specifications](#detailed-class-specifications)
          - [1. `IExperimentDefinition` (Interface)](#1-iexperimentdefinition-interface)
          - [2. `FixedTimestepAccumulator` (Class)](#2-fixedtimestepaccumulator-class)
          - [3. `RungeKutta4Solver` (Class realizing `ISolver`)](#3-rungekutta4solver-class-realizing-isolver)
          - [4. `PendulumExperimentModel` (Class realizing `IExperimentDefinition`)](#4-pendulumexperimentmodel-class-realizing-iexperimentdefinition)
          - [5. `OhmsLawExperimentModel` (Class realizing `IExperimentDefinition`)](#5-ohmslawexperimentmodel-class-realizing-iexperimentdefinition)
          - [6. `NodalCircuitSolver` (Class)](#6-nodalcircuitsolver-class)
      - [4.4.2 Component: Experiment Coordination \& State Engine {#442-component-experiment-coordination--state-engine}](#442-component-experiment-coordination--state-engine-442-component-experiment-coordination--state-engine)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities-1)
          - [8-Question Architectural Alignment Summary](#8-question-architectural-alignment-summary-1)
        - [Detailed Class Specifications](#detailed-class-specifications-1)
          - [1. `ExperimentSessionStore` (Zustand Store)](#1-experimentsessionstore-zustand-store)
          - [2. `GuidedStepStateMachine` (Class)](#2-guidedstepstatemachine-class)
          - [3. `WorksheetStore` (Zustand Store)](#3-worksheetstore-zustand-store)
          - [4. `CommandDispatcher` (Class)](#4-commanddispatcher-class)
          - [5. `GuidedStepDefinition` (Data Model)](#5-guidedstepdefinition-data-model)
          - [6. `TrialSnapshot` (Value Object)](#6-trialsnapshot-value-object)
      - [4.4.3 Component: 3D Presentation \& Visual Interaction {#443-component-3d-presentation--visual-interaction}](#443-component-3d-presentation--visual-interaction-443-component-3d-presentation--visual-interaction)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities-2)
          - [8-Question Architectural Alignment Summary](#8-question-architectural-alignment-summary-2)
        - [Detailed Class Specifications](#detailed-class-specifications-2)
          - [1. `LabViewportCanvas` (Component)](#1-labviewportcanvas-component)
          - [2. `PendulumStandMesh` (Class extending `AbstractApparatusMesh`)](#2-pendulumstandmesh-class-extending-abstractapparatusmesh)
          - [3. `PortWireConnector` (Class)](#3-portwireconnector-class)
          - [4. `DragManipulator` (Class)](#4-dragmanipulator-class)
          - [5. `DigitalInstrument3D` (Class extending `AbstractApparatusMesh`)](#5-digitalinstrument3d-class-extending-abstractapparatusmesh)
      - [4.4.4 Component: Curriculum Content \& Catalog Engine {#444-component-curriculum-content--catalog-engine}](#444-component-curriculum-content--catalog-engine-444-component-curriculum-content--catalog-engine)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities-3)
          - [8-Question Architectural Alignment Summary](#8-question-architectural-alignment-summary-3)
        - [Detailed Class Specifications](#detailed-class-specifications-3)
          - [1. `CatalogEngine` (Singleton Service)](#1-catalogengine-singleton-service)
      - [4.4.5 Component: Contextual AI Adapter \& Proxy {#445-component-contextual-ai-adapter--proxy}](#445-component-contextual-ai-adapter--proxy-445-component-contextual-ai-adapter--proxy)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities-4)
          - [8-Question Architectural Alignment Summary](#8-question-architectural-alignment-summary-4)
        - [Detailed Class Specifications](#detailed-class-specifications-4)
          - [1. `AIAssistantClient` (Service)](#1-aiassistantclient-service)
          - [2. `ConfirmationModalController` (Controller)](#2-confirmationmodalcontroller-controller)
          - [3. `ServerSideAIProxy` (Node.js Service)](#3-serversideaiproxy-nodejs-service)
          - [4. `SuggestedAction` (Value Object)](#4-suggestedaction-value-object)
      - [4.4.6 Component: User Accounts, History, Content Error Reporting \& Export Services {#446-component-user-accounts-history-error-reporting--export-services}](#446-component-user-accounts-history-content-error-reporting--export-services-446-component-user-accounts-history-error-reporting--export-services)
        - [Architectural Role \& Responsibilities](#architectural-role--responsibilities-5)
        - [Key Class Specifications](#key-class-specifications)
    - [4.5 Component: Data Persistence — Database Design (ER Model, File System \& JSON Store) {#45-data-architecture--database-design-file-system--json-persistence}](#45-data-architecture--database-design-file-system--json-persistence-45-data-architecture--database-design-file-system--json-persistence)
      - [4.5.1 Storage Rationale: Why a Lightweight File/JSON Architecture?](#451-storage-rationale-why-a-lightweight-filejson-architecture)
      - [4.5.2 Data Categories and File-System Hierarchy](#452-data-categories-and-file-system-hierarchy)
      - [4.5.3 Entity-Relationship \& Data Object Diagram](#453-entity-relationship--data-object-diagram)
        - [Data Entity Dictionary and Relationship Specification](#data-entity-dictionary-and-relationship-specification)
      - [4.5.4 Concrete JSON Schemas and Data Formats](#454-concrete-json-schemas-and-data-formats)
        - [1. Curriculum Experiment Definition Schema (`grade-11-simple-pendulum.v1.json`)](#1-curriculum-experiment-definition-schema-grade-11-simple-pendulumv1json)
        - [2. Proposed Future Format: Workspace Archive (`.physix`)](#2-proposed-future-format-workspace-archive-physix)
        - [3. Server User Accounts Store (`data/users.json`)](#3-server-user-accounts-store-datausersjson)
        - [4. Content Error Report Store (`data/error_reports.json`)](#4-content-error-report-store-dataerror_reportsjson)
        - [5. Ephemeral Password Reset Token Store (`data/password_tokens.json`)](#5-ephemeral-password-reset-token-store-datapassword_tokensjson)
  - [5. **Deployment View** {#deployment}](#5-deployment-view-deployment)
  - [6. **Implementation View** {#implementation-view}](#6-implementation-view-implementation-view)

---

# **Software Architecture Document**

## 1. **Introduction** {#introduction}

### 1.1 Purpose

This **Software Architecture Document (SAD)** provides a comprehensive architectural description of **PhysiX**, an interactive browser-based 3D virtual physics laboratory designed for secondary education in Vietnam. It captures the critical architectural decisions, structural decompositions, interfaces, data storage models, and behavioral flows necessary for developers, system architects, instructors, and evaluators to understand how the system is organized, how its components interact, and how it satisfies its functional and non-functional requirements.

### 1.2 Scope

PhysiX is tailored specifically to the Vietnamese **General Education Programme 2018 (GDPT 2018)** for Grade 11 Physics (*Kết nối tri thức với cuộc sống*). The software provides an authentic, mathematically sound laboratory environment accessible directly through modern desktop/laptop web browsers without requiring complex software installation.

Key operational characteristics of PhysiX include:
- **Guided Experiments (Primary Lab Mode):** A step-by-step interactive workflow where students interact with virtual apparatus on a lab bench, follow pedagogical instructions, adjust physical parameters, take live instrument measurements, record trial runs, plot graphs, and verify theoretical formulas.
- **Open Laboratory (Secondary Lab Mode):** A bounded exploratory environment unlocked following successful guided trials, enabling students to configure supported apparatus freely within physical constraints.
- **Approved Demonstration Experiments:** The committed executable demonstrations are **Simple Pendulum** (*Con lắc đơn*) and **Ohm’s Law** (*Định luật Ohm*).
- **Mandatory Level 2 Contextual AI Assistant:** An integrated intelligent pedagogical assistant that observes the selected experiment and active guided step, provides explanations, suggests corrective actions, and requires explicit user confirmation before applying adjustments. The laboratory maintains 100% deterministic functionality when the AI service is disconnected.
- **Architectural Footprint:** The application is engineered as a zero-installation, privacy-first single-page application. Release 1 keeps all laboratory data in the browser; the custom `physix-server/` backend now implements the advisory AI proxy and atomic JSON error-report storage. Accounts, password reset tokens and cloud history remain Release 2 design (Decision K4). No RDBMS or BaaS is used.

### 1.3 Architectural Approach (C4 Model & UML Standards)

To bridge the gap between high-level stakeholder vision and low-level code implementation, this architecture is modeled using the **C4 Model** (devised by Simon Brown) alongside standard **UML diagrams** as taught in FIT HCMUS CS300 (*LN06 - Software Architecture* and *LN07 - UML and C4 Introduction*). Similar to Google Maps, the C4 model provides a hierarchical zooming mechanism that allows any reader—even someone who has never seen the codebase before—to understand the system across four coherent levels of abstraction:
1. **Level 1 - System Context:** The high-level view showing how PhysiX sits within the user's world and connects to human actors and external cloud services.
2. **Level 2 - Container:** The high-level technical building blocks (web single-page application, static asset CDN, server-side AI proxy, and client storage).
3. **Level 3 - Component:** The internal architectural modules within each container and how they communicate.
4. **Level 4 - Code / Class:** Detailed UML Class Diagrams depicting the exact class structures, attributes, methods, types, and design patterns.

All diagrams throughout this document adhere strictly to the notation good practices specified in LN07:
- **Explicit Titles:** Stating diagram type and scope.
- **Structured Node Labels:** `[Name] \n [Type: Technology] \n [Short Description]`.
- **One-Directional Protocol-Annotated Arrows:** Indicating the exact communication mechanism and direction of data flow (e.g., `[In-Memory / Direct Call]`, `[Zustand Selector]`, `[WebGL 2.0 / GPU]`, `[HTTPS / TLS 1.3 JSON]`).
- **Diagram Legends:** Explicit visual keys explaining shape, color, and line semantics.
- **Explicit Status Tags:** Every component, container, and class is marked with its implementation status: `[Implemented]`, `[Prototype]`, `[Designed for Build 1]`, or `[Future / Deferred]` (see §1.4.1).

### 1.4 Definitions, Abbreviations and Status Conventions

| Term | Meaning |
| :--- | :--- |
| **C4 Model** | Context, Containers, Components, and Code hierarchical architectural modeling (Simon Brown). |
| **GDPT 2018** | Vietnam General Education Programme 2018 (*Chương trình Giáo dục phổ thông 2018*). |
| **Guided Lab** | Primary procedural mode featuring step-by-step instructions and action validation. |
| **Open Lab** | Secondary exploratory mode with freeform apparatus placement and wiring within bounded physical rules. |
| **Simulation State** | Authoritative mathematical state calculated deterministically by pure TypeScript physical solvers. |
| **Trial Snapshot** | Immutable frozen record of physical parameters and measurements saved during a valid experiment trial. |
| **Level 2 AI** | Contextual AI assistant aware of active experiment ID and guided step index; advisory only, cannot bypass physics validation. |
| **R3F / Drei** | React Three Fiber (React reconciler for Three.js) and Drei (helper library). |
| **Fixed Timestep ($dt$)** | Numerical physics integration step fixed at $1\text{ ms}$ ($1000\text{ Hz}$) independent of display refresh rate. |
| **SI Units** | International System of Units (meters, kilograms, seconds, amperes, volts, ohms, radians). |
| **`[Implemented]`** | Code exists on the `main` branch and is covered by automated tests in `physix-platform/tests` (re-verified on 23/Nov/2026: 59 Vitest tests plus 6 `node:test` backend tests passing). Design names may differ from code identifiers; see §1.4.1. |
| **`[Prototype]`** | Code exists on the `main` branch and runs in the browser, but has no automated test yet. |
| **`[Designed for Build 1]`** | Architecturally specified and scheduled for integration during Build 1 / Sprint 3. |
| **`[Future / Deferred]`** | Formally planned for future releases (Sprint 4+ / PA4). |

#### 1.4.1 Implementation Status Baseline (verified 22/Nov/2026)

This table is the reference for every status tag in this document. Sections 4.3 and 4.4 describe the target structure; where code already exists, it may use a different identifier from the design name.

| Design element in this SAD | Code on `main` | Evidence | Status |
| :--- | :--- | :--- | :--- |
| `PendulumExperimentModel` (domain model, run lifecycle, stopwatch) | `PendulumSimulation` in `src/experiments/simple-pendulum/PendulumExperiment.ts` (`setParameters`, `arm`, `setDragAngle`, `release`, `advance`, `startTimer`, `stopTimer`, `resetTrial`) | `tests/scientific/pendulumOde.test.ts`, group "run lifecycle (UC03.1.2)" | `[Implemented]` |
| `RungeKutta4Solver` | `rk4Step` in `src/simulation-core/solvers/ode/rk4Solver.ts`; `stepPendulum` in `src/experiments/simple-pendulum/pendulumSolver.ts` | groups "simulated period" and "integrator quality" | `[Implemented]` |
| `FixedTimestepRunner`, `StateInterpolator` | `FixedTimestepAccumulator` in `src/simulation-core/loop/FixedTimestepAccumulator.ts`; `lerp` in `src/simulation-core/loop/StateInterpolator.ts` | group "frame loop"; frame-rate independence test | `[Implemented]` |
| `ParameterBoundsValidator` | `checkBound`, `validateAgainstBounds` in `src/simulation-core/validation/parameterBounds.ts` | group "input validation" | `[Implemented]` |
| Guided measurement assessment (part of the `WorksheetStore` design) | `evaluateTrial`, `evaluatePair`, `assessGuidedMeasurements` in `src/experiments/simple-pendulum/pendulumAnalysis.ts`; `GUIDED_TRIAL_PLAN` in `pendulumModel.ts` | group "Guided measurement assessment (UC03.1.4)" | `[Implemented]` |
| 3D viewport, orbit camera, pendulum apparatus mesh, bob drag, parameter sliders, pause | `src/features/pendulum-workspace/PendulumWorkspace.tsx` (React Three Fiber `Canvas`, Drei `OrbitControls`) | manual run only; no automated test | `[Prototype]` |
| `NodalCircuitSolver` (Ohm's Law circuit analysis, fault detection) | `solveOhmsLawCircuit`, `CONDUCTOR_SPECS` in `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | `tests/scientific/ohmsLawSolver.test.ts` (conductors X = $20\,\Omega$ and Y = $100\,\Omega$, switch states, fault detection) | `[Implemented]` |
| `OhmsLawExperimentModel` (wiring, switch, realistic/ideal meters, trial snapshots) | `OhmsLawSimulation` in `src/experiments/ohms-law/OhmsLawExperiment.ts`; guided steps in `ohmsLawGuidedSteps.ts` | `tests/integration/guidedModeFlow.test.tsx`, group "3. Ohms Law End-to-End Guided Workflow Integration" | `[Implemented]` |
| Ohm's Law workspace, 3D bench, live meters, graph and trial table | `src/features/ohms-law-workspace/OhmsLawWorkspace.tsx`; `src/rendering/scenes/OhmsLawLabScene.tsx` | manual run only; no automated UI test | `[Prototype]` |
| Custom backend (`ServerSideAIProxy` + JSON file store) | `physix-server/src/` (`index.js`, `ai.js`, `jsonStore.js`, `rateLimit.js`, `pii.js`, `validation.js`); browser adapter `src/services/aiAssistantService.ts` | `physix-server/tests/api.test.js` (health, advisory fallback, validation, PII, atomic feedback persistence) | `[Implemented]` |
| Client-side PDF report writer | `src/services/pdfReportService.ts` | manual browser download exercised by the Playwright walkthrough | `[Prototype]` |
| All other components and classes in Sections 4.3-4.4 (session store, command dispatcher, guided-step machine, AI confirmation modal, accounts, cloud history) | not on `main` (empty scaffold files or absent) | - | `[Designed for Build 1]` or `[Future / Deferred]` |

Both final-demo solvers are covered by automated tests: `tests/scientific/pendulumOde.test.ts`, `tests/scientific/pendulumGuidedFlow.test.ts`, `tests/scientific/ohmsLawSolver.test.ts`, `tests/integration/guidedModeFlow.test.tsx` and `tests/integration/openLabAssembly.test.tsx` (59 tests passing on 22/Nov/2026).

### 1.5 References and Traceability

- Faculty of Information Technology - HCMUS, *LN06: Software Architecture*, CS300 Software Engineering, 2026.
- Faculty of Information Technology - HCMUS, *LN07: UML and C4 Introduction*, CS300 Software Engineering, 2026.
- [PhysiX Vision Document, Version 2.4](../../PA3/02_Vision/PhysiX_Vision.md)
- [PhysiX Use-Case Specification, Version 2.5.1](../../PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md)
- [PhysiX Software Development Plan, Version 2.2](../../PA3/01_Project_Plan/PhysiX_Project_Plan.md)
- Simon Brown, *Software Architecture for Developers* & C4 Model Guide ([C4Model.com](https://c4model.com/)).

---

## 2. **Architectural Goals, Styles, and Decisions** {#architectural-goals-and-constraints}

### 2.1 Architectural Goals

1. **Deterministic & Pure Scientific Computation:** Physical laws, differential equations, and electrical circuit network solutions are computed inside pure TypeScript modules (`src/simulation-core/`). These modules are completely decoupled from React, Three.js, DOM APIs, and network protocols, guaranteeing 100% reproducible scientific results across all execution platforms.
2. **Single Authoritative Source of Truth:** The 3D graphics presentation, virtual instrument readouts, data tables, and graphs act strictly as passive visual consumers of the authoritative simulation state. No rendering layer or UI component is permitted to advance independent physics calculations.
3. **Decoupled Simulation & Presentation Frequencies:** Physics integration executes on a strict fixed-frequency clock ($1\text{ ms}$, $1000\text{ Hz}$) using an accumulator pattern, while rendering executes at the browser's native refresh rate ($60\text{ Hz} - 144\text{ Hz}$) with state interpolation ($\alpha$), preventing physics numerical instabilities during frame rate drops.
4. **Resilient & Recoverable Interaction:** Every user interaction (slider movement, apparatus drag, cable connection) is modeled as a typed command that must pass through an authoritative validation pipeline. Invalid actions (e.g., negative length, short circuits) are rejected with constructive feedback, preserving the last known valid state.
5. **Data Preservation Invariant:** Resetting a current trial run (`Reset Current Trial`) restores the initial apparatus setup but strictly preserves all previously confirmed and recorded trial snapshots.
6. **Graceful Degradation & Network Independence:** If network connectivity drops or the external AI service encounters outages, the laboratory remains fully functional using built-in deterministic step guides and local validation.
7. **Lightweight Data Architecture without an RDBMS:** Avoids the operational overhead and maintenance cost of a relational database. In Release 1, trial records and session state stay in the browser; in Release 2, a minimal server-side JSON file store holds accounts, experiment history and content error reports (Decision K4). Curriculum content is shipped as versioned JSON files.

### 2.2 Architectural Style Classification (LN06 Alignment) {#22-architectural-style-classification}

In accordance with FIT HCMUS software architecture foundations (*LN06 - Software Architecture*, slides 28–56), an architectural style defines a family of systems in terms of a pattern of structural organization—specifically a vocabulary of computational components, communication connectors, and topological constraints. PhysiX follows **one primary style: a Layered (n-tier) architecture**, deployed as a client–server system. The browser application is organized in four strict layers (Presentation, Application Coordination, Domain/Physics Core, and Data/Content), and each layer depends only on the layer below it. A thin server tier hosts the AI proxy and, in Release 2, the account and history JSON store. Inside individual layers, well-known patterns are used as local tactics rather than as additional architecture styles: an in-memory repository with publish–subscribe notifications in the Coordination layer, a pipes-and-filters validation chain at the entry of the Domain layer, and a non-agentic request–response connector to the AI proxy. The diagram below shows the layers and where each pattern is used:

```mermaid
flowchart TD
    subgraph PresentationTier["1. Presentation Tier (React 19 & Three.js / R3F)"]
        UIElements["2D Dashboard, Sliders, Tables, Graphs, AI Drawer<br/>[Component: React / Tailwind CSS]"]
        WebGLScene["3D Interactive Workbench, Meshes, Cameras, Lighting<br/>[Component: R3F / Three.js / WebGL 2.0]"]
    end

    subgraph CoordinationTier["2. Coordination & Repository Tier (Zustand Stores)"]
        StateRepo["fa:fa-database Central In-Memory State Repository<br/>(useSimulationStore, useWorksheetStore, useLabModeStore)<br/>[Style: In-Memory Repository & Selective Broadcasting]"]
    end

    subgraph ValidationTier["3. Parameter Validation Pipeline (Pipes-and-Filters)"]
        SanitizerFilter["Input Sanitizer"] --> BoundsFilter["Parameter Bounds Filter"]
        BoundsFilter --> ConstraintFilter["Physical Constraint Filter"]
        ConstraintFilter --> StepGatingFilter["Step Gating Filter"]
    end

    subgraph DomainCoreTier["4. Authoritative Physics Core (Pure TypeScript)"]
        FixedRunner["Fixed-Timestep Accumulator (1 ms dt)"]
        RK4Solver["Runge-Kutta 4th-Order ODE Solver"]
        NodalSolver["Linear Nodal Circuit Solver"]
    end

    subgraph ExternalAITier["5. Contextual AI Boundary (Non-Agentic Assistant)"]
        AIProxy["Stateless AI Proxy & Human Confirmation Guard<br/>[Style: Client-Server / Non-Agentic Prompt-Response]"]
    end

    UIElements -->|Dispatches Command| ValidationTier
    WebGLScene -->|Dispatches Gesture Action| ValidationTier
    ValidationTier -->|Pipes Validated Parameters| CoordinationTier
    CoordinationTier -->|Invokes Solver| DomainCoreTier
    DomainCoreTier -->|Updates Authoritative State| StateRepo
    StateRepo -.->|Selective Subscription Broadcast| UIElements
    StateRepo -.->|Render Alpha Interpolation| WebGLScene
    UIElements <-->|Sanitized Query & Advise Only| AIProxy

    classDef pres fill:#e1f5fe,stroke:#0288d1,stroke-width:1.5px;
    classDef repo fill:#f3e5f5,stroke:#7b1fa2,stroke-width:1.5px;
    classDef pipe fill:#fff3e0,stroke:#e65100,stroke-width:1.5px;
    classDef core fill:#e8f5e9,stroke:#2e7d32,stroke-width:1.5px;
    classDef ai fill:#ede7f6,stroke:#512da8,stroke-width:1.5px;

    class UIElements,WebGLScene pres;
    class StateRepo repo;
    class SanitizerFilter,BoundsFilter,ConstraintFilter,StepGatingFilter pipe;
    class FixedRunner,RK4Solver,NodalSolver core;
    class AIProxy ai;
```

1. **Primary style — Layered (n-tier) Architecture (LN06 slides 30–33):**
   - The system is organized into four hierarchical layers with strict downward-only dependencies:
     $$\text{Presentation Layer} \longrightarrow \text{Coordination Layer} \longrightarrow \text{Domain Solver Layer} \longrightarrow \text{Data / Content Layer}$$
   - **Constraint:** Low-level calculation modules in `src/simulation-core/` never import or reference higher-level UI, React, Three.js, or Zustand components. This ensures complete unit-testability of the physics engine in isolated headless environments (`vitest`).
2. **Pattern inside the Coordination layer — In-Memory Repository (LN06 slides 34–37):**
   - The simulation state vector $\mathbf{y}(t) = [\theta(t), \omega(t)]$ and active session data reside in a central in-memory repository (`useSimulationStore`).
   - The 3D scene meshes, digital chronometer readouts, data tables, and graph canvases operate as passive data accessors/observers of this repository. They do not compute independent physics trajectories, preventing visual desynchronization.
3. **Pattern inside the Coordination layer — Publish–Subscribe (Selective Broadcasting) Connectors (LN06 slides 46–48):**
   - Zustand selector hooks (`useSimulationStore(s => s.parameter)`) serve as reactive event connectors.
   - When the numerical solver writes a new state, only components subscribed to changed slices are notified, preventing unnecessary React re-renders during 1 ms (1000 Hz) physics stepping.
4. **Pattern at the entry of the Domain layer — Pipes and Filters (LN06 slides 41–44):**
   - Every physical parameter alteration undergoes a sequential data transformation pipeline:
     $$\text{Raw Input} \longrightarrow \text{[Sanitize Filter]} \longrightarrow \text{[Bounds Filter]} \longrightarrow \text{[Constraint Filter]} \longrightarrow \text{[Step Gating Filter]} \longrightarrow \text{Committed Value}$$
   - If any filter rejects the data, execution terminates immediately, generating a typed diagnostic issue without mutating state.
5. **Connector to the server tier — Non-Agentic AI Request–Response (LN06 slides 49–56):**
   - PhysiX explicitly adopts a **Non-Agentic Contextual Assistant Architecture**.
   - Unlike an autonomous multi-agent system that executes tool loops or directly mutates application state, the PhysiX AI assistant operates strictly via a prompt-response advisory model.
   - Any physical parameter adjustment proposed by the AI is wrapped in a `SuggestedAction` that requires mandatory human student confirmation before being fed into the standard validation pipeline. The AI cannot bypass validation or override deterministic physics calculations.

### 2.3 Formal Architectural Design Decisions (K1–K6) {#23-formal-architectural-design-decisions}

In alignment with the IEEE/RUP architectural design decision template taught in LN06 (slides 19–21), the 6 foundational decisions governing PhysiX (internal baseline decisions K1–K6) are formalized below:

#### Decision K1: Pure TypeScript In-Browser Authoritative Physics Solvers
- **Issue:** Where and how should physical laws and differential equations be solved to guarantee scientific precision, low latency, and zero installation?
- **Decision:** Implement all authoritative numerical ODE integrators (RK4, Euler-Cromer) and the DC circuit solver as pure TypeScript algorithms executing locally in the client browser.
- **Assumptions:** Target client machines run modern desktop browsers with hardware-accelerated JavaScript JIT engines (V8, SpiderMonkey, JavaScriptCore) capable of running $120\text{ Hz}$ physics stepping with $<1\text{ ms}$ compute overhead per step.
- **Rationale:** Eliminates network round-trip latency ($50\text{–}200\text{ ms}$) associated with server-side physics; eliminates compilation toolchain friction and binary payload overhead associated with WebAssembly (Wasm); allows 100% offline functionality in Vietnamese secondary school computer labs.
- **Alternatives Considered:**
  1. *Server-Side Simulation Engine (Python/C++ via WebSockets):* Rejected due to network jitter, server hosting costs, and catastrophic latency degradation on school networks.
  2. *WebAssembly (Rust/C++ compiled to Wasm):* Rejected as unnecessary over-engineering for 1D/2D educational physics (pendulum and DC circuits), which adds build complexity without measurable performance gains over modern JS engines.
- **Implications / Trade-offs:** Heavy rigid-body 3D mesh collisions must remain bounded. Rapier physics is kept optional and isolated strictly to visual effects, never serving as the scientific authority.

#### Decision K2: In-Memory Repository & Fixed-Timestep Accumulator Loop
- **Issue:** How to prevent visual stuttering, simulation glitching, or numerical divergence across client displays with varying refresh rates ($60\text{ Hz}$, $120\text{ Hz}$, $144\text{ Hz}$)?
- **Decision:** Decouple physics calculation from visual rendering using a Fixed-Timestep Accumulator loop ($dt = 1\text{ ms}$, $1000\text{ Hz}$) and linear state interpolation ($\alpha$) on the render thread.
- **Assumptions:** Browser supports `requestAnimationFrame` and high-resolution timing (`performance.now()`).
- **Rationale:** Variable timestep integration ($\Delta t = \text{frameTime}$) causes non-deterministic simulation paths and energy drift in non-linear ODEs. A fixed $dt$ guarantees that physics calculations are 100% reproducible regardless of screen frame rate.
- **Alternatives Considered:**
  1. *Frame-Coupled Variable Timestep:* Rejected because frame drops cause numerical explosions (pendulum bobs fly off into infinity).
  2. *Web Worker Multi-Threading:* Deferred for Build 1 because postMessage serialization overhead ($0.5\text{–}2\text{ ms}$) exceeds the compute time of simple educational ODEs.
- **Implications / Trade-offs:** Leftover accumulator time requires state interpolation ($\alpha$) between `previousState` and `currentState` to avoid visual stuttering on high-refresh displays.

#### Decision K3: Layered (n-tier) Primary Style with Local Patterns
- **Issue:** How to structure the frontend codebase to support complex 3D interactions, reactive UI controls, data tables, and AI guidance without architectural decay?
- **Decision:** Adopt a Layered (n-tier) architecture as the single primary style: Presentation → Application Coordination → Domain/Physics Core → Data/Content in the browser, plus a thin server tier for the AI proxy (and the Release 2 JSON store). Within layers, use an in-memory repository with publish–subscribe notifications (Zustand) for simulation state and a pipes-and-filters chain for parameter validation.
- **Assumptions:** Development team has strong familiarity with React 19 component models and TypeScript typing.
- **Rationale:** Maximizes separation of concerns; keeps the physics core 100% testable without a headless DOM or WebGL context.
- **Alternatives Considered:**
  1. *Pure Model-View-Controller (MVC):* Insufficient for high-frequency 3D WebGL rendering loops.
  2. *Monolithic React State (Context API):* Triggers massive re-render cascades across the entire component tree during 1 ms (1000 Hz) physics stepping.
  3. *Microservices:* Rejected; one small team, one client application and a stateless AI proxy do not justify independently deployed services.
- **Implications / Trade-offs:** Developers must adhere strictly to import boundaries; UI components must use Zustand selectors rather than subscribing to the full simulation store.

#### Decision K4: Two-Tier Lightweight Data Architecture (Local Browser Storage & Server JSON Store)
- **Issue:** How to persist student trial measurements, experiment progress, user accounts, and content defect reports securely, cheaply, and robustly without introducing bloated cloud database overhead?
- **Decision:** Adopt a lightweight two-tier storage model:
  1. *Client-Side Session State (Release 1 / MVP):* No server-side storage for laboratory workflows. Guest users can run all experiments; confirmed trial snapshots and the per-experiment Open Lab unlock are held in client-side state for the current browser session. Whether records also survive a page reload (Web Storage) is `[NEEDS-VERIFICATION]` (data design owner: Section 4.5).
  2. *Server-Side Lightweight JSON File Store (Release 2 / Platform Services):* For registered user accounts, 30-minute password reset tokens, cloud experiment history synchronization, and content error reporting (`R-2026-xxxx`), PhysiX utilizes a minimal serverless backend persisting to flat, structured JSON files (as recommended by the course instructor/TA: small application footprint, no need for heavy enterprise RDBMS like PostgreSQL/MySQL).
- **Assumptions:** once loaded, Guided and Open Lab workflows need no network access except for the AI assistant (offline behaviour to be verified during PA4 testing); Release 2 features require network access for account authentication, history sync, and email notifications.
- **Rationale:** A full experiment session generates only $15\text{–}50\text{ KB}$ of data; commercial cloud RDBMS introduces hosting costs, security liabilities, connection pool starvation, and compliance complexities under Vietnamese Decree 13/2023/ND-CP on Personal Data Protection. Local storage provides instantaneous read/writes and 100% offline reliability for schools, while atomic server JSON file persistence satisfies registered account and error reporting needs with zero operational overhead.
- **Alternatives Considered:**
  1. *Commercial Cloud RDBMS (PostgreSQL / MySQL / Supabase):* Rejected due to high infrastructure cost, connection overhead in low-bandwidth school networks, and administrative maintenance complexity.
  2. *SQLite in Browser (Wasm-SQLite):* Rejected as unnecessary overhead for storing simple key-value trial snapshot arrays.
- **Implications / Trade-offs:** Server JSON file storage utilizes atomic file write locks (`fs.writeFile` to temp file followed by atomic `fs.rename`) on the Node.js backend; guest data is not transferred between machines in Release 1. PDF report export (UC08) is planned for Release 2; CSV, PNG and `.physix` exports are proposed future scope.

#### Decision K5: Non-Agentic Contextual AI with Human Confirmation Guard
- **Issue:** How to incorporate mandatory Level 2 AI assistance without risking hallucinated physics values or accidental corruption of experimental workflows?
- **Decision:** Deploy a stateless server-side proxy holding private API keys that connects to Google Gemini / OpenAI. The AI acts strictly as an advisory non-agentic assistant. Any recommended parameter change is returned as a `SuggestedAction` that requires explicit student approval via a modal dialog.
- **Assumptions:** Teachers and students have internet access for AI features, but the lab must remain 100% operable with static fallback hints when offline.
- **Rationale:** Enforces pedagogical integrity; ensures students remain active decision-makers rather than passive observers of an autonomous AI agent; prevents unauthorized API key exposure in client bundles.
- **Alternatives Considered:**
  1. *Client-Direct API Calls:* Rejected because exposing secret API keys in browser bundles violates basic security practices.
  2. *Autonomous Agentic AI (Auto-Tool Calling):* Rejected because letting AI mutate the simulation directly causes confusion and breaks educational learning objectives.
- **Implications / Trade-offs:** Requires a minimal serverless proxy deployment (Node.js on Vercel/Cloudflare Workers).

#### Decision K6: Unified Modular Experiment Pipeline for "15+5" Reconciliation
- **Issue:** How to reconcile the 17 textbook experiments of GDPT 2018 with the 5 core platform features without building 17 disparate software architectures?
- **Decision:** Establish a unified modular experiment framework where every physical experiment implements a standardized contract (`IExperimentDefinition`) with 4 lifecycle facets (Introduction, Guided Execution, Open Lab, Results Analysis), while the platform provides 5 common infrastructure services (Session, Catalog, AI Adapter, Worksheet History, File Export).
- **Assumptions:** All secondary school physics experiments can be modeled through parameter setup, execution stepping, sensor readout, and tabular analysis.
- **Rationale:** Enables rapid scaling across the entire Grade 11 curriculum; allows new experiments to be added as isolated content plugins without altering core platform logic.
- **Alternatives Considered:**
  1. *Independent Sub-Applications per Experiment:* Rejected due to massive code duplication and maintenance nightmares.
- **Implications / Trade-offs:** Solvers must adhere strictly to the `IExperimentDefinition` interface methods (`validateParameters`, `getInitialState`, `step`, `measure`).

### 2.4 Non-Functional Requirements (NFR) Trade-Off Matrix {#24-non-functional-requirements-trade-off-matrix}

In system architecture design, satisfying one quality attribute often requires accepting trade-offs in competing attributes (LN06 slides 15–18). The table below documents the deliberate architectural trade-offs resolved in PhysiX:

| Quality Attribute A | Quality Attribute B | Architectural Conflict & Resolution | Chosen Design Strategy |
| :--- | :--- | :--- | :--- |
| **Physics Accuracy ($\le 1\%$ error)** | **CPU Budget / Frame Rate ($60\text{ FPS}$)** | High-order numerical solvers (RK4) require multiple derivative evaluations per step, competing with WebGL rendering for the single JavaScript thread. | Fixed $dt = 1\text{ ms}$ with accumulator clamping (max $250$ sub-steps per frame) prevents CPU starvation while maintaining $<0.1\%$ error for small-angle oscillations. |
| **Portability (Zero-Install)** | **Raw Numerical Performance** | Running in standard web browsers limits execution to JavaScript/WebGL, foregoing native C++ SIMD optimizations. | Pure TypeScript algorithms are heavily optimized with flat TypedArrays and zero memory allocations inside the hot integration loop. |
| **Real-Time Responsiveness ($<100\text{ ms}$)** | **Scientific Determinism** | Display refresh rates vary ($60\text{–}144\text{ Hz}$). Stepping physics per frame creates non-deterministic results across devices. | Physics steps at a fixed 1 ms (1000 Hz); leftover time is smoothed via state interpolation ($\alpha$) on the GPU render thread. |
| **Student Privacy & Offline Capability** | **Cloud Synchronization** | Cloud databases enable seamless cross-device syncing but expose student data to privacy regulations and network failure in schools. | Release 1 keeps laboratory data in the browser session with no server storage; Release 2 stores only account-related data in a minimal server JSON store (Decision K4). |
| **AI Pedagogical Interactivity** | **Scientific & Educational Integrity** | Generative AI models can hallucinate physical constants or take over student problem-solving steps. | Non-agentic architecture with strict server sanitization and mandatory human confirmation guard prevents unverified state mutation. |

### 2.5 Technical Constraints and Implementation Baselines {#25-technical-constraints-and-decisions}

- **Client Technology Stack:** Modern Single-Page Application (SPA) built with React 19, TypeScript 6, Vite, React Three Fiber (R3F), Three.js, and Zustand for state orchestration.
- **Rendering & Hardware:** Hardware-accelerated WebGL 2.0 targeting modern desktop/laptop browsers (Google Chrome 120+, Mozilla Firefox 120+, Microsoft Edge 120+, Apple Safari 17+). Mobile viewports are out of scope for the desktop lab MVP.
- **Server-Side AI Proxy:** A stateless custom Node.js service in `physix-server/` holds external AI provider API keys, scrubs PII, enforces 20 requests/minute per client, and returns advisory guidance only. The browser adapter is `src/services/aiAssistantService.ts`; when the backend is unreachable or unconfigured the deterministic built-in guidance is authoritative. No student data is stored by the AI proxy.
- **Physics Engine Isolation:** Rapier physics is optional and isolated strictly to complex rigid-body collisions or cable sag visuals. Authoritative numerical measurements for educational experiments (e.g., pendulum period $T$, circuit current $I$) are calculated directly by dedicated analytical and Runge-Kutta 4th-order ODE solvers.
- **Verification and Quality Target Metrics:**
  - *Physics Accuracy:* $\le 1.0\%$ error against theoretical equations across defined small-angle domains ($1^\circ - 10^\circ$).
  - *Rendering Performance:* Stable $60\text{ FPS}$ on baseline school hardware (Intel Core i3 8th Gen, 8GB RAM, integrated GPU).
  - *Input Responsiveness:* Interaction latency $\le 100\text{ ms}$ from gesture to visual response.
  - *AI Reliability:* Server-side timeout ($15\text{ s}$, matching UC05), client fallback to the built-in step instructions, confirmation before any suggested change.
  - *Privacy Compliance:* no server-side storage in Release 1 and a minimal server JSON store for accounts in Release 2 (K4); zero PII sent to AI provider; full compliance with Vietnamese Decree 13/2023/ND-CP on Personal Data Protection.

---

## 3. **Use-Case Model and Curriculum Framework** {#use-case-model-and-curriculum-framework}

### 3.1 Use-Case Model Overview & Actor Hierarchy {#31-use-case-model-overview}

In accordance with RUP architecture standards and FIT HCMUS CS300 coursework guidelines, the **Use-Case Model** establishes the behavioral boundaries of PhysiX by mapping user capabilities directly to the system features defined in the Vision document and specified in `PhysiX_UseCase_Specs.md` v2.5.1.

#### 3.1.1 Actor Hierarchy and Differentiated Capabilities

The system defines two human user roles (specializing an abstract `User`) and two external supporting software actors:

- **`User` (Abstract Actor / Generalization):** Represents any human user interacting with the unified laboratory workbench. Both Students and Teachers share the identical primary experiment workspace.
  - **`Student` (Specialization / Learner):** Primary user who performs step-by-step guided physics experiments, records manual instrument measurements into structured data tables, observes dynamic graph plotting, answers hypothesis and conclusion checks, explores virtual apparatus in Open Lab once earned, and queries the AI assistant for contextual hints.
  - **`Physics Teacher` (Specialization / Educator):** Inherits all Student capabilities and uses exactly the same interface. There is no separate teacher portal and no teacher-only mode (Vision §3.2). A typical use is a classroom demonstration on a computer connected to a projector, following the same Guided steps as students.
- **`External AI Service` (Supporting System Actor):** External large language model API (Google Gemini / OpenAI) providing contextual conceptual explanations and troubleshooting suggestions. It operates as an advisory service and is strictly prohibited from altering authoritative simulation physics.
- **`Email Notification Service` (Supporting System Actor):** External transactional email delivery system (SMTP / SendGrid API) responsible for dispatching single-use password reset tokens (valid for 30 minutes) and transmitting official resolution feedback for content error reports within 7 working days.

#### 3.1.2 Modular Use-Case Model Architecture

In direct response to pedagogical evaluation and in compliance with UML software architecture guidelines (*LN07: UML and C4 Introduction*), the monolithic use-case model has been systematically decomposed into **5 dedicated functional modules** preceded by a **System-Level Functional Modules Overview Diagram**. This modular structure eliminates visual clutter, prevents cognitive overload, establishes unambiguous package boundaries, and clearly demonstrates how primary human actors (`Student` and `Physics Teacher`, specializing `User`) and external system actors (`External AI Service` and `Email Notification Service`) collaborate with the software.

##### 3.1.2.1 Diagram 3.1: System-Level Functional Modules Overview

The high-level diagram captures the interactions between system actors and the 5 functional subsystems:
- **Module 1 (User Accounts & History):** Session synchronization, authentication, password recovery, and past trial exploration (`UC01.1`, `UC01.2`, `UC07`).
- **Module 2 (Experiment Library & Catalog):** Grade/topic catalog navigation, apparatus preview, and contextual Level 2 AI guidance (`UC02`, `UC03.x.1`, `UC05`).
- **Module 3 (Virtual Laboratory & Simulation):** Core 3D laboratory bench, parameter controls, instrument measurement, and data tables (`UC03.1`, `UC03.2`).
- **Module 4 (Results Export & Quality Feedback):** PDF lab report export and formal content defect reporting (`UC08`, `UC09`; Release 2).
- **Module 5 (Unified GDPT 2018 Experiment Framework):** Standardized 4-facet execution pipeline across 17 secondary school experiments.

```plantuml
@startuml PhysiX_System_Modules_Overview
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "Student" as Student
actor "Physics Teacher" as Teacher
actor "User" as User
Student -up-|> User
Teacher -up-|> User

actor "External AI Service" as AI <<System>>
actor "Email Notification Service" as Email <<System>>

rectangle "PhysiX Virtual Laboratory - System Boundary" {
  package "Module 1: User Accounts & History (Release 2)" as ModAccount {
    usecase "UC01 / UC07\nManage User Accounts\n& Experiment History" as UC_Mod1
  }
  package "Module 2: Experiment Library & Contextual AI" as ModCatalog {
    usecase "UC02 / UC03.x.1\nBrowse Catalog &\nView Introduction" as UC_Mod2
    usecase "UC05\nAsk the AI\nlab assistant" as UC_Mod2AI
  }
  package "Module 3: Virtual Laboratory & Simulation" as ModLab {
    usecase "UC03.1 / UC03.2\nPendulum & Ohm's Law\n(Guided, Open Lab, Results)" as UC_Mod3
  }
  package "Module 4: Export & Quality Feedback (Release 2)" as ModExport {
    usecase "UC08 / UC09\nExport PDF Report &\nReport Content Error" as UC_Mod4
  }
  package "Module 5: Unified GDPT 2018 Experiment Framework" as ModFramework {
    usecase "UC03.3 – UC03.17\nOther curriculum experiments\n(same four facets)" as UC_Mod5
  }
}

User -- UC_Mod1
User -- UC_Mod2
User -- UC_Mod2AI
User -- UC_Mod3
User -- UC_Mod4
User -- UC_Mod5

UC_Mod2AI -- AI
UC_Mod1 -- Email
UC_Mod4 -- Email
@enduml
```

##### 3.1.2.2 Diagram 3.2: Module 1 - User Accounts, Authentication & History Management

Module 1 handles user account lifecycle, authentication, password recovery, session state synchronization, and historical trial review (`UC01.1`, `UC01.2`, `UC07`).
- **Guest Mode Synchronization:** Unregistered students run experiments freely; creating an account (`UC01.1`) automatically includes syncing active in-memory trial data into the new profile.
- **Credential Recovery:** `UC01.2` is extended by password reset, which interfaces with `Email Notification Service` to transmit a 30-minute time-limited cryptographic token.
- **Historical Analysis:** `UC07` includes inspecting frozen parameter snapshots and graphs from past trials, with optional chapter filtering.

```plantuml
@startuml Module1_Accounts_History
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "User\n(Student / Teacher)" as User
actor "Email Notification Service" as Email <<System>>

rectangle "PhysiX - Module 1: User Accounts & History Management" {
  usecase "UC01.1\nSign up for an account" as UC01_1
  usecase "UC01.2\nSign in to account" as UC01_2
  usecase "UC07\nView experiment history" as UC07

  usecase "Sync active guest\ntrial data to account" as SyncData
  usecase "Request password reset token\n(30-minute validity via email)" as PwdReset
  usecase "Sign out of active session" as SignOut
  usecase "Inspect historical trial\nsnapshot & graphs" as ViewSnapshot
  usecase "Filter history by\ngrade or status" as FilterHistory

  UC01_1 ..> SyncData : <<include>>
  PwdReset ..> UC01_2 : <<extend>>
  SignOut ..> UC01_2 : <<extend>>

  UC07 ..> ViewSnapshot : <<include>>
  FilterHistory ..> UC07 : <<extend>>
}

User -- UC01_1
User -- UC01_2
User -- UC07

PwdReset -- Email
@enduml
```

##### 3.1.2.3 Diagram 3.3: Module 2 - Experiment Library & Contextual AI Guidance

Module 2 governs curriculum exploration (`UC02`), pre-lab preparation (`UC03.x.1`), and non-agentic AI assistance (`UC05`).
- **Catalog Filtering:** `UC02` is extended by Grade (10/11/12) and thematic topic filters, as well as keyword search for specific apparatus.
- **Pre-Lab Orientation:** `UC03.x.1` includes inspecting 3D apparatus models with technical tolerances and reviewing physical formulas.
- **Level 2 AI Human Confirmation Guard:** `UC05` communicates with `External AI Service` for procedural hints and physical anomaly explanations. Crucially, any parameter modification suggested by the AI must be confirmed by the student (`Confirm apparatus parameter adjustment` extends `UC05` only when the AI proposes a setting change), preventing the AI from bypassing deterministic physics validation.

```plantuml
@startuml Module2_Catalog_AI
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "User\n(Student / Teacher)" as User
actor "External AI Service" as AI <<System>>

rectangle "PhysiX - Module 2: Experiment Library & Contextual AI Guidance" {
  usecase "UC02\nBrowse and search experiments" as UC02
  usecase "Filter by grade\n(Grade 6–12)" as FilterTopic
  usecase "Search by apparatus keyword\nor experiment title" as SearchKeyword

  usecase "UC03.x.1\nView experiment introduction" as UC03_Intro
  usecase "Inspect virtual apparatus kit\n& 3D component specs" as InspectKit
  usecase "Review theoretical formulas\n& pedagogical objectives" as ReviewTheory

  usecase "UC05\nAsk the AI lab assistant" as UC05
  usecase "Request step-by-step\nprocedure hint" as RequestHint
  usecase "Explain physical anomaly\nor formula derivation" as ExplainTheory
  usecase "Confirm apparatus\nparameter adjustment" as ConfirmParam

  FilterTopic ..> UC02 : <<extend>>
  SearchKeyword ..> UC02 : <<extend>>

  UC03_Intro ..> InspectKit : <<include>>
  UC03_Intro ..> ReviewTheory : <<include>>

  RequestHint ..> UC05 : <<extend>>
  ExplainTheory ..> UC05 : <<extend>>
  ConfirmParam ..> UC05 : <<extend>>
  note right of ConfirmParam : Extension condition: the AI\nproposes a change to a setting
}

User -- UC02
User -- UC03_Intro
User -- UC05

UC05 -- AI
@enduml
```

##### 3.1.2.4 Diagram 3.4: Module 3 - Virtual Laboratory & Core Demonstration Workflows

Module 3 models the committed flagship experiments: **Simple Pendulum (`UC03.1`)** and **Ohm’s Law (`UC03.2`)**.
- **Simple Pendulum Workflow:**
  - `UC03.1.2` includes setting the six prescribed trial conditions ($l = 0.50/1.00/0.80\text{ m}$, $m = 50/100/200\text{ g}$), displacing the bob to the release angle ($10^\circ$ or $5^\circ$, within $1^\circ\text{–}10^\circ$), and timing 10 oscillations with the manual stopwatch (no automatic stop).
  - Precedes `UC03.1.4`, where the six trials are assessed for individual deviation and pair-ratio deviation ($\sqrt{l}$ law; independence of mass and angle) together with three conclusion groups.
  - Open Lab (`UC03.1.3`) is unlocked only after a passing assessment in `UC03.1.4`. The unlock covers this experiment and its apparatus only, lasts for the current browser session, and is available to guest users.
- **Ohm's Law Workflow:**
  - `UC03.2.2` includes terminal wiring, voltage adjustment ($0\text{–}12\text{ V}$, at least 5 distinct nonzero points for each of Conductors X and Y), and recording meter telemetry.
  - Precedes `UC03.2.4` for $I\text{-}U$ graph plotting and regression slope analysis ($R = U/I$).
  - Open Lab (`UC03.2.3`) is unlocked for the current browser session only after passing the Guided assessment.

```plantuml
@startuml Module3_Virtual_Laboratory_Workflows
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "Student" as Student
actor "Physics Teacher" as Teacher
actor "User" as User
Student -up-|> User
Teacher -up-|> User

rectangle "PhysiX - Module 3: Virtual Laboratory & Core Demonstration Workflows" {
  package "UC03.1 Simple Pendulum Workflow" {
    usecase "UC03.1.2\nPerform Guided Simple Pendulum" as PendulumGuided
    usecase "Set length & mass to the\nprescribed trial values\n(l: 0.50/1.00/0.80 m; m: 50/100/200 g)" as PendulumParams
    usecase "Displace bob to release angle\n(1°–10° small-angle domain)" as PendulumRelease
    usecase "Time 10 oscillations with the\nmanual stopwatch\n(Start/Stop timer, no auto-stop)" as PendulumTime
    usecase "UC03.1.4\nView & compare Pendulum results" as PendulumResults
    usecase "UC03.1.3\nPerform Pendulum in Open Lab\n(Unlocked for this session\nafter Guided passed)" as PendulumOpen

    PendulumGuided ..> PendulumParams : <<include>>
    PendulumGuided ..> PendulumRelease : <<include>>
    PendulumGuided ..> PendulumTime : <<include>>
    note right of PendulumResults : Entered after trial 6 is\nconfirmed in UC03.1.2 (flow rule,\nnot a UML relationship)
  }

  package "UC03.2 Ohm's Law Workflow" {
    usecase "UC03.2.2\nPerform Guided Ohm's Law" as OhmGuided
    usecase "Connect circuit wiring\n(Power, Resistor, Ammeter, Voltmeter)" as OhmWire
    usecase "Adjust DC voltage supply\n(0–12 V, ≥5 nonzero points\nper conductor X and Y)" as OhmVoltage
    usecase "Record voltmeter (V) &\nammeter (mA) telemetry" as OhmRecord
    usecase "UC03.2.4\nView & compare Ohm's Law results" as OhmResults
    usecase "UC03.2.3\nPerform Ohm's Law in Open Lab\n(Unlocked for this session\nafter Guided passed)" as OhmOpen

    OhmGuided ..> OhmWire : <<include>>
    OhmGuided ..> OhmVoltage : <<include>>
    OhmGuided ..> OhmRecord : <<include>>
    note right of OhmResults : Entered after both five-point\nseries are confirmed in UC03.2.2
  }

}

User -- PendulumGuided
User -- PendulumResults
User -- PendulumOpen

User -- OhmGuided
User -- OhmResults
User -- OhmOpen

@enduml
```

##### 3.1.2.5 Diagram 3.5: Module 4 - Results Export & Quality Feedback Subsystem

Module 4 encapsulates academic worksheet export (`UC08`) and defect tracking (`UC09`).
- **Export Scope:** `UC08` exports a PDF laboratory report with the recorded data table, graph and conclusions (Release 2). CSV, PNG and `.physix` exports are proposed future scope and are not modeled as use cases.
- **Content Defect Reporting:** `UC09` includes automated capture of active simulation telemetry, generating a unique tracking code (format: `R-2026-xxxx`), and sending an email confirmation via `Email Notification Service`.

```plantuml
@startuml Module4_Export_Feedback
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "User\n(Student / Teacher)" as User
actor "Email Notification Service" as Email <<System>>

rectangle "PhysiX - Module 4: Results Export & Quality Feedback Subsystem" {
  usecase "UC08\nExport experiment results\nas PDF lab report" as UC08

  usecase "UC09\nReport a content error" as UC09
  usecase "Capture active simulation\ntelemetry & configuration snapshot" as CaptureTelemetry
  usecase "Generate unique tracking code\n(Format: R-2026-xxxx)" as GenTrackingCode
  usecase "Email the review result\nwithin 7 working days" as SendEmailConfirm


  UC09 ..> CaptureTelemetry : <<include>>
  UC09 ..> GenTrackingCode : <<include>>
  UC09 ..> SendEmailConfirm : <<include>>
}

User -- UC08
User -- UC09

SendEmailConfirm -- Email
@enduml
```

##### 3.1.2.6 Diagram 3.6: Module 5 - Unified GDPT 2018 Experiment Framework

Module 5 reconciles the 17 GDPT 2018 experiment groups specified in the Use-Case Specification (UC03.1–UC03.17) with the core application architecture (the "15+5" design model). Every experiment across Mechanics, Oscillations, Electricity, and Thermodynamics inherits and realizes a standardized **4-Facet Lifecycle Interface**:
1. `UC03.x.1 View Introduction & Theory`: Pedagogical briefing, apparatus specifications, safety rules, and governing mathematical equations.
2. `UC03.x.2 Perform Guided Experiment`: Step-gated procedural workflow with real-time parameter validation and trial data recording.
3. `UC03.x.3 Perform in Open Lab`: Exploratory freeform sandbox with bounded physical rules, unlocked exclusively after completing guided trials.
4. `UC03.x.4 View & Compare Results`: Statistical analysis, ratio testing, deviation evaluation, and hypothesis verification.

```plantuml
@startuml Module5_Unified_Curriculum_Framework
left to right direction
skinparam packageStyle rectangle
skinparam shadowing false
skinparam defaultFontName Arial
skinparam usecase {
  BackgroundColor White
  BorderColor Black
}

actor "User\n(Student / Teacher)" as User

rectangle "PhysiX - Module 5: Standardized 4-Facet Experiment Architecture" {
  package "Standardized 4-Facet Lifecycle Interface" as Template {
    usecase "UC03.x.1\nView Introduction & Theory" as IntroTmpl
    usecase "UC03.x.2\nPerform Guided Experiment" as GuidedTmpl
    usecase "UC03.x.3\nPerform in Open Lab\n(Gated: Requires Guided pass)" as OpenTmpl
    usecase "UC03.x.4\nView & Compare Results" as ResultsTmpl

    note bottom of ResultsTmpl : Entered after the Guided trials\nare confirmed (flow rule)
  }

  package "GDPT 2018 Experiment Groups (UC03.1 – UC03.17)" as Packages {
    rectangle "Oscillations & Sound\n(UC03.1 Simple Pendulum, UC03.8 Sound Frequency,\nUC03.9 Speed of Sound by Resonance)" as PkgWaves
    rectangle "Electricity & Magnetism\n(UC03.2 Ohm's Law, UC03.10 Battery EMF & Internal\nResistance, UC03.16 Magnetic Flux Density from Force,\nUC03.17 Electromagnetic Induction)" as PkgElectromag
    rectangle "Mechanics & Measurement\n(UC03.3 Measurement Uncertainty, UC03.4 Average &\nInstantaneous Speed, UC03.5 Free Fall Acceleration,\nUC03.6 Resultant of Forces, UC03.7 Momentum in Collisions)" as PkgMechanics
    rectangle "Thermal Physics & Gas Laws\n(UC03.11 Heat Capacity of Water, UC03.12 Latent Heat\nof Fusion, UC03.13 Latent Heat of Vaporization,\nUC03.14 Boyle's Law, UC03.15 Charles's Law)" as PkgThermo
  }

  note "Each experiment group provides the four facets\nUC03.x.1 – UC03.x.4 shown in the template package" as NFacets
}

User -- IntroTmpl
User -- GuidedTmpl
User -- OpenTmpl
User -- ResultsTmpl
@enduml
```

#### 3.1.3 UML Relationship and Governance Rules
1. **Generalization:** `Student` and `Physics Teacher` specialize `User`. Both use the same interface and the same use cases; there is no teacher-only use case or mode.
2. **Actor Associations:** Direct communication associations connect actors to use cases. Supporting system actors (`External AI Service` and `Email Notification Service`) connect directly to their respective use cases (`UC05`, `UC01.2`, `UC09`). In strict compliance with UML standards, no `«include»` or `«extend»` relationship connects directly to an actor.
3. **Inclusion (`«include»`):** Represents mandatory sub-routines executed whenever the base use case runs:
   - `UC01.1` includes `Sync active guest trial data to account`.
   - `UC03.x.1` includes `Inspect virtual apparatus kit & 3D component specs` and `Review theoretical formulas & pedagogical objectives`.
   - `UC03.1.2` includes `Adjust string length & bob mass`, `Displace bob to release angle`, and `Time 10 oscillations with the manual stopwatch`.
   - `UC03.2.2` includes `Connect circuit wiring`, `Adjust DC voltage supply`, and `Record voltmeter & ammeter telemetry`.
   - Every included and extending use case listed here is specified with its own main flow in Section 2.24 of the Use-Case Specification.
   - `UC07` includes `Inspect historical trial snapshot & graphs`.
   - `UC09` includes `Capture active simulation telemetry and configuration snapshot`, `Generate unique tracking code`, and `Email the review result within 7 working days`.
4. **Extension (`«extend»`):** Represents optional or conditional capabilities triggered under specific operational flows:
   - `Request password reset token` and `Sign out` extend `UC01.2`.
   - `Filter by grade` and `Search by apparatus keyword or experiment title` extend `UC02`.
   - `Request procedure hint` and `Explain physical anomaly` extend `UC05`.
   - `Confirm apparatus parameter adjustment` extends `UC05` only when the AI proposes a setting change (extension condition); the change is applied only after the user confirms it and it passes the normal validation.
   - `Filter history by grade or status` extends `UC07`.
5. **Open Lab Access Constraint:** `UC03.n.3 Open Lab` is initially locked. In strict alignment with `PhysiX_UseCase_Specs.md` v2.4, unlocking Open Lab requires the student to complete all required Guided trials (6 trials for Simple Pendulum; 2 five-point series for Ohm's Law) and achieve a passing evaluation on individual deviation, pair ratio, and scientific conclusions in `UC03.n.4`. The unlock applies only to that experiment and its supported apparatus, lasts for the current browser session, and is available to guest users.
6. **Notation:** The precedence between Guided execution and Results is a flow rule. It is shown with notes in the diagrams and is not drawn as a UML relationship.

### 3.2 Unified Experiment Architecture ("15+5" Reconciliation) {#32-unified-experiment-architecture-155-reconciliation}

A central requirement from the instructor is to clarify the relationship between the **17 Grade 11 textbook experiments** listed in the GDPT 2018 inventory and the **core platform features** (the "15+5" question). This is reconciled through a clean architectural separation:

The system architecture cleanly separates **5 Platform Infrastructure Capabilities** from the **Standardized Modular Experiment Subsystem**:
1. **The 5 Platform Capabilities ("+5"):**
   - `UC01` (`UC01.1` & `UC01.2`): User Accounts (Guest mode by default for MVP; cloud synchronization, password reset, and session persistence in Release 2).
   - `UC02`: Experiment Library Catalog & Search Engine (hierarchical Grade → Chapter → Lesson taxonomy).
   - `UC05`: Contextual Level 2 AI Assistant Adapter (stateless server proxy with human confirmation guard).
   - `UC07`: Experiment History Manager (multi-session trial review and report archiving).
   - `UC08`: Results Export Engine (official summary PDF report, Release 2; CSV, PNG and `.physix` are proposed future scope).
2. **The Unified Experiment Framework ("15-17 Experiments"):**
   - In GDPT 2018, there are 17 experimental activities identified across the textbook curriculum (Simple Pendulum, Ohm's Law, Measurement Uncertainty, Free Fall, Collisions, Resonance, Refraction, etc.).
   - Rather than designing 17 separate and disconnected architectures, PhysiX groups and unifies them into a **single, reusable, modular Experiment Pipeline (`UC03.x`)**.
   - Every single experiment $x \in [1..17]$ implements the exact same 4 lifecycle facets:
     1. `UC03.x.1 - Introduction:` Theory, learning objectives, apparatus list, and safety warnings.
     2. `UC03.x.2 - Guided Execution:` Step-by-step state machine with validation and automated apparatus assembly.
     3. `UC03.x.3 - Open Lab Exploration:` Freeform parameter adjustment and wiring with real-time feedback (unlocked only after completing guided trials and passing evaluation).
     4. `UC03.x.4 - Results & Analysis:` Multi-trial data table, automated graph plotting, error calculation, and comparison.
   - Any new curriculum experiment is simply a content definition and solver plugin that implements the standardized `IExperimentDefinition` interface without altering core platform logic.

### 3.3 Core Demonstration Workflows & Scientific Protocols {#33-core-demonstration-workflows-simple-pendulum-and-ohms-law}

The two committed flagship experiments exemplify this unified architecture:

#### 3.3.1 Simple Pendulum Investigation (`UC03.1`) — 6-Trial Scientific Protocol
- **Pedagogical Objective:** Investigate the relationship governing the period of a simple pendulum:
  $$T = 2\pi\sqrt{\frac{l}{g}}$$
  Students systematically test the hypotheses: Does period depend on string length $l$? On bob mass $m$? On initial release angle $\alpha_0$?
- **Controlled Variable Methodology (3 Pairs = 6 Trials):**
  In strict alignment with `PhysiX_UseCase_Specs.md` v2.5.1 (UC03.1.2), the guided workflow enforces a rigorous 6-trial protocol structured into 3 controlled pairs where $g = 9.8\text{ m/s}^2$ (standard GDPT 2018 gravitational acceleration) and all angles remain within the small-angle domain ($\alpha_0 \in [1^\circ, 10^\circ]$):

| Trial # | Pair Group | Length $l$ ($\text{m}$) | Mass $m$ ($\text{g}$) | Release Angle $\alpha_0$ | Reference Period $T_{\text{ref}}$ ($\text{s}$) | Scientific Inquiry Purpose & Verification Rule |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Trial 1** | **Pair 1: Vary Length** | **$0.50$** | $100$ | $10^\circ$ | **$1.420$** | Baseline trial with shorter length. |
| **Trial 2** | **Pair 1: Vary Length** | **$1.00$** | $100$ | $10^\circ$ | **$2.007$** | Length doubled: verifies $T \propto \sqrt{l}$. Expected ratio $R_{\text{req}} = \sqrt{2} \approx 1.414$. |
| **Trial 3** | **Pair 2: Vary Mass** | $0.80$ | **$50$** | $10^\circ$ | **$1.795$** | Baseline trial with standard length and small mass. |
| **Trial 4** | **Pair 2: Vary Mass** | $0.80$ | **$200$** | $10^\circ$ | **$1.795$** | Mass quadrupled: verifies period is **independent** of mass ($R_{\text{req}} = 1.0$). |
| **Trial 5** | **Pair 3: Vary Angle** | $0.80$ | $100$ | **$10^\circ$** | **$1.795$** | Baseline trial with larger small-angle displacement. |
| **Trial 6** | **Pair 3: Vary Angle** | $0.80$ | $100$ | **$5^\circ$** | **$1.795$** | Angle halved: verifies period is **independent** of angle within small-angle domain ($R_{\text{req}} = 1.0$). |

- **Authentic Manual Timing Workflow:**
  1. The student sets parameters via sliders or 3D manipulators. The **"Run"** button remains disabled until length and mass match the active trial requirements.
  2. The student clicks **"Run"**, locking apparatus controls and enabling bob dragging.
  3. The student drags the bob to the required initial angle $\alpha_0$ and releases it. Oscillation begins; the chronometer remains at `00:00.00`.
  4. The student clicks **"Start timer"** (or presses hotkey **'T'**) at their chosen cycle transit point, mentally counts 10 complete oscillations, and clicks **"Stop timer"** (or presses **'T'**).
  5. **No Auto-Stop Invariant:** The system deliberately does *not* auto-stop the chronometer. Counting cycles and manual timing are core pedagogical learning goals in Vietnamese high schools.
  6. **Data Collection Invariant:** During data collection, the system populates a provisional row in the data table showing trial settings, $N = 10$, measured elapsed time $t$, and $T_{\text{meas}} = t/10$. **The system deliberately does not show Pass/Fail flags, theoretical periods, or percentage errors during data collection**, allowing authentic student measurement.
  7. **Data Preservation:** Clicking *"Retry"* clears only the provisional reading and resets the timer, strictly preserving all previously confirmed trial rows. Clicking *"Next trial"* confirms the measurement and advances to the next setup.
  8. **Comprehensive Evaluation in UC03.1.4:** After trial 6, the user enters the results view where the system calculates:
     - Individual deviations: $\frac{|T_{\text{meas}} - T_{\text{ref}}|}{T_{\text{ref}}} \times 100\% \le 5\%$ for all 6 trials.
     - Pair ratio deviations: $|R_{\text{meas}} - R_{\text{req}}| / R_{\text{req}} \times 100\% \le 5\%$ for all 3 pairs.
     - Four conclusion groups answered correctly (Effect of length, Effect of mass, Effect of angle, Period formula).
     - **Only upon passing all individual, pair, and conclusion checks does the system award Guided completion and unlock Pendulum Open Lab for the current browser session.**

#### 3.3.2 Ohm's Law DC Circuit Investigation (`UC03.2`)
- **Pedagogical Objective:** Investigate the relationship between current, voltage, and electrical resistance in a DC circuit:
  $$I = \frac{U}{R}$$
  Students compare the $I-U$ characteristics of two distinct conductors (Conductor X and Conductor Y) to verify Ohm's law and determine resistance from the slope of the $I-U$ line.
- **Virtual Apparatus Setup:**
  - Adjustable DC Power Supply: $U \in [0.0, 12.0]\text{ V}$ (variable in increments of $0.5\text{ V}$).
  - Conductor Test Board: Conductor X ($R_X = 20\,\Omega$) and Conductor Y ($R_Y = 100\,\Omega$), both ohmic resistors.
  - DC Voltmeter: Connected in parallel across the conductor ($R_V = 10\text{ M}\Omega$).
  - DC Ammeter: Connected in series with the conductor ($R_A = 0.05\,\Omega$).
  - Knife Switch: Controls circuit continuity.
  - Flexible Terminal Wires: Red (positive) and Black (negative/ground) with snapping ports.
- **Dual Meter Shunt/Input Modeling & Circuit Protection:**
  - *Realistic Modeling:* In the physical simulation, the system models real-world meter resistances ($R_A = 0.05\,\Omega$, $R_V = 10\text{ M}\Omega$). If a student connects the power supply directly across the ammeter without a load resistor, the virtual circuit breaker trips (`CIRCUIT_SHORT_CIRCUIT`), opens the knife switch, and presents an educational alert explaining the hazard of short circuits.
  - *Display Resolution:* Voltage is shown to $0.1\text{ V}$ and current to $1\text{ mA}$. Because the ammeter resistance is modeled, the displayed readings do not satisfy $I = U/R$ exactly; for the Guided settings the difference is at most $0.33\%$ (reference table below).
- **5-Point Measurement Series Protocol:**
  1. The student connects the circuit for Conductor X with the switch open.
  2. The circuit validation engine validates correct meter polarity and series/parallel topology before permitting switch closure.
  3. The student closes the switch, sets the source to $2.0$, $4.0$, $6.0$, $8.0$ and $10.0\text{ V}$, and at each setting records the voltmeter and ammeter readings as one $(U, I)$ snapshot.
  4. The student opens the switch, replaces Conductor X with Conductor Y, revalidates connections, and collects 5 distinct snapshots for Conductor Y.
  5. In UC03.2.4, the system plots the two $I-U$ series, applies the assessment rule below, and unlocks Ohm Open Lab for the current browser session when the measurements and conclusions pass.

- **Reference Values (meter model: ideal source, $R_A = 0.05\,\Omega$ in series, $R_V = 10\text{ M}\Omega$ across the conductor; displayed to $0.1\text{ V}$ and $1\text{ mA}$):**

| Source setting (V) | X: $U$ shown (V) | X: $I$ shown (mA) | X: $U/I$ ($\Omega$) | Y: $U$ shown (V) | Y: $I$ shown (mA) | Y: $U/I$ ($\Omega$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 2.0 | 2.0 | 100 | 20.00 | 2.0 | 20 | 100.0 |
| 4.0 | 4.0 | 200 | 20.00 | 4.0 | 40 | 100.0 |
| 6.0 | 6.0 | 299 | 20.07 | 6.0 | 60 | 100.0 |
| 8.0 | 8.0 | 399 | 20.05 | 8.0 | 80 | 100.0 |
| 10.0 | 10.0 | 499 | 20.04 | 10.0 | 100 | 100.0 |
| **Fitted $R$** | | | **20.04** ($0.22\%$) | | | **100.0** ($0.00\%$) |

- **Assessment Rule (UC03.2.4):** The assessment uses the recorded readings exactly as they were displayed and recorded, because these are the student's measurements. For each conductor: (a) every point with $I > 0$ has $U/I$ (with $I$ in A) within $\pm 5\%$ of the nominal resistance; (b) the resistance fitted through the origin, $R_{\text{fit}} = \sum U I / \sum I^2$, is within $\pm 5\%$ of the nominal resistance; (c) points with $I = 0$ are excluded from ratios and from the fit. The conclusions must also be answered correctly. The $\pm 5\%$ tolerance matches the Pendulum assessment and is far larger than the $\le 0.33\%$ deviation caused by the meter model, so a correctly recorded series always passes.

---

## 4. **Logical View (C4 Architecture & Data Design)** {#logical-view}

### 4.1 C4 Level 1: System Context Diagram

The **System Context Diagram** establishes the boundary of PhysiX in relation to human users and external cloud infrastructure, formatted according to LN07 slide 49 notation standards. In strict accordance with Simon Brown's C4 model, Level 1 treats PhysiX as a single black-box software system:

```mermaid
flowchart TB
    %% Title: C4 Level 1: System Context Diagram - PhysiX Virtual Physics Laboratory
    subgraph Users["Human Actors (GDPT 2018 Environment)"]
        Student["fa:fa-user-graduate Student<br/>[Person]<br/>Secondary student conducting guided physics experiments,<br/>analyzing graphs, testing hypotheses, and asking AI for conceptual guidance<br/>[Role: Learner]"]
        Teacher["fa:fa-chalkboard-teacher Physics Teacher<br/>[Person]<br/>Educator running the same Guided experiments on a classroom<br/>computer connected to a projector to demonstrate physical laws<br/>[Role: Educator]"]
    end

    subgraph Boundaries["PhysiX System Boundary"]
        PhysiX["fa:fa-atom PhysiX Virtual Physics Laboratory<br/>[Software System: Web Application]<br/>Authoritative, browser-based interactive 3D physics laboratory providing<br/>deterministic simulation, guided step state machines, local worksheet persistence, & contextual AI<br/>[Status: Core System]"]
    end

    subgraph ExternalSystems["External Cloud Systems"]
        AIService["fa:fa-brain External AI Provider<br/>[External Cloud System: Google Gemini / OpenAI API]<br/>Generates contextual pedagogical explanations & troubleshooting suggestions<br/>[Status: Cloud Service / Stateless]"]
        EmailService["fa:fa-envelope Email Notification Service<br/>[External Cloud System: SMTP / SendGrid API]<br/>Dispatches single-use password reset tokens & content error report status updates<br/>[Status: Cloud Service / Asynchronous]"]
    end

    Student -->|"Interacts via 3D canvas, parameter sliders, digital instruments, & tables<br/>(Protocol: HTTPS / WebGL 2.0 / Pointer Events)"| PhysiX
    Teacher -->|"Runs the same experiments for classroom demonstration<br/>(Protocol: HTTPS / WebGL 2.0 / Pointer Events)"| PhysiX

    PhysiX -->|"Transmits sanitized experiment context & conceptual questions<br/>(Protocol: HTTPS REST / TLS 1.3 / Port 443)"| AIService
    PhysiX -->|"Dispatches password reset tokens & report notification triggers<br/>(Protocol: HTTPS REST / Port 443)"| EmailService

    %% Legend
    subgraph Legend["Diagram Legend (LN07 Notation)"]
        L_Person["Person<br/>(Human User)"]:::person
        L_System["Software System<br/>(PhysiX Boundary)"]:::system
        L_ExtSystem["External System<br/>(Third-Party Cloud)"]:::ext
    end

    classDef person fill:#0d47a1,stroke:#01579b,stroke-width:2px,color:#ffffff;
    classDef system fill:#00695c,stroke:#004d40,stroke-width:2px,color:#ffffff;
    classDef ext fill:#455a64,stroke:#263238,stroke-width:2px,color:#ffffff;
    class Student,Teacher,L_Person person;
    class PhysiX,L_System system;
    class AIService,EmailService,L_ExtSystem ext;
```

#### System Boundaries and Interfaces Table

| Interface Name | Source | Destination | Protocol / Connector | Data Payload | Security & Privacy Controls | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Student Workbench Interaction** | Student | PhysiX Web App | DOM Events, Pointer Events, WebGL 2.0 | Apparatus drag coordinates, slider values, chronometer keystrokes (`T`), UI clicks | Client-side input bounds checking, sanitization of user text inputs | `[Prototype]` |
| **Contextual AI Query** | PhysiX Web App | External AI Provider | HTTPS POST (JSON / TLS 1.3) | Experiment ID, active step index, verified state summary, student query text | **Strict Privacy Boundary:** PII stripped; zero student personal data; server-side proxy holds secret API key | `[Designed for Build 1]` |
| **Transactional Email Notification** | PhysiX Web App | Email Notification Service | HTTPS POST (REST / SMTP API) | Recipient email, single-use password reset link (valid 30 min), error report acknowledgment | Ephemeral cryptographic token; rate-limited (max 10/day per IP); zero plaintext storage | `[Designed for Release 2]` |

---

### 4.2 C4 Level 2: Container Diagram

The **Container Diagram** zooms into the PhysiX software boundary, illustrating the high-level executable and storage containers, technology choices, and inter-container communication channels:

```mermaid
flowchart TB
    %% Title: C4 Level 2: Container Diagram - PhysiX Virtual Physics Laboratory
    subgraph Users["System Users"]
        User["fa:fa-user Student / Teacher<br/>[Person: Secondary School Learner / Educator]"]
    end

    subgraph ClientEnvironment["Client Browser Execution Environment (Desktop / Laptop)"]
        SPA["fa:fa-window-maximize Single-Page Web Application<br/>[Container: React 19, TypeScript, Three.js, R3F, Zustand]<br/>Runs the interactive 3D lab, authoritative 1 ms (1000 Hz) physics loop,<br/>UI coordination, and local state management<br/>[Status: Prototype (Pendulum and Ohm's Law workspaces)]"]
        
        LocalStorage["fa:fa-database Client Web Storage & File System<br/>[Container: LocalStorage / IndexedDB / Browser File API]<br/>Holds active session state, confirmed trial snapshots,<br/>and per-experiment Open Lab unlocks for the current session<br/>[Status: Designed for Build 1]"]
    end

    subgraph HostingInfrastructure["Hosting & Backend Infrastructure"]
        StaticHost["fa:fa-server Static Content Delivery Network<br/>[Container: Nginx / Vercel Edge CDN]<br/>Serves compiled static bundles, 3D glTF/GLB models, textures, and JSON catalogs<br/>[Status: Future / Deferred]"]
        
        AIProxy["fa:fa-shield-halved Server-Side AI Proxy Adapter<br/>[Container: Node.js / Serverless Edge Function]<br/>Securely proxies AI requests, injects provider secrets,<br/>rate limits queries, and scrubs telemetry<br/>[Status: Designed for Build 1]"]

        ServerBackend["fa:fa-server PhysiX Custom Backend<br/>[Container: Node.js 22 / Built-in http + JSON Files]<br/>Serves the contextual AI proxy and content error reports;<br/>accounts and cloud history remain Release 2 design<br/>[Status: Implemented (AI proxy + reports)]"]
    end

    subgraph ThirdParty["External Cloud Services"]
        LLMProvider["fa:fa-robot External AI Cloud Provider<br/>[Container: Google Gemini API / OpenAI API]<br/>Processes contextual physics prompts and returns streaming/text responses<br/>[Status: External Cloud]"]

        EmailService["fa:fa-envelope Email Delivery Service<br/>[Container: SMTP / SendGrid API]<br/>Delivers transactional password reset and error report emails<br/>[Status: External Cloud]"]
    end

    User -->|"Opens browser and navigates to PhysiX URL<br/>(Protocol: HTTPS / Port 443)"| StaticHost
    StaticHost -->|"Delivers HTML, JS, CSS, 3D assets, & JSON<br/>(Protocol: HTTP/2 over TLS)"| SPA
    User -->|"Interacts with 3D canvas and lab dashboard<br/>(Protocol: Mouse / Keyboard / Touch Events)"| SPA

    SPA <-->|"Reads/writes trial snapshots & worksheet state<br/>(Protocol: In-Memory / Web Storage API)"| LocalStorage
    SPA -->|"Triggers portable data export (PDF lab report, Release 2)<br/>(Protocol: Blob / Browser File System API)"| LocalStorage

    SPA -->|"Sends sanitized context & question<br/>(Protocol: HTTPS POST / JSON-RPC / Port 443)"| AIProxy
    AIProxy -->|"Forwards authorized prompt with server secret key<br/>(Protocol: HTTPS POST / REST API / Port 443)"| LLMProvider

    SPA -->|"Submits account credentials, history sync, & error reports<br/>(Protocol: HTTPS REST / Port 443)"| ServerBackend
    ServerBackend -->|"Triggers transactional email dispatch<br/>(Protocol: HTTPS REST / Port 443)"| EmailService

    %% Legend
    subgraph Legend2["Diagram Legend (LN07 Notation)"]
        L_Client["Client Container<br/>(Browser Runtime)"]:::clientContainer
        L_Storage["Storage Container<br/>(Client-Side Storage)"]:::storageContainer
        L_Infra["Hosting / Server Container<br/>(Edge Proxy / CDN / Backend)"]:::infraContainer
        L_Ext["External Cloud Container<br/>(Third-Party Services)"]:::externalNode
    end

    classDef userNode fill:#0d47a1,stroke:#01579b,stroke-width:2px,color:#ffffff;
    classDef clientContainer fill:#00695c,stroke:#004d40,stroke-width:2px,color:#ffffff;
    classDef storageContainer fill:#e65100,stroke:#bf360c,stroke-width:2px,color:#ffffff;
    classDef infraContainer fill:#455a64,stroke:#263238,stroke-width:2px,color:#ffffff;
    classDef externalNode fill:#37474f,stroke:#212121,stroke-width:2px,color:#ffffff;

    class User userNode;
    class SPA,L_Client clientContainer;
    class LocalStorage,L_Storage storageContainer;
    class StaticHost,AIProxy,ServerBackend,L_Infra infraContainer;
    class LLMProvider,EmailService,L_Ext externalNode;
```

#### Container Specification Table

| Container Name | Type & Execution Technology | Primary Responsibility & Contents | Communication Protocols | Implementation Status |
| :--- | :--- | :--- | :--- | :--- |
| **Single-Page Application (SPA)** | Client Browser Web Application *(React 19, TypeScript, Three.js, R3F, Zustand)* | Renders interactive 3D lab workbench, runs authoritative 1 ms (1000 Hz) physics simulation loop, handles user interactions, and renders charts/tables. | In-memory calls, WebGL 2.0 GPU pipeline, HTTPS outbound to AI proxy and static CDN. | `[Prototype]` (Pendulum and Ohm's Law) |
| **Client Storage & File System** | Browser Client Storage *(LocalStorage, IndexedDB, File System Access API)* | Holds active session state and confirmed trial snapshots; generates the client-side PDF lab report (Release 2). | Web Storage API, HTML5 Blob API, direct memory serialization. | `[Designed for Build 1]` |
| **Static Host / Edge CDN** | Edge Web Server / CDN *(Vercel Edge, GitHub Pages, Cloudflare)* | Delivers compiled HTML/JS/CSS assets, optimized 3D glTF/GLB models, texture maps, and curriculum definition JSON catalogs. | HTTPS / HTTP/2 over TLS 1.3 (Port 443). | `[Future / Deferred]` |
| **Server-Side AI Proxy Adapter** | Serverless Edge Function *(Node.js / Express / Cloudflare Worker)* | Securely proxies AI requests, injects private API keys, validates rate limits (max 20 req/min/IP), strips telemetry PII, and returns pedagogical hints. | HTTPS POST JSON-RPC from SPA; HTTPS REST outbound to external LLM provider. | `[Designed for Build 1]` |
| **Server Backend & JSON File Store** | Custom Node.js 22 service & file storage *(`physix-server/`, built-in http, flat JSON files)* | **Implemented:** contextual AI proxy (PII scrub, rate limit, key handling) and content error report persistence. **Designed for Release 2:** registration, password reset tokens and cloud history sync. | HTTPS REST (JSON) from SPA (`VITE_PHYSIX_API_URL`); optional outbound LLM provider call. | `[Implemented]` (AI proxy + reports)<br>`[Designed for Release 2]` (accounts/history) |
| **External AI Provider** | Cloud AI Service *(candidates: Google Gemini or OpenAI; selection `[NEEDS-VERIFICATION]`)* | Generates context-aware conceptual explanations and pedagogical guidance based on verified lab state summaries. | HTTPS REST API over TLS 1.3 (Port 443). | `[External Cloud]` |
| **Email Notification Service** | Transactional Email Service *(SendGrid API / Postmark / SMTP)* | Dispatches password reset emails and official email acknowledgments for content error reports. | HTTPS REST API over TLS 1.3 (Port 443). | `[External Cloud]` |

---

### 4.3 C4 Level 3: Modular Component Diagrams

Zooming into the **Single-Page Web Application** container reveals four specialized, decoupled subsystems:
1. Client Application & Lab Workspace Container
2. Authoritative Simulation Core & Solvers
3. 3D Presentation & Visual Interaction Engine
4. Server-Side Contextual AI Adapter Container

#### Component Connection, Technology & Programming Language Master Matrix

To directly answer the mandatory coursework requirements in `PA3.pdf` (*"How components are connected, which languages are used for each component are two questions that need to be answered in this PA. If AI agents are developed, the architecture needs to specify AI agents and how they can communicate"*), the master architectural matrix below specifies every system component, its execution container, programming language, communication connectors, and implementation status:

| Component Name | Architectural Layer & Container | Programming Language & Standards | Communication Connectors & Protocols | Interconnected Components | Implementation Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lab Workspace Views** (`AppNavigation`, `ExperimentCatalogView`, `LabWorkspaceLayout`, `GuidedStepTracker`, `DataTablePlotter`) | Presentation Layer<br>*(Client Browser SPA)* | **TypeScript 6 + TSX**<br>*(React 19, Tailwind CSS, KaTeX)* | • React props & DOM pointer events<br>• Zustand reactive selector subscriptions (`useSimulationStore`, `useWorksheetStore`) | Subscribes to `ExperimentSessionStore`, dispatches actions to `CommandDispatcher` | `[Designed for Build 1]` |
| **3D Lab Viewport & Apparatus Meshes** (`LabViewportCanvas`, `CameraRigController`, `PendulumStandMesh`, `CircuitBreadboardMesh`, `PortWireConnector`) | 3D Presentation Engine<br>*(Client Browser SPA)* | **TypeScript 6 + TSX**<br>*(Three.js r128+, React Three Fiber, Drei)* | • WebGL 2.0 GPU pipeline<br>• Direct GPU matrix transform in `useFrame()` (RAF 60–144Hz)<br>• Three.js Raycaster for pointer hit-tests | Reads interpolated state $\theta_{\text{render}}$ from `StateInterpolator`; emits pointer events to `DragManipulator` | `[Prototype]` (Pendulum `PendulumWorkspace.tsx`; Ohm's Law `OhmsLawWorkspace.tsx`, `OhmsLawLabScene.tsx`) |
| **Interaction Manipulators** (`DragManipulator`, `TerminalSnapDetector`) | Gesture Adapter Layer<br>*(Client Browser SPA)* | **TypeScript 6**<br>*(Three.js Math, Plane Projection)* | • Synchronous in-memory event dispatching<br>• Bounding-box snapping calculations | Translates 2D pointer coordinates into 3D world deltas; emits `SetParameter` to `CommandDispatcher` | `[Prototype]` (bob drag only) |
| **Digital Readout Instruments** (`DigitalTimerMesh`, `MultimeterLCDMesh`) | Instrument Presentation<br>*(Client Browser SPA)* | **TypeScript 6**<br>*(HTML5 2D CanvasTexture projection)* | • Synchronous in-memory state query<br>• Zero visual interpolation (reads un-interpolated authoritative state) | Reads directly from `MeasurementProjector` in `simulation-core` | `[Designed for Build 1]` |
| **Experiment Session & State Hub** (`ExperimentSessionStore`, `useLabModeStore`) | Coordination Layer<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Zustand 5.x state manager)* | • Synchronous in-memory pub-sub<br>• Shallow-equality selector broadcasting | Bridges UI views, guided step machine, and domain simulation models | `[Designed for Build 1]` |
| **Guided Step State Machine** (`GuidedStepStateMachine`, `guidedStepEvaluator`) | Pedagogical Coordination<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Finite State Machine pattern)* | • Synchronous in-memory condition evaluation<br>• Step prerequisite gating | Validates active step rules loaded from `CatalogEngine`; gates student commands | `[Designed for Build 1]` |
| **Central Command Dispatcher** (`CommandDispatcher`) | Gateway & Validation Router<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Pipes-and-Filters pattern)* | • Synchronous typed command invocation<br>• Sequential filter pipeline execution | Receives commands from UI/AI; pipes through `ParameterBoundsValidator` to domain model | `[Designed for Build 1]` |
| **Worksheet & Trial Repository** (`WorksheetStore`, `useWorksheetStore`) | In-Memory Repository<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Immutable data store)* | • In-memory array append<br>• Browser `localStorage` serialization (JSON)<br>• Blob download triggering | Stores confirmed `TrialSnapshot` records; preserves rows across trial resets | `[Designed for Build 1]` |
| **Fixed-Timestep Simulation Runner** (`FixedTimestepRunner`, `StateInterpolator`) | Simulation Clock Loop<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Zero framework dependencies)* | • Invoked via browser `requestAnimationFrame`<br>• Fixed $dt = 1\text{ ms}$ ($1000\text{ Hz}$)<br>• Accumulator pattern with temporal remainder $\alpha$ | Advances domain solvers; feeds interpolated pose to 3D scene meshes | `[Implemented]` |
| **Parameter & Constraint Validators** (`ParameterBoundsValidator`, `PhysicalConstraintChecker`) | Validation Pipeline<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Zero framework dependencies)* | • Pure functional validation algorithms<br>• Floating-point $\epsilon = 10^{-9}$ interval checks | Filters parameters; returns typed `ValidationResult` with diagnostic issues | `[Implemented]` (bounds)<br>`[Designed for Build 1]` (constraints) |
| **Numerical Physical Solvers** (`RungeKutta4Solver`, `EulerCromerSolver`, `NodalCircuitSolver`) | Authoritative Mathematics Core<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Zero framework dependencies)* | • Pure algorithmic function calls<br>• Flat typed vector operations ($\mathcal{O}(dt^4)$ error for RK4) | Evaluates non-linear ODEs ($\theta'' = -\frac{g}{l}\sin\theta$) and series-circuit Ohm/Kirchhoff analysis with topology fault detection | `[Implemented]` (RK4 and circuit solver) |
| **Domain Experiment Models** (`PendulumExperimentModel`, `OhmsLawExperimentModel`) | Scientific Domain Logic<br>*(Client Browser SPA)* | **Pure TypeScript 6**<br>*(Realizes `IExperimentDefinition`)* | • Pure functional state transitions: `step(state, dt) -> state`<br>• SI unit standard calculations | Owns authoritative physics state vector $\mathbf{y}(t)$; projects measurements | `[Implemented]` (Pendulum and Ohm's Law) |
| **Curriculum Content Engine** (`CatalogEngine`, `SchemaValidator`) | Curriculum Data Service<br>*(Client Browser SPA)* | **TypeScript 6 + JSON**<br>*(JSON Schema Draft 2020-12)* | • Static file asset import / HTTP/2 fetch<br>• Ajv JSON Schema validation | Supplies validated experiment rules, bounds, and 3D apparatus registries | `[Designed for Build 1]` |
| **Contextual AI Client & Modal Guard** (`AIAssistantClient`, `ConfirmationModalController`) | AI Adapter Layer<br>*(Client Browser SPA)* | **TypeScript 6 + TSX**<br>*(Human-in-the-Loop pattern)* | • Asynchronous HTTPS POST (JSON) over TLS 1.3<br>• Modal dialog promise-based user confirmation | Transmits sanitized context to AI proxy; routes confirmed `SuggestedAction` to `CommandDispatcher` | `[Designed for Build 1]` |
| **Server-Side AI Proxy Adapter** (`ServerSideAIProxy`) | Serverless Backend Container<br>*(Node.js Edge Function)* | **TypeScript 6 on Node.js 20+**<br>*(Express / Vercel Edge Serverless)* | • Inbound: HTTPS POST (JSON-RPC) on Port 443<br>• Outbound: HTTPS REST (TLS 1.3) to the selected LLM provider API (`[NEEDS-VERIFICATION]`)<br>• In-memory token bucket rate limiter | Scrubs PII; binds system prompts; injects private server API secrets; strips raw state mutations | `[Designed for Build 1]` |
| **Client Storage & File Exporter** (`useWorksheetStore`, `pdfReportService.ts`) | Local Storage & File Container<br>*(Browser Sandbox & Disk)* | **TypeScript 6**<br>*(Browser Web Storage & File API)* | • Synchronous Web Storage API (`localStorage` / `IndexedDB`)<br>• Browser Blob URL generation for the PDF report download | Persists active session state; generates export files directly on student client disk | `[Prototype]` (client-side PDF writer; server-backed history/accounts export remains deferred) |

---

#### 4.3.1 Client Application & Lab Workspace Container

This subsystem manages application routing, user screen composition, lab modes, guided step transitions, and trial recording.

```mermaid
flowchart TD
    %% Title: C4 Level 3: Client Application & Lab Workspace Subsystem
    subgraph UIComponents["Presentation Layer (React 19 / Tailwind Views)"]
        Nav["Navigation & Header Bar<br/>[AppNavigation.tsx]<br/>[Status: Designed for Build 1]"]
        LibView["Experiment Library View<br/>[ExperimentCatalogView.tsx]<br/>[Status: Designed for Build 1]"]
        IntroView["Experiment Introduction View<br/>[ExperimentIntroModal.tsx]<br/>[Status: Designed for Build 1]"]
        LabLayout["Lab Workspace Layout<br/>[LabWorkspaceLayout.tsx]<br/>[Status: Designed for Build 1]"]
        StepPanel["Guided Step Instruction Panel<br/>[GuidedStepTracker.tsx]<br/>[Status: Designed for Build 1]"]
        DataPanel["Measurement Table & Graph View<br/>[DataTablePlotter.tsx]<br/>[Status: Designed for Build 1]"]
        AIChatPanel["AI Assistant Drawer<br/>[AIAssistantDrawer.tsx]<br/>[Status: Designed for Build 1]"]
    end

    subgraph StateOrchestration["Coordination & Store Layer (Zustand In-Memory Stores)"]
        SessionStore["fa:fa-cubes ExperimentSessionStore<br/>(Current experiment, active mode, lifecycle state)<br/>[Status: Designed for Build 1]"]
        StepStateMachine["fa:fa-diagram-project GuidedStepStateMachine<br/>(Step validation, pre-conditions, next/prev step)<br/>[Status: Designed for Build 1]"]
        CommandDispatcher["fa:fa-paper-plane CommandDispatcher<br/>(Validates & dispatches typed actions to simulation)<br/>[Status: Designed for Build 1]"]
        TrialRecorderStore["fa:fa-table WorksheetStore<br/>(Accumulates immutable trial snapshots, computes errors)<br/>[Status: Designed for Build 1]"]
        AIAssistantStore["fa:fa-comments AIAssistantStore<br/>(Message history, pending suggested actions, status)<br/>[Status: Designed for Build 1]"]
    end

    subgraph PureDomain["Domain Contracts & Bridge"]
        SimBridge["Simulation Bridge<br/>[SimulationCoordinator.ts]<br/>(Transfers commands and reads simulation state)<br/>[Status: Designed for Build 1]"]
    end

    Nav -->|Select View| SessionStore
    LibView -->|Select Experiment| SessionStore
    IntroView -->|Start Guided / Open Lab| SessionStore

    LabLayout --> StepPanel
    LabLayout --> DataPanel
    LabLayout --> AIChatPanel

    StepPanel -->|User advances step| StepStateMachine
    StepStateMachine -->|Trigger validated action| CommandDispatcher
    CommandDispatcher -->|Dispatches typed command| SimBridge

    SimBridge -->|Emits authoritative state| SessionStore
    SessionStore -->|Pushes validated readings| TrialRecorderStore
    TrialRecorderStore -.->|Zustand Selector Update| DataPanel

    AIChatPanel --> AIAssistantStore
    AIAssistantStore -->|Apply confirmed action| CommandDispatcher

    %% Legend
    subgraph Legend3_1["Legend (LN07 Notation)"]
        L_UI["React UI View Component"]:::ui
        L_Store["Zustand Coordination Store"]:::store
        L_Bridge["Domain Contract / Bridge"]:::bridge
    end

    classDef ui fill:#e3f2fd,stroke:#1565c0,stroke-width:1.5px;
    classDef store fill:#f3e5f5,stroke:#6a1b9a,stroke-width:1.5px;
    classDef bridge fill:#e8f5e9,stroke:#2e7d32,stroke-width:1.5px;
    class Nav,LibView,IntroView,LabLayout,StepPanel,DataPanel,AIChatPanel,L_UI ui;
    class SessionStore,StepStateMachine,CommandDispatcher,TrialRecorderStore,AIAssistantStore,L_Store store;
    class SimBridge,L_Bridge bridge;
```

#### 4.3.2 Authoritative Simulation Core & Solvers

The **Simulation Core** (`src/simulation-core/`) is the pure mathematical heart of PhysiX. It contains zero UI or graphics dependencies and computes all physics deterministically.

```mermaid
flowchart TD
    %% Title: C4 Level 3: Authoritative Simulation Core Subsystem
    subgraph ExecutionLoop["Fixed-Timestep Simulation Runner (1 ms / 1000 Hz)"]
        Clock["Simulation Clock<br/>(fixed dt = 1 ms, 1000 Hz)<br/>[Status: Implemented]"]
        Accumulator["Accumulator Loop<br/>[FixedTimestepAccumulator.ts]<br/>(Prevents spiral-of-death, caps max sub-steps)<br/>[Status: Implemented]"]
        Interpolator["State Interpolator<br/>[StateInterpolator.ts]<br/>(Computes visual state at alpha between steps)<br/>[Status: Implemented]"]
    end

    subgraph ValidationEngine["Scientific Validation & Bounds (Pipes-and-Filters)"]
        ParamValidator["ParameterBoundsValidator<br/>[parameterBounds.ts]<br/>(Validates min/max/step/SI units)<br/>[Status: Implemented]"]
        ConstraintChecker["PhysicalConstraintChecker<br/>[constraintChecker.ts]<br/>(Verifies circuit loops, rope tension, collisions)<br/>[Status: Designed for Build 1]"]
    end

    subgraph NumericalSolvers["Pure Numerical & Analytical Solvers"]
        RK4["fa:fa-calculator Runge-Kutta 4th Order (RK4)<br/>[rk4Solver.ts]<br/>(Solves non-linear ODEs for pendulum & oscillations)<br/>[Status: Implemented]"]
        Verlet["Verlet / Euler-Cromer Solver<br/>[verletSolver.ts]<br/>(Energy-conserving symplectic integrator)<br/>[Status: Designed for Build 1]"]
        NodalSolver["Nodal Electrical Circuit Solver<br/>[ohmsLawSolver.ts]<br/>(Graph topology checks + analytical series-circuit Ohm/Kirchhoff analysis)<br/>[Status: Implemented]"]
        ErrorModel["Instrument Uncertainty Engine<br/>[instrumentUncertainty.ts]<br/>(Simulates calibration error & digital quantization)<br/>[Status: Designed for Build 1]"]
    end

    subgraph ExperimentModels["Concrete Experiment Implementations"]
        PendulumModel["fa:fa-ring PendulumExperimentModel<br/>[PendulumExperiment.ts: PendulumSimulation]<br/>(State: angle, angular velocity, tension, period T)<br/>[Status: Implemented]"]
        OhmsLawModel["fa:fa-bolt OhmsLawExperimentModel<br/>[OhmsLawExperiment.ts]<br/>(State: node potentials, branch currents, power)<br/>[Status: Implemented]"]
    end

    Clock --> Accumulator
    Accumulator -->|"Fixed dt step (1 ms)"| PendulumModel
    Accumulator -->|"Solved on parameter change"| OhmsLawModel
    Accumulator -->|"Alpha (0..1) temporal remainder"| Interpolator

    ParamValidator -->|Pre-validation filter| PendulumModel
    ParamValidator -->|Pre-validation filter| OhmsLawModel
    ConstraintChecker -->|Circuit loop validation| OhmsLawModel

    PendulumModel --> RK4
    PendulumModel --> Verlet
    OhmsLawModel --> NodalSolver

    PendulumModel --> ErrorModel
    OhmsLawModel --> ErrorModel

    %% Legend
    subgraph Legend3_2["Legend (LN07 Notation)"]
        L_Loop["Execution Runner"]:::loop
        L_Val["Validation Filter"]:::val
        L_Solv["Numerical Solver"]:::solver
        L_Mod["Experiment Domain Model"]:::model
    end

    classDef loop fill:#fff3e0,stroke:#e65100,stroke-width:1.5px;
    classDef val fill:#ffebee,stroke:#c62828,stroke-width:1.5px;
    classDef solver fill:#e8eaf6,stroke:#283593,stroke-width:1.5px;
    classDef model fill:#e8f5e9,stroke:#1b5e20,stroke-width:1.5px;

    class Clock,Accumulator,Interpolator,L_Loop loop;
    class ParamValidator,ConstraintChecker,L_Val val;
    class RK4,Verlet,NodalSolver,ErrorModel,L_Solv solver;
    class PendulumModel,OhmsLawModel,L_Mod model;
```

#### 4.3.3 3D Presentation & Visual Interaction Engine

This engine (`src/rendering/`) translates the interpolated simulation state into high-fidelity 3D WebGL scenes using React Three Fiber, Drei, and Three.js.

```mermaid
flowchart TD
    %% Title: C4 Level 3: 3D Presentation & Visual Interaction Engine
    subgraph ViewportLayer["Canvas & Viewport Management"]
        Canvas3D["LabViewportCanvas<br/>[Three.js WebGLRenderer]<br/>(Owns shadows, tone-mapping, antialiasing)<br/>[Status: Prototype]"]
        Rig["CameraRigController<br/>(Constrained orbit, pan, zoom, & guided focus presets)<br/>[Status: Prototype]"]
        Lighting["EnvironmentLighting<br/>(Workbench shadows, HDRI ambient lighting, spotlight)<br/>[Status: Prototype]"]
    end

    subgraph SceneAssembler["Scene Composition"]
        Bench["WorkbenchEnvironment<br/>(Lab table, grid snap planes, measurement markers)<br/>[Status: Designed for Build 1]"]
        ActiveScene["ExperimentScene<br/>(one scene per experiment, reused for Guided and Open Lab modes)<br/>[Status: Prototype]"]
    end

    subgraph ApparatusMeshes["Interactive Apparatus & 3D Instruments"]
        PendulumStand["PendulumStandMesh<br/>(Base, rod, suspension clamp, string, bob)<br/>[Status: Prototype]"]
        CircuitBoard["CircuitBreadboardMesh<br/>(DC source, knife switch, resistor mount, terminals)<br/>[Status: Designed for Build 1]"]
        Instruments["VirtualInstruments3D<br/>(Digital chronometer, multimeter LCD, analog scale ruler)<br/>[Status: Designed for Build 1]"]
        Wires["PortWireConnector<br/>(Bézier curve dynamic wiring, terminal snapping, color coding)<br/>[Status: Designed for Build 1]"]
    end

    subgraph InteractionAffordances["Gesture & Interaction Adapters"]
        DragAdapter["DragManipulator<br/>(Raycasting, plane projection, parameter mapping)<br/>[Status: Prototype]"]
        SnapDetector["TerminalSnapDetector<br/>(Snaps wire plugs to valid electrical ports)<br/>[Status: Designed for Build 1]"]
    end

    Canvas3D --> Rig
    Canvas3D --> Lighting
    Canvas3D --> ActiveScene
    ActiveScene --> Bench

    ActiveScene --> PendulumStand
    ActiveScene --> CircuitBoard
    ActiveScene --> Instruments
    ActiveScene --> Wires

    DragAdapter -->|Pointer drag gesture| PendulumStand
    DragAdapter -->|Slider manipulation| CircuitBoard
    SnapDetector -->|Wire plug dropped| Wires

    DragAdapter -->|Emit proposed command| CommandBus["fa:fa-bullhorn Command Dispatcher<br/>(Dispatches to validation pipeline)<br/>[Status: Designed for Build 1]"]
    SnapDetector -->|Emit wire connection request| CommandBus

    %% Legend
    subgraph Legend3_3["Legend (LN07 Notation)"]
        L_View["Canvas / Camera / Lighting"]:::view
        L_Scene["Scene Composer / Bench"]:::scene
        L_Mesh["3D Apparatus / Instrument Mesh"]:::mesh
        L_Interact["Interaction Manipulator"]:::interact
    end

    classDef view fill:#e0f7fa,stroke:#00838f,stroke-width:1.5px;
    classDef scene fill:#e8f5e9,stroke:#2e7d32,stroke-width:1.5px;
    classDef mesh fill:#fff8e1,stroke:#f57f17,stroke-width:1.5px;
    classDef interact fill:#fce4ec,stroke:#c2185b,stroke-width:1.5px;

    class Canvas3D,Rig,Lighting,L_View view;
    class Bench,ActiveScene,L_Scene scene;
    class PendulumStand,CircuitBoard,Instruments,Wires,L_Mesh mesh;
    class DragAdapter,SnapDetector,CommandBus,L_Interact interact;
```

#### 4.3.4 Server-Side AI Adapter Container

The **Contextual AI Adapter** ensures that student questions are answered accurately within the context of the active experiment while preventing any hallucinated physical values from corrupting simulation state.

```mermaid
flowchart TD
    %% Title: C4 Level 3: Contextual AI Adapter Subsystem (Non-Agentic Assistant)
    subgraph BrowserClient["PhysiX Client Application"]
        UIRequest["User submits question in AI Drawer<br/>(e.g., 'Why does period change when length increases?')<br/>[Status: Designed for Build 1]"]
        ContextBuilder["ContextPayloadBuilder<br/>(Attaches: Experiment ID, Step Index, Verified State Summary)<br/>[Status: Designed for Build 1]"]
    end

    subgraph ServerlessProxy["Server-Side AI Proxy (Node.js Edge Function)"]
        AuthGuard["RateLimiter & OriginGuard<br/>(Checks CORS origin, enforces token bucket rate limit)<br/>[Status: Designed for Build 1]"]
        PIIScrubber["PII & Prompt Sanitizer<br/>(Removes personal names, student identifiers, email patterns)<br/>[Status: Designed for Build 1]"]
        TemplateEngine["CurriculumPromptTemplateEngine<br/>(Injects textbook rules, GDPT 2018 learning goals, safety guardrails)<br/>[Status: Designed for Build 1]"]
        ProviderClient["LLMProviderClient<br/>(Dispatches prompt with private server API secret key)<br/>[Status: Designed for Build 1]"]
        ResponseSanitizer["ResponseParser & ActionExtractor<br/>(Extracts explanation text and structured SuggestionAction)<br/>[Status: Designed for Build 1]"]
    end

    subgraph CloudAI["External Cloud AI Provider"]
        GeminiAPI["External LLM API (Gemini or OpenAI, selection pending)<br/>(Processes formatted prompt and generates response)<br/>[Status: External Cloud Service]"]
    end

    subgraph ClientExecution["Client-Side Action Execution (Human Confirmation Guard)"]
        ConfirmationModal["Confirmation Dialog<br/>('Assistant suggests setting length to 0.8m. Apply?')<br/>[Status: Designed for Build 1]"]
        CommandPipeline["Standard Command Validation Pipeline<br/>(Executes change ONLY after student confirmation)<br/>[Status: Designed for Build 1]"]
    end

    UIRequest --> ContextBuilder
    ContextBuilder -->|"HTTPS POST /api/ai/chat (TLS 1.3)"| AuthGuard
    AuthGuard --> PIIScrubber
    PIIScrubber --> TemplateEngine
    TemplateEngine --> ProviderClient
    ProviderClient -->|"HTTPS POST /v1beta/models/... (TLS 1.3)"| GeminiAPI
    GeminiAPI -->|JSON completion response| ProviderClient
    ProviderClient --> ResponseSanitizer
    ResponseSanitizer -->|"HTTPS 200 OK Response (JSON)"| ConfirmationModal

    ConfirmationModal -->|Student clicks 'Confirm'| CommandPipeline
    ConfirmationModal -.->|Student clicks 'Reject'| Dismiss["Action Dismissed"]

    %% Legend
    subgraph Legend3_4["Legend (LN07 Notation)"]
        L_ClientAI["Client Component"]:::client
        L_ProxyAI["Server Proxy Node"]:::proxy
        L_CloudAI["External LLM API"]:::cloud
        L_ExecAI["Validation Guard"]:::exec
    end

    classDef client fill:#e3f2fd,stroke:#1565c0,stroke-width:1.5px;
    classDef proxy fill:#ede7f6,stroke:#512da8,stroke-width:1.5px;
    classDef cloud fill:#efebe9,stroke:#4e342e,stroke-width:1.5px;
    classDef exec fill:#e8f5e9,stroke:#2e7d32,stroke-width:1.5px;

    class UIRequest,ContextBuilder,L_ClientAI client;
    class AuthGuard,PIIScrubber,TemplateEngine,ProviderClient,ResponseSanitizer,L_ProxyAI proxy;
    class GeminiAPI,L_CloudAI cloud;
    class ConfirmationModal,CommandPipeline,Dismiss,L_ExecAI exec;
```

---

#### 4.3.5 Dynamic Component Collaboration & Operational Flows {#435-dynamic-component-collaboration--operational-flows}

To bridge the gap between static component diagrams and real-time runtime execution, this section details the exact operational mechanics of PhysiX. It provides concrete answers and contracts for command payloads, validation rules, error handling, solver data ingestion, rendering pipelines, lifecycle state machines, and reset invariants.

##### 4.3.5.1 Typed Command Interfaces & Data Payloads

Every state mutation in PhysiX is dispatched as an immutable, strongly typed command through the central coordination pipeline. The table below specifies the exact payloads, types, units, and preconditions for core commands:

| Command Type | Payload Field | TypeScript Type | SI Unit | Description & Example Values | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SetParameter` | `parameterKey`<br>`value`<br>`unit`<br>`source` | `string`<br>`number`<br>`string`<br>`'UI' \| 'AI'` | SI unit (`m`, `kg`, `rad`, `V`, `ohm`) | Changes a physical parameter before running.<br>Example: `{ parameterKey: 'lengthM', value: 0.80, unit: 'm', source: 'UI' }`. Allowed keys: `'lengthM'`, `'massKg'`, `'initialAngleDeg'`, `'sourceVoltageV'`, `'resistanceOhms'`. | `[Implemented]` (Pendulum keys) |
| `Run` / `ReleaseBob` | `timestamp`<br>`initialAngleRad` | `number`<br>`number` | `s`<br>`rad` | Transitions simulation status from `'armed'` to `'swinging'`. Releases bob from displaced angle $\theta_0$. | `[Implemented]` |
| `StartTimer` | `timestamp` | `number` | `s` | Starts the virtual stopwatch chronometer at student's chosen cycle crossing. | `[Implemented]` |
| `StopTimer` | `timestamp` | `number` | `s` | Stops the virtual chronometer when student clicks "Dừng đo" after 10 cycles; captures elapsed duration $t_{10}$. | `[Implemented]` |
| `Pause` | `timestamp` | `number` | `s` | Temporarily halts fixed-timestep stepping; apparatus retains current position and velocity vectors. | `[Prototype]` |
| `RecordTrial` | `trialNumber`<br>`studentNotes` | `number`<br>`string` | N/A | Takes an immutable snapshot of current validated parameters and measurements, appending a row to `WorksheetStore.recordedTrials`. | `[Designed for Build 1]` |
| `ResetCurrentTrial`| `preserveParameters` | `boolean` | N/A | Restores the simulation clock to $t=0$, resets apparatus pose to initial conditions, clears unrecorded readings, and strictly preserves all previously recorded trials. | `[Implemented]` (simulation reset)<br>`[Designed for Build 1]` (trial table) |
| `RestartExperiment`| `confirmWipe` | `boolean` | N/A | Requests user confirmation; upon confirmation, clears all recorded trials and resets to Step 1. | `[Designed for Build 1]` |

##### 4.3.5.2 Validation Pipeline & Step Gating Responsibilities

Validation in PhysiX operates as a two-stage filter before any command reaches domain solvers:

1. **Stage 1 — Domain Parameter Bounds Validation (`parameterBounds.ts`):**
   - **Responsible Component:** `ParameterBoundsValidator` (`[Implemented]`).
   - **Validation Rules:** Inspects numerical parameters against defined closed intervals $[\text{min}, \text{max}]$. To prevent floating-point rounding errors (e.g., $10^\circ \to 0.17453292519943295\text{ rad}$) from falsely failing validation, comparisons apply a relative tolerance $\epsilon = 10^{-9}$:
     $$\text{valid} \iff (\text{min} - \epsilon) \le \text{value} \le (\text{max} + \epsilon)$$
   - **Allowed Bounds in MVP:**
     - Simple Pendulum String Length: $l \in [0.2, 1.5]\text{ m}$ (Step $0.05\text{ m}$).
     - Simple Pendulum Bob Mass: $m \in [0.05, 0.2]\text{ kg}$ (Step $0.01\text{ kg}$).
     - Simple Pendulum Release Angle: $|\theta_0| \in [1^\circ, 10^\circ]$ (Small-angle approximation domain).
     - Ohm's Law Source Voltage: $U \in [0.0, 12.0]\text{ V}$ (Step $0.5\text{ V}$).
     - Ohm's Law Resistor Board: $R \in [5.0, 100.0]\,\Omega$.
2. **Stage 2 — Guided Workflow Step Gating (`guidedStepEvaluator.ts`):**
   - **Responsible Component:** `GuidedStepStateMachine` (`[Designed for Build 1]`).
   - **Validation Rules:** Ensures the user performs actions in pedagogical order:
     - In Step 1 (*Set String Length*), modifying `lengthM` is accepted; attempting to release the bob triggers an out-of-order guidance alert.
     - In Step 2 (*Displace Bob*), dragging the bob to angle $\theta_0$ is enabled.
     - In Step 3 (*Release and Time*), releasing is allowed; modifying `lengthM` while the bob is actively swinging is rejected with a `WRONG_STATUS` error code.

##### 4.3.5.3 Error Recovery & Diagnostic Feedback Format

When a parameter or action fails validation, the system **never throws unhandled exceptions, never corrupts simulation state, and never crashes the 3D scene**. Instead, it returns a structured `ValidationResult` object:

```typescript
export interface ValidationIssue {
    readonly key: string;                     // e.g., 'lengthM'
    readonly code: 'NOT_A_NUMBER' | 'BELOW_MIN' | 'ABOVE_MAX' | 'WRONG_STATUS';
    readonly value: number;                  // e.g., 0.1
    readonly min?: number;                   // 0.2
    readonly max?: number;                   // 1.5
    readonly unit?: string;                  // 'm'
    readonly message: string;                // Localized diagnostic explanation
}

export type ValidationResult =
    | { readonly ok: true }
    | { readonly ok: false; readonly issues: readonly ValidationIssue[] };
```

**UI Feedback Flow:**
1. The UI slider or input field receives `{ ok: false, issues: [...] }`.
2. The input field border turns red (`border-red-500`), and an inline diagnostic tooltip displays:
   > *"Giá trị chiều dài dây treo 0.10 m nằm ngoài giới hạn cho phép [0.20 m – 1.50 m]. Vui lòng điều chỉnh lại."*
   > (English UI: *"The string length 0.10 m is outside the allowed range [0.20 m – 1.50 m]. Please adjust it."*)
3. The command is dropped. The domain model retains the **last valid accepted value** (e.g., $0.80\text{ m}$), preventing corrupted values from propagating to numerical solvers.

##### 4.3.5.4 Solver Data Ingestion & State Vector Initialization

When `SetParameter` passes validation:
1. `CommandDispatcher` invokes `ExperimentDefinition.setParameters(params)`.
2. The experiment model converts display values to pure SI units:
   $$l = 0.80\text{ m},\quad m = 0.05\text{ kg},\quad \theta_0 = 5^\circ \times \frac{\pi}{180} \approx 0.087266\text{ rad}$$
3. The model constructs the canonical state vector $\mathbf{y}_0$ for numerical integration:
   $$\mathbf{y}_0 = \begin{bmatrix} \theta(0) \\ \omega(0) \end{bmatrix} = \begin{bmatrix} \theta_0 \\ 0 \end{bmatrix}$$
4. The solver precomputes physical constant ratios:
   $$\frac{g}{l} = \frac{9.8\text{ m/s}^2}{0.80\text{ m}} = 12.25\text{ s}^{-2}$$
5. The `FixedTimestepAccumulator` is reset ($t_{\text{accumulated}} = 0$). The simulation status is updated to `'armed'`, ready for release.

##### 4.3.5.5 End-to-End Pipeline: From Solver to 3D Scene, Digital Instruments, and Graphs

A frequent point of architectural failure in web labs is coupling physics stepping to the browser's render loop. PhysiX strictly isolates these frequencies through a three-stage pipeline:

```
[Browser RAF 60-144Hz] ──▶ [Accumulator consume()] ──▶ [Fixed Steps 1 ms / 1000 Hz (RK4)] ──▶ [State Interpolator α]
                                                               │                                 │
                                                               ▼ (Authoritative State)           ▼ (Visual Transform)
                                                   [Digital Instruments 3D]               [Three.js Meshes]
                                                   [DataTable & Graph Plotter]
```

1. **High-Frequency Physics Stepping ($1\text{ ms}$ / $1000\text{ Hz}$):**
   - In each browser animation frame, `FixedTimestepAccumulator.consume(realDeltaS)` receives the elapsed wall-clock time $\Delta t$.
   - The accumulator computes the integer number of fixed steps to execute:
     $$\text{steps} = \min\left(\left\lfloor \frac{t_{\text{accumulated}}}{dt} \right\rfloor, \text{maxStepsPerFrame}\right)$$
   - For each step, the Runge-Kutta 4th Order solver advances the non-linear equation $\theta'' = -\frac{g}{l}\sin\theta$:
     $$\mathbf{y}_{n+1} = \mathbf{y}_n + \frac{dt}{6}\left(\mathbf{k}_1 + 2\mathbf{k}_2 + 2\mathbf{k}_3 + \mathbf{k}_4\right)$$
   - The resulting state is stored as `currentState`, while the previous step is retained as `previousState`.
2. **3D Mesh Rendering with State Interpolation ($\alpha$):**
   - The leftover fraction $\alpha = \frac{t_{\text{accumulated}}}{dt} \in [0, 1)$ represents the exact temporal position of the render frame between physics steps.
   - `StateInterpolator.lerp(previousState.angleRad, currentState.angleRad, alpha)` computes:
     $$\theta_{\text{render}} = \theta_{\text{previous}} + \alpha \cdot \left(\theta_{\text{current}} - \theta_{\text{previous}}\right)$$
   - The R3F `useFrame()` hook updates the Three.js mesh transform directly on the GPU render thread:
     ```typescript
     stringMesh.rotation.z = interpolatedAngleRad;
     bobMesh.position.set(lengthM * Math.sin(interpolatedAngleRad), -lengthM * Math.cos(interpolatedAngleRad), 0);
     ```
   - This bypasses React component re-rendering, sustaining a silky-smooth $60\text{–}144\text{ FPS}$ with zero jitter.
3. **Virtual Instruments Projection:**
   - Virtual instruments (digital stopwatch, DC multimeter LCD) **never use interpolated values**. They read strictly from `MeasurementProjector.deriveReadings(currentState)`.
   - The stopwatch is started and stopped only by the student (`StartTimer` / `StopTimer`, button or key `T`). The system never detects oscillations or stops the clock automatically; while running, the stopwatch shows the elapsed simulated time until the student clicks "Stop timer" ("Dừng đo").
4. **Data Tables & Graphs:**
   - Discrete recorded trials are appended as immutable `TrialSnapshot` objects to `WorksheetStore.recordedTrials`.
   - The $T^2$ vs $l$ line chart renders these confirmed data points alongside the theoretical curve ($T^2 = \frac{4\pi^2}{g}l$) using `uPlot`/`Recharts`.

##### 4.3.5.6 Reset Semantics & Data Preservation Invariant

To satisfy academic honesty and prevent accidental data loss, PhysiX enforces an explicit architectural boundary between resetting a trial run and restarting the entire lab:

| Operation | Trigger | Simulation Clock & Apparatus | Active Step | Confirmed Trial Snapshots (`recordedTrials`) | Confirmation Required? | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`Reset Current Trial`** | User clicks "Làm lại lượt đo" | $t_{\text{sim}} \leftarrow 0$; bob returns to initial release angle $\theta_0$; timer resets to $0.00\text{ s}$. | Preserved at current step | **STRICTLY PRESERVED** (all previously recorded rows 1, 2, 3 remain intact in table & graph). | No (instant, non-destructive). | `[Implemented]` (simulation reset)<br>`[Designed for Build 1]` (trial table) |
| **`Next Trial`** | User records data and advances | Returns apparatus to setup state; unlocks parameter sliders for next trial configuration. | Advances or repeats parameter setup | **STRICTLY PRESERVED** | No | `[Designed for Build 1]` |
| **`Restart Experiment`** | User clicks "Bắt đầu lại từ đầu" | All apparatus, wires, meters reset to original factory defaults. | Resets to Step 1 | **PERMANENTLY CLEARED** (`recordedTrials = []`). | **YES** (blocking modal: *"Toàn bộ dữ liệu đo đạc sẽ bị xóa. Bạn có chắc chắn?"*). | `[Designed for Build 1]` |

---

##### 4.3.5.7 Guided Lab Lifecycle State Machine Diagram {#4357-guided-lab-lifecycle-state-machine-diagram}

In accordance with UML state machine modeling standards (LN07 slide 11), the execution lifecycle of a guided experiment trial is formally modeled below:

```mermaid
stateDiagram-v2
    PREPARED : PREPARED - apparatus at rest, setting controls unlocked
    ARMED : ARMED - controls locked, bob can be dragged
    RELEASED : RELEASED - bob swinging (RK4), stopwatch at 0.00 s
    TIMING : TIMING - stopwatch running, student counts 10 oscillations
    PROVISIONAL : PROVISIONAL - bob and stopwatch frozen, provisional row shows N = 10, t and T = t/10, no reference value, error or pass/fail
    CONFIRMED : CONFIRMED - reading stored as an immutable trial snapshot

    [*] --> PREPARED : Start Guided (trial 1 of 6)
    PREPARED --> PREPARED : SetParameter(key, value) [within bounds]
    PREPARED --> ARMED : Run() [length and mass match the active trial]
    ARMED --> ARMED : DragBob(angle) [1° ≤ θ0 ≤ 10°]
    ARMED --> RELEASED : ReleaseBob()
    RELEASED --> TIMING : StartTimer() [button or key T]
    RELEASED --> PREPARED : ResetCurrentTrial()
    TIMING --> PROVISIONAL : StopTimer() [button or key T, never automatic]
    PROVISIONAL --> PREPARED : Retry() / discardPendingTrial()
    PROVISIONAL --> CONFIRMED : NextTrial() or ConfirmMeasurements()
    CONFIRMED --> PREPARED : [trial < 6] / load next trial settings
    CONFIRMED --> [*] : [trial = 6] / open final assessment (UC03.1.4)
    PREPARED --> PREPARED : RestartExperiment() [user confirms] / clear trials, back to trial 1
```

---

##### 4.3.5.8 Sequence Diagram 1: Parameter Modification & Validation Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Student / Teacher
    participant UI as LabWorkspace (React)
    participant Dispatcher as CommandDispatcher
    participant BoundVal as ParameterBoundsValidator
    participant StepVal as GuidedStepStateMachine
    participant Model as PendulumExperimentModel
    participant Store as SessionStore (Zustand)

    User->>UI: Adjusts String Length Slider (e.g., 0.80 m)
    UI->>Dispatcher: dispatch(SetParameter: { key: 'lengthM', value: 0.80, unit: 'm' })
    
    Dispatcher->>BoundVal: validateAgainstBounds(0.80, LENGTH_BOUND)
    alt Value out of bounds (e.g. 0.10 m)
        BoundVal-->>Dispatcher: ValidationResult: { ok: false, issues: [BELOW_MIN] }
        Dispatcher-->>UI: Reject command & return ValidationResult
        UI->>UI: Highlight red border & show inline tooltip: "0.2m - 1.5m required"
        UI-->>User: Visual error feedback (retain last valid 0.80m)
    else Value valid (0.80 m)
        BoundVal-->>Dispatcher: ValidationResult: { ok: true }
        Dispatcher->>StepVal: canModifyParameter('lengthM', currentStep)
        alt Action not permitted at current step
            StepVal-->>Dispatcher: StepResult: { allowed: false, reason: "Finish Step 1 first" }
            Dispatcher-->>UI: Reject command & show step guide modal
        else Action permitted
            StepVal-->>Dispatcher: StepResult: { allowed: true }
            Dispatcher->>Model: setParameters({ lengthM: 0.80 })
            Model->>Model: Recompute state vector y0 and g/l ratio
            Model-->>Dispatcher: Accepted, new state: 'setup'
            Dispatcher->>Store: updateState({ lengthM: 0.80, status: 'setup' })
            Store-->>UI: Reactive store notification
            UI-->>User: Slider updates cleanly to 0.80 m
        end
    end
```

---

##### 4.3.5.9 Sequence Diagram 2: High-Frequency Stepping & Presentation Interpolation Flow

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Browser RAF Loop
    participant Accumulator as FixedTimestepAccumulator
    participant Solver as RK4Solver
    participant Model as PendulumExperimentModel
    participant Interpolator as StateInterpolator
    participant Scene as 3D Mesh (R3F Scene)
    participant Instrument as Virtual Chronometer (3D LCD)

    Note over Browser,Instrument: High-Frequency Animation Frame (every ~16.6 ms at 60 FPS)
    Browser->>Accumulator: consume(realDeltaS = 0.0166)
    Note over Accumulator: Accumulator evaluates elapsed time vs fixed dt = 0.001 s (1 ms)
    loop Fixed Physics Steps (e.g., 16 steps)
        Accumulator->>Model: step(currentState, dt = 0.001)
        Model->>Solver: rk4Step(f, t, y, dt)
        Solver-->>Model: Return next state vector [angle, angularVelocity]
        Model-->>Accumulator: Save previousState & update currentState
    end
    Accumulator-->>Browser: Return alpha = remainder / dt (e.g. 0.6)

    Browser->>Interpolator: lerp(previousState.angle, currentState.angle, alpha)
    Interpolator-->>Scene: Return interpolatedAngleRad
    Scene->>Scene: Update Three.js string rotation & bob transform (Direct GPU)

    Note over Model,Instrument: Instrument reads Authoritative State (Zero Interpolation)
    Model->>Instrument: deriveReadings(currentState)
    Instrument->>Instrument: Update digital chronometer LCD with simulated elapsed time
```

---

##### 4.3.5.10 Sequence Diagram 3: Measurement Recording & Trial Reset Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor User as Student / Teacher
    participant UI as MeasurementPanel (React)
    participant Dispatcher as CommandDispatcher
    participant Model as PendulumExperimentModel
    participant Worksheet as WorksheetStore
    participant TableGraph as DataTable & Graph

    Note over User,TableGraph: Trial 1 (l = 0.50 m, m = 100 g, 10°): student counted 10 oscillations and clicked "Stop timer" (t10 = 14.20 s)
    User->>UI: Clicks "Next trial" to confirm the provisional row
    UI->>Dispatcher: dispatch(RecordTrial: { trialNumber: 1 })
    Dispatcher->>Model: getConfirmedSnapshot()
    Model-->>Dispatcher: Snapshot: { trial: 1, lengthM: 0.50, massKg: 0.10, angleDeg: 10, n: 10, t10: 14.20, periodT: 1.420 }
    Dispatcher->>Worksheet: recordSnapshot(Snapshot)
    Worksheet->>Worksheet: Append immutable row to recordedTrials[]
    Worksheet-->>TableGraph: Reactive store update
    TableGraph-->>User: Display Row 1 in Table & Plot point (l, T) on Graph (no error or pass/fail during collection)

    Note over User,TableGraph: Student wants to repeat setup (Reset Current Trial)
    User->>UI: Clicks "Làm lại lượt đo" (Reset Current Trial)
    UI->>Dispatcher: dispatch(ResetCurrentTrial)
    Dispatcher->>Model: resetTrial()
    Model->>Model: Reset clock to 0, bob to initial angle, stopwatch to 00:00.00
    Model-->>Dispatcher: State reset to 'setup'
    Dispatcher-->>UI: Update active workbench controls
    Note over Worksheet,TableGraph: DATA PRESERVATION: recordedTrials[] remains 100% UNTOUCHED
    TableGraph-->>User: Apparatus reset to rest, Row 1 remains intact in Table & Graph!
```

---

### 4.4 C4 Level 4: Code & Detailed Class Diagrams (8-Question Compliance) {#44-c4-level-4-code--detailed-class-diagrams}

This section provides the concrete object-oriented design and detailed structural specifications for all core components in PhysiX. Each subsystem includes a comprehensive Mermaid Class Diagram followed by an in-depth breakdown of key classes, attributes, methods, types, and behavioral patterns.

#### 4.4.1 Component: Authoritative Simulation Core & Solvers {#441-component-authoritative-simulation-core--solvers}

##### Architectural Role & Responsibilities
The **Simulation Core** (`src/simulation-core/`) is a pure TypeScript domain library. It has zero dependencies on React, Three.js, DOM APIs, or external network adapters. It provides the mathematical foundation of PhysiX: numerical integration of non-linear differential equations, DC circuit analysis, parameter bounds enforcement, and decoupled fixed-frequency execution.

###### 8-Question Architectural Alignment Summary

| # | Architectural Question | Authoritative Design Answer in PhysiX Simulation Core |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Deterministic numerical solution of physical laws and boundary condition enforcement in pure TypeScript without UI coupling. |
| **Q2** | **Input Payloads & Types** | Strongly typed parameter maps in SI units: `lengthM: number` ($[0.2, 1.5]\text{ m}$), `massKg: number` ($[0.05, 0.2]\text{ kg}$), `initialAngleDeg: number` ($[1^\circ, 10^\circ]$), `dt: number` ($0.001\text{ s}$). |
| **Q3** | **Validation Rules & Gating** | Closed intervals with floating-point tolerance $\epsilon = 10^{-9}$; Kirchhoff loop closure checks; small-angle regime checks. |
| **Q4** | **Error Handling & Feedback** | Returns structured `ValidationResult` with `ValidationIssue[]`; non-destructive rejection preserving last valid state. |
| **Q5** | **Computation Pipeline** | Classical 4th-order Runge-Kutta ODE integration for pendulum; analytical series-circuit Ohm/Kirchhoff solver with topology validation for DC circuits. |
| **Q6** | **Downstream Propagation** | Un-interpolated state to digital instruments; temporal remainder $\alpha$ to visual interpolator; discrete snapshots to `WorksheetStore`. |
| **Q7** | **State Preservation / Reset** | Clock and pose reset on `ResetCurrentTrial`; all confirmed rows in `recordedTrials` preserved permanently. |
| **Q8** | **Class & Type Design** | Standardized `IExperimentDefinition` strategy interface, `RungeKutta4Solver`, `FixedTimestepRunner` (see UML below). |

```mermaid
classDiagram
    %% Title: UML Class Diagram - Authoritative Simulation Core Subsystem (LN07 Standard)
    class IExperimentDefinition {
        <<interface>>
        +String experimentId
        +String title
        +List~ParameterBound~ parameterBounds
        +validateParameters(Map~String_Any~ params) ValidationResult
        +getInitialState() SimulationState
        +step(SimulationState current, Number dt) SimulationState
        +measure(SimulationState state) Map~String_Number~
    }

    class ParameterBound {
        +String key
        +Number min
        +Number max
        +Number step
        +String unit
        +isSatisfied(Number val) Boolean
    }

    class ValidationResult {
        +Boolean ok
        +List~ValidationIssue~ issues
        +isValid() Boolean
    }

    class ValidationIssue {
        +String key
        +String code
        +Number rejectedValue
        +String message
    }

    class FixedTimestepRunner {
        -Number timestepSeconds
        -Number maxSubSteps
        -Number accumulator
        -Number lastFrameTimestamp
        +advance(Number currentTime, IExperimentDefinition exp, SimulationState state) StepResult
        +resetAccumulator() void
    }

    class StepResult {
        +SimulationState previousState
        +SimulationState currentState
        +Number alpha
    }

    class StateInterpolator {
        +interpolatePendulum(PendulumState prev, PendulumState curr, Number alpha) PendulumState
        +interpolateCircuit(CircuitState prev, CircuitState curr, Number alpha) CircuitState
    }

    class ISolver {
        <<interface>>
        +integrate(Function derivative, List~Number~ y0, Number t0, Number dt) List~Number~
    }

    class RungeKutta4Solver {
        +integrate(Function derivative, List~Number~ y0, Number t0, Number dt) List~Number~
    }

    class NodalCircuitSolver {
        +solveVoltages(List~CircuitNode~ nodes, List~CircuitBranch~ branches) Map~String_Number~
        +calculateCurrents(Map~String_Number~ nodeVoltages) Map~String_Number~
    }

    class PendulumExperimentModel {
        -Number lengthM
        -Number massKg
        -Number gravityG
        -Number dampingCoefficient
        -ISolver odeSolver
        +setParameters(Number length, Number mass, Number angle) ValidationResult
        +releaseBob(Number initialAngleDeg) void
        +computeDerivatives(Number t, List~Number~ y) List~Number~
        +measurePeriod() Number
    }

    class OhmsLawExperimentModel {
        -Number sourceVoltageV
        -Number resistanceOhms
        -Boolean switchClosed
        -NodalCircuitSolver circuitSolver
        +setSourceVoltage(Number volts) ValidationResult
        +setResistorValue(Number ohms) ValidationResult
        +toggleSwitch(Boolean closed) void
        +measureCurrent() Number
    }

    IExperimentDefinition <|.. PendulumExperimentModel : realizes [Implemented]
    IExperimentDefinition <|.. OhmsLawExperimentModel : realizes [Implemented]
    FixedTimestepRunner "1" o-- "1" IExperimentDefinition : drives [Implemented]
    FixedTimestepRunner ..> StepResult : produces
    StateInterpolator ..> StepResult : consumes
    PendulumExperimentModel "1" o-- "1" ISolver : delegates [Implemented]
    ISolver <|.. RungeKutta4Solver : realizes [Implemented]
    OhmsLawExperimentModel "1" o-- "1" NodalCircuitSolver : delegates [Implemented]
    IExperimentDefinition "1" *-- "1..*" ParameterBound : configures
    IExperimentDefinition ..> ValidationResult : returns
    ValidationResult "1" *-- "0..*" ValidationIssue : contains
```

##### Detailed Class Specifications

###### 1. `IExperimentDefinition` (Interface)
- **Design Role:** Strategy pattern interface. Defines the unified contract that every physics experiment in GDPT 2018 must implement.
- **Key Methods:**
  - `validateParameters(params: Map<string, any>): ValidationResult`: Checks input parameters against physical boundaries. Returns `{ ok: true }` or a list of issues.
  - `getInitialState(): SimulationState`: Instantiates the default mathematical state vector at $t=0$.
  - `step(current: SimulationState, dt: number): SimulationState`: Pure functional transition step. Advances state by $dt$ seconds. Never mutates input state.
  - `measure(state: SimulationState): Map<string, number>`: Projects authoritative physical readings (period $T$, current $I$, voltage $U$) in SI units.

###### 2. `FixedTimestepAccumulator` (Class)
- **Design Role:** Numerical clock decoupler. Ensures simulation determinism across variable hardware refresh rates ($60\text{ Hz}-144\text{ Hz}$).
- **Attributes:**
  - `stepS: number` (SI: `s`): Fixed timestep duration ($0.001\text{ s}$ for the pendulum). Circuit analysis is analytical and runs on parameter change, not on a time step.
  - `maxStepsPerConsume: number`: Upper safety clamp (default: $250$) preventing the browser from freezing ("spiral of death") when waking from a background tab.
  - `accumulatedS: number` (SI: `s`): Residual unconsumed time buffer.
- **Methods:**
  - `consume(realDeltaS: number): number`: Takes wall-clock delta, accumulates time, and returns the exact integer count of fixed steps to advance.
  - `get alpha(): number`: Computes temporal remainder ratio $\alpha = \frac{t_{\text{accumulated}}}{dt} \in [0, 1]$ for visual interpolation.
  - `reset(): void`: Flushes accumulated time buffer to zero.

###### 3. `RungeKutta4Solver` (Class realizing `ISolver`)
- **Design Role:** High-precision numerical ODE solver. Implements the classical Runge-Kutta 4th-order algorithm with local truncation error $\mathcal{O}(dt^5)$ and global error $\mathcal{O}(dt^4)$.
- **Methods:**
  - `integrate(f: DerivativeFunction, y0: readonly number[], t0: number, dt: number): number[]`: Computes the weighted average of four vector slopes:
    $$\mathbf{k}_1 = f(t, \mathbf{y}),\quad \mathbf{k}_2 = f(t + \frac{dt}{2}, \mathbf{y} + \frac{dt}{2}\mathbf{k}_1),\quad \mathbf{k}_3 = f(t + \frac{dt}{2}, \mathbf{y} + \frac{dt}{2}\mathbf{k}_2),\quad \mathbf{k}_4 = f(t + dt, \mathbf{y} + dt\mathbf{k}_3)$$
    Returns $\mathbf{y}_{n+1} = \mathbf{y}_n + \frac{dt}{6}(\mathbf{k}_1 + 2\mathbf{k}_2 + 2\mathbf{k}_3 + \mathbf{k}_4)$.

###### 4. `PendulumExperimentModel` (Class realizing `IExperimentDefinition`)
- **Design Role:** Domain model for the Simple Pendulum experiment (`UC03.1`).
- **Attributes:**
  - `lengthM: number` (SI: `m`, bounds: $[0.2, 1.5]$): Suspension string length.
  - `massKg: number` (SI: `kg`, bounds: $[0.05, 0.2]$): Bob mass.
  - `gravityG: number` (SI: `m/s²`, default: $9.8$): Standard GDPT 2018 gravitational acceleration.
  - `status: PendulumRunStatus`: State machine (`'setup' | 'armed' | 'swinging' | 'frozen' | 'error'`).
  - `state: PendulumState`: Vector $[\theta(t), \omega(t)]$.
- **Methods:**
  - `setParameters(length: number, mass: number): ValidationResult`: Validates and commits parameters before release.
  - `releaseBob(initialAngleDeg: number): void`: Transitions to `'swinging'`, starts stopwatch at $t_{\text{sim}} = 0$.
  - `computeDerivatives(t: number, y: readonly number[]): number[]`: Evaluates $\theta' = \omega$, $\omega' = -\frac{g}{l}\sin\theta$.

###### 5. `OhmsLawExperimentModel` (Class realizing `IExperimentDefinition`)
- **Design Role:** Domain model for the Ohm's Law DC circuit experiment (`UC03.2`).
- **Attributes:**
  - `sourceVoltageV: number` (SI: `V`, bounds: $[0.0, 12.0]$): Adjustable DC power supply voltage.
  - `resistanceOhms: number` (SI: $\Omega$, bounds: $[5.0, 100.0]$): Test resistor value.
  - `switchClosed: boolean`: State of the physical knife switch on the breadboard.
  - `circuitSolver: NodalCircuitSolver`: Matrix nodal solver solving Kirchhoff's Current Law (KCL).
- **Methods:**
  - `setSourceVoltage(volts: number): ValidationResult`: Validates and applies power supply voltage.
  - `setResistorValue(ohms: number): ValidationResult`: Validates and swaps test resistor.
  - `toggleSwitch(closed: boolean): void`: Opens/closes circuit; re-evaluates branch currents immediately.
  - `measureCurrent(): number`: Returns current $I = U / R$ in Amperes ($\text{A}$).

###### 6. `NodalCircuitSolver` (Class)
- **Design Role:** Pure DC circuit analysis solver. Validates the wiring topology with a port adjacency graph, then applies Ohm's law and Kirchhoff's voltage law to the resulting series loop. It is implemented as `solveOhmsLawCircuit` in `src/simulation-core/solvers/electrical/ohmsLawSolver.ts`.
- **Methods (implemented as pure functions):**
  - `solveOhmsLawCircuit(params): CircuitAnalysisResult`: Returns the supply voltage, measured voltage, current, power, equivalent resistance and a bilingual diagnostic for the seven fault states (open circuit, open switch, short circuit, ammeter in parallel, voltmeter in series, reversed polarity, incomplete wiring).
  - `getStandardValidWires(): CircuitWire[]`: Returns the reference series wiring used by the Guided flow.

---

#### 4.4.2 Component: Experiment Coordination & State Engine {#442-component-experiment-coordination--state-engine}

##### Architectural Role & Responsibilities
The **Experiment Coordination** subsystem (`src/store/`, `src/features/`) manages the application runtime: it coordinates active lab modes, evaluates guided step conditions, processes user commands, and accumulates immutable trial snapshots without data loss.

###### 8-Question Architectural Alignment Summary

| # | Architectural Question | Authoritative Design Answer in PhysiX Experiment Coordination |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Application session lifecycle, command dispatching, guided step state machine gating, and immutable trial snapshot persistence. |
| **Q2** | **Input Payloads & Types** | Typed command objects (`SetParameterCommand`, `RunCommand`, `RecordTrialCommand`, `ResetCurrentTrialCommand`). |
| **Q3** | **Validation Rules & Gating** | Precondition verification: step ordering prerequisites (`canAdvance`), status guards (cannot alter length during active swing). |
| **Q4** | **Error Handling & Feedback** | Returns `CommandResult { accepted: false, reason: string }`; triggers instructional popups without modifying state. |
| **Q5** | **Computation Pipeline** | Finite State Machine transitions; trial error calculations $\text{Error} = |T_{\text{meas}} - T_{\text{theo}}| / T_{\text{theo}} \times 100\%$, computed only in the final assessment (UC03.1.4), never during data collection. |
| **Q6** | **Downstream Propagation** | Selective Zustand store subscriptions emit shallow equality notifications to React UI panels, tables, and charts. |
| **Q7** | **State Preservation / Reset** | **Data Preservation Invariant:** `ResetCurrentTrial` clears temporary telemetry but keeps `WorksheetStore.recordedTrials` 100% intact. |
| **Q8** | **Class & Type Design** | `ExperimentSessionStore`, `GuidedStepStateMachine`, `CommandDispatcher`, `WorksheetStore` (see UML below). |

```mermaid
classDiagram
    %% Title: UML Class Diagram - Experiment Coordination & State Engine (LN07 Standard)
    class ExperimentSessionStore {
        +String activeExperimentId
        +LabMode currentMode
        +SimulationLifecycleState lifecycle
        +SimulationState currentState
        +SimulationState visualState
        +setExperiment(String id) void
        +setMode(LabMode mode) void
        +dispatchCommand(IExperimentCommand cmd) CommandResult
        +resetCurrentTrial() void
        +restartExperiment() void
    }

    class LabMode {
        <<enumeration>>
        GUIDED_EXPERIMENT
        OPEN_LAB_EXPLORATION
    }

    class SimulationLifecycleState {
        <<enumeration>>
        UNINITIALIZED
        IDLE_READY
        RUNNING
        PAUSED
        TRIAL_COMPLETED
    }

    class IExperimentCommand {
        <<interface>>
        +String type
        +Number timestamp
        +Map~String_Any~ payload
    }

    class CommandDispatcher {
        -Map~String_ICommandValidator~ validators
        +dispatch(IExperimentCommand command, SimulationState state) CommandResult
    }

    class CommandResult {
        +Boolean accepted
        +String reason
        +SimulationState resultingState
    }

    class GuidedStepStateMachine {
        +Number currentStepIndex
        +List~GuidedStepDefinition~ steps
        +canAdvance(SimulationState state) Boolean
        +advanceStep() Boolean
        +goToStep(Number index) void
        +getCurrentInstruction() GuidedStepDefinition
    }

    class GuidedStepDefinition {
        +Number stepNumber
        +String title
        +String instructionText
        +String requiredActionType
        +Map~String_Any~ expectedCondition
        +Boolean isMet(SimulationState state) Boolean
    }

    class WorksheetStore {
        +String experimentId
        +List~TrialSnapshot~ recordedTrials
        +TrialSnapshot pendingTrial
        +recordSnapshot(TrialSnapshot snapshot) void
        +discardPendingTrial() void
        +clearAllTrials() void
    }

    class TrialSnapshot {
        +String trialId
        +Number trialNumber
        +Number timestamp
        +Map~String_Number~ inputParameters
        +Map~String_Number~ outputMeasurements
        +Number relativeErrorPercent
        +String studentNotes
    }

    ExperimentSessionStore "1" o-- "1" LabMode : configures [Designed for Build 1]
    ExperimentSessionStore "1" o-- "1" SimulationLifecycleState : maintains [Designed for Build 1]
    ExperimentSessionStore "1" --> "1" CommandDispatcher : delegates [Designed for Build 1]
    CommandDispatcher ..> IExperimentCommand : processes
    CommandDispatcher ..> CommandResult : returns
    ExperimentSessionStore "1" --> "1" GuidedStepStateMachine : synchronizes [Designed for Build 1]
    GuidedStepStateMachine "1" *-- "1..*" GuidedStepDefinition : sequences [Designed for Build 1]
    ExperimentSessionStore "1" --> "1" WorksheetStore : notifies [Designed for Build 1]
    WorksheetStore "1" *-- "0..*" TrialSnapshot : preserves [Designed for Build 1]
```

##### Detailed Class Specifications

###### 1. `ExperimentSessionStore` (Zustand Store)
- **Design Role:** Central state hub for the active experiment session.
- **Attributes:**
  - `activeExperimentId: string`: Machine ID of active experiment (e.g. `'grade11-oscillations-pendulum'`).
  - `currentMode: LabMode`: Enum (`GUIDED_EXPERIMENT` | `OPEN_LAB_EXPLORATION`).
  - `lifecycle: SimulationLifecycleState`: Enum (`IDLE_READY` | `RUNNING` | `PAUSED` | `TRIAL_COMPLETED`).
- **Methods:**
  - `dispatchCommand(cmd: IExperimentCommand): CommandResult`: Validates and routes commands through `CommandDispatcher`.
  - `resetCurrentTrial(): void`: Invokes trial reset while preserving all worksheet rows.

###### 2. `GuidedStepStateMachine` (Class)
- **Design Role:** State machine governing pedagogical progression in Guided Lab mode.
- **Attributes:**
  - `currentStepIndex: number`: Zero-indexed active step.
  - `steps: List<GuidedStepDefinition>`: Ordered list of step rules loaded from curriculum JSON.
- **Methods:**
  - `canAdvance(state: SimulationState): boolean`: Evaluates whether current simulation state fulfills active step criteria.
  - `advanceStep(): boolean`: Advances `currentStepIndex` to next step and unlocks next set of controls.

###### 3. `WorksheetStore` (Zustand Store)
- **Design Role:** Immutable trial repository. Implements the **data preservation invariant**.
- **Attributes:**
  - `recordedTrials: List<TrialSnapshot>`: Immutable array of confirmed experiment trials.
- **Methods:**
  - `recordSnapshot(snapshot: TrialSnapshot): void`: Appends a new frozen trial record.
  - `discardPendingTrial(): void`: Discards only the unconfirmed provisional reading (Retry). Confirmed Guided rows cannot be deleted individually; they are cleared only by a confirmed `RestartExperiment`.
  - `clearAllTrials(): void`: Wipes table (called **only** via confirmed `RestartExperiment`).

###### 4. `CommandDispatcher` (Class)
- **Design Role:** Central command router and validation gateway. All user actions (from UI or AI) must pass through here.
- **Attributes:**
  - `validators: Map<string, ICommandValidator>`: Registry mapping command names to specialized validation strategies.
- **Methods:**
  - `dispatch(command: IExperimentCommand, state: SimulationState): CommandResult`: Validates command against bounds and step rules; if accepted, executes state transition; if rejected, returns diagnostic failure result.

###### 5. `GuidedStepDefinition` (Data Model)
- **Design Role:** Represents one discrete pedagogical step in the Guided Lab.
- **Attributes:**
  - `stepNumber: number`: 1-based sequential step index.
  - `title: string`: Short title (e.g. *"Adjust String Length"*).
  - `instructionText: string`: Step guidance displayed to the student.
  - `requiredActionType: string`: Expected command type (`'SET_PARAMETER'`, `'RUN_SIMULATION'`).
  - `expectedCondition: Map<string, any>`: Target criteria (e.g., `{ targetKey: 'lengthM', targetValue: 0.8 }`).
- **Methods:**
  - `isMet(state: SimulationState): boolean`: Evaluates whether current simulation state fulfills the step requirement.

###### 6. `TrialSnapshot` (Value Object)
- **Design Role:** Immutable snapshot of an individual experiment trial.
- **Attributes:**
  - `trialId: string`: Unique UUID.
  - `trialNumber: number`: Sequential index (Trial 1, 2, ...).
  - `timestamp: number`: Creation epoch millisecond.
  - `inputParameters: Map<string, number>`: Independent variables in SI units (`{ lengthM: 0.80, massKg: 0.10 }`).
  - `outputMeasurements: Map<string, number>`: Dependent variables (`{ measuredPeriodT: 1.795, theoreticalPeriodT: 1.793 }`).
  - `relativeErrorPercent: number`: Discrepancy percentage $\frac{|T_{\text{meas}} - T_{\text{theo}}|}{T_{\text{theo}}} \times 100\%$. Computed and shown only in the final assessment (UC03.1.4); it is not shown and does not block recording during data collection.
  - `studentNotes: string`: Optional observations recorded by the student.

---

#### 4.4.3 Component: 3D Presentation & Visual Interaction {#443-component-3d-presentation--visual-interaction}

##### Architectural Role & Responsibilities
The **3D Presentation** subsystem (`src/rendering/`) renders the interactive laboratory bench in WebGL using React Three Fiber, Drei, and Three.js. It converts user pointer gestures into typed simulation commands and renders interpolated simulation states at native display refresh rates.

###### 8-Question Architectural Alignment Summary

| # | Architectural Question | Authoritative Design Answer in PhysiX 3D Presentation Engine |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Hardware-accelerated 3D WebGL rendering, camera control, lighting, and gesture-to-command translation. |
| **Q2** | **Input Payloads & Types** | Interpolated simulation states $(\theta_{\text{render}}, \omega_{\text{render}}, \alpha)$, pointer drag coordinates $(x, y)$, snap terminal IDs. |
| **Q3** | **Validation Rules & Gating** | Raycast intersection testing; bounding volume hierarchy (BVH); snap radius gating ($r \le 0.05\text{ m}$). |
| **Q4** | **Error Handling & Feedback** | Visual snap indicators (green outline on valid terminal, red bounce-back on invalid wire loop). |
| **Q5** | **Computation Pipeline** | R3F `useFrame()` matrix updates: $(x = l\sin\theta, y = -l\cos\theta)$; Catmull-Rom spline cubic interpolation for wires. |
| **Q6** | **Downstream Propagation** | Dispatches `SetParameter` commands to `CommandDispatcher`; renders LCD dynamic textures on instruments. |
| **Q7** | **State Preservation / Reset** | Meshes return to initial transform upon trial reset; camera presets remain user-controlled. |
| **Q8** | **Class & Type Design** | `LabViewportCanvas`, `AbstractApparatusMesh`, `PendulumStandMesh`, `DragManipulator` (see UML below). |

```mermaid
classDiagram
    %% Title: UML Class Diagram - 3D Presentation Subsystem (LN07 Standard)
    class LabViewportCanvas {
        +WebGLRenderer glRenderer
        +PerspectiveCamera camera
        +Scene scene
        +renderFrame() void
        +handleResize(Number width, Number height) void
    }

    class CameraRigController {
        -Vector3 defaultPosition
        -Vector3 defaultTarget
        +setPreset(CameraPreset preset) void
        +focusOnApparatus(String apparatusId) void
        +resetView() void
    }

    class AbstractApparatusMesh {
        <<abstract>>
        +String apparatusId
        +Vector3 worldPosition
        +Quaternion orientation
        +Boolean isInteractable
        +render(SimulationState state) void
        +getSnapPoints() List~SnapPoint~
    }

    class PendulumStandMesh {
        -Mesh standBase
        -Mesh verticalRod
        -Mesh suspensionClamp
        -Mesh stringLine
        -Mesh bobSphere
        +render(PendulumState state) void
        +updateStringAngle(Number angleRad, Number lengthM) void
    }

    class CircuitBreadboardMesh {
        -Mesh boardPlate
        -Mesh knifeSwitch
        -Mesh dcSourceUnit
        -List~TerminalPointMesh~ terminals
        +render(CircuitState state) void
        +updateSwitchVisual(Boolean isClosed) void
    }

    class PortWireConnector {
        +TerminalPointMesh sourceTerminal
        +TerminalPointMesh targetTerminal
        +CatmullRomCurve3 wireCurve
        +String wireColor
        +renderWire() void
        +disconnect() void
    }

    class DragManipulator {
        -Raycaster raycaster
        -Plane dragPlane
        +onPointerDown(PointerEvent e) void
        +onPointerMove(PointerEvent e) void
        +onPointerUp(PointerEvent e) void
        +emitDragCommand(Vector3 delta) void
    }

    class DigitalInstrument3D {
        +String instrumentType
        +CanvasTexture displayTexture
        +updateReading(Number value, String unit) void
    }

    LabViewportCanvas "1" *-- "1" CameraRigController : manages [Designed for Build 1]
    LabViewportCanvas "1" *-- "1..*" AbstractApparatusMesh : renders [Designed for Build 1]
    AbstractApparatusMesh <|-- PendulumStandMesh : realizes [Designed for Build 1]
    AbstractApparatusMesh <|-- CircuitBreadboardMesh : realizes [Designed for Build 1]
    CircuitBreadboardMesh "1" o-- "0..*" PortWireConnector : mounts [Designed for Build 1]
    AbstractApparatusMesh <|-- DigitalInstrument3D : realizes [Designed for Build 1]
    AbstractApparatusMesh ..> DragManipulator : interacts via [Designed for Build 1]
```

##### Detailed Class Specifications

###### 1. `LabViewportCanvas` (Component)
- **Design Role:** Host canvas for the 3D scene. Configures shadows, tonemapping, sRGB encoding, and pixel ratio.
- **Attributes:**
  - `glRenderer: WebGLRenderer`: Three.js renderer instance targeting WebGL 2.0.
  - `camera: PerspectiveCamera`: Primary viewport camera ($45^\circ\text{ FOV}$).

###### 2. `PendulumStandMesh` (Class extending `AbstractApparatusMesh`)
- **Design Role:** 3D assembly of the pendulum apparatus.
- **Methods:**
  - `updateStringAngle(angleRad: number, lengthM: number): void`: Updates Three.js string mesh rotation and bob world coordinate matrix $(x = l\sin\theta, y = -l\cos\theta)$ directly on the GPU render thread.

###### 3. `PortWireConnector` (Class)
- **Design Role:** Dynamic electrical cable renderer for Ohm's Law circuit wiring.
- **Attributes:**
  - `wireCurve: CatmullRomCurve3`: Cubic spline computing realistic cable droop/catenary physics between terminals.

###### 4. `DragManipulator` (Class)
- **Design Role:** Translates pointer mouse/touch drag gestures on the 2D viewport into 3D world coordinates and parameter deltas.
- **Attributes:**
  - `raycaster: Raycaster`: Three.js raycaster calculating intersection with virtual interaction planes.
  - `dragPlane: Plane`: Mathematical plane constrained parallel to apparatus movement axes.
- **Methods:**
  - `onPointerDown(e: PointerEvent): void`: Initiates raycasting, tests apparatus hit-boxes.
  - `onPointerMove(e: PointerEvent): void`: Projects pointer ray to intersection plane; calculates delta angle $\Delta \theta$ or length $\Delta l$.
  - `onPointerUp(e: PointerEvent): void`: Emits `SetParameter` command via `CommandDispatcher`.

###### 5. `DigitalInstrument3D` (Class extending `AbstractApparatusMesh`)
- **Design Role:** 3D digital readout instrument (e.g., digital stopwatch, digital multimeter).
- **Attributes:**
  - `instrumentType: string`: Identifies instrument mode (`'CHRONOMETER'` | `'VOLTMETER'` | `'AMMETER'`).
  - `displayTexture: CanvasTexture`: Off-screen 2D dynamic canvas rendering segmented LCD numerical text onto the 3D instrument faceplate.
- **Methods:**
  - `updateReading(value: number, unit: string): void`: Formats SI numerical values into educational display notation (e.g. `17.95 s` or `0.24 A`) and flags texture refresh.

---

#### 4.4.4 Component: Curriculum Content & Catalog Engine {#444-component-curriculum-content--catalog-engine}

##### Architectural Role & Responsibilities
The **Curriculum Content Engine** (`src/content/`) provides validated, read-only pedagogical datasets conforming to the Vietnamese GDPT 2018 curriculum.

###### 8-Question Architectural Alignment Summary

| # | Architectural Question | Authoritative Design Answer in PhysiX Content Engine |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Static curriculum loading, schema validation, apparatus metadata cataloging, and experiment discovery. |
| **Q2** | **Input Payloads & Types** | Static JSON curriculum schema documents (`topics-index.json`, `apparatus-registry.json`, experiment definitions). |
| **Q3** | **Validation Rules & Gating** | Strict JSON Schema draft-2020-12 validation; verification that apparatus IDs reference valid registry items. |
| **Q4** | **Error Handling & Feedback** | Schema validation exceptions caught during build/CI; runtime fallback to bundled cached definitions. |
| **Q5** | **Computation Pipeline** | In-memory index caching; query filtering by grade level, topic chapter, and MVP implementation flag. |
| **Q6** | **Downstream Propagation** | Provides initial configurations to `ExperimentSessionStore` and 3D mesh references to `LabSceneComposer`. |
| **Q7** | **State Preservation / Reset** | Read-only static data; immutable throughout session lifecycle. |
| **Q8** | **Class & Type Design** | `CatalogEngine`, `TopicCatalogGroup`, `ExperimentContentDoc`, `ApparatusCatalogEntry` (see UML below). |

```mermaid
classDiagram
    %% Title: UML Class Diagram - Curriculum Content & Catalog Engine (LN07 Standard)
    class CatalogEngine {
        -Map~String_ExperimentContentDoc~ loadedExperiments
        -Map~String_ApparatusCatalogEntry~ apparatusRegistry
        +loadCatalogIndex() List~TopicCatalogGroup~
        +getExperiment(String id) ExperimentContentDoc
        +getApparatus(String id) ApparatusCatalogEntry
    }

    class TopicCatalogGroup {
        +String topicId
        +String topicTitle
        +Number gradeLevel
        +List~ExperimentCatalogItem~ experiments
    }

    class ExperimentCatalogItem {
        +String id
        +String title
        +String lessonReference
        +Boolean isImplementedInMvp
        +String thumbnailUri
    }

    class ExperimentContentDoc {
        +String id
        +String title
        +String theorySummary
        +List~String~ learningObjectives
        +List~String~ requiredApparatusIds
        +List~GuidedStepDefinition~ guidedSteps
        +Map~String_ParameterBound~ parameterBounds
    }

    class ApparatusCatalogEntry {
        +String apparatusId
        +String name
        +String model3DUri
        +Map~String_Number~ defaultDimensions
        +List~SnapPointSpec~ snapPoints
    }

    class SchemaValidator {
        +validateExperimentSchema(Object json) Boolean
        +validateApparatusSchema(Object json) Boolean
    }

    CatalogEngine "1" *-- "1..*" TopicCatalogGroup : organizes [Designed for Build 1]
    TopicCatalogGroup "1" *-- "1..*" ExperimentCatalogItem : groups [Designed for Build 1]
    CatalogEngine "1" *-- "1..*" ExperimentContentDoc : caches [Designed for Build 1]
    CatalogEngine "1" *-- "1..*" ApparatusCatalogEntry : registers [Designed for Build 1]
    CatalogEngine ..> SchemaValidator : validates via [Designed for Build 1]
```

##### Detailed Class Specifications
###### 1. `CatalogEngine` (Singleton Service)
- **Design Role:** Service loader and cache for curriculum JSON documents.
- **Methods:**
  - `getExperiment(id: string): ExperimentContentDoc`: Retrieves validated metadata, step definitions, and bounds for the specified experiment ID.

---

#### 4.4.5 Component: Contextual AI Adapter & Proxy {#445-component-contextual-ai-adapter--proxy}

##### Architectural Role & Responsibilities
The **Contextual AI Adapter** (`src/services/aiAssistantService.ts` and server proxy) connects students to pedagogical LLM intelligence without compromising student privacy or physics determinism.

###### 8-Question Architectural Alignment Summary

| # | Architectural Question | Authoritative Design Answer in PhysiX Contextual AI Adapter |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Contextual pedagogical guidance, prompt sanitization, serverless API proxying, and human confirmation gating. |
| **Q2** | **Input Payloads & Types** | `AIExperimentContext { experimentId, stepIndex, stateSummary }`, user question string. |
| **Q3** | **Validation Rules & Gating** | Origin validation (CORS); rate limiting (20 req/min/IP); PII detection filter; mandatory user confirmation. |
| **Q4** | **Error Handling & Feedback** | 15-second timeout (UC05 requires an answer within 15 s); fallback to the built-in step instructions; non-blocking error message. |
| **Q5** | **Computation Pipeline** | Prompt template assembly $\to$ LLM provider query (provider `[NEEDS-VERIFICATION]`) $\to$ JSON response parsing $\to$ action extraction. |
| **Q6** | **Downstream Propagation** | Confirmed suggested actions are dispatched through the standard `CommandDispatcher` into `simulation-core`. |
| **Q7** | **State Preservation / Reset** | Chat history is retained during trial reset; AI suggested actions are dismissed unless explicitly confirmed. |
| **Q8** | **Class & Type Design** | `AIAssistantClient`, `ServerSideAIProxy`, `ConfirmationModalController`, `SuggestedAction` (see UML below). |

```mermaid
classDiagram
    %% Title: UML Class Diagram - Contextual AI Adapter & Proxy Subsystem (LN07 Standard)
    class AIAssistantClient {
        -String proxyEndpointUri
        +askQuestion(String question, AIExperimentContext context) Promise~AIAssistantResponse~
    }

    class AIExperimentContext {
        +String experimentId
        +Number currentStepIndex
        +String currentStepTitle
        +Map~String_Number~ parameterSummary
        +Map~String_Number~ measurementSummary
        +List~String~ recentIssues
        +serializeForPrompt() String
    }

    class AIAssistantResponse {
        +String replyText
        +Boolean hasSuggestedAction
        +SuggestedAction proposedAction
    }

    class SuggestedAction {
        +String actionType
        +String description
        +Map~String_Any~ parametersToSet
        +requiresConfirmation() Boolean
    }

    class ServerSideAIProxy {
        -String providerApiKey
        -Number rateLimitMaxRequests
        +handleIncomingRequest(ClientRequest req) ServerResponse
        +scrubPersonalData(String text) String
        +assembleSystemPrompt(AIExperimentContext context) String
        +queryLLM(String prompt) LLMResult
    }

    class ConfirmationModalController {
        +presentAction(SuggestedAction action) Promise~Boolean~
        +onUserConfirmed(SuggestedAction action) void
        +onUserRejected() void
    }

    AIAssistantClient ..> AIExperimentContext : serializes
    AIAssistantClient ..> AIAssistantResponse : receives
    AIAssistantResponse "1" *-- "0..1" SuggestedAction : contains [Designed for Build 1]
    AIAssistantClient "1" --> "1" ServerSideAIProxy : HTTPS POST [Designed for Build 1]
    AIAssistantClient "1" --> "1" ConfirmationModalController : guards via [Designed for Build 1]
```

##### Detailed Class Specifications
###### 1. `AIAssistantClient` (Service)
- **Methods:**
  - `askQuestion(question: string, context: AIExperimentContext): Promise<AIAssistantResponse>`: Dispatches sanitized payload to serverless AI proxy.

###### 2. `ConfirmationModalController` (Controller)
- **Design Role:** Safety barrier. Ensures AI suggestions **never** mutate domain state automatically.
- **Methods:**
  - `presentAction(action: SuggestedAction): Promise<boolean>`: Displays confirmation modal requiring explicit student approval before dispatching action to `CommandDispatcher`.

###### 3. `ServerSideAIProxy` (Node.js Service)
- **Design Role:** Secure server-side edge function proxy. Protects cloud provider API keys and scrubs PII.
- **Attributes:**
  - `providerApiKey: string`: Private server environment secret (Google Gemini / OpenAI API key).
  - `rateLimitMaxRequests: number`: Enforces token-bucket rate limit (e.g. 20 queries/minute/IP).
- **Methods:**
  - `handleIncomingRequest(req: ClientRequest): ServerResponse`: Validates CORS origin, unpacks payload, verifies schema.
  - `scrubPersonalData(text: string): string`: Strips student names, emails, and phone numbers from user queries.
  - `assembleSystemPrompt(context: AIExperimentContext): string`: Binds pedagogical rules, GDPT 2018 learning goals, current step, and apparatus bounds into an authoritative prompt.
  - `queryLLM(prompt: string): LLMResult`: Dispatches prompt over TLS 1.3 to external cloud API and parses structured completion.

###### 4. `SuggestedAction` (Value Object)
- **Design Role:** Structured parameter proposal generated by the AI assistant.
- **Attributes:**
  - `actionType: string`: Target command type (`'SET_PARAMETER'`).
  - `description: string`: Student-friendly explanation of why the change is suggested.
  - `parametersToSet: Map<string, any>`: Proposed key-value pairs (`{ lengthM: 0.80 }`).
- **Methods:**
  - `requiresConfirmation(): boolean`: Always returns `true` (architectural invariant: AI can never bypass user confirmation).

##### AI Request/Response Contract and Test Scenarios

**Request** (client → `POST /api/ai/chat`, JSON): `experimentId`, `experimentVersion`, `labMode`, `guidedStep` (Guided only), `settings` and `readings` as displayed (with units), `confirmedTrials` (values only), `question` (≤ 500 characters), `locale` (`vi` / `en`). No name, email or account identifier is included.

**Response** (JSON): `answer` (text in the requested language) and an optional `suggestedAction` `{ actionType: "SET_PARAMETER", parameterKey, value, unit, reason }`. The client never applies `suggestedAction` directly; it goes through `UC05-EXT3` and the normal validation pipeline.

**Errors:** `TIMEOUT` (no answer within 15 s), `PROVIDER_ERROR`, `RATE_LIMITED`, `INVALID_REQUEST`. For every error the client shows "The AI assistant is unavailable" together with the built-in instructions of the current step, and the experiment continues unchanged.

**Secrets:** the provider API key exists only as a server environment variable of the proxy; it is never placed in a `VITE_*` variable or in the client bundle.

| Test ID | Scenario | Input / condition | Expected result |
| :--- | :--- | :--- | :--- |
| T-AI-01 | Normal answer | Guided Pendulum, step "Start timer", question "When should I press Start timer?" | Answer about the current step within 15 s, in the interface language, with the note "AI answers can be wrong…"; no setting changes. |
| T-AI-02 | Suggested change | Answer contains `suggestedAction` for a setting: (a) a value inside the bounds, (b) a value outside the bounds | (a) Change applied only after the user clicks Apply and validation passes; (b) "This change cannot be applied: Allowed range …"; confirmed trials unchanged in both cases. |
| T-AI-03 | Connection lost | Network disconnected or proxy returns `TIMEOUT` | Message "The AI assistant is unavailable", built-in step instructions shown; the stopwatch, controls and recorded trials keep working. |


---

#### 4.4.6 Component: User Accounts, History, Content Error Reporting & Export Services {#446-component-user-accounts-history-error-reporting--export-services}

##### Architectural Role & Responsibilities
The **Platform Services & Account Management** subsystem (`src/services/`) manages user identity, session authentication, cross-device experiment history archiving, content defect reporting, and multi-format lab report generation. It operates across two tiers: a client-side adapter for offline Guest sessions, and a serverless REST adapter connected to the lightweight Server JSON File Store for registered accounts.

```mermaid
classDiagram
    %% Title: UML Class Diagram - Platform Services & Account Management (LN07 Standard)
    class IUserAccountService {
        <<interface>>
        +signUp(SignUpDTO dto) Promise~AuthResult~
        +signIn(SignInDTO dto) Promise~AuthResult~
        +requestPasswordReset(String email) Promise~void~
        +resetPassword(String token, String newPassword) Promise~Boolean~
        +signOut() void
        +getActiveUser() UserProfile
        +isAuthenticated() Boolean
    }

    class UserAccountService {
        -String apiEndpoint
        -UserProfile currentUser
        -String sessionToken
        +signUp(SignUpDTO dto) Promise~AuthResult~
        +signIn(SignInDTO dto) Promise~AuthResult~
        +requestPasswordReset(String email) Promise~void~
        +resetPassword(String token, String newPassword) Promise~Boolean~
        +signOut() void
        +getActiveUser() UserProfile
        +isAuthenticated() Boolean
    }

    class UserAccount {
        +String userId
        +String email
        +String passwordHash
        +String fullName
        +String gradeLevel
        +String createdAt
        +String lastLoginAt
        +validatePassword(String plainPassword) Boolean
    }

    class PasswordResetToken {
        +String tokenId
        +String userId
        +String tokenHash
        +String expiresAt
        +Boolean isUsed
        +isValid() Boolean
    }

    class IExperimentHistoryManager {
        <<interface>>
        +saveSession(WorksheetSession session) Promise~String~
        +getUserHistory(String userId) Promise~List~SavedHistoryItem~~
        +getHistoryItem(String historyId) Promise~SavedHistoryItem~
        +deleteHistoryItem(String historyId) Promise~Boolean~
        +getCompletionStatus(String userId, String experimentId) Promise~GuidedCompletionRecord~
    }

    class ExperimentHistoryManager {
        -IStorageAdapter localStore
        -IStorageAdapter remoteStore
        +saveSession(WorksheetSession session) Promise~String~
        +getUserHistory(String userId) Promise~List~SavedHistoryItem~~
        +getHistoryItem(String historyId) Promise~SavedHistoryItem~
        +deleteHistoryItem(String historyId) Promise~Boolean~
        +getCompletionStatus(String userId, String experimentId) Promise~GuidedCompletionRecord~
        +syncLocalTrialsToAccount(String userId) Promise~void~
    }

    class SavedHistoryItem {
        +String historyId
        +String userId
        +String experimentId
        +String experimentTitle
        +String savedAt
        +Number trialCount
        +String completionStatus
        +WorksheetSession sessionSnapshot
    }

    class GuidedCompletionRecord {
        +String completionId
        +String userId
        +String experimentId
        +String completedAt
        +Boolean passed
    }

    class IContentErrorReportService {
        <<interface>>
        +submitReport(ErrorReportDTO dto) Promise~ReportResult~
        +getUserReports(String userId) Promise~List~ContentErrorReport~~
    }

    class ContentErrorReportService {
        -String apiEndpoint
        +submitReport(ErrorReportDTO dto) Promise~ReportResult~
        +getUserReports(String userId) Promise~List~ContentErrorReport~~
        -generateReportCode() String
    }

    class ContentErrorReport {
        +String reportId
        +String userId
        +String experimentId
        +Number stepIndex
        +String errorCategory
        +String description
        +String systemSnapshotJson
        +String reportedAt
        +String status
        +String responseFeedback
    }

    class ReportExportEngine {
        +generatePdfReport(WorksheetSession session, String chartSvg) Promise~Blob~
    }

    IUserAccountService <|.. UserAccountService
    UserAccountService --> UserAccount : manages
    UserAccountService --> PasswordResetToken : validates

    IExperimentHistoryManager <|.. ExperimentHistoryManager
    ExperimentHistoryManager --> SavedHistoryItem : archives
    ExperimentHistoryManager --> GuidedCompletionRecord : tracks

    IContentErrorReportService <|.. ContentErrorReportService
    ContentErrorReportService --> ContentErrorReport : creates

    UserAccount "1" -- "0..*" SavedHistoryItem : owns
    UserAccount "1" -- "0..*" GuidedCompletionRecord : achieves
    UserAccount "1" -- "0..*" ContentErrorReport : files
```

##### Key Class Specifications
1. **`UserAccountService`:** Manages user authentication lifecycle. When offline, seamlessly falls back to Guest session handling. In Release 2, transmits hashed credentials over TLS 1.3 to the Server Backend.
2. **`ExperimentHistoryManager`:** Handles persistence and retrieval of completed student experiment sessions. Enforces the *Data Preservation Invariant* by ensuring local trials are synchronized to the user account upon sign-in without overwriting previous sessions.
3. **`ContentErrorReportService`:** Formats and transmits student/teacher bug and scientific error reports. Automatically gathers active laboratory telemetry (active experiment ID, step number, apparatus coordinates, instrument readings), generates a formatted report tracking ID (`R-2026-xxxx`), and dispatches email notification triggers.
4. **`ReportExportEngine`:** Client-side document synthesizer. Produces the structured, printable PDF lab report (Release 2). CSV, PNG and `.physix` exports are proposed future scope.

---

### 4.5 Component: Data Persistence — Database Design (ER Model, File System & JSON Store) {#45-data-architecture--database-design-file-system--json-persistence}

This section is the **DB component** of the architecture. It corresponds to the *Client Web Storage* container (Release 1) and the *Server JSON Data Store* (Release 2) in Section 4.2, and contains the ER model of the application data (Section 4.5.3).

#### 4.5.1 Storage Rationale: Why a Lightweight File/JSON Architecture?

A fundamental architectural requirement from the instructor is to explicitly describe the data that the software must persist and articulate why **PhysiX does not require a traditional Relational Database Management System (RDBMS like PostgreSQL or MySQL)**.

The persistence layer for PhysiX is deliberately designed as a **Two-Tier Lightweight Architecture: Local-First Browser Web Storage (MVP) & Lightweight Server JSON File Store (Release 2)** based on five rigorous engineering justifications:
1. **Application Scale and Kilobyte Data Volume:** A student conducting a standard physics lab records between 3 and 10 trials per session. A complete set of 10 trial snapshots with full high-frequency telemetry aggregates to approximately **$15\text{ KB} - 50\text{ KB}$ of structured JSON data**. Running an enterprise cloud database instance (RDBMS) to persist kilobyte-scale session records represents massive architectural over-engineering, unnecessary operational overhead, and high hosting costs.
2. **Student Privacy & Regulatory Compliance:** Under Vietnamese law (Decree 13/2023/ND-CP on Personal Data Protection) and international educational guidelines, storing student identities, school affiliations, and telemetry in an external cloud database requires stringent data protection officers, third-party audits, and parental consent infrastructure. By prioritizing client-side storage for the MVP and storing only minimal hashed credentials (`name`, `email`, `grade`) in isolated server JSON files, PhysiX achieves privacy-by-design.
3. **Infrastructure Resilience for Secondary Schools:** Secondary school computer laboratories in Vietnam frequently suffer from intermittent or low-bandwidth internet connectivity (as low as 10–20 Mbps shared across 40 workstations). A cloud database dependency would cause lab sessions to freeze or fail during network drops. A local-first file-system model guarantees **100% offline survivability**: once loaded, students can conduct experiments, record trials, plot graphs, and export reports with zero network connection.
4. **Teacher Recommendation Alignment:** As directly observed by the instructor and teaching assistants (*"app của em nhỏ, không cần phải lưu trong DB System -> file system / JSON store"*), a lightweight file system and JSON document architecture perfectly satisfies all educational and data preservation requirements without the bloat of relational database management systems.
5. **Atomic File-System Persistence on Serverless Backend:** For Release 2 features (user accounts, password reset tokens, cross-device history, and content error reports), the backend utilizes a lightweight Node.js serverless REST API persisting to flat, structured JSON files. Concurrency is handled cleanly via atomic file-write patterns (`fs.writeFile` to a temporary file followed by an atomic `fs.rename`), providing sub-millisecond query performance, zero database connection pool starvation, and zero monthly maintenance costs.

#### 4.5.2 Data Categories and File-System Hierarchy

The application partitions data into four distinct tiers:

```
physix-platform/
├── src/content/                               <-- Tier 1: Static Read-Only Curriculum Data (Pre-packaged JSON)
│   ├── catalog/
│   │   ├── topics-index.json                  <-- Curriculum hierarchy (Grades, Chapters, Lessons)
│   │   └── apparatus-registry.json            <-- 3D apparatus hardware specs & anchor points
│   ├── schemas/
│   │   ├── experiment-curriculum.schema.json  <-- JSON Schema for curriculum validation
│   │   ├── apparatus-catalog.schema.json      <-- JSON Schema for apparatus definitions
│   │   └── worksheet-template.schema.json     <-- JSON Schema for student lab worksheets
│   └── experiments-json/
│       ├── grade-11-simple-pendulum.v1.json <-- Guided steps, bounds, formulas for Pendulum
│       └── grade-11-ohms-law.v1.json   <-- Guided steps, bounds, formulas for Ohm's Law
│
├── Client Session State (Release 1)          <-- Tier 2: Active session and confirmed trials (Client Browser)
│   ├── "physix_active_session"                <-- Active experiment ID, mode, current step, Open Lab unlocks of this session
│   ├── "physix_trials_{experimentId}"         <-- Array of confirmed trial snapshot JSON records
│   └── "physix_user_preferences"              <-- Interface language, theme, camera sensitivity
│
├── User Local File System                     <-- Tier 3: Portable Export Files (Student Disk)
│   └── "PhysiX_Pendulum_Report_20261112.pdf"  <-- Official printable lab report with tables & graphs
│
└── Server JSON Data Store (Release 2 Backend) <-- Tier 4: Server-Side JSON File Store (Node.js Flat Files)
    ├── data/users.json                        <-- Registered accounts, hashed passwords, grade levels
    ├── data/password_tokens.json              <-- Ephemeral 30-min password reset tokens
    ├── data/experiment_history.json           <-- History entries with server copies of confirmed trial snapshots
    ├── data/completion_records.json           <-- Guided assessment results of saved attempts (no cross-session unlock)
    └── data/error_reports.json                <-- User-submitted content error reports (R-2026-xxxx)
```

Tier 2 holds data for the current browser session only; whether it also survives a page reload (Web Storage instead of memory) is `[NEEDS-VERIFICATION]`. No guest history is kept, because History (UC07) requires a signed-in account. Tier 4 is used only in Release 2 and only for signed-in users.

#### 4.5.3 Entity-Relationship & Data Object Diagram

The complete logical structure of all persistent data entities across both client and server tiers is modeled below:

```mermaid
erDiagram
    CURRICULUM_TOPIC ||--o{ EXPERIMENT_DEFINITION : contains
    EXPERIMENT_DEFINITION ||--o{ PARAMETER_BOUND : enforces
    EXPERIMENT_DEFINITION ||--o{ GUIDED_STEP : prescribes
    EXPERIMENT_DEFINITION ||--o{ APPARATUS_REQUIREMENT : specifies
    APPARATUS_REGISTRY ||--o{ APPARATUS_REQUIREMENT : satisfies

    EXPERIMENT_DEFINITION ||--o{ WORKSHEET_SESSION : instantiates
    WORKSHEET_SESSION ||--o{ TRIAL_RECORD : records
    TRIAL_RECORD ||--o{ MEASUREMENT_SAMPLE : captures

    USER_ACCOUNT ||--o{ PASSWORD_RESET_TOKEN : requests
    USER_ACCOUNT ||--o{ GUIDED_COMPLETION_RECORD : achieves
    USER_ACCOUNT ||--o{ SAVED_EXPERIMENT_HISTORY : owns
    USER_ACCOUNT ||--o{ CONTENT_ERROR_REPORT : files
    SAVED_EXPERIMENT_HISTORY ||--|{ SAVED_TRIAL_SNAPSHOT : contains
    WORKSHEET_SESSION ||--o| SAVED_EXPERIMENT_HISTORY : "is saved as"
    TRIAL_RECORD ||--o| SAVED_TRIAL_SNAPSHOT : "is copied to"

    EXPERIMENT_DEFINITION ||--o{ GUIDED_COMPLETION_RECORD : evaluates
    EXPERIMENT_DEFINITION ||--o{ SAVED_EXPERIMENT_HISTORY : categorizes
    EXPERIMENT_DEFINITION ||--o{ CONTENT_ERROR_REPORT : concerns

    CURRICULUM_TOPIC {
        string topicId PK
        string title
        int gradeLevel
        int chapterNumber
    }

    EXPERIMENT_DEFINITION {
        string experimentId PK
        string topicId FK
        string title
        string lessonReference
        string theoreticalFormula
        string independentVariable
        string dependentVariable
    }

    PARAMETER_BOUND {
        string boundId PK
        string experimentId FK
        string parameterKey
        float minValue
        float maxValue
        float stepValue
        string unitSI
    }

    GUIDED_STEP {
        string stepId PK
        string experimentId FK
        int stepNumber
        string title
        string instructionText
        string requiredActionType
        string verificationRule
    }

    APPARATUS_REGISTRY {
        string apparatusId PK
        string modelName
        string meshFileUri
        string category
    }

    APPARATUS_REQUIREMENT {
        string requirementId PK
        string experimentId FK
        string apparatusId FK
        int quantity
    }

    WORKSHEET_SESSION {
        string sessionId PK
        string experimentId FK
        string experimentVersion
        string labMode
        string startedAt
        string completedAt
        boolean guidedPassed
        boolean openLabUnlocked
    }

    TRIAL_RECORD {
        string trialId PK
        string sessionId FK
        int trialNumber
        string recordedAt
        float theoreticalValue
        float experimentalValue
        float relativeErrorPercent
        string studentNote
    }

    MEASUREMENT_SAMPLE {
        string sampleId PK
        string trialId FK
        string quantityKey
        float numericValue
        string unitSymbol
    }

    USER_ACCOUNT {
        string userId PK
        string email
        string passwordHash
        string fullName
        string gradeLevel
        string createdAt
        string lastLoginAt
    }

    PASSWORD_RESET_TOKEN {
        string tokenId PK
        string userId FK
        string tokenHash
        string expiresAt
        boolean isUsed
    }

    GUIDED_COMPLETION_RECORD {
        string completionId PK
        string userId FK
        string experimentId FK
        string completedAt
        boolean passed
    }

    SAVED_EXPERIMENT_HISTORY {
        string historyId PK
        string userId FK
        string experimentId FK
        string sourceSessionId
        string experimentVersion
        string savedAt
        int trialCount
        string completionStatus
    }

    SAVED_TRIAL_SNAPSHOT {
        string snapshotId PK
        string historyId FK
        int trialNumber
        string labMode
        json settings
        json readings
        string recordedAt
    }

    CONTENT_ERROR_REPORT {
        string reportId PK
        string userId FK
        string experimentId FK
        int stepIndex
        string errorCategory
        string description
        string systemSnapshotJson
        string reportedAt
        string status
    }
```

##### Data Entity Dictionary and Relationship Specification

To satisfy requirement **d** of PA3 (*"design ER models for the database of the application. The model should include entities, attributes, and relationships among the entities"*), each entity and association in the ER diagram is formally detailed below:

| Entity Name | Primary Key | Foreign Keys | Key Attributes & Types | Relationship & Multiplicity | Storage Tier & Physical Representation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`CURRICULUM_TOPIC`** | `topicId` (string) | None | • `title`: string<br>• `gradeLevel`: int (11)<br>• `chapterNumber`: int | 1 topic contains $0..*$ experiment definitions (`1 : N`). | **Tier 1:** Static JSON catalog (`topics-index.json`). |
| **`EXPERIMENT_DEFINITION`** | `experimentId` (string) | `topicId` $\to$ `CURRICULUM_TOPIC` | • `title`: string<br>• `lessonReference`: string<br>• `theoreticalFormula`: string<br>• `independentVariable`: string<br>• `dependentVariable`: string | Master entity for physics experiments. Has $1..*$ bounds, $1..*$ steps, and $0..*$ sessions (`1 : N`). | **Tier 1:** Static JSON files (`grade-11-simple-pendulum.v1.json`). |
| **`PARAMETER_BOUND`** | `boundId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `parameterKey`: string<br>• `minValue`: float<br>• `maxValue`: float<br>• `stepValue`: float<br>• `unitSI`: string | Owned by an experiment definition via composition (`N : 1`). | **Tier 1:** Embedded array inside experiment JSON. |
| **`GUIDED_STEP`** | `stepId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `stepNumber`: int<br>• `title`: string<br>• `instructionText`: string<br>• `requiredActionType`: string<br>• `verificationRule`: string | Defines the pedagogical sequence for guided lab trials (`N : 1`). | **Tier 1:** Embedded array inside experiment JSON. |
| **`APPARATUS_REGISTRY`** | `apparatusId` (string) | None | • `modelName`: string<br>• `meshFileUri`: string<br>• `category`: string | Satisfies apparatus requirements for multiple experiments (`1 : N`). | **Tier 1:** Static catalog (`apparatus-registry.json`). |
| **`APPARATUS_REQUIREMENT`**| `requirementId` (string) | • `experimentId` $\to$ `EXPERIMENT_DEFINITION`<br>• `apparatusId` $\to$ `APPARATUS_REGISTRY` | • `quantity`: int | Junction association specifying apparatus needed per lab setup (`N : 1` to both parents). | **Tier 1:** Embedded inside experiment JSON. |
| **`WORKSHEET_SESSION`** | `sessionId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `experimentVersion`: string<br>• `labMode`: string (`GUIDED` / `OPEN_LAB`)<br>• `startedAt`, `completedAt`: ISO 8601 string<br>• `guidedPassed`: boolean<br>• `openLabUnlocked`: boolean (valid for this browser session only) | The current lab session in the browser. Contains $0..*$ trial records (`1 : N`) and may be saved as $0..1$ history entry. No student name is stored; a name typed on the PDF export form is not persisted. | **Tier 2:** Client session state (`physix_active_session`). |
| **`TRIAL_RECORD`** | `trialId` (string) | `sessionId` $\to$ `WORKSHEET_SESSION` | • `trialNumber`: int<br>• `recordedAt`: ISO 8601 string<br>• `experimentalValue`: float<br>• `theoreticalValue`, `relativeErrorPercent`: float (filled only by the final assessment, UC03.n.4)<br>• `studentNote`: string | Immutable record of one confirmed trial. Holds $1..*$ measurement samples (`1 : N`); copied to $0..1$ saved trial snapshot. | **Tier 2:** Client session state (`physix_trials_{id}`); copied to Tier 4 for signed-in users (Release 2). |
| **`MEASUREMENT_SAMPLE`** | `sampleId` (string) | `trialId` $\to$ `TRIAL_RECORD` | • `quantityKey`: string<br>• `numericValue`: float<br>• `unitSymbol`: string | Granular measurement point (e.g. $t_{10} = 17.95\text{ s}$, $I = 0.24\text{ A}$). Owned by a trial (`N : 1`). | **Tier 2:** Embedded in the trial snapshot JSON; copied with it to Tier 4. |
| **`USER_ACCOUNT`** | `userId` (string) | None | • `email`: string<br>• `passwordHash`: string (bcrypt)<br>• `fullName`: string<br>• `gradeLevel`: string<br>• `createdAt`: ISO 8601 string<br>• `lastLoginAt`: ISO 8601 string | Registered user profile. Owns $0..*$ histories, reports, and completions (`1 : N`). | **Tier 4 (Server JSON Store):** `data/users.json`. |
| **`PASSWORD_RESET_TOKEN`** | `tokenId` (string) | `userId` $\to$ `USER_ACCOUNT` | • `tokenHash`: string<br>• `expiresAt`: ISO 8601 string (30 min)<br>• `isUsed`: boolean | Ephemeral single-use token for password recovery (`N : 1`). | **Tier 4 (Server JSON Store):** `data/password_tokens.json`. |
| **`GUIDED_COMPLETION_RECORD`** | `completionId` (string) | • `userId` $\to$ `USER_ACCOUNT`<br>• `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `completedAt`: ISO 8601 string<br>• `passed`: boolean | Result of the Guided assessment of a saved attempt, shown in History (`N : 1` to both parents). It does not unlock Open Lab in another session. | **Tier 4 (Server JSON Store):** `data/completion_records.json`. |
| **`SAVED_EXPERIMENT_HISTORY`** | `historyId` (string) | • `userId` $\to$ `USER_ACCOUNT`<br>• `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `sourceSessionId`: string (reference to the browser session it came from; not resolvable on the server)<br>• `experimentVersion`: string<br>• `savedAt`: ISO 8601 string<br>• `trialCount`: int<br>• `completionStatus`: string (`Finished` / `Not finished`) | One History entry (UC07). Contains $1..*$ saved trial snapshots (`1 : N`). Read-only for the user except Delete. | **Tier 4 (Server JSON Store):** `data/experiment_history.json`. |
| **`SAVED_TRIAL_SNAPSHOT`** | `snapshotId` (string) | `historyId` $\to$ `SAVED_EXPERIMENT_HISTORY` | • `trialNumber`: int<br>• `labMode`: string<br>• `settings`: JSON object (settings as recorded, SI units)<br>• `readings`: JSON object (readings as displayed, with units)<br>• `recordedAt`: ISO 8601 string | Server copy of one confirmed `TRIAL_RECORD` (`N : 1` to history). Values are copied, never recalculated, so History shows exactly what was recorded. | **Tier 4 (Server JSON Store):** embedded array in `data/experiment_history.json`. |
| **`CONTENT_ERROR_REPORT`** | `reportId` (string) | • `userId` $\to$ `USER_ACCOUNT`<br>• `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `stepIndex`: int<br>• `errorCategory`: string<br>• `description`: string<br>• `systemSnapshotJson`: string<br>• `reportedAt`: ISO 8601 string<br>• `status`: string (`SUBMITTED`, `IN_REVIEW`, `RESOLVED`) | Tracks user-reported scientific and UI defects (`N : 1` to User & Experiment). Primary key format: `R-2026-xxxx`. | **Tier 4 (Server JSON Store):** `data/error_reports.json`. |

##### History Read-Back Path (Release 2): from a confirmed trial to History on another computer

The ER model above answers where History reads its data from: **the server keeps its own copy of every confirmed trial of a signed-in user** (`SAVED_TRIAL_SNAPSHOT`), so History never depends on the browser in which the trial was recorded. Status: `[Designed for Release 2]`.

1. A signed-in student confirms Trial 1 of the Guided Simple Pendulum (Next trial). The client appends the `TRIAL_RECORD` to the session state (Tier 2).
2. Because the user is signed in, the client sends the confirmed snapshot to the server (`POST /api/history/{sourceSessionId}/trials`). On the first confirmed trial of a session the server creates a `SAVED_EXPERIMENT_HISTORY` entry with `completionStatus = "Not finished"`; every confirmed trial is appended as a `SAVED_TRIAL_SNAPSHOT`. Retry and unconfirmed readings are never sent.
3. A guest sends nothing. When the guest signs up or signs in, `UC01.1-INC1` uploads the confirmed trials of the current session in the same way.
4. When the Guided assessment passes, the server sets `completionStatus = "Finished"` and stores a `GUIDED_COMPLETION_RECORD` with `passed = true`. The Open Lab unlock itself stays in the browser session (`WORKSHEET_SESSION.openLabUnlocked`).
5. Later, on a different computer, the student signs in and opens History. The client calls `GET /api/history` (list: experiment, date, `trialCount`, status) and then `GET /api/history/{historyId}`, which returns the entry with its `SAVED_TRIAL_SNAPSHOT` array. `UC07-INC1` rebuilds the read-only table and graph from these copies.
6. If the upload in step 2 fails (offline), the snapshot stays in Tier 2 and is retried; sign-out warns about unsynchronized results (`UC01.2-EXT2`).

Example entry in `data/experiment_history.json` after two confirmed trials:

```json
{
  "historyId": "hist_7c21",
  "userId": "usr_0192",
  "experimentId": "grade11-oscillations-pendulum",
  "experimentVersion": "1.0",
  "sourceSessionId": "sess_8f3a9b1c-92e1",
  "savedAt": "2026-11-15T08:20:31.000Z",
  "trialCount": 2,
  "completionStatus": "Not finished",
  "trials": [
    { "snapshotId": "snap_01", "trialNumber": 1, "labMode": "GUIDED",
      "settings": { "lengthM": 0.50, "massKg": 0.100, "releaseAngleDeg": 10.0 },
      "readings": { "oscillationCount": 10, "elapsedTimeS": 14.20, "measuredPeriodS": 1.420 },
      "recordedAt": "2026-11-15T08:14:02.000Z" },
    { "snapshotId": "snap_02", "trialNumber": 2, "labMode": "GUIDED",
      "settings": { "lengthM": 1.00, "massKg": 0.100, "releaseAngleDeg": 10.0 },
      "readings": { "oscillationCount": 10, "elapsedTimeS": 20.10, "measuredPeriodS": 2.010 },
      "recordedAt": "2026-11-15T08:20:31.000Z" }
  ]
}
```


---

#### 4.5.4 Concrete JSON Schemas and Data Formats

##### 1. Curriculum Experiment Definition Schema (`grade-11-simple-pendulum.v1.json`)
```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "experimentId": "grade11-oscillations-pendulum",
  "title": "Simple Pendulum Investigation",
  "curriculum": {
    "standard": "GDPT 2018",
    "grade": 11,
    "chapter": "Chapter 1: Oscillations",
    "lesson": "Lesson 3: Simple Pendulum Experiment"
  },
  "physicsModel": {
    "governingEquation": "T = 2 * pi * sqrt(l / g)",
    "gravityDefault": 9.8,
    "smallAngleThresholdDeg": 10.0
  },
  "parameterBounds": [
    { "key": "lengthM", "min": 0.20, "max": 1.50, "step": 0.05, "unit": "m", "default": 0.80 },
    { "key": "massKg", "min": 0.05, "max": 0.20, "step": 0.05, "unit": "kg", "default": 0.10 },
    { "key": "initialAngleDeg", "min": 1.0, "max": 10.0, "step": 1.0, "unit": "deg", "default": 10.0 }
  ],
  "trialPlan": [
    { "trial": 1, "pair": "length", "lengthM": 0.50, "massKg": 0.100, "releaseAngleDeg": 10.0 },
    { "trial": 2, "pair": "length", "lengthM": 1.00, "massKg": 0.100, "releaseAngleDeg": 10.0 },
    { "trial": 3, "pair": "mass",   "lengthM": 0.80, "massKg": 0.050, "releaseAngleDeg": 10.0 },
    { "trial": 4, "pair": "mass",   "lengthM": 0.80, "massKg": 0.200, "releaseAngleDeg": 10.0 },
    { "trial": 5, "pair": "angle",  "lengthM": 0.80, "massKg": 0.100, "releaseAngleDeg": 10.0 },
    { "trial": 6, "pair": "angle",  "lengthM": 0.80, "massKg": 0.100, "releaseAngleDeg": 5.0 }
  ],
  "requestedOscillationCount": 10,
  "guidedSteps": [
    {
      "stepIndex": 1,
      "title": "Set Trial Conditions",
      "instruction": "Set the string length and bob mass to the values of the active trial, then select Run.",
      "requiredAction": "SET_PARAMETERS_AND_RUN",
      "targetSource": "trialPlan[activeTrial]"
    },
    {
      "stepIndex": 2,
      "title": "Displace and Release the Bob",
      "instruction": "Drag the bob to the release angle of the active trial and release it. The stopwatch stays at zero.",
      "requiredAction": "RELEASE_BOB",
      "targetKey": "initialAngleDeg"
    },
    {
      "stepIndex": 3,
      "title": "Start the Stopwatch",
      "instruction": "Select Start timer (or press T) when the bob passes your chosen reference point.",
      "requiredAction": "START_TIMER"
    },
    {
      "stepIndex": 4,
      "title": "Count 10 Oscillations and Stop",
      "instruction": "Count 10 complete oscillations yourself, then select Stop timer (or press T). The system never stops the stopwatch automatically.",
      "requiredAction": "STOP_TIMER",
      "completionTrigger": "USER_STOPPED_TIMER"
    },
    {
      "stepIndex": 5,
      "title": "Confirm or Retry the Reading",
      "instruction": "Review the provisional row. Retry discards only this reading; Next trial (or Confirm measurements after trial 6) records it as a snapshot.",
      "requiredAction": "CONFIRM_OR_RETRY",
      "completionTrigger": "USER_CONFIRMED_ROW"
    }
  ]
}
```

##### 2. Proposed Future Format: Workspace Archive (`.physix`)

> **Proposed scope only.** The committed export is the PDF lab report (UC08, Release 2). This format is kept as a design proposal for a later release (Vision Feature 8); it is not implemented and not required for the MVP.
```json
{
  "fileFormatVersion": "1.0",
  "exportedAt": "2026-11-12T07:15:00.000Z",
  "application": "PhysiX Virtual Lab v1.0",
  "session": {
    "sessionId": "sess_8f3a9b1c-92e1",
    "experimentId": "grade11-oscillations-pendulum",
    "labMode": "GUIDED_EXPERIMENT"
  },
  "trials": [
    {
      "trialId": "trial_01",
      "trialIndex": 1,
      "timestamp": "2026-11-12T07:10:14.210Z",
      "parameters": {
        "lengthM": 0.80,
        "massKg": 0.10,
        "initialAngleDeg": 5.0
      },
      "measurements": {
        "duration10CyclesS": 17.952,
        "measuredPeriodT": 1.7952,
        "theoreticalPeriodT": 1.7938,
        "relativeErrorPercent": 0.078
      },
      "status": "VALID",
      "studentNotes": "Small angle oscillation within 1% theoretical tolerance."
    },
    {
      "trialId": "trial_02",
      "trialIndex": 2,
      "timestamp": "2026-11-12T07:13:42.502Z",
      "parameters": {
        "lengthM": 0.60,
        "massKg": 0.10,
        "initialAngleDeg": 5.0
      },
      "measurements": {
        "duration10CyclesS": 15.548,
        "measuredPeriodT": 1.5548,
        "theoreticalPeriodT": 1.5534,
        "relativeErrorPercent": 0.090
      },
      "status": "VALID",
      "studentNotes": "Shorter length produces shorter period as predicted."
    }
  ]
}
```

##### 3. Server User Accounts Store (`data/users.json`)
```json
[
  {
    "userId": "usr_9b1c-8f3a-4e21",
    "email": "student11a@highschool.edu.vn",
    "passwordHash": "$2b$12$e8Y7zQ5V2K9m... (bcrypt hash)",
    "fullName": "Nguyen Van A",
    "gradeLevel": "Grade 11",
    "createdAt": "2026-11-01T08:00:00.000Z",
    "lastLoginAt": "2026-11-14T14:30:00.000Z"
  }
]
```

##### 4. Content Error Report Store (`data/error_reports.json`)
```json
[
  {
    "reportId": "R-2026-0142",
    "userId": "usr_9b1c-8f3a-4e21",
    "experimentId": "grade11-oscillations-pendulum",
    "stepIndex": 5,
    "errorCategory": "INCORRECT_INSTRUCTION",
    "description": "The instruction on step 5 says bob can be released at 15 degrees, but small-angle domain is strictly 10 degrees.",
    "systemSnapshotJson": "{\"lengthM\":0.80,\"massKg\":0.10,\"activeTrial\":5}",
    "reportedAt": "2026-11-14T09:15:22.000Z",
    "status": "IN_REVIEW",
    "responseFeedback": null
  }
]
```

##### 5. Ephemeral Password Reset Token Store (`data/password_tokens.json`)
```json
[
  {
    "tokenId": "tok_4f9a-11bc-992a",
    "userId": "usr_9b1c-8f3a-4e21",
    "tokenHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "expiresAt": "2026-11-14T15:00:00.000Z",
    "isUsed": false
  }
]
```

---

## 5. **Deployment View** {#deployment}

### 5.1 Overview and Deployment Strategy

The deployment architecture of **PhysiX** is designed around **Decision K4 (Two-Tier Lightweight Data Architecture)** and **Decision K1 (Authoritative In-Browser Physics Solvers)**. Because all numerical integration (Runge-Kutta 4), DC circuit analysis (`ohmsLawSolver.ts`), 3D graphics rendering (Three.js WebGL 2.0), interactive wiring simulation, and transient trial data management execute directly within the client's browser, PhysiX operates primarily as a **Static Web Single Page Application (SPA)** with zero persistent cloud database footprint for core demonstrations.

This architectural strategy eliminates server-side state bottlenecks, guarantees millisecond-scale physics loop updates ($dt = 1\text{ ms}$ fixed-step), and ensures deterministic behavior for both desktop and laptop web clients in high school computer laboratories.

---

### 5.2 UML Deployment Diagram

The following UML Deployment Diagram illustrates the physical nodes, runtime execution environments, software artifacts, and communication protocols connecting the system.

```mermaid
flowchart TD
    subgraph ClientDevice ["«device» Client Workstation / Laptop (Student / Teacher)"]
        subgraph BrowserEnv ["«executionEnvironment» Modern Web Browser (Chromium / Firefox / Safari)"]
            subgraph SPAContext ["«process» PhysiX SPA Application Runtime"]
                ArtifactUI["«artifact»\nphysix-ui-bundle.js\n(React 19 + Tailwind CSS)"]
                Artifact3D["«artifact»\nthreejs-viewport.js\n(Three.js 0.186 + R3F)"]
                ArtifactCore["«artifact»\nsimulation-core.js\n(Authoritative Solvers RK4/KCL)"]
                ArtifactStorage["«artifact»\nHTML5 Local/SessionStorage\n(Transient Worksheets & Session Keys)"]
            end
            GPUContext["«device» Graphics Hardware / GPU\n(WebGL 2.0 / Canvas API)"]
        end
    end

    subgraph StaticHost ["«device» Static Web Server / Edge CDN Node"]
        StaticWebServer["«executionEnvironment» NGINX / Cloudflare Edge Worker / GitHub Pages"]
        StaticFiles["«artifact»\nStatic Assets Container\n(index.html, dist/*.js, dist/*.css,\ntextures, models, locale JSON)"]
    end

    subgraph ExternalAIServer ["«device» PhysiX Backend Node (custom Node.js service)"]
        AIService["«executionEnvironment» physix-server (Node.js 22, built-in http)"]
        JsonStore["artifact content-error-reports.json (atomic JSON file store)"]
        LLMProvider["«service» LLM Provider API\n(Gemini / OpenAI REST API)"]
    end

    subgraph MailServer ["«device» Mail Notification Gateway Node (Future Scope)"]
        SMTPServer["«service» SMTP / Resend API\n(Bug & Error Report Dispatch)"]
    end

    %% Network Connections
    ClientDevice <== "HTTPS / TLS 1.3 (Port 443)\n[Static Asset Fetch: HTML, JS, CSS, Media]" ==> StaticHost
    ArtifactUI -.-> |"Internal JavaScript Function Calls & State Subscriptions"| ArtifactCore
    ArtifactCore -.-> |"Authoritative Numerical Snapshot Vectors"| Artifact3D
    Artifact3D ==> |"WebGL 2.0 API Calls / GPU Shaders"| GPUContext
    ArtifactUI -.-> |"DOM Storage Web API"| ArtifactStorage

    ArtifactUI == "HTTPS REST API (Port 443)\n[Pedagogical Guidance Prompt & Context Payload]" ==> ExternalAIServer
    ExternalAIServer -.-> |"Encrypted Upstream API Call"| LLMProvider
    ArtifactUI == "HTTPS POST (Port 443)\n[Content error report]" ==> BackendNode
```

---

### 5.3 Physical Node & Execution Environment Specifications

| Node Name | Node Type | Stereotype | Operating System / Runtime | Software Artifacts Hosted | Purpose & Operational Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Client Workstation** | Hardware Device | `«device»` | Windows 10/11, macOS 12+, Ubuntu 22.04+ (x86_64 or Apple Silicon) | Modern Web Browser | Student and teacher workstation executing the interactive virtual laboratory. |
| **Modern Web Browser** | Runtime Environment | `«executionEnvironment»` | Chromium 120+, Firefox 125+, Safari 17+ (ES2022, WebGL 2.0) | `physix-platform/dist/` (Bundled JS/CSS) | Executes the client-side SPA, compiles GLSL shaders, drives 60-120 FPS rendering and fixed-step numerical integration. |
| **Client GPU** | Hardware Sub-node | `«device»` | Intel Iris Xe / AMD Radeon / NVIDIA GeForce / Apple GPU | GPU Canvas Context | Hardware-accelerated 3D graphics rendering via WebGL 2.0 / WebGPU shaders. |
| **Edge CDN / Static Web Host** | Server / Cluster | `«device»` | Linux / Cloudflare Edge / NGINX / GitHub Pages | `index.html`, asset chunks, static catalog JSON | Distributes minified JavaScript bundles, CSS stylesheets, procedural textures, and curriculum metadata via geo-distributed points of presence. |
| **PhysiX Backend** | Server Node (Optional) | `«device»` | Linux Container (Docker / Serverless Edge) | physix-server (Node.js 22, built-in http) | Custom backend: health, advisory AI proxy (PII scrub, 20 req/min) and atomic JSON error-report store. Accounts and cloud history remain Release 2 design. |
| **Mail Gateway** | External Service | `«device»` | Cloud API (e.g., Resend / SendGrid / SMTP) | Mail Dispatcher | Dispatches formal bug reports and errata submissions for the Grade 11 physics curriculum. |

---

### 5.4 Network Protocols and Interface Constraints

1. **Static Delivery Link (Client $\leftrightarrow$ Static Web Host):**
   - **Protocol:** `HTTPS / TLS 1.3` over standard TCP port `443`.
   - **Payload:** Gzip/Brotli-compressed static assets (`.js`, `.css`, `.html`, `.svg`).
   - **Caching Policy:** Immutable cache headers (`Cache-Control: public, max-age=31536000, immutable`) for content-hashed Vite chunks (`assets/*-[hash].js`), with revalidation (`max-age=0, must-revalidate`) for `index.html`.

2. **AI Assistance Link (Client $\leftrightarrow$ PhysiX Backend):**
   - **Protocol:** `HTTPS REST / TLS 1.3` over TCP port `443` using JSON payloads.
   - **Timeout & Failure Handling:** Strict 15-second timeout. If the AI gateway is unreachable, rate-limited, or returns an error, the client application gracefully falls back to deterministic built-in textbook hints without blocking laboratory operation.

3. **Client-Internal Data Interfaces:**
   - **WebGL 2.0 Context:** Direct driver calls (`gl.drawArrays`, `gl.drawElements`) for 3D meshes and shader execution.
   - **Web Storage API:** Standard synchronous DOM calls (`sessionStorage.setItem`, `localStorage.setItem`) for local transient persistence.

---

### 5.5 Minimum and Recommended Hardware Profiles

| Resource Specification | Minimum Educational Requirement | Recommended Production Target |
| :--- | :--- | :--- |
| **Display Resolution** | $1366 \times 768$ (Standard school laptop) | $1920 \times 1080$ (Full HD desktop monitor) |
| **Processor (CPU)** | Intel Core i3 (6th Gen) / AMD Ryzen 3 (4 cores, 2.0 GHz) | Intel Core i5 (10th Gen+) / Apple M1+ |
| **Graphics (GPU)** | Integrated Intel HD Graphics 520 (WebGL 2.0 capable) | Dedicated GPU (NVIDIA GTX 1050+ / Apple M-series) |
| **System Memory (RAM)** | 4 GB | 8 GB or higher |
| **Network Bandwidth** | 2 Mbps (initial page load $\approx 1.5\text{ MB}$ compressed) | 10 Mbps or higher |
| **Input Devices** | Mouse or Trackpad + Standard Keyboard | 2-button scroll wheel mouse + Keyboard |

---

## 6. **Implementation View** {#implementation-view}

### 6.1 Source Code Architecture and Layer Boundaries

The implementation of PhysiX follows the **Layered (n-tier) Architecture (Decision K3)** with strict **unidirectional dependencies**. Inner layers contain zero knowledge of outer presentation frameworks:

```
[Simulation Core] ◄── [Experiment Domain] ◄── [Store & Adapters] ◄── [3D Rendering & UI Features]
```

1. **Authoritative Simulation Core (`src/simulation-core/`):**
   - Pure TypeScript, completely decoupled from React, Three.js, DOM, Zustand, or network APIs.
   - Houses mathematical integrators (`rk4Step`), DC circuit analyzers (`ohmsLawSolver.ts`), fixed-timestep accumulators (`FixedTimestepAccumulator`), and bounded parameter validators (`parameterBounds.ts`).
2. **Experiment Domain Models (`src/experiments/`):**
   - Implements experiment lifecycles, states, fault detection, and step validation.
   - Sub-modules: `simple-pendulum/` (ODE model, analysis, 6-trial guided steps) and `ohms-law/` (circuit manager, 6-step guided procedure, fault definitions, auto-wire).
   - Central registry (`registry.ts`) providing discovery and dynamic lookup.
3. **3D Presentation Engine (`src/rendering/`):**
   - React Three Fiber (`@react-three/fiber`) and Drei scene graphs.
   - Procedural 3D apparatus meshes (power supply, knife switch, analog ammeter/voltmeter, banana-plug wire connectors, support stand, swinging pendulum).
4. **Interactive Feature Workspaces (`src/features/`):**
   - Full application page views (`catalog/`, `pendulum-workspace/`, `ohms-law-workspace/`, `lab-workspace/`).
   - SVG graphs, live HUD banners, data measurement tables, and guided pedagogical step checklists.
5. **State Coordination (`src/store/`):**
   - Reactive Zustand store (`useWorksheetStore.ts`) managing snapshot preservation, confirmed trial records, and transient guest states.
6. **Services & Infrastructure Adapters (`src/services/`):**
   - Client-side PDF generation (`pdfReportService.ts`) producing downloadable laboratory reports without server roundtrips.

---

### 6.2 Source Code Directory Tree (Verified Build 2 Baseline)

The following structure reflects the tracked file organization of `physix-platform/` on the `main` branch (verified 23/Nov/2026). Files marked *(scaffold)* are committed placeholders that contain no implementation yet; every other file is either compiled into the production bundle or exercised by the test suites.

```text
physix-platform/
├── package.json                           # Scripts (dev, build, lint, test, test:scientific, test:e2e) and dependencies
├── package-lock.json                      # Locked dependency graph used by npm ci
├── vite.config.ts                         # Vite 8 bundling and path aliases
├── vitest.config.ts                       # Vitest (jsdom) configuration
├── playwright.config.ts                   # Playwright end-to-end configuration
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json   # Strict multi-project TypeScript setup
├── eslint.config.js                       # ESLint 10 flat config with import sorting
├── .prettierrc / .prettierignore          # Prettier formatting rules
├── README.md                              # Package-level commands and layout
├── index.html                             # Single Page Application entry shell
├── src/
│   ├── main.tsx                           # React 19 root mount
│   ├── App.tsx                            # Routes, lazy-loaded workspaces, global layout
│   ├── App.css / index.css                # Global and workspace-independent styles
│   ├── app/
│   │   ├── router.tsx                     # (scaffold) routing currently lives in App.tsx
│   │   └── providers/                     # (scaffold) AuthProvider.tsx, TelemetryProvider.tsx
│   ├── components/
│   │   ├── lab/                           # LanguageSwitcher.tsx, Modal.tsx, PeriodPlot.tsx
│   │   └── math/KatexFormula.tsx          # (scaffold) KaTeX wrapper
│   ├── content/
│   │   ├── labContent.ts                  # Textbook-aligned experiment metadata (KNTT Grade 11)
│   │   ├── plannedExperiments.ts          # Catalog entries for experiments without a lab
│   │   ├── localize.tsx                   # EN/VI dictionary and LocaleProvider
│   │   ├── vi.ts                          # Vietnamese copy overrides
│   │   ├── catalog/                       # (scaffold) topics-index.json, apparatus-registry.json
│   │   ├── experiments-json/              # (scaffold) grade-11-ohms-law.v1.json, grade-11-simple-pendulum.v1.json
│   │   └── schemas/                       # apparatus-catalog.schema.json, experiment-curriculum.schema.json, worksheet-template.schema.json
│   ├── experiments/
│   │   ├── registry.ts                    # Experiment registry and Guided routes
│   │   ├── simple-pendulum/               # Pendulum domain module (UC03.1)
│   │   │   ├── index.ts                   # Public API exports
│   │   │   ├── pendulumModel.ts           # SI parameters, bounds, 1 ms step, theoretical period
│   │   │   ├── pendulumSolver.ts          # RK4 stepping and measurement helpers
│   │   │   ├── PendulumExperiment.ts      # Run lifecycle, stopwatch, trial snapshots
│   │   │   ├── pendulumAnalysis.ts        # Period deviation, pair comparison, assessment
│   │   │   └── pendulumGuidedSteps.ts     # 6-trial plan and conclusion groups
│   │   ├── ohms-law/                      # Ohm's Law domain module (UC03.2)
│   │   │   ├── index.ts                   # Public API exports
│   │   │   ├── OhmsLawExperiment.ts       # Wiring, switch, meter mode, trial snapshots
│   │   │   ├── ohmsLawFaults.ts           # Bilingual fault descriptions and severity
│   │   │   └── ohmsLawGuidedSteps.ts      # 6-step guided wiring and voltage sweep
│   │   ├── free-fall/FreeFallExperiment.ts            # (scaffold) future experiment
│   │   └── light-refraction/RefractionExperiment.ts   # (scaffold) future experiment
│   ├── rendering/
│   │   ├── canvas/                        # (scaffold) CameraRig.tsx, GuidedSpotlightEffect.tsx, LabViewportCanvas.tsx
│   │   ├── controls/PortWireConnector.tsx # Catmull-Rom wiring with physical sag
│   │   ├── instruments/                   # reserved for digital instruments (keeps .gitkeep)
│   │   └── scenes/
│   │       ├── labSceneConfig.ts          # Camera and lighting presets
│   │       ├── LabEnvironment.tsx         # Lighting and environment rig
│   │       ├── LaboratoryRoom.tsx         # Procedural room and workbench
│   │       ├── GuidedLabScene.tsx         # Pendulum scene, bob drag, measurement labels
│   │       ├── OhmsLawLabScene.tsx        # Ohm's Law bench, meters, conductor board
│   │       └── ohmsLawLabConfig.ts        # Bench coordinates and terminal ports
│   ├── features/
│   │   ├── catalog/                       # ExperimentGrid.tsx, ExperimentIntroduction.tsx, ExperimentArtwork.tsx
│   │   ├── pendulum-workspace/            # PendulumWorkspace.tsx, pendulum-workspace.css
│   │   ├── ohms-law-workspace/            # OhmsLawWorkspace.tsx, ohms-law-workspace.css
│   │   ├── worksheet/                     # PendulumResults.tsx, TrialDataTable.tsx, SessionSummaryExport.tsx; SgkWorksheetDrawer.tsx (scaffold)
│   │   ├── ai-assistant/                  # AiContextualChatSidebar.tsx; AiFloatingTrigger.tsx and AiEquipmentPrepModal.tsx (scaffold)
│   │   ├── feedback/ReportFormulaIssueModal.tsx        # (scaffold)
│   │   └── telemetry-charts/LiveMeasurementSidebar.tsx # (scaffold)
│   ├── physics-rapier/                    # (scaffold) optional Rapier behavior
│   │   ├── RapierWorldAdapter.ts          # (scaffold) world adapter
│   │   ├── collisions/contactEvents.ts    # (scaffold) collision events
│   │   └── constraints/jointBuilders.ts   # (scaffold) joint builders
│   ├── services/
│   │   ├── pdfReportService.ts            # Client-side PDF report writer
│   │   ├── aiAssistantService.ts          # Browser adapter for the custom backend (offline fallback)
│   │   └── experimentHistoryService.ts    # (scaffold) future cloud history persistence
│   ├── simulation-core/                   # Pure TypeScript: no React, Three.js, DOM or Zustand
│   │   ├── contracts/                     # Solver.ts; ApparatusGraph.ts and Experiment.ts (scaffold)
│   │   ├── loop/                          # FixedTimestepAccumulator.ts (1 ms), StateInterpolator.ts
│   │   ├── solvers/
│   │   │   ├── ode/                       # rk4Solver.ts; verletSolver.ts (scaffold)
│   │   │   ├── electrical/ohmsLawSolver.ts # Series-circuit solver and fault topology checks
│   │   │   ├── analytical/kinematicsSolver.ts   # (scaffold)
│   │   │   └── optics/snellsLawRaytracer.ts     # (scaffold)
│   │   ├── validation/                    # parameterBounds.ts; compatibilityMatrix.ts and guidedStepEvaluator.ts (scaffold)
│   │   └── error-models/                  # reserved for instrument uncertainty (keeps .gitkeep)
│   ├── store/                             # useWorksheetStore.ts, useLocaleStore.ts; (scaffold) useAiAssistantStore.ts, useLabModeStore.ts, useSimulationStore.ts, useTelemetryStore.ts
│   └── utils/                             # plotPoints.ts; performanceLogger.ts and unitsFormatter.ts (scaffold)
├── docs/                                  # Application engineering notes
│   ├── physics/simple-pendulum-model.md   # Model assumptions, equations, 1 ms RK4 stepping
│   └── verification/textbook-reference-log.md # Textbook verification records (none recorded yet)
└── tests/
    ├── scientific/                        # pendulumOde.test.ts, pendulumGuidedFlow.test.ts, ohmsLawSolver.test.ts
    ├── integration/                       # guidedModeFlow.test.tsx, openLabAssembly.test.tsx
    ├── e2e/                               # catalog.spec.ts, locale.spec.ts, pendulum-guided.spec.ts, mvpDemoWalkthrough.spec.ts (Playwright)
    └── performance/                       # reserved for benchmarks (keeps .gitkeep)
```

The custom backend is a sibling package — no BaaS and no third-party dependencies:

```text
physix-server/
├── src/
│   ├── index.js                           # Node http routes: health, AI assist, feedback
│   ├── config.js                          # Server-only env; private keys never exposed to VITE_*
│   ├── ai.js                              # Provider adapter + deterministic built-in fallback
│   ├── pii.js                             # Email/phone/student-id scrubbing
│   ├── rateLimit.js                       # 20 requests/minute per client IP
│   ├── jsonStore.js                       # Atomic temp-file + rename JSON persistence
│   └── validation.js                      # Bounded request contracts
├── tests/api.test.js                      # node:test API and persistence tests (6 passing)
├── .env.example                           # Server configuration names
├── README.md                              # Run guide and boundaries
└── package.json                           # Node 22 ESM, zero dependencies
```

---

### 6.3 Build and Compilation Pipeline

The build system utilizes Vite 8 and TypeScript 6 compiler (`tsc -b && vite build`) to produce an optimized, production-ready bundle:

1. **Compilation & Type Safety:** `tsc -b` performs strict multi-project typechecking across all solvers, scene components, and feature stores before emitting artifacts.
2. **Dynamic Code-Splitting:** The application leverages React `React.lazy()` and dynamic imports (`import()`) so that 3D scene geometry, environment maps, and heavyweight physics modules are loaded only when the user enters the respective experiment workspace (`/lab/pendulum/*` or `/lab/ohms-law/*`).
3. **Asset Optimization:** GLSL shader strings, SVG icons, and procedural textures are compiled directly into the binary bundle without requiring external unverified CDN fetch calls.
