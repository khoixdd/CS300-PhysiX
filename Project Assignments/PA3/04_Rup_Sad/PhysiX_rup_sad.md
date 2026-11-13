# **PhysiX**

# **Software Architecture Document**

# **Version 2.1**

# **Revision History**

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 09/Nov/2026 | 1.0 | Initial PA3 architecture document for the approved PhysiX demo scope. | Phy6 (Group 04) |
| 12/Nov/2026 | 2.0 | Comprehensive architectural overhaul addressing instructor feedback: restructured Logical View using Simon Brown's C4 Model (Context, Container, Component, Code/Class); unified 15+5 curriculum experiments under a standardized modular Experiment Framework; added detailed internal/external interface protocols; designed a dedicated lightweight File System & JSON Data Architecture (explaining why no heavy RDBMS is required) with ERD and JSON schemas; separated and expanded high-detail modular Class Diagrams with complete attributes, methods, and relationships. | Phy6 (Group 04) |
| 13/Nov/2026 | 2.1 | Architectural refinement aligning strictly with FIT HCMUS lecture slides LN06 (Architectural styles, formal design decision templates, NFR trade-offs), LN07 (UML standard notations, C4 best practices with diagram titles, typed nodes, protocol-annotated arrows, and diagram legends), Team Handbook VI (K1–K9 decisions, 8-question component checklist, 6-trial manual timing workflow), and Use-Case Specs v2.3. Tagged all components and classes with explicit implementation status ([Implemented], [Designed for Build 1], [Future / Deferred]). Added Guided Lab State Machine Diagram. | Phy6 (Group 04) |

# **Table of Contents**

1. [Introduction](#introduction)
   - [1.1 Purpose](#11-purpose)
   - [1.2 Scope](#12-scope)
   - [1.3 Architectural Approach (C4 Model & UML Standards)](#13-architectural-approach-c4-model)
   - [1.4 Definitions, Abbreviations and Status Conventions](#14-definitions-and-abbreviations)
   - [1.5 References and Traceability](#15-references-and-traceability)
2. [Architectural Goals, Styles, and Decisions](#architectural-goals-and-constraints)
   - [2.1 Architectural Goals](#21-architectural-goals)
   - [2.2 Architectural Style Classification (LN06 Alignment)](#22-architectural-style-classification)
   - [2.3 Formal Architectural Design Decisions (K1–K6)](#23-formal-architectural-design-decisions)
   - [2.4 Non-Functional Requirements (NFR) Trade-Off Matrix](#24-non-functional-requirements-trade-off-matrix)
   - [2.5 Technical Constraints and Implementation Baselines](#25-technical-constraints-and-decisions)
3. [Use-Case Model and Curriculum Framework](#use-case-model-and-curriculum-framework)
   - [3.1 Use-Case Model Overview & Actor Hierarchy](#31-use-case-model-overview)
   - [3.2 Unified Experiment Architecture ("15+5" Reconciliation)](#32-unified-experiment-architecture-155-reconciliation)
   - [3.3 Core Demonstration Workflows & Scientific Protocols](#33-core-demonstration-workflows-simple-pendulum-and-ohms-law)
4. [Logical View (C4 Architecture & Data Design)](#logical-view)
   - [4.1 C4 Level 1: System Context Diagram](#41-c4-level-1-system-context-diagram)
   - [4.2 C4 Level 2: Container Diagram](#42-c4-level-2-container-diagram)
   - [4.3 C4 Level 3: Modular Component Diagrams](#43-c4-level-3-modular-component-diagrams)
     - [4.3.0 Component Connection, Technology & Programming Language Matrix](#component-connection-technology--programming-language-master-matrix)
     - [4.3.1 Client Application & Lab Workspace Container](#431-client-application--lab-workspace-container)
     - [4.3.2 Authoritative Simulation Core & Solvers](#432-authoritative-simulation-core--solvers)
     - [4.3.3 3D Presentation & Visual Interaction Engine](#433-3d-presentation--visual-interaction-engine)
     - [4.3.4 Server-Side Contextual AI Adapter Container](#434-server-side-contextual-ai-adapter-container)
     - [4.3.5 Dynamic Component Collaboration & Operational Flows](#435-dynamic-component-collaboration--operational-flows)
       - [4.3.5.1 Typed Command Interfaces & Data Payloads](#4351-typed-command-interfaces--data-payloads)
       - [4.3.5.2 Validation Pipeline & Step Gating Responsibilities](#4352-validation-pipeline--step-gating-responsibilities)
       - [4.3.5.3 Error Recovery & Diagnostic Feedback Format](#4353-error-recovery--diagnostic-feedback-format)
       - [4.3.5.4 Solver Data Ingestion & State Vector Initialization](#4354-solver-data-ingestion--state-vector-initialization)
       - [4.3.5.5 End-to-End Pipeline: From Solver to 3D Scene, Digital Instruments, and Graphs](#4355-end-to-end-pipeline-from-solver-to-3d-scene-digital-instruments-and-graphs)
       - [4.3.5.6 Reset Semantics & Data Preservation Invariant](#4356-reset-semantics--data-preservation-invariant)
       - [4.3.5.7 Guided Lab Lifecycle State Machine Diagram](#4357-guided-lab-lifecycle-state-machine-diagram)
       - [4.3.5.8 Sequence Diagram 1: Parameter Modification & Validation Flow](#4358-sequence-diagram-1-parameter-modification--validation-flow)
       - [4.3.5.9 Sequence Diagram 2: High-Frequency Stepping & Presentation Interpolation Flow](#4359-sequence-diagram-2-high-frequency-stepping--presentation-interpolation-flow)
       - [4.3.5.10 Sequence Diagram 3: Measurement Recording & Trial Reset Lifecycle](#43510-sequence-diagram-3-measurement-recording--trial-reset-lifecycle)
   - [4.4 C4 Level 4: Code & Detailed Class Diagrams (8-Question Compliance)](#44-c4-level-4-code--detailed-class-diagrams)
     - [4.4.1 Component: Authoritative Simulation Core & Solvers](#441-component-authoritative-simulation-core--solvers)
     - [4.4.2 Component: Experiment Coordination & State Engine](#442-component-experiment-coordination--state-engine)
     - [4.4.3 Component: 3D Presentation & Visual Interaction](#443-component-3d-presentation--visual-interaction)
     - [4.4.4 Component: Curriculum Content & Catalog Engine](#444-component-curriculum-content--catalog-engine)
     - [4.4.5 Component: Contextual AI Adapter & Proxy](#445-component-contextual-ai-adapter--proxy)
   - [4.5 Data Architecture & Database Design (File System & JSON Persistence)](#45-data-architecture--database-design-file-system--json-persistence)
     - [4.5.1 Storage Rationale: Why a Lightweight File/JSON Architecture?](#451-storage-rationale-why-a-lightweight-filejson-architecture)
     - [4.5.2 Data Categories and File-System Hierarchy](#452-data-categories-and-file-system-hierarchy)
     - [4.5.3 Entity-Relationship & Data Object Diagram](#453-entity-relationship--data-object-diagram)
     - [4.5.4 Concrete JSON Schemas and Data Formats](#454-concrete-json-schemas-and-data-formats)
5. [Deployment View](#deployment)
   - [5.1 Physical and Cloud Topology](#51-physical-and-cloud-topology)
   - [5.2 Runtime Infrastructure and Network Security](#52-runtime-infrastructure-and-network-security)
6. [Implementation View](#implementation-view)
   - [6.1 Repository Package Structure](#61-repository-package-structure)
   - [6.2 Module Dependency and Architectural Boundaries](#62-module-dependency-and-architectural-boundaries)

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
- **Architectural Footprint:** The application is engineered as a zero-installation, zero-server-database, privacy-first single-page application. High-overhead relational database management systems (RDBMS) are deliberately eliminated in favor of a clean, robust, and portable **File-based and JSON Persistence Architecture**.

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
- **Explicit Status Tags:** Every component, container, and class is marked with its implementation status: `[Implemented]`, `[Designed for Build 1]`, or `[Future / Deferred]`.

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
| **Fixed Timestep ($dt$)** | Numerical physics integration step fixed at $1/120\text{ s}$ ($8.33\text{ ms}$) or $1\text{ ms}$ independent of display refresh rate. |
| **SI Units** | International System of Units (meters, kilograms, seconds, amperes, volts, ohms, radians). |
| **`[Implemented]`** | Fully coded and unit-tested in the repository for Build 1. |
| **`[Designed for Build 1]`** | Architecturally specified and scheduled for integration during Build 1 / Sprint 3. |
| **`[Future / Deferred]`** | Formally planned for future releases (Sprint 4+ / PA4). |

### 1.5 References and Traceability

- Faculty of Information Technology - HCMUS, *LN06: Software Architecture*, CS300 Software Engineering, 2026.
- Faculty of Information Technology - HCMUS, *LN07: UML and C4 Introduction*, CS300 Software Engineering, 2026.
- [PhysiX PA3 Sổ tay nhóm VI (Internal Engineering Handbook & Baseline Decisions)](file:///C:/Users/Tran%20Thien%20Phuc/orca/workspaces/CS300-PhysiX/main/Project%20Assignments/PA3/PhysiX_PA3_So_Tay_Nhom_VI.md)
- [PhysiX Vision Document, Version 2.1](file:///C:/Users/Tran%20Thien%20Phuc/orca/workspaces/CS300-PhysiX/main/Project%20Assignments/PA3/02_Vision/PhysiX_Vision.md)
- [PhysiX Use-Case Specification, Version 2.3](file:///C:/Users/Tran%20Thien%20Phuc/orca/workspaces/CS300-PhysiX/main/Project%20Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md)
- [PhysiX Software Development Plan, Version 2.0](file:///C:/Users/Tran%20Thien%20Phuc/orca/workspaces/CS300-PhysiX/main/Project%20Assignments/PA3/01_Project_Plan/PhysiX_Project_Plan.md)
- [PhysiX Contributor Rules & Baseline (AGENTS.md)](file:///C:/Users/Tran%20Thien%20Phuc/orca/workspaces/CS300-PhysiX/main/AGENTS.md)
- Simon Brown, *Software Architecture for Developers* & C4 Model Guide ([C4Model.com](https://c4model.com/)).

---

## 2. **Architectural Goals, Styles, and Decisions** {#architectural-goals-and-constraints}

### 2.1 Architectural Goals

1. **Deterministic & Pure Scientific Computation:** Physical laws, differential equations, and electrical circuit network solutions are computed inside pure TypeScript modules (`src/simulation-core/`). These modules are completely decoupled from React, Three.js, DOM APIs, and network protocols, guaranteeing 100% reproducible scientific results across all execution platforms.
2. **Single Authoritative Source of Truth:** The 3D graphics presentation, virtual instrument readouts, data tables, and graphs act strictly as passive visual consumers of the authoritative simulation state. No rendering layer or UI component is permitted to advance independent physics calculations.
3. **Decoupled Simulation & Presentation Frequencies:** Physics integration executes on a strict fixed-frequency clock ($120\text{ Hz}$, $dt = 1/120\text{ s} \approx 8.333\text{ ms}$, with $1\text{ ms}$ sub-stepping for Pendulum) using an accumulator pattern, while rendering executes at the browser's native refresh rate ($60\text{ Hz} - 144\text{ Hz}$) with state interpolation ($\alpha$), preventing physics numerical instabilities during frame rate drops.
4. **Resilient & Recoverable Interaction:** Every user interaction (slider movement, apparatus drag, cable connection) is modeled as a typed command that must pass through an authoritative validation pipeline. Invalid actions (e.g., negative length, short circuits) are rejected with constructive feedback, preserving the last known valid state.
5. **Data Preservation Invariant:** Resetting a current trial run (`Reset Current Trial`) restores the initial apparatus setup but strictly preserves all previously confirmed and recorded trial snapshots.
6. **Graceful Degradation & Network Independence:** If network connectivity drops or the external AI service encounters outages, the laboratory remains fully functional using built-in deterministic step guides and local validation.
7. **Zero-Database Lightweight Architecture:** Eliminates the security hazards, operational overhead, and maintenance costs of cloud RDBMS. All student trial records, worksheet states, and curriculum content are managed via structured local JSON files, Web Storage, and client-side downloads.

### 2.2 Architectural Style Classification (LN06 Alignment) {#22-architectural-style-classification}

In accordance with FIT HCMUS software architecture foundations (*LN06 - Software Architecture*, slides 28–56), an architectural style defines a family of systems in terms of a pattern of structural organization—specifically a vocabulary of computational components, communication connectors, and topological constraints. Rather than relying on a single monolithic paradigm, PhysiX synthesizes a cohesive **Hybrid Architectural Style** composed of four established patterns and an explicit non-agentic AI boundary:

```mermaid
flowchart TD
    subgraph PresentationTier["1. Presentation Tier (React 18 & Three.js / R3F)"]
        UIElements["2D Dashboard, Sliders, Tables, Graphs, AI Drawer\n[Component: React / Tailwind CSS]"]
        WebGLScene["3D Interactive Workbench, Meshes, Cameras, Lighting\n[Component: R3F / Three.js / WebGL 2.0]"]
    end

    subgraph CoordinationTier["2. Coordination & Repository Tier (Zustand Stores)"]
        StateRepo["fa:fa-database Central In-Memory State Repository\n(useSimulationStore, useWorksheetStore, useLabModeStore)\n[Style: In-Memory Repository & Selective Broadcasting]"]
    end

    subgraph ValidationTier["3. Parameter Validation Pipeline (Pipes-and-Filters)"]
        SanitizerFilter["Input Sanitizer"] --> BoundsFilter["Parameter Bounds Filter"]
        BoundsFilter --> ConstraintFilter["Physical Constraint Filter"]
        ConstraintFilter --> StepGatingFilter["Step Gating Filter"]
    end

    subgraph DomainCoreTier["4. Authoritative Physics Core (Pure TypeScript)"]
        FixedRunner["Fixed-Timestep Accumulator (120 Hz dt)"]
        RK4Solver["Runge-Kutta 4th-Order ODE Solver"]
        NodalSolver["Linear Nodal Circuit Solver"]
    end

    subgraph ExternalAITier["5. Contextual AI Boundary (Non-Agentic Assistant)"]
        AIProxy["Stateless AI Proxy & Human Confirmation Guard\n[Style: Client-Server / Non-Agentic Prompt-Response]"]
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

1. **Layered Architecture (LN06 slides 30–33):**
   - The system is organized into four hierarchical layers with strict downward-only dependencies:
     $$\text{Presentation Layer} \longrightarrow \text{Coordination Layer} \longrightarrow \text{Domain Solver Layer} \longrightarrow \text{Data / Content Layer}$$
   - **Constraint:** Low-level calculation modules in `src/simulation-core/` never import or reference higher-level UI, React, Three.js, or Zustand components. This ensures complete unit-testability of the physics engine in isolated headless environments (`vitest`).
2. **In-Memory Repository Style (LN06 slides 34–37):**
   - The simulation state vector $\mathbf{y}(t) = [\theta(t), \omega(t)]$ and active session data reside in a central in-memory repository (`useSimulationStore`).
   - The 3D scene meshes, digital chronometer readouts, data tables, and graph canvases operate as passive data accessors/observers of this repository. They do not compute independent physics trajectories, preventing visual desynchronization.
3. **Event-Driven & Selective Broadcasting Connectors (LN06 slides 46–48):**
   - Zustand selector hooks (`useSimulationStore(s => s.parameter)`) serve as reactive event connectors.
   - When the numerical solver writes a new state, only components subscribed to changed slices are notified, preventing unnecessary React re-renders during 120Hz physics stepping.
4. **Pipes and Filters Style (LN06 slides 41–44):**
   - Every physical parameter alteration undergoes a sequential data transformation pipeline:
     $$\text{Raw Input} \longrightarrow \text{[Sanitize Filter]} \longrightarrow \text{[Bounds Filter]} \longrightarrow \text{[Constraint Filter]} \longrightarrow \text{[Step Gating Filter]} \longrightarrow \text{Committed Value}$$
   - If any filter rejects the data, execution terminates immediately, generating a typed diagnostic issue without mutating state.
5. **Non-Agentic vs. Agentic AI Classification (LN06 slides 49–56):**
   - PhysiX explicitly adopts a **Non-Agentic Contextual Assistant Architecture**.
   - Unlike an autonomous multi-agent system that executes tool loops or directly mutates application state, the PhysiX AI assistant operates strictly via a prompt-response advisory model.
   - Any physical parameter adjustment proposed by the AI is wrapped in a `SuggestedAction` that requires mandatory human student confirmation before being fed into the standard validation pipeline. The AI cannot bypass validation or override deterministic physics calculations.

### 2.3 Formal Architectural Design Decisions (K1–K6) {#23-formal-architectural-design-decisions}

In alignment with the IEEE/RUP architectural design decision template taught in LN06 (slides 19–21), the 6 foundational decisions governing PhysiX (internal baseline decisions K1–K6) are formalized below:

#### Decision K1: Pure TypeScript In-Browser Authoritative Physics Solvers
- **Issue:** Where and how should physical laws and differential equations be solved to guarantee scientific precision, low latency, and zero installation?
- **Decision:** Implement all authoritative numerical ODE integrators (RK4, Euler-Cromer) and DC circuit nodal solvers as pure TypeScript algorithms executing locally in the client browser.
- **Assumptions:** Target client machines run modern desktop browsers with hardware-accelerated JavaScript JIT engines (V8, SpiderMonkey, JavaScriptCore) capable of running $120\text{ Hz}$ physics stepping with $<1\text{ ms}$ compute overhead per step.
- **Rationale:** Eliminates network round-trip latency ($50\text{–}200\text{ ms}$) associated with server-side physics; eliminates compilation toolchain friction and binary payload overhead associated with WebAssembly (Wasm); allows 100% offline functionality in Vietnamese secondary school computer labs.
- **Alternatives Considered:**
  1. *Server-Side Simulation Engine (Python/C++ via WebSockets):* Rejected due to network jitter, server hosting costs, and catastrophic latency degradation on school networks.
  2. *WebAssembly (Rust/C++ compiled to Wasm):* Rejected as unnecessary over-engineering for 1D/2D educational physics (pendulum and DC circuits), which adds build complexity without measurable performance gains over modern JS engines.
- **Implications / Trade-offs:** Heavy rigid-body 3D mesh collisions must remain bounded. Rapier physics is kept optional and isolated strictly to visual effects, never serving as the scientific authority.

#### Decision K2: In-Memory Repository & Fixed-Timestep Accumulator Loop
- **Issue:** How to prevent visual stuttering, simulation glitching, or numerical divergence across client displays with varying refresh rates ($60\text{ Hz}$, $120\text{ Hz}$, $144\text{ Hz}$)?
- **Decision:** Decouple physics calculation from visual rendering using a Fixed-Timestep Accumulator loop ($dt = 1/120\text{ s} \approx 8.333\text{ ms}$, with $1\text{ ms}$ sub-stepping for Pendulum) and linear state interpolation ($\alpha$) on the render thread.
- **Assumptions:** Browser supports `requestAnimationFrame` and high-resolution timing (`performance.now()`).
- **Rationale:** Variable timestep integration ($\Delta t = \text{frameTime}$) causes non-deterministic simulation paths and energy drift in non-linear ODEs. A fixed $dt$ guarantees that physics calculations are 100% reproducible regardless of screen frame rate.
- **Alternatives Considered:**
  1. *Frame-Coupled Variable Timestep:* Rejected because frame drops cause numerical explosions (pendulum bobs fly off into infinity).
  2. *Web Worker Multi-Threading:* Deferred for Build 1 because postMessage serialization overhead ($0.5\text{–}2\text{ ms}$) exceeds the compute time of simple educational ODEs.
- **Implications / Trade-offs:** Leftover accumulator time requires state interpolation ($\alpha$) between `previousState` and `currentState` to avoid visual stuttering on high-refresh displays.

#### Decision K3: Hybrid Multi-Style System Architecture
- **Issue:** How to structure the frontend codebase to support complex 3D interactions, reactive UI controls, data tables, and AI guidance without architectural decay?
- **Decision:** Adopt a hybrid style: Layered Architecture for structural dependency control + In-Memory Repository for simulation state + Event-Driven Selective Broadcasting (Zustand) for view reactivity + Pipes-and-Filters for parameter validation.
- **Assumptions:** Development team has strong familiarity with React 18 component models and TypeScript typing.
- **Rationale:** Maximizes separation of concerns; keeps the physics core 100% testable without a headless DOM or WebGL context.
- **Alternatives Considered:**
  1. *Pure Model-View-Controller (MVC):* Insufficient for high-frequency 3D WebGL rendering loops.
  2. *Monolithic React State (Context API):* Triggers massive re-render cascades across the entire component tree during 120Hz physics stepping.
- **Implications / Trade-offs:** Developers must adhere strictly to import boundaries; UI components must use Zustand selectors rather than subscribing to the full simulation store.

#### Decision K4: Zero-Cloud-Database & Local File System / JSON Architecture
- **Issue:** How to persist student trial measurements, experiment progress, and exported lab reports securely and cheaply?
- **Decision:** Eliminate cloud relational database management systems (RDBMS like PostgreSQL/MySQL/Supabase). All persistent storage is handled locally via browser Web Storage (IndexedDB/LocalStorage) and client-side file export (`.physix` JSON and PDF).
- **Assumptions:** Lab sessions are conducted within single browser sessions or transported via exported files; cloud multi-user collaboration is out of scope for the core MVP.
- **Rationale:** A full experiment session generates only $15\text{–}50\text{ KB}$ of data; cloud RDBMS introduces hosting costs, security liabilities, and requires strict compliance with Vietnamese Decree 13/2023/ND-CP on Personal Data Protection. Local storage provides 100% offline reliability for schools.
- **Alternatives Considered:**
  1. *Cloud Supabase / Firebase Backend:* Rejected due to operational complexity, authentication overhead, and network dependency in low-bandwidth classrooms.
  2. *SQLite in Browser (Wasm-SQLite):* Rejected as unnecessary overhead for storing simple key-value trial snapshot arrays.
- **Implications / Trade-offs:** Students must explicitly export `.physix` JSON files if they wish to transfer their laboratory data to another physical machine.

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
| **Physics Accuracy ($\le 1\%$ error)** | **CPU Budget / Frame Rate ($60\text{ FPS}$)** | High-order numerical solvers (RK4) require multiple derivative evaluations per step, competing with WebGL rendering for the single JavaScript thread. | Fixed $dt = 1/120\text{ s}$ with accumulator clamping (max $250$ sub-steps) prevents CPU starvation while maintaining $<0.1\%$ error for small-angle oscillations. |
| **Portability (Zero-Install)** | **Raw Numerical Performance** | Running in standard web browsers limits execution to JavaScript/WebGL, foregoing native C++ SIMD optimizations. | Pure TypeScript algorithms are heavily optimized with flat TypedArrays and zero memory allocations inside the hot integration loop. |
| **Real-Time Responsiveness ($<100\text{ ms}$)** | **Scientific Determinism** | Display refresh rates vary ($60\text{–}144\text{ Hz}$). Stepping physics per frame creates non-deterministic results across devices. | Physics steps at a fixed 120Hz; leftover time is smoothed via state interpolation ($\alpha$) on the GPU render thread. |
| **Student Privacy & Offline Capability** | **Cloud Synchronization** | Cloud databases enable seamless cross-device syncing but expose student data to privacy regulations and network failure in schools. | Zero-cloud-database architecture prioritizes local privacy and 100% offline survivability, using portable `.physix` JSON files for export. |
| **AI Pedagogical Interactivity** | **Scientific & Educational Integrity** | Generative AI models can hallucinate physical constants or take over student problem-solving steps. | Non-agentic architecture with strict server sanitization and mandatory human confirmation guard prevents unverified state mutation. |

### 2.5 Technical Constraints and Implementation Baselines {#25-technical-constraints-and-decisions}

- **Client Technology Stack:** Modern Single-Page Application (SPA) built with React 18, TypeScript 5.x, Vite, React Three Fiber (R3F), Three.js, and Zustand for state orchestration.
- **Rendering & Hardware:** Hardware-accelerated WebGL 2.0 targeting modern desktop/laptop browsers (Google Chrome 120+, Mozilla Firefox 120+, Microsoft Edge 120+, Apple Safari 17+). Mobile viewports are out of scope for the desktop lab MVP.
- **Server-Side AI Proxy:** A lightweight, stateless serverless proxy (Node.js) is deployed solely to hold external AI provider API keys (Google Gemini / OpenAI), sanitize client prompts, rate-limit requests, and strip potential personally identifiable information (PII). No student data is stored on this server.
- **Physics Engine Isolation:** Rapier physics is optional and isolated strictly to complex rigid-body collisions or cable sag visuals. Authoritative numerical measurements for educational experiments (e.g., pendulum period $T$, circuit current $I$) are calculated directly by dedicated analytical and Runge-Kutta 4th-order ODE solvers.
- **Verification and Quality Target Metrics:**
  - *Physics Accuracy:* $\le 1.0\%$ error against theoretical equations across defined small-angle domains ($1^\circ - 10^\circ$).
  - *Rendering Performance:* Stable $60\text{ FPS}$ on baseline school hardware (Intel Core i3 8th Gen, 8GB RAM, integrated GPU).
  - *Input Responsiveness:* Interaction latency $\le 100\text{ ms}$ from gesture to visual response.
  - *AI Reliability:* Server-side timeout ($5\text{ s}$), client fallback to static pedagogical hints, confirmation modal.
  - *Privacy Compliance:* Zero cloud database; local storage of student trial data; zero PII sent to AI provider; full compliance with Vietnamese Decree 13/2023/ND-CP on Personal Data Protection.

---

## 3. **Use-Case Model and Curriculum Framework** {#use-case-model-and-curriculum-framework}

### 3.1 Use-Case Model Overview & Actor Hierarchy {#31-use-case-model-overview}

The PhysiX actor model defines two primary human user roles and one external supporting software actor:
- **User (Generalization):** Represents any human user interacting with PhysiX.
  - **Student (Specialization):** Primary learner conducting guided experiments, testing hypotheses in Open Lab, reading instruments, and asking AI for conceptual explanations.
  - **Physics Teacher (Specialization):** Educator using the exact same laboratory interface for live classroom demonstrations, setting up experiment scenarios on a projector without physical lab equipment.
- **AI Service (Supporting System Actor):** External large language model service providing contextual hints and troubleshooting guidance.

```mermaid
flowchart TD
    subgraph Actors["System Actors (UML Hierarchy)"]
        User["fa:fa-user User\n[Generalization: Shared Lab UI]"]
        Student["fa:fa-user-graduate Student\n[Specialization: Learner]"]
        Teacher["fa:fa-chalkboard-teacher Physics Teacher\n[Specialization: Educator]"]
        AIService["fa:fa-robot External AI Service\n[Supporting System Actor]"]
    end

    subgraph PlatformUC["Common Platform Use Cases (5 Infrastructure Services)"]
        UC01(["UC01: Manage Session & Local State\n[Implemented in Build 1]"])
        UC02(["UC02: Browse Experiment Library\n[Implemented in Build 1]"])
        UC05(["UC05: Request Contextual AI Guidance\n[Designed for Build 1]"])
        UC07(["UC07: Manage Trial History & Local Data\n[Implemented in Build 1]"])
        UC08(["UC08: Export Results (PDF and JSON)\n[Designed for Build 1]"])
    end

    subgraph ExperimentFramework["Unified Experiment Framework (UC03.x - Modular Pipeline)"]
        UC03_1(["UC03.x.1: View Experiment Introduction\n[Implemented in Build 1]"])
        UC03_2(["UC03.x.2: Conduct Guided Experiment\n[Implemented in Build 1]"])
        UC03_3(["UC03.x.3: Explore in Open Lab\n[Designed for Build 1 - Locked by default]"])
        UC03_4(["UC03.x.4: Analyze & Compare Results\n[Implemented in Build 1]"])
    end

    Student -->|Generalization / Inherits| User
    Teacher -->|Generalization / Inherits| User

    User -->|Executes| UC01
    User -->|Executes| UC02
    User -->|Executes| UC05
    User -->|Executes| UC07
    User -->|Executes| UC08

    User -->|Initiates| UC03_1
    UC03_1 -->|Advances to| UC03_2
    UC03_2 -->|Advances to| UC03_4
    UC03_2 -.->|«extend» Unlocks after >=3 valid trials| UC03_3
    UC03_3 -->|Appends data to| UC03_4

    UC05 -.->|«include» Requires API Secret| AIService
    UC03_2 -.->|«extend» Contextual Queries| UC05
    UC03_3 -.->|«extend» Contextual Queries| UC05

    classDef actor fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef platform fill:#f3e5f5,stroke:#7b1fa2,stroke-width:1.5px;
    classDef exp fill:#e8f5e9,stroke:#388e3c,stroke-width:1.5px;
    class Student,Teacher,User,AIService actor;
    class UC01,UC02,UC05,UC07,UC08 platform;
    class UC03_1,UC03_2,UC03_3,UC03_4 exp;
```

### 3.2 Unified Experiment Architecture ("15+5" Reconciliation) {#32-unified-experiment-architecture-155-reconciliation}

A central requirement from the instructor is to clarify the relationship between the **17 Grade 11 textbook experiments** listed in the GDPT 2018 inventory and the **core platform features** (the "15+5" question). This is reconciled through a clean architectural separation:

The system architecture cleanly separates **5 Platform Infrastructure Capabilities** from the **Standardized Modular Experiment Subsystem**:
1. **The 5 Platform Capabilities ("+5"):**
   - `UC01`: User Session & Local Profile State (`[Implemented in Build 1]`, guest mode by default, zero mandatory cloud login).
   - `UC02`: Experiment Library Catalog & Search Engine (`[Implemented in Build 1]`).
   - `UC05`: Contextual Level 2 AI Assistant Adapter (`[Designed for Build 1]`, stateless proxy with human confirmation guard).
   - `UC07`: Local Experiment History & Worksheet Manager (`[Implemented in Build 1]`, local data preservation invariant).
   - `UC08`: Results Data Export Engine (`[Designed for Build 1]`, client-side `.physix` JSON and PDF download).
2. **The Unified Experiment Framework ("15-17 Experiments"):**
   - In GDPT 2018, there are 17 experimental activities identified across the textbook curriculum (Simple Pendulum, Ohm's Law, Measurement Uncertainty, Free Fall, Collisions, Resonance, Refraction, etc.).
   - Rather than designing 17 separate and disconnected architectures, PhysiX groups and unifies them into a **single, reusable, modular Experiment Pipeline (`UC03.x`)**.
   - Every single experiment $x \in [1..17]$ implements the exact same 4 lifecycle facets:
     1. `UC03.x.1 - Introduction:` Theory, learning objectives, apparatus list, and safety warnings.
     2. `UC03.x.2 - Guided Execution:` Step-by-step state machine with validation and automated apparatus assembly.
     3. `UC03.x.3 - Open Lab Exploration:` Freeform parameter adjustment and wiring with real-time feedback (unlocked only after completing guided trials).
     4. `UC03.x.4 - Results & Analysis:` Multi-trial data table, automated graph plotting, error calculation, and comparison.
   - Any new curriculum experiment is simply a content definition and solver plugin that implements the standardized `IExperimentDefinition` interface without altering core platform logic.

### 3.3 Core Demonstration Workflows & Scientific Protocols {#33-core-demonstration-workflows-simple-pendulum-and-ohms-law}

The two committed flagship experiments exemplify this unified architecture:

#### 3.3.1 Simple Pendulum Investigation (`UC03.1`) — 6-Trial Scientific Protocol
- **Pedagogical Objective:** Investigate the relationship governing the period of a simple pendulum:
  $$T = 2\pi\sqrt{\frac{l}{g}}$$
  Students systematically test the hypotheses: Does period depend on string length $l$? On bob mass $m$? On initial release angle $\theta_0$?
- **Controlled Variable Methodology (3 Pairs = 6 Trials):**
  To satisfy the scientific inquiry standards of GDPT 2018 and `PhysiX_UseCase_Specs.md` v2.3, the guided workflow enforces a rigorous 6-trial protocol structured into 3 controlled pairs:

| Trial # | Pair Group | Length $l$ ($\text{m}$) | Mass $m$ ($\text{kg}$) | Initial Angle $\theta_0$ | Expected Period $T_{\text{theo}}$ ($\text{s}$) | Scientific Inquiry Purpose & Verification Rule |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Trial 1** | **Pair 1: Vary Length** | **$0.80$** | $0.05$ | $5^\circ$ | **$1.794$** | Baseline trial with standard length. |
| **Trial 2** | **Pair 1: Vary Length** | **$0.40$** | $0.05$ | $5^\circ$ | **$1.268$** | Length halved: verifies $T \propto \sqrt{l}$. Expected period drop $\approx 29.3\%$. |
| **Trial 3** | **Pair 2: Vary Mass** | $0.80$ | **$0.05$** | $5^\circ$ | **$1.794$** | Baseline trial with standard mass. |
| **Trial 4** | **Pair 2: Vary Mass** | $0.80$ | **$0.10$** | $5^\circ$ | **$1.794$** | Mass doubled: verifies period is **independent** of mass ($|\Delta T| \le 5\%$). |
| **Trial 5** | **Pair 3: Vary Angle** | $0.80$ | $0.05$ | **$5^\circ$** | **$1.794$** | Baseline trial with small release angle. |
| **Trial 6** | **Pair 3: Vary Angle** | $0.80$ | $0.05$ | **$8^\circ$** | **$1.794$** | Angle increased within small-angle domain ($\le 10^\circ$): period remains invariant ($|\Delta T| \le 5\%$). |

- **Authentic Manual Timing Workflow:**
  1. The student sets parameters via sliders or 3D manipulators and clicks **"Thả con lắc"** (Release Bob).
  2. The bob begins swinging. The digital chronometer displays `00:00.00`.
  3. The student clicks **"Bắt đầu đo"** (Start Timing) on their chosen cycle crossing, mentally counts 10 full oscillations, and clicks **"Dừng đo"** (Stop Timing).
  4. **No Auto-Stop Invariant:** The system deliberately does *not* auto-stop the chronometer. Counting cycles and manual timing are core pedagogical learning goals in Vietnamese high schools.
  5. **Validation & Tolerance:** The system calculates:
     $$T_{\text{meas}} = \frac{t_{10}}{10},\quad \text{Error} = \frac{|T_{\text{meas}} - T_{\text{theo}}|}{T_{\text{theo}}} \times 100\%$$
     If $\text{Error} \le 5\%$, the trial is flagged as valid and confirmed into the data table. If $\text{Error} > 5\%$ (e.g., student counted 9 or 11 cycles), the system issues a helpful diagnostic prompt: *"Thời gian đo lệch quá 5% so với lý thuyết. Có thể bạn đã đếm nhầm số chu kỳ dao động (cần đếm đúng 10 chu kỳ). Hãy bấm 'Làm lại lượt đo' để thử lại."*
  6. **Data Preservation:** Clicking *"Làm lại lượt đo"* resets the clock and bob position but strictly preserves all previously recorded rows in the data table!

#### 3.3.2 Ohm's Law DC Circuit Investigation (`UC03.2`)
- **Pedagogical Objective:** Investigate the relationship between current, voltage, and electrical resistance in a DC circuit:
  $$I = \frac{U}{R}$$
- **Virtual Apparatus Setup:**
  - Adjustable DC Power Supply: $U \in [0.0, 12.0]\text{ V}$ (Step $0.5\text{ V}$).
  - Resistor Board: Standard resistors $R \in \{10\,\Omega, 20\,\Omega, 50\,\Omega, 100\,\Omega\}$.
  - DC Voltmeter (connected in parallel across the resistor, internal resistance $R_V = 10\text{ M}\Omega$).
  - DC Ammeter (connected in series with the resistor, internal resistance $R_A = 0.05\,\Omega$).
  - Knife Switch: Controls circuit continuity.
  - Flexible Terminal Wires: Red (positive) and Black (negative/ground) with snapping ports.
- **Circuit Safety & Breaker Protection:**
  - If a student connects the power supply directly across the ammeter without a load resistor ($R \approx R_A = 0.05\,\Omega \implies I = 12 / 0.05 = 240\text{ A}$), the system trips the virtual circuit breaker (`CIRCUIT_SHORT_CIRCUIT`), opens the knife switch, and presents an educational alert explaining the hazard of short circuits.

---

## 4. **Logical View (C4 Architecture & Data Design)** {#logical-view}

### 4.1 C4 Level 1: System Context Diagram

The **System Context Diagram** establishes the boundary of PhysiX in relation to human users, client operating systems, and external cloud infrastructure, formatted according to LN07 slide 49 notation standards.

```mermaid
flowchart TB
    %% Title: C4 Level 1: System Context Diagram - PhysiX Virtual Physics Laboratory
    subgraph Users["Human Actors (GDPT 2018 Environment)"]
        Student["fa:fa-user-graduate Student\n[Person]\nSecondary student conducting guided physics experiments,\nanalyzing graphs, and asking AI for conceptual guidance\n[Role: Learner]"]
        Teacher["fa:fa-chalkboard-teacher Physics Teacher\n[Person]\nEducator projecting live 3D experiments on classroom displays\nand demonstrating physics principles\n[Role: Educator]"]
    end

    subgraph Boundaries["PhysiX System Boundary"]
        PhysiX["fa:fa-atom PhysiX Web Platform\n[Software System: Web Application]\nInteractive 3D physics laboratory providing deterministic simulation,\nguided step state machines, local worksheet persistence, & contextual AI\n[Status: Core System]"]
    end

    subgraph ExternalSystems["External Infrastructure & User Environment"]
        AIService["fa:fa-brain External AI Provider\n[External Cloud System: Google Gemini / OpenAI API]\nGenerates contextual pedagogical explanations & troubleshooting suggestions\n[Status: Cloud Service / Stateless]"]
        StaticCDN["fa:fa-cloud Static Web Host / CDN\n[External Infrastructure: Vercel / GitHub Pages / Cloudflare]\nDelivers static HTML5, JavaScript chunks, 3D glTF models, & JSON catalogs\n[Status: Edge Hosting]"]
        ClientOS["fa:fa-laptop Client OS & Local Storage\n[User Environment: Browser Web Storage & Disk File System]\nStores session tokens, recorded trial JSON files, and exported PDF reports\n[Status: Client-Side Storage]"]
    end

    Student -->|Interacts via 3D canvas, parameter sliders, & tables\n[Protocol: HTTPS / WebGL 2.0 / Pointer Events]| PhysiX
    Teacher -->|Presents classroom demonstrations & configures lab setups\n[Protocol: HTTPS / WebGL 2.0 / Video Out]| PhysiX

    PhysiX -->|Transmits sanitized experiment context & questions\n[Protocol: HTTPS REST / TLS 1.3 / Port 443]| AIService
    StaticCDN -->|Serves SPA bundle, 3D meshes, & curriculum schemas\n[Protocol: HTTP/2 over TLS / Port 443]| PhysiX
    PhysiX -->|Persists trial snapshots & triggers .physix/PDF downloads\n[Protocol: Web Storage API / File System API]| ClientOS

    %% Legend
    subgraph Legend["Diagram Legend (LN07 Notation)"]
        L_Person["Person\n(Human User)"]:::person
        L_System["Software System\n(PhysiX Boundary)"]:::system
        L_ExtSystem["External System\n(Third-Party / Cloud)"]:::ext
    end

    classDef person fill:#0d47a1,stroke:#01579b,stroke-width:2px,color:#ffffff;
    classDef system fill:#00695c,stroke:#004d40,stroke-width:2px,color:#ffffff;
    classDef ext fill:#455a64,stroke:#263238,stroke-width:2px,color:#ffffff;
    class Student,Teacher,L_Person person;
    class PhysiX,L_System system;
    class AIService,StaticCDN,ClientOS,L_ExtSystem ext;
```

#### System Boundaries and Interfaces Table

| Interface Name | Source | Destination | Protocol / Connector | Data Payload | Security & Privacy Controls | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **User Interaction** | Student / Teacher | PhysiX Web App | DOM Events, Pointer Events, WebGL 2.0 | Apparatus drag coordinates, slider values, UI clicks | Client-side input bounds checking, sanitization of user text input | `[Implemented]` |
| **Contextual AI Query** | PhysiX Web App | Server AI Proxy / External AI | HTTPS POST (JSON) | Experiment ID, step index, verified state summary, student query | **Strict Privacy Boundary:** PII stripped; zero personal student data; server holds secret API key | `[Designed for Build 1]` |
| **Curriculum Delivery** | Static CDN | PhysiX Web App | HTTPS GET (JSON / GLB) | Pre-packaged curriculum JSON schemas, 3D mesh files | Static read-only asset caching; subresource integrity verification | `[Implemented]` |
| **Local Persistence** | PhysiX Web App | Client Browser Storage | Web Storage API / File API | Confirmed trial snapshots, student worksheet responses, settings | Confined entirely to student's local browser domain; zero cloud leakage | `[Implemented]` |

---

### 4.2 C4 Level 2: Container Diagram

The **Container Diagram** zooms into the PhysiX software boundary, illustrating the high-level executable and storage containers, technology choices, and inter-container communication channels.

```mermaid
flowchart TB
    %% Title: C4 Level 2: Container Diagram - PhysiX Virtual Physics Laboratory
    subgraph Users["System Users"]
        User["fa:fa-user Student / Teacher\n[Person: Secondary School Learner / Educator]"]
    end

    subgraph ClientEnvironment["Client Browser Execution Environment (Desktop / Laptop)"]
        SPA["fa:fa-window-maximize Single-Page Web Application\n[Container: React 18, TypeScript, Three.js, R3F, Zustand]\nRuns the interactive 3D lab, authoritative 120Hz physics loop,\nUI coordination, and local state management\n[Status: Implemented / Designed for Build 1]"]
        
        LocalStorage["fa:fa-database Client Web Storage & File System\n[Container: LocalStorage / IndexedDB / Browser File API]\nStores active session state, recorded trial snapshots,\ncustom apparatus setups, and exported .physix JSON files\n[Status: Implemented]"]
    end

    subgraph HostingInfrastructure["Hosting & Backend Infrastructure"]
        StaticHost["fa:fa-server Static Content Delivery Network\n[Container: Nginx / Vercel Edge CDN]\nServes compiled static bundles, 3D glTF/GLB models, textures, and JSON catalogs\n[Status: Implemented]"]
        
        AIProxy["fa:fa-shield-halved Server-Side AI Proxy Adapter\n[Container: Node.js / Serverless Edge Function]\nSecurely proxies AI requests, injects provider secrets,\nrate limits queries, and scrubs telemetry\n[Status: Designed for Build 1]"]
    end

    subgraph ThirdParty["External Cloud Services"]
        LLMProvider["fa:fa-robot AI Cloud Provider\n[Container: Google Gemini API / OpenAI API]\nProcesses contextual physics prompts and returns streaming/text responses\n[Status: External Cloud]"]
    end

    User -->|Opens browser and navigates to PhysiX URL\n[Protocol: HTTPS / Port 443]| StaticHost
    StaticHost -->|Delivers HTML, JS, CSS, 3D assets, & JSON\n[Protocol: HTTP/2 over TLS]| SPA
    User -->|Interacts with 3D canvas and lab dashboard\n[Protocol: Mouse / Keyboard / Touch Events]| SPA

    SPA <-->|Reads/writes trial snapshots & worksheet state\n[Protocol: In-Memory / Web Storage API]| LocalStorage
    SPA -->|Triggers portable data export (.physix / PDF)\n[Protocol: Blob / Browser File System API]| LocalStorage

    SPA -->|Sends sanitized context & question\n[Protocol: HTTPS POST / JSON-RPC / Port 443]| AIProxy
    AIProxy -->|Forwards authorized prompt with server secret key\n[Protocol: HTTPS POST / REST API / Port 443]| LLMProvider

    %% Legend
    subgraph Legend2["Diagram Legend (LN07 Notation)"]
        L_Client["Client Container\n(Browser Runtime)"]:::clientContainer
        L_Storage["Storage Container\n(Client-Side DB / Files)"]:::storageContainer
        L_Infra["Hosting / Server Container\n(Edge Proxy / CDN)"]:::infraContainer
        L_Ext["External Cloud Container\n(Third-Party AI)"]:::externalNode
    end

    classDef userNode fill:#0d47a1,stroke:#01579b,stroke-width:2px,color:#ffffff;
    classDef clientContainer fill:#00695c,stroke:#004d40,stroke-width:2px,color:#ffffff;
    classDef storageContainer fill:#e65100,stroke:#bf360c,stroke-width:2px,color:#ffffff;
    classDef infraContainer fill:#455a64,stroke:#263238,stroke-width:2px,color:#ffffff;
    classDef externalNode fill:#37474f,stroke:#212121,stroke-width:2px,color:#ffffff;

    class User userNode;
    class SPA,L_Client clientContainer;
    class LocalStorage,L_Storage storageContainer;
    class StaticHost,AIProxy,L_Infra infraContainer;
    class LLMProvider,L_Ext externalNode;
```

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
| **Lab Workspace Views** (`AppNavigation`, `ExperimentCatalogView`, `LabWorkspaceLayout`, `GuidedStepTracker`, `DataTablePlotter`) | Presentation Layer<br>*(Client Browser SPA)* | **TypeScript 5.x + TSX**<br>*(React 18, Tailwind CSS, KaTeX)* | • React props & DOM pointer events<br>• Zustand reactive selector subscriptions (`useSimulationStore`, `useWorksheetStore`) | Subscribes to `ExperimentSessionStore`, dispatches actions to `CommandDispatcher` | `[Implemented]` |
| **3D Lab Viewport & Apparatus Meshes** (`LabViewportCanvas`, `CameraRigController`, `PendulumStandMesh`, `CircuitBreadboardMesh`, `PortWireConnector`) | 3D Presentation Engine<br>*(Client Browser SPA)* | **TypeScript 5.x + TSX**<br>*(Three.js r128+, React Three Fiber, Drei)* | • WebGL 2.0 GPU pipeline<br>• Direct GPU matrix transform in `useFrame()` (RAF 60–144Hz)<br>• Three.js Raycaster for pointer hit-tests | Reads interpolated state $\theta_{\text{render}}$ from `StateInterpolator`; emits pointer events to `DragManipulator` | `[Implemented]` (Pendulum)<br>`[Designed for Build 1]` (Ohm's Law) |
| **Interaction Manipulators** (`DragManipulator`, `TerminalSnapDetector`) | Gesture Adapter Layer<br>*(Client Browser SPA)* | **TypeScript 5.x**<br>*(Three.js Math, Plane Projection)* | • Synchronous in-memory event dispatching<br>• Bounding-box snapping calculations | Translates 2D pointer coordinates into 3D world deltas; emits `SetParameter` to `CommandDispatcher` | `[Implemented]` |
| **Digital Readout Instruments** (`DigitalTimerMesh`, `MultimeterLCDMesh`) | Instrument Presentation<br>*(Client Browser SPA)* | **TypeScript 5.x**<br>*(HTML5 2D CanvasTexture projection)* | • Synchronous in-memory state query<br>• Zero visual interpolation (reads un-interpolated authoritative state) | Reads directly from `MeasurementProjector` in `simulation-core` | `[Implemented]` |
| **Experiment Session & State Hub** (`ExperimentSessionStore`, `useLabModeStore`) | Coordination Layer<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Zustand 4.x state manager)* | • Synchronous in-memory pub-sub<br>• Shallow-equality selector broadcasting | Bridges UI views, guided step machine, and domain simulation models | `[Implemented]` |
| **Guided Step State Machine** (`GuidedStepStateMachine`, `guidedStepEvaluator`) | Pedagogical Coordination<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Finite State Machine pattern)* | • Synchronous in-memory condition evaluation<br>• Step prerequisite gating | Validates active step rules loaded from `CatalogEngine`; gates student commands | `[Implemented]` |
| **Central Command Dispatcher** (`CommandDispatcher`) | Gateway & Validation Router<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Pipes-and-Filters pattern)* | • Synchronous typed command invocation<br>• Sequential filter pipeline execution | Receives commands from UI/AI; pipes through `ParameterBoundsValidator` to domain model | `[Implemented]` |
| **Worksheet & Trial Repository** (`WorksheetStore`, `useWorksheetStore`) | In-Memory Repository<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Immutable data store)* | • In-memory array append<br>• Browser `localStorage` serialization (JSON)<br>• Blob download triggering | Stores confirmed `TrialSnapshot` records; preserves rows across trial resets | `[Implemented]` |
| **Fixed-Timestep Simulation Runner** (`FixedTimestepRunner`, `StateInterpolator`) | Simulation Clock Loop<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Zero framework dependencies)* | • Invoked via browser `requestAnimationFrame`<br>• Fixed $dt = 1/120\text{ s} \approx 8.333\text{ ms}$ (with $1\text{ ms}$ sub-steps)<br>• Accumulator pattern with temporal remainder $\alpha$ | Advances domain solvers; feeds interpolated pose to 3D scene meshes | `[Implemented]` |
| **Parameter & Constraint Validators** (`ParameterBoundsValidator`, `PhysicalConstraintChecker`) | Validation Pipeline<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Zero framework dependencies)* | • Pure functional validation algorithms<br>• Floating-point $\epsilon = 10^{-9}$ interval checks | Filters parameters; returns typed `ValidationResult` with diagnostic issues | `[Implemented]` |
| **Numerical Physical Solvers** (`RungeKutta4Solver`, `EulerCromerSolver`, `NodalCircuitSolver`) | Authoritative Mathematics Core<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Zero framework dependencies)* | • Pure algorithmic function calls<br>• Flat typed vector operations ($\mathcal{O}(dt^4)$ error for RK4) | Evaluates non-linear ODEs ($\theta'' = -\frac{g}{l}\sin\theta$) and nodal Kirchhoff matrices | `[Implemented]` (RK4)<br>`[Designed for Build 1]` (Nodal) |
| **Domain Experiment Models** (`PendulumExperimentModel`, `OhmsLawExperimentModel`) | Scientific Domain Logic<br>*(Client Browser SPA)* | **Pure TypeScript 5.x**<br>*(Realizes `IExperimentDefinition`)* | • Pure functional state transitions: `step(state, dt) -> state`<br>• SI unit standard calculations | Owns authoritative physics state vector $\mathbf{y}(t)$; projects measurements | `[Implemented]` (Pendulum)<br>`[Designed for Build 1]` (Ohm's Law) |
| **Curriculum Content Engine** (`CatalogEngine`, `SchemaValidator`) | Curriculum Data Service<br>*(Client Browser SPA)* | **TypeScript 5.x + JSON**<br>*(JSON Schema Draft 2020-12)* | • Static file asset import / HTTP/2 fetch<br>• Ajv JSON Schema validation | Supplies validated experiment rules, bounds, and 3D apparatus registries | `[Implemented]` |
| **Contextual AI Client & Modal Guard** (`AIAssistantClient`, `ConfirmationModalController`) | AI Adapter Layer<br>*(Client Browser SPA)* | **TypeScript 5.x + TSX**<br>*(Human-in-the-Loop pattern)* | • Asynchronous HTTPS POST (JSON) over TLS 1.3<br>• Modal dialog promise-based user confirmation | Transmits sanitized context to AI proxy; routes confirmed `SuggestedAction` to `CommandDispatcher` | `[Designed for Build 1]` |
| **Server-Side AI Proxy Adapter** (`ServerSideAIProxy`) | Serverless Backend Container<br>*(Node.js Edge Function)* | **TypeScript 5.x on Node.js 20+**<br>*(Express / Vercel Edge Serverless)* | • Inbound: HTTPS POST (JSON-RPC) on Port 443<br>• Outbound: HTTPS REST (TLS 1.3) to Google Gemini 1.5 Flash API<br>• In-memory token bucket rate limiter | Scrubs PII; binds system prompts; injects private server API secrets; strips raw state mutations | `[Designed for Build 1]` |
| **Client Storage & File Exporter** (`useWorksheetStore`, `fileExportService`) | Local Storage & File Container<br>*(Browser Sandbox & Disk)* | **TypeScript 5.x**<br>*(Browser Web Storage & File API)* | • Synchronous Web Storage API (`localStorage` / `IndexedDB`)<br>• Browser Blob URL generation for `.physix` JSON and PDF downloads | Persists active session state; generates export files directly on student client disk | `[Implemented]` (JSON)<br>`[Designed for Build 1]` (PDF) |

---

#### 4.3.1 Client Application & Lab Workspace Container

This subsystem manages application routing, user screen composition, lab modes, guided step transitions, and trial recording.

```mermaid
flowchart TD
    %% Title: C4 Level 3: Client Application & Lab Workspace Subsystem
    subgraph UIComponents["Presentation Layer (React 18 / Tailwind Views)"]
        Nav["Navigation & Header Bar\n[AppNavigation.tsx]\n[Status: Implemented]"]
        LibView["Experiment Library View\n[ExperimentCatalogView.tsx]\n[Status: Implemented]"]
        IntroView["Experiment Introduction View\n[ExperimentIntroModal.tsx]\n[Status: Implemented]"]
        LabLayout["Lab Workspace Layout\n[LabWorkspaceLayout.tsx]\n[Status: Implemented]"]
        StepPanel["Guided Step Instruction Panel\n[GuidedStepTracker.tsx]\n[Status: Implemented]"]
        DataPanel["Measurement Table & Graph View\n[DataTablePlotter.tsx]\n[Status: Implemented]"]
        AIChatPanel["AI Assistant Drawer\n[AIAssistantDrawer.tsx]\n[Status: Designed for Build 1]"]
    end

    subgraph StateOrchestration["Coordination & Store Layer (Zustand In-Memory Stores)"]
        SessionStore["fa:fa-cubes ExperimentSessionStore\n(Current experiment, active mode, lifecycle state)\n[Status: Implemented]"]
        StepStateMachine["fa:fa-diagram-project GuidedStepStateMachine\n(Step validation, pre-conditions, next/prev step)\n[Status: Implemented]"]
        CommandDispatcher["fa:fa-paper-plane CommandDispatcher\n(Validates & dispatches typed actions to simulation)\n[Status: Implemented]"]
        TrialRecorderStore["fa:fa-table WorksheetStore\n(Accumulates immutable trial snapshots, computes errors)\n[Status: Implemented]"]
        AIAssistantStore["fa:fa-comments AIAssistantStore\n(Message history, pending suggested actions, status)\n[Status: Designed for Build 1]"]
    end

    subgraph PureDomain["Domain Contracts & Bridge"]
        SimBridge["Simulation Bridge\n[SimulationCoordinator.ts]\n(Transfers commands and reads simulation state)\n[Status: Implemented]"]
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
    subgraph ExecutionLoop["Fixed-Timestep Simulation Runner (120 Hz)"]
        Clock["Simulation Clock\n(120 Hz / dt = 8.333 ms, 1 ms sub-steps)\n[Status: Implemented]"]
        Accumulator["Accumulator Loop\n[FixedTimestepRunner.ts]\n(Prevents spiral-of-death, caps max sub-steps)\n[Status: Implemented]"]
        Interpolator["State Interpolator\n[StateInterpolator.ts]\n(Computes visual state at alpha between steps)\n[Status: Implemented]"]
    end

    subgraph ValidationEngine["Scientific Validation & Bounds (Pipes-and-Filters)"]
        ParamValidator["ParameterBoundsValidator\n[parameterBounds.ts]\n(Validates min/max/step/SI units)\n[Status: Implemented]"]
        ConstraintChecker["PhysicalConstraintChecker\n[constraintChecker.ts]\n(Verifies circuit loops, rope tension, collisions)\n[Status: Implemented]"]
    end

    subgraph NumericalSolvers["Pure Numerical & Analytical Solvers"]
        RK4["fa:fa-calculator Runge-Kutta 4th Order (RK4)\n[rungeKutta4.ts]\n(Solves non-linear ODEs for pendulum & oscillations)\n[Status: Implemented]"]
        Verlet["Verlet / Euler-Cromer Solver\n[eulerCromer.ts]\n(Energy-conserving symplectic integrator)\n[Status: Implemented]"]
        NodalSolver["Nodal Electrical Circuit Solver\n[ohmsLawSolver.ts]\n(Applies Kirchhoff's Laws & matrix nodal analysis)\n[Status: Designed for Build 1]"]
        ErrorModel["Instrument Uncertainty Engine\n[instrumentUncertainty.ts]\n(Simulates calibration error & digital quantization)\n[Status: Designed for Build 1]"]
    end

    subgraph ExperimentModels["Concrete Experiment Implementations"]
        PendulumModel["fa:fa-ring PendulumExperimentModel\n[PendulumExperiment.ts]\n(State: angle, angular velocity, tension, period T)\n[Status: Implemented]"]
        OhmsLawModel["fa:fa-bolt OhmsLawExperimentModel\n[OhmsLawExperiment.ts]\n(State: node potentials, branch currents, power)\n[Status: Designed for Build 1]"]
    end

    Clock --> Accumulator
    Accumulator -->|Fixed dt step [8.33ms / 1ms]| PendulumModel
    Accumulator -->|Fixed dt step [8.33ms]| OhmsLawModel
    Accumulator -->|Alpha [0..1] temporal remainder| Interpolator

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
        Canvas3D["LabViewportCanvas\n[Three.js WebGLRenderer]\n(Owns shadows, tone-mapping, antialiasing)\n[Status: Implemented]"]
        Rig["CameraRigController\n(Constrained orbit, pan, zoom, & guided focus presets)\n[Status: Implemented]"]
        Lighting["EnvironmentLighting\n(Workbench shadows, HDRI ambient lighting, spotlight)\n[Status: Implemented]"]
    end

    subgraph SceneAssembler["Scene Composition"]
        Bench["WorkbenchEnvironment\n(Lab table, grid snap planes, measurement markers)\n[Status: Implemented]"]
        ActiveScene["LabSceneComposer\n(Dynamically mounts GuidedLabScene or OpenLabScene)\n[Status: Implemented]"]
    end

    subgraph ApparatusMeshes["Interactive Apparatus & 3D Instruments"]
        PendulumStand["PendulumStandMesh\n(Base, rod, suspension clamp, bob, photogate sensor)\n[Status: Implemented]"]
        CircuitBoard["CircuitBreadboardMesh\n(DC source, knife switch, resistor mount, terminals)\n[Status: Designed for Build 1]"]
        Instruments["VirtualInstruments3D\n(Digital chronometer, multimeter LCD, analog scale ruler)\n[Status: Implemented]"]
        Wires["PortWireConnector\n(Bézier curve dynamic wiring, terminal snapping, color coding)\n[Status: Designed for Build 1]"]
    end

    subgraph InteractionAffordances["Gesture & Interaction Adapters"]
        DragAdapter["DragManipulator\n(Raycasting, plane projection, parameter mapping)\n[Status: Implemented]"]
        SnapDetector["TerminalSnapDetector\n(Snaps wire plugs to valid electrical ports)\n[Status: Designed for Build 1]"]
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

    DragAdapter -->|Emit proposed command| CommandBus["fa:fa-bullhorn Command Dispatcher\n(Dispatches to validation pipeline)\n[Status: Implemented]"]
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
        UIRequest["User submits question in AI Drawer\n(e.g., 'Why does period change when length increases?')\n[Status: Designed for Build 1]"]
        ContextBuilder["ContextPayloadBuilder\n(Attaches: Experiment ID, Step Index, Verified State Summary)\n[Status: Designed for Build 1]"]
    end

    subgraph ServerlessProxy["Server-Side AI Proxy (Node.js Edge Function)"]
        AuthGuard["RateLimiter & OriginGuard\n(Checks CORS origin, enforces token bucket rate limit)\n[Status: Designed for Build 1]"]
        PIIScrubber["PII & Prompt Sanitizer\n(Removes personal names, student identifiers, email patterns)\n[Status: Designed for Build 1]"]
        TemplateEngine["CurriculumPromptTemplateEngine\n(Injects textbook rules, GDPT 2018 learning goals, safety guardrails)\n[Status: Designed for Build 1]"]
        ProviderClient["LLMProviderClient\n(Dispatches prompt with private server API secret key)\n[Status: Designed for Build 1]"]
        ResponseSanitizer["ResponseParser & ActionExtractor\n(Extracts explanation text and structured SuggestionAction)\n[Status: Designed for Build 1]"]
    end

    subgraph CloudAI["External Cloud AI Provider"]
        GeminiAPI["Google Gemini 1.5 Flash / OpenAI API\n(Processes formatted prompt and generates response)\n[Status: External Cloud Service]"]
    end

    subgraph ClientExecution["Client-Side Action Execution (Human Confirmation Guard)"]
        ConfirmationModal["Confirmation Dialog\n('Assistant suggests setting length to 0.8m. Apply?')\n[Status: Designed for Build 1]"]
        CommandPipeline["Standard Command Validation Pipeline\n(Executes change ONLY after student confirmation)\n[Status: Implemented]"]
    end

    UIRequest --> ContextBuilder
    ContextBuilder -->|HTTPS POST /api/ai/chat [TLS 1.3]| AuthGuard
    AuthGuard --> PIIScrubber
    PIIScrubber --> TemplateEngine
    TemplateEngine --> ProviderClient
    ProviderClient -->|HTTPS POST /v1beta/models/... [TLS 1.3]| GeminiAPI
    GeminiAPI -->|JSON completion response| ProviderClient
    ProviderClient --> ResponseSanitizer
    ResponseSanitizer -->|HTTPS 200 OK Response [JSON]| ConfirmationModal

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
| `SetParameter` | `parameterKey`<br>`value`<br>`unit`<br>`source` | `string`<br>`number`<br>`string`<br>`'UI' \| 'AI'` | SI unit (`m`, `kg`, `rad`, `V`, `ohm`) | Changes a physical parameter before running.<br>Example: `{ parameterKey: 'lengthM', value: 0.80, unit: 'm', source: 'UI' }`. Allowed keys: `'lengthM'`, `'massKg'`, `'initialAngleDeg'`, `'sourceVoltageV'`, `'resistanceOhms'`. | `[Implemented]` |
| `Run` / `ReleaseBob` | `timestamp`<br>`initialAngleRad` | `number`<br>`number` | `s`<br>`rad` | Transitions simulation status from `'armed'` to `'swinging'`. Releases bob from displaced angle $\theta_0$. | `[Implemented]` |
| `StartTimer` | `timestamp` | `number` | `s` | Starts the virtual stopwatch chronometer at student's chosen cycle crossing. | `[Implemented]` |
| `StopTimer` | `timestamp` | `number` | `s` | Stops the virtual chronometer when student clicks "Dừng đo" after 10 cycles; captures elapsed duration $t_{10}$. | `[Implemented]` |
| `Pause` | `timestamp` | `number` | `s` | Temporarily halts fixed-timestep stepping; apparatus retains current position and velocity vectors. | `[Implemented]` |
| `RecordTrial` | `trialNumber`<br>`studentNotes` | `number`<br>`string` | N/A | Takes an immutable snapshot of current validated parameters and measurements, appending a row to `WorksheetStore.recordedTrials`. | `[Implemented]` |
| `ResetCurrentTrial`| `preserveParameters` | `boolean` | N/A | Restores the simulation clock to $t=0$, resets apparatus pose to initial conditions, clears unrecorded readings, and strictly preserves all previously recorded trials. | `[Implemented]` |
| `RestartExperiment`| `confirmWipe` | `boolean` | N/A | Requests user confirmation; upon confirmation, clears all recorded trials and resets to Step 1. | `[Implemented]` |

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
   - **Responsible Component:** `GuidedStepStateMachine` (`[Implemented]`).
   - **Validation Rules:** Ensures the user performs actions in pedagogical order:
     - In Step 1 (*Set String Length*), modifying `lengthM` is accepted; attempting to release the bob triggers an out-of-order guidance alert.
     - In Step 2 (*Displace Bob*), dragging the bob to angle $\theta_0$ is enabled.
     - In Step 3 (*Release and Time*), releasing is allowed; modifying `lengthM` while the bob is actively swinging is rejected with a `WRONG_STATUS` error code.

##### 4.3.5.3 Error Recovery & Diagnostic Feedback Format

When a parameter or action fails validation, the system **never throws unhandled exceptions, never corrupts simulation state, and never crashes the 3D scene**. Instead, it returns a structured `ValidationResult` object:

```typescript
export interface ValidationIssue {
    readonly key: string;                     // e.g., 'lengthM'
    readonly code: 'NOT_A_NUMBER' | 'BELOW_MIN' | 'ABOVE_MAX' | 'WRONG_STATUS' | 'CYCLE_COUNT_MISMATCH';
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
3. The command is dropped. The domain model retains the **last valid accepted value** (e.g., $0.80\text{ m}$), preventing corrupted values from propagating to numerical solvers.

##### 4.3.5.4 Solver Data Ingestion & State Vector Initialization

When `SetParameter` passes validation:
1. `CommandDispatcher` invokes `ExperimentDefinition.setParameters(params)`.
2. The experiment model converts display values to pure SI units:
   $$l = 0.80\text{ m},\quad m = 0.05\text{ kg},\quad \theta_0 = 5^\circ \times \frac{\pi}{180} \approx 0.087266\text{ rad}$$
3. The model constructs the canonical state vector $\mathbf{y}_0$ for numerical integration:
   $$\mathbf{y}_0 = \begin{bmatrix} \theta(0) \\ \omega(0) \end{bmatrix} = \begin{bmatrix} \theta_0 \\ 0 \end{bmatrix}$$
4. The solver precomputes physical constant ratios:
   $$\frac{g}{l} = \frac{9.80665\text{ m/s}^2}{0.80\text{ m}} = 12.2583\text{ s}^{-2}$$
5. The `FixedTimestepAccumulator` is reset ($t_{\text{accumulated}} = 0$). The simulation status is updated to `'armed'`, ready for release.

##### 4.3.5.5 End-to-End Pipeline: From Solver to 3D Scene, Digital Instruments, and Graphs

A frequent point of architectural failure in web labs is coupling physics stepping to the browser's render loop. PhysiX strictly isolates these frequencies through a three-stage pipeline:

```
[Browser RAF 60-144Hz] ──▶ [Accumulator consume()] ──▶ [Fixed Steps 120Hz (RK4)] ──▶ [State Interpolator α]
                                                               │                                 │
                                                               ▼ (Authoritative State)           ▼ (Visual Transform)
                                                   [Digital Instruments 3D]               [Three.js Meshes]
                                                   [DataTable & Graph Plotter]
```

1. **High-Frequency Physics Stepping ($120\text{ Hz}$ / $dt = 1/120\text{ s} \approx 8.333\text{ ms}$, or $1\text{ ms}$ for Pendulum):**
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
   - Virtual instruments (photogate chronometer, DC multimeter LCD) **never use interpolated values**. They read strictly from `MeasurementProjector.deriveReadings(currentState)`.
   - The photogate detects optical beam crossings when $\theta(t)$ crosses zero. In manual timing mode, the stopwatch displays live elapsed simulated time until the student clicks "Dừng đo".
4. **Data Tables & Graphs:**
   - Discrete recorded trials are appended as immutable `TrialSnapshot` objects to `WorksheetStore.recordedTrials`.
   - The $T^2$ vs $l$ line chart renders these confirmed data points alongside the theoretical curve ($T^2 = \frac{4\pi^2}{g}l$) using `uPlot`/`Recharts`.

##### 4.3.5.6 Reset Semantics & Data Preservation Invariant

To satisfy academic honesty and prevent accidental data loss, PhysiX enforces an explicit architectural boundary between resetting a trial run and restarting the entire lab:

| Operation | Trigger | Simulation Clock & Apparatus | Active Step | Confirmed Trial Snapshots (`recordedTrials`) | Confirmation Required? | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`Reset Current Trial`** | User clicks "Làm lại lượt đo" | $t_{\text{sim}} \leftarrow 0$; bob returns to initial release angle $\theta_0$; timer resets to $0.00\text{ s}$. | Preserved at current step | **STRICTLY PRESERVED** (all previously recorded rows 1, 2, 3 remain intact in table & graph). | No (instant, non-destructive). | `[Implemented]` |
| **`Next Trial`** | User records data and advances | Returns apparatus to setup state; unlocks parameter sliders for next trial configuration. | Advances or repeats parameter setup | **STRICTLY PRESERVED** | No | `[Implemented]` |
| **`Restart Experiment`** | User clicks "Bắt đầu lại từ đầu" | All apparatus, wires, meters reset to original factory defaults. | Resets to Step 1 | **PERMANENTLY CLEARED** (`recordedTrials = []`). | **YES** (blocking modal: *"Toàn bộ dữ liệu đo đạc sẽ bị xóa. Bạn có chắc chắn?"*). | `[Implemented]` |

---

##### 4.3.5.7 Guided Lab Lifecycle State Machine Diagram {#4357-guided-lab-lifecycle-state-machine-diagram}

In accordance with UML state machine modeling standards (LN07 slide 11) and Team Handbook Section 5, the execution lifecycle of a guided experiment trial is formally modeled below:

```mermaid
stateDiagram-v2
    [*] --> PREPARED : Initialize Experiment Session

    state PREPARED {
        description: Apparatus at rest on lab bench. Sliders unlocked.
    }

    PREPARED --> PREPARED : SetParameter(key, val) [Valid Bounds] / updateState()
    PREPARED --> ARMED : DisplaceBob(initialAngle) [1 deg <= theta0 <= 10 deg]

    state ARMED {
        description: Bob held at displaced angle theta0. Ready for release.
    }

    ARMED --> ARMED : AdjustAngle(theta0) [Valid Angle]
    ARMED --> PREPARED : ResetPosition() / returnToRest()
    ARMED --> RELEASED : ReleaseBob() / startRK4Integration()

    state RELEASED {
        description: Bob swinging under RK4 ODE solver. Chronometer ready at 00:00.00.
    }

    RELEASED --> TIMING : StartTimer() [Student initiates cycle timing]
    RELEASED --> PREPARED : ResetCurrentTrial() [Abort trial before timing]

    state TIMING {
        description: Chronometer counting elapsed simulated time. Student counts 10 oscillations.
    }

    TIMING --> PROVISIONAL : StopTimer() [Student clicks Stop after 10 cycles]

    state PROVISIONAL {
        description: Timer frozen at t10. System evaluates T_meas = t10 / 10 vs T_theo.
    }

    PROVISIONAL --> CONFIRMED : ValidateReading() [Error <= 5%] / Display 'Ghi nhận lượt đo'
    PROVISIONAL --> ERROR : ValidateReading() [Error > 5%] / Display diagnostic advice

    state ERROR {
        description: Timing discrepancy >5% (likely counted wrong cycle count).
    }

    ERROR --> PREPARED : ResetCurrentTrial() [Preserves recordedTrials, resets apparatus]

    state CONFIRMED {
        description: Valid scientific trial confirmed by student.
    }

    CONFIRMED --> PREPARED : RecordTrial() / appendToWorksheetStore(), preserveTrials()
    CONFIRMED --> PREPARED : ResetCurrentTrial() [Discards unrecorded run, preserves recordedTrials]

    PREPARED --> [*] : Exit / RestartExperiment(confirm=true)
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

    Note over User,TableGraph: Manual Timing: Student timed 10 cycles; clicks "Dừng đo" (t10 = 17.95 s)
    User->>UI: Clicks "Ghi nhận lượt đo" (Record Trial)
    UI->>Dispatcher: dispatch(RecordTrial: { trialNumber: 1 })
    Dispatcher->>Model: getConfirmedSnapshot()
    Model-->>Dispatcher: Snapshot: { lengthM: 0.80, massKg: 0.05, periodT: 1.795, error: 0.08% }
    Dispatcher->>Worksheet: recordSnapshot(Snapshot)
    Worksheet->>Worksheet: Append immutable row to recordedTrials[]
    Worksheet-->>TableGraph: Reactive store update
    TableGraph-->>User: Display Row 1 in Table & Plot point (l, T^2) on Graph

    Note over User,TableGraph: Student wants to repeat setup (Reset Current Trial)
    User->>UI: Clicks "Làm lại lượt đo" (Reset Current Trial)
    UI->>Dispatcher: dispatch(ResetCurrentTrial)
    Dispatcher->>Model: resetTrial()
    Model->>Model: Reset clock to 0, bob to initial angle, stopwatch to 00:00.00
    Model-->>Dispatcher: State reset to 'setup'
    Dispatcher-->>UI: Update active workbench controls
    Note over Worksheet,TableGraph: DATA PRESERVATION: recordedTrials[] remains 100% UNTOUCHED
    TableGraph-->>User: Apparatus reset to rest; Row 1 remains intact in Table & Graph!
```

---

### 4.4 C4 Level 4: Code & Detailed Class Diagrams (8-Question Compliance) {#44-c4-level-4-code--detailed-class-diagrams}

This section provides the concrete object-oriented design and detailed structural specifications for all core components in PhysiX. Each subsystem includes a comprehensive Mermaid Class Diagram followed by an in-depth breakdown of key classes, attributes, methods, types, and behavioral patterns.

#### 4.4.1 Component: Authoritative Simulation Core & Solvers {#441-component-authoritative-simulation-core--solvers}

##### Architectural Role & Responsibilities
The **Simulation Core** (`src/simulation-core/`) is a pure TypeScript domain library. It has zero dependencies on React, Three.js, DOM APIs, or external network adapters. It provides the mathematical foundation of PhysiX: numerical integration of non-linear differential equations, nodal electrical network analysis, parameter bounds enforcement, and decoupled fixed-frequency execution.

###### 8-Question Architectural Alignment Summary (Handbook Section 5)

| # | Architectural Question | Authoritative Design Answer in PhysiX Simulation Core |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Deterministic numerical solution of physical laws and boundary condition enforcement in pure TypeScript without UI coupling. |
| **Q2** | **Input Payloads & Types** | Strongly typed parameter maps in SI units: `lengthM: number` ($[0.2, 1.5]\text{ m}$), `massKg: number` ($[0.05, 0.2]\text{ kg}$), `initialAngleDeg: number` ($[1^\circ, 10^\circ]$), `dt: number` ($0.001\text{ s}$). |
| **Q3** | **Validation Rules & Gating** | Closed intervals with floating-point tolerance $\epsilon = 10^{-9}$; Kirchhoff loop closure checks; small-angle regime checks. |
| **Q4** | **Error Handling & Feedback** | Returns structured `ValidationResult` with `ValidationIssue[]`; non-destructive rejection preserving last valid state. |
| **Q5** | **Computation Pipeline** | Classical 4th-order Runge-Kutta ODE integration for pendulum; Gaussian nodal conductance matrix solver for DC circuits. |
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
    IExperimentDefinition <|.. OhmsLawExperimentModel : realizes [Designed for Build 1]
    FixedTimestepRunner "1" o-- "1" IExperimentDefinition : drives [Implemented]
    FixedTimestepRunner ..> StepResult : produces
    StateInterpolator ..> StepResult : consumes
    PendulumExperimentModel "1" o-- "1" ISolver : delegates [Implemented]
    ISolver <|.. RungeKutta4Solver : realizes [Implemented]
    OhmsLawExperimentModel "1" o-- "1" NodalCircuitSolver : delegates [Designed for Build 1]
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
- **Design Role:** Numerical clock decoupler. Ensures simulation determinism across variable hardware refresh rates ($60\text{ Hz} - 240\text{ Hz}$).
- **Attributes:**
  - `stepS: number` (SI: `s`): Fixed timestep duration ($0.001\text{ s}$ for pendulum, $0.00833\text{ s}$ for circuits).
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
  - `gravityG: number` (SI: `m/s²`, default: $9.80665$): Local gravitational acceleration.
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
- **Design Role:** Pure linear circuit analysis solver. Formulates conductance matrix $[G]$ and solves node voltage vector $\mathbf{v}$ via Gaussian elimination: $[G]\mathbf{v} = \mathbf{i}$.
- **Methods:**
  - `solveVoltages(nodes: List<CircuitNode>, branches: List<CircuitBranch>): Map<string, number>`: Computes electrical potentials at all circuit junctions.
  - `calculateCurrents(nodeVoltages: Map<string, number>): Map<string, number>`: Derives branch currents $I_{ij} = (V_i - V_j) / R_{ij}$. Handles short-circuit detection ($R \approx 0 \implies I \to \infty$) by safely tripping a virtual circuit breaker.

---

#### 4.4.2 Component: Experiment Coordination & State Engine {#442-component-experiment-coordination--state-engine}

##### Architectural Role & Responsibilities
The **Experiment Coordination** subsystem (`src/store/`, `src/features/`) manages the application runtime: it coordinates active lab modes, evaluates guided step conditions, processes user commands, and accumulates immutable trial snapshots without data loss.

###### 8-Question Architectural Alignment Summary (Handbook Section 5)

| # | Architectural Question | Authoritative Design Answer in PhysiX Experiment Coordination |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Application session lifecycle, command dispatching, guided step state machine gating, and immutable trial snapshot persistence. |
| **Q2** | **Input Payloads & Types** | Typed command objects (`SetParameterCommand`, `RunCommand`, `RecordTrialCommand`, `ResetCurrentTrialCommand`). |
| **Q3** | **Validation Rules & Gating** | Precondition verification: step ordering prerequisites (`canAdvance`), status guards (cannot alter length during active swing). |
| **Q4** | **Error Handling & Feedback** | Returns `CommandResult { accepted: false, reason: string }`; triggers instructional popups without modifying state. |
| **Q5** | **Computation Pipeline** | Finite State Machine transitions; trial error calculations $\text{Error} = |T_{\text{meas}} - T_{\text{theo}}| / T_{\text{theo}} \times 100\%$. |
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
        +deleteTrial(String trialId) void
        +clearAllTrials() void
        +exportToJson() String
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

    ExperimentSessionStore "1" o-- "1" LabMode : configures [Implemented]
    ExperimentSessionStore "1" o-- "1" SimulationLifecycleState : maintains [Implemented]
    ExperimentSessionStore "1" --> "1" CommandDispatcher : delegates [Implemented]
    CommandDispatcher ..> IExperimentCommand : processes
    CommandDispatcher ..> CommandResult : returns
    ExperimentSessionStore "1" --> "1" GuidedStepStateMachine : synchronizes [Implemented]
    GuidedStepStateMachine "1" *-- "1..*" GuidedStepDefinition : sequences [Implemented]
    ExperimentSessionStore "1" --> "1" WorksheetStore : notifies [Implemented]
    WorksheetStore "1" *-- "0..*" TrialSnapshot : preserves [Implemented]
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
  - `deleteTrial(trialId: string): void`: Removes a specific outlier trial if desired by the student.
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
  - `relativeErrorPercent: number`: Discrepancy percentage $\frac{|T_{\text{meas}} - T_{\text{theo}}|}{T_{\text{theo}}} \times 100\%$.
  - `studentNotes: string`: Optional observations recorded by the student.

---

#### 4.4.3 Component: 3D Presentation & Visual Interaction {#443-component-3d-presentation--visual-interaction}

##### Architectural Role & Responsibilities
The **3D Presentation** subsystem (`src/rendering/`) renders the interactive laboratory bench in WebGL using React Three Fiber, Drei, and Three.js. It converts user pointer gestures into typed simulation commands and renders interpolated simulation states at native display refresh rates.

###### 8-Question Architectural Alignment Summary (Handbook Section 5)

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
        -Mesh photogateMesh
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

    LabViewportCanvas "1" *-- "1" CameraRigController : manages [Implemented]
    LabViewportCanvas "1" *-- "1..*" AbstractApparatusMesh : renders [Implemented]
    AbstractApparatusMesh <|-- PendulumStandMesh : realizes [Implemented]
    AbstractApparatusMesh <|-- CircuitBreadboardMesh : realizes [Designed for Build 1]
    CircuitBreadboardMesh "1" o-- "0..*" PortWireConnector : mounts [Designed for Build 1]
    AbstractApparatusMesh <|-- DigitalInstrument3D : realizes [Implemented]
    AbstractApparatusMesh ..> DragManipulator : interacts via [Implemented]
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
- **Design Role:** 3D digital readout instrument (e.g., photogate chronometer, digital multimeter).
- **Attributes:**
  - `instrumentType: string`: Identifies instrument mode (`'CHRONOMETER'` | `'VOLTMETER'` | `'AMMETER'`).
  - `displayTexture: CanvasTexture`: Off-screen 2D dynamic canvas rendering segmented LCD numerical text onto the 3D instrument faceplate.
- **Methods:**
  - `updateReading(value: number, unit: string): void`: Formats SI numerical values into educational display notation (e.g. `17.95 s` or `0.24 A`) and flags texture refresh.

---

#### 4.4.4 Component: Curriculum Content & Catalog Engine {#444-component-curriculum-content--catalog-engine}

##### Architectural Role & Responsibilities
The **Curriculum Content Engine** (`src/content/`) provides validated, read-only pedagogical datasets conforming to the Vietnamese GDPT 2018 curriculum.

###### 8-Question Architectural Alignment Summary (Handbook Section 5)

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

    CatalogEngine "1" *-- "1..*" TopicCatalogGroup : organizes [Implemented]
    TopicCatalogGroup "1" *-- "1..*" ExperimentCatalogItem : groups [Implemented]
    CatalogEngine "1" *-- "1..*" ExperimentContentDoc : caches [Implemented]
    CatalogEngine "1" *-- "1..*" ApparatusCatalogEntry : registers [Implemented]
    CatalogEngine ..> SchemaValidator : validates via [Implemented]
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

###### 8-Question Architectural Alignment Summary (Handbook Section 5)

| # | Architectural Question | Authoritative Design Answer in PhysiX Contextual AI Adapter |
| :---: | :--- | :--- |
| **Q1** | **Single Responsibility** | Contextual pedagogical guidance, prompt sanitization, serverless API proxying, and human confirmation gating. |
| **Q2** | **Input Payloads & Types** | `AIExperimentContext { experimentId, stepIndex, stateSummary }`, user question string. |
| **Q3** | **Validation Rules & Gating** | Origin validation (CORS); rate limiting (20 req/min/IP); PII detection filter; mandatory user confirmation. |
| **Q4** | **Error Handling & Feedback** | 5-second server timeout; graceful fallback to static textbook hint cards; non-blocking error toasts. |
| **Q5** | **Computation Pipeline** | Prompt template assembly $\to$ Google Gemini 1.5 Flash query $\to$ JSON response parsing $\to$ action extraction. |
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

---

### 4.5 Data Architecture & Database Design (File System & JSON Persistence) {#45-data-architecture--database-design-file-system--json-persistence}

#### 4.5.1 Storage Rationale: Why a Lightweight File/JSON Architecture?

A fundamental architectural requirement from the instructor is to explicitly describe the data that the software must persist and articulate why **PhysiX does not require a traditional Database Management System (RDBMS like PostgreSQL or MySQL)**.

The persistence layer for PhysiX is deliberately designed as a **Client-Side File System and Structured JSON Document Architecture** based on four rigorous engineering justifications:
1. **Application Scale and Data Volume:** A student conducting a standard physics lab records between 3 and 10 trials per session. A complete set of 10 trial snapshots with full high-frequency telemetry aggregates to approximately **$15\text{ KB} - 50\text{ KB}$ of structured JSON data**. Running an enterprise cloud database instance (RDBMS) to persist kilobyte-scale session records represents massive architectural over-engineering and unnecessary cost.
2. **Student Privacy & Regulatory Compliance:** Under Vietnamese law (Decree 13/2023/ND-CP on Personal Data Protection) and international educational standards, collecting, storing, and managing school student accounts, names, and emails in an external cloud database requires stringent data auditing, parental consent mechanisms, and cryptographic infrastructure. By retaining trial records entirely in the client's local browser file system / Web Storage, PhysiX collects **zero student PII**, achieving privacy-by-design.
3. **Infrastructure Resilience for Secondary Schools:** Secondary school computer laboratories in Vietnam frequently suffer from intermittent or low-bandwidth internet connectivity (as low as 10-20 Mbps shared across 40 workstations). A cloud database dependency would cause lab sessions to stall or fail during network drops. A local file-system model guarantees **100% offline survivability**: once the web application bundle is loaded, students can conduct experiments, record trials, analyze graphs, and export reports with zero network connection.
4. **Pedagogical Workflow and Portability:** In secondary education, students submit lab reports either as exported digital worksheet files (`.physix` JSON or `.pdf` documents) to their school learning platform (Google Classroom, MS Teams, Zalo) or by handing a printed sheet to the teacher. Local file generation and export directly aligns with actual classroom teaching practice.

#### 4.5.2 Data Categories and File-System Hierarchy

The application partitions data into three distinct tiers:

```
physix-platform/
├── src/content/                               <-- Tier 1: Static Read-Only Curriculum Data (File System)
│   ├── catalog/
│   │   ├── topics-index.json                  <-- Curriculum hierarchy (Grades, Chapters, Lessons)
│   │   └── apparatus-registry.json            <-- 3D apparatus hardware specs & anchor points
│   ├── schemas/
│   │   ├── experiment-curriculum.schema.json  <-- JSON Schema for curriculum validation
│   │   ├── apparatus-catalog.schema.json      <-- JSON Schema for apparatus definitions
│   │   └── worksheet-template.schema.json     <-- JSON Schema for student lab worksheets
│   └── experiments-json/
│       ├── grade11-oscillations-pendulum.json <-- Guided steps, bounds, formulas for Pendulum
│       └── grade11-electricity-ohmslaw.json   <-- Guided steps, bounds, formulas for Ohm's Law
│
├── Client Web Storage / IndexedDB             <-- Tier 2: Active Session & Trial Data (Client Browser)
│   ├── "physix_active_session"                <-- Active experiment ID, mode, current step
│   ├── "physix_trials_{experimentId}"         <-- Array of confirmed trial snapshot JSON records
│   └── "physix_user_preferences"              <-- UI theme, sound FX toggle, camera sensitivity
│
└── User Local File System                     <-- Tier 3: Portable Export Files (Student Disk)
    ├── "PhysiX_Pendulum_Report_20261112.pdf"  <-- Printable lab report with tables & graphs
    └── "PhysiX_Pendulum_Run.physix"           <-- Raw portable JSON archive of all trial data
```

#### 4.5.3 Entity-Relationship & Data Object Diagram

The logical structure of the persistent data entities is modeled below:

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
        string studentDisplayName
        string startedAt
        string completedAt
        string labMode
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
```

##### Data Entity Dictionary and Relationship Specification

To satisfy requirement **d** of PA3 (*"design ER models for the database of the application. The model should include entities, attributes, and relationships among the entities"*), each entity and association in the ER diagram is formally detailed below:

| Entity Name | Primary Key | Foreign Keys | Key Attributes & Types | Relationship & Multiplicity | Storage Tier & Physical Representation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`CURRICULUM_TOPIC`** | `topicId` (string) | None | • `title`: string<br>• `gradeLevel`: int (11)<br>• `chapterNumber`: int | 1 topic contains $0..*$ experiment definitions (`1 : N`) | **Tier 1:** Static JSON catalog (`topics-index.json`). |
| **`EXPERIMENT_DEFINITION`** | `experimentId` (string) | `topicId` $\to$ `CURRICULUM_TOPIC` | • `title`: string<br>• `lessonReference`: string<br>• `theoreticalFormula`: string<br>• `independentVariable`: string<br>• `dependentVariable`: string | Master entity for physics experiments. Has $1..*$ parameter bounds, $1..*$ guided steps, and instantiates $0..*$ worksheet sessions (`1 : N`). | **Tier 1:** Static JSON files (`grade11-oscillations-pendulum.json`). |
| **`PARAMETER_BOUND`** | `boundId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `parameterKey`: string<br>• `minValue`: float<br>• `maxValue`: float<br>• `stepValue`: float<br>• `unitSI`: string | Owned by an experiment definition via composition (`N : 1`). | **Tier 1:** Embedded array inside experiment JSON. |
| **`GUIDED_STEP`** | `stepId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `stepNumber`: int<br>• `title`: string<br>• `instructionText`: string<br>• `requiredActionType`: string<br>• `verificationRule`: string | Defines the pedagogical sequence for guided lab trials (`N : 1`). | **Tier 1:** Embedded array inside experiment JSON. |
| **`APPARATUS_REGISTRY`** | `apparatusId` (string) | None | • `modelName`: string<br>• `meshFileUri`: string<br>• `category`: string | Satisfies apparatus requirements for multiple experiments (`1 : N`). | **Tier 1:** Static catalog (`apparatus-registry.json`). |
| **`APPARATUS_REQUIREMENT`**| `requirementId` (string) | • `experimentId` $\to$ `EXPERIMENT_DEFINITION`<br>• `apparatusId` $\to$ `APPARATUS_REGISTRY` | • `quantity`: int | Junction association specifying apparatus needed per lab setup (`N : 1` to both parents). | **Tier 1:** Embedded inside experiment JSON. |
| **`WORKSHEET_SESSION`** | `sessionId` (string) | `experimentId` $\to$ `EXPERIMENT_DEFINITION` | • `studentDisplayName`: string<br>• `startedAt`: ISO 8601 string<br>• `completedAt`: ISO 8601 string<br>• `labMode`: string | Represents an active or saved student lab session. Contains $0..*$ trial records (`1 : N`). | **Tier 2:** Client browser `localStorage` (`physix_active_session`). |
| **`TRIAL_RECORD`** | `trialId` (string) | `sessionId` $\to$ `WORKSHEET_SESSION` | • `trialNumber`: int<br>• `recordedAt`: ISO 8601 string<br>• `theoreticalValue`: float<br>• `experimentalValue`: float<br>• `relativeErrorPercent`: float<br>• `studentNote`: string | Immutable record of one completed trial. Holds $1..*$ measurement samples (`1 : N`). | **Tier 2 & 3:** `localStorage` (`physix_trials_{id}`) & `.physix` JSON export. |
| **`MEASUREMENT_SAMPLE`** | `sampleId` (string) | `trialId` $\to$ `TRIAL_RECORD` | • `quantityKey`: string<br>• `numericValue`: float<br>• `unitSymbol`: string | Granular measurement point (e.g. $t_{10} = 17.95\text{ s}$, $I = 0.24\text{ A}$). Owned by a trial (`N : 1`). | **Tier 2 & 3:** Embedded in trial snapshot JSON. |

---

#### 4.5.4 Concrete JSON Schemas and Data Formats

##### 1. Curriculum Experiment Definition Schema (`grade11-oscillations-pendulum.json`)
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
    "gravityDefault": 9.80665,
    "smallAngleThresholdDeg": 10.0
  },
  "parameterBounds": [
    { "key": "lengthM", "min": 0.2, "max": 1.2, "step": 0.05, "unit": "m", "default": 0.8 },
    { "key": "massKg", "min": 0.05, "max": 0.5, "step": 0.05, "unit": "kg", "default": 0.1 },
    { "key": "initialAngleDeg", "min": 1.0, "max": 10.0, "step": 1.0, "unit": "deg", "default": 5.0 }
  ],
  "guidedSteps": [
    {
      "stepIndex": 1,
      "title": "Adjust String Length",
      "instruction": "Set the suspension string length to exactly 0.80 m using the length slider.",
      "requiredAction": "SET_PARAMETER",
      "targetKey": "lengthM",
      "targetValue": 0.8
    },
    {
      "stepIndex": 2,
      "title": "Displace Pendulum Bob",
      "instruction": "Drag the pendulum bob to an initial angle of 5 degrees.",
      "requiredAction": "SET_PARAMETER",
      "targetKey": "initialAngleDeg",
      "targetValue": 5.0
    },
    {
      "stepIndex": 3,
      "title": "Release and Measure Period",
      "instruction": "Click Release. Observe the photogate timer count 10 oscillations.",
      "requiredAction": "RUN_SIMULATION",
      "completionTrigger": "CYCLE_COUNT_REACHED"
    }
  ]
}
```

##### 2. Portable Trial Export File (`.physix` JSON Archive)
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

---

## 5. **Deployment View** {#deployment}

### 5.1 Physical and Cloud Topology

> [!NOTE]
> In accordance with the RUP Elaboration Phase guidelines and FIT CS300 coursework requirements, the Deployment View for PA3 defines the authoritative baseline client-side topology and stateless AI proxy boundary. Full automated container orchestrations and multi-region deployment automation are scheduled for expansion during PA4 (Construction Phase).

The PhysiX deployment architecture reflects its zero-installation, static-distribution model:

```mermaid
flowchart LR
    subgraph ClientNode["Client Device (School PC / Home Laptop)"]
        Browser["Modern Web Browser\n(Chrome / Firefox / Edge / Safari)\nRuns SPA bundle, WebGL 2.0 Renderer,\n& LocalStorage"]
    end

    subgraph StaticCDN["Edge Content Delivery Network (Vercel / Cloudflare)"]
        EdgeServer["Edge CDN Node\nServes index.html, JS/CSS chunks,\n3D GLTF models, & JSON catalogs"]
    end

    subgraph ServerlessAdapter["Serverless Edge Function (Vercel / AWS Lambda)"]
        NodeProxy["AI Proxy Adapter (Node.js)\nPerforms CORS validation, rate limiting,\nAPI key injection, & prompt routing"]
    end

    subgraph ExternalCloud["Cloud AI Platform"]
        LLMEngine["Google Cloud Vertex AI / OpenAI API\nReceives sanitized prompt payload"]
    end

    Browser -->|HTTPS GET static bundle\n[Port 443 / TLS 1.3]| EdgeServer
    Browser -->|HTTPS POST /api/ai/chat\n[Port 443 / TLS 1.3]| NodeProxy
    NodeProxy -->|HTTPS POST API request\n[Port 443 / TLS 1.3]| LLMEngine

    classDef client fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef edge fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef proxy fill:#e8f5e9,stroke:#388e3c,stroke-width:2px;
    classDef ai fill:#fff3e0,stroke:#e65100,stroke-width:2px;

    class Browser client;
    class EdgeServer edge;
    class NodeProxy proxy;
    class LLMEngine ai;
```

### 5.2 Runtime Infrastructure and Network Security

- **Static Distribution:** The frontend bundle is fully compiled by Vite into optimized static HTML, CSS, JavaScript chunks, and compressed 3D GLB/glTF mesh assets. It is hosted on edge CDN nodes providing global caching and sub-second load times.
- **HTTPS Enforcement:** All HTTP traffic is permanently redirected to HTTPS with TLS 1.3 encryption.
- **Content Security Policy (CSP):** The application serves strict CSP headers restricting script execution to origin domains and WebAssembly/WebGL contexts, preventing cross-site scripting (XSS).
- **Zero Ingress to School LAN:** PhysiX requires only outbound HTTPS (Port 443) connectivity from school workstations. No listening ports, firewall modifications, or inbound sockets are required on the school network.

---

## 6. **Implementation View** {#implementation-view}

### 6.1 Repository Package Structure

The repository source tree is organized into cohesive, single-responsibility modules residing in `physix-platform/src/`:

```
physix-platform/src/
├── app/                        <-- Application root, providers, and global routing
│   ├── providers/              <-- TelemetryProvider, LabStateProvider
│   └── router.tsx              <-- View switching between Library and Workspace
├── components/                 <-- Reusable UI component library
│   ├── common/                 <-- Buttons, Modals, Sliders, Dropdowns
│   └── math/                   <-- KaTeX formula formatting components
├── content/                    <-- Static curriculum definitions, schemas, and catalogs
│   ├── catalog/                <-- topics-index.json, apparatus-registry.json
│   ├── experiments-json/       <-- grade11-oscillations-pendulum.json, grade11-electricity-ohmslaw.json
│   └── schemas/                <-- JSON Schema validation definitions
├── experiments/                <-- Concrete experiment plugin implementations
│   ├── registry.ts             <-- Central experiment lookup and loader
│   ├── simple-pendulum/        <-- PendulumExperiment.ts, parameters, step rules
│   └── ohms-law/               <-- OhmsLawExperiment.ts, circuit schematics, step rules
├── features/                   <-- Feature-specific UI modules
│   ├── catalog-browser/        <-- Experiment cards, topic filters, search bar
│   ├── pendulum-workspace/     <-- Dedicated parameter controls & measurement view
│   ├── ohms-law-workspace/     <-- Dedicated circuit board controls & meter views
│   └── ai-drawer/              <-- Assistant chat panel, confirmation cards
├── rendering/                  <-- 3D graphics presentation (Three.js & R3F)
│   ├── canvas/                 <-- LabViewportCanvas.tsx, CameraRig.tsx, GuidedSpotlight.tsx
│   ├── controls/               <-- DragManipulator.tsx, PortWireConnector.tsx
│   ├── instruments/            <-- DigitalTimerMesh.tsx, MultimeterMesh.tsx, ScaleRulerMesh.tsx
│   └── scenes/                 <-- GuidedLabScene.tsx, OpenLabScene.tsx, WorkbenchEnvironment.tsx
├── services/                   <-- External adapter integration
│   ├── aiAssistantService.ts   <-- Communicates with server-side AI proxy
│   └── fileExportService.ts    <-- Generates .physix JSON and PDF worksheet downloads
├── simulation-core/            <-- Authoritative pure TypeScript physics engine
│   ├── contracts/              <-- Experiment.ts, Solver.ts, ApparatusGraph.ts
│   ├── loop/                   <-- FixedTimestepRunner.ts, StateInterpolator.ts
│   ├── solvers/                <-- rungeKutta4.ts, eulerCromer.ts, nodalAnalysis.ts
│   ├── validation/             <-- parameterBounds.ts, constraintChecker.ts
│   └── error-models/           <-- instrumentUncertainty.ts, digitalQuantization.ts
├── store/                      <-- State management (Zustand)
│   ├── useSimulationStore.ts   <-- Simulation runtime state & clock
│   ├── useLabModeStore.ts      <-- Active experiment, guided step state machine
│   ├── useWorksheetStore.ts    <-- Recorded trial snapshots and data table
│   └── useAiAssistantStore.ts  <-- AI messages, pending confirmation actions
└── utils/                      <-- Helper utilities
    ├── unitsFormatter.ts       <-- SI unit string formatting and rounding
    └── performanceLogger.ts    <-- FPS and timestep latency monitoring
```

### 6.2 Module Dependency and Architectural Boundaries

To preserve scientific determinism, strict architectural import boundaries are enforced:

```mermaid
flowchart TD
    subgraph UI_Rendering["UI & Rendering Layer"]
        Views["React Views & Features"]
        ThreeCanvas["Three.js / R3F Rendering"]
    end

    subgraph StateLayer["State Management"]
        ZustandStores["Zustand Coordination Stores"]
    end

    subgraph DomainLayer["Domain Layer (Contracts & Registry)"]
        ExpRegistry["Experiment Registry & Plugins"]
    end

    subgraph CoreLayer["Authoritative Simulation Core (Pure TS)"]
        Solvers["Numerical Solvers (RK4, Nodal)"]
        Loop["Fixed-Timestep Loop Runner"]
        Validators["Parameter & Constraint Validators"]
    end

    subgraph ContentLayer["Curriculum Content Layer"]
        JSONCatalogs["Static JSON Schemas & Catalogs"]
    end

    Views --> ZustandStores
    ThreeCanvas --> ZustandStores
    ZustandStores --> ExpRegistry
    ExpRegistry --> Solvers
    ExpRegistry --> Validators
    ZustandStores --> Loop
    Loop --> Solvers
    ExpRegistry --> JSONCatalogs

    Solvers -.->|FORBIDDEN IMPORT| Views
    Solvers -.->|FORBIDDEN IMPORT| ThreeCanvas
    Solvers -.->|FORBIDDEN IMPORT| ZustandStores

    classDef ui fill:#e1f5fe,stroke:#0288d1,stroke-width:1.5px;
    classDef store fill:#f3e5f5,stroke:#7b1fa2,stroke-width:1.5px;
    classDef domain fill:#e8f5e9,stroke:#388e3c,stroke-width:1.5px;
    classDef core fill:#fff3e0,stroke:#e65100,stroke-width:2px;
    classDef content fill:#efebe9,stroke:#4e342e,stroke-width:1.5px;

    class Views,ThreeCanvas ui;
    class ZustandStores store;
    class ExpRegistry domain;
    class Solvers,Loop,Validators core;
    class JSONCatalogs content;
```

**Key Architectural Rule:** As depicted above, `simulation-core/` is located at the lowest level of the dependency hierarchy. It is strictly forbidden for any file inside `simulation-core/` to import from `rendering/`, `features/`, `store/`, or React. The UI and 3D scenes depend on `simulation-core/`, never the inverse.

---
*End of Software Architecture Document — PhysiX Platform (Phy6 / Group 04)*
