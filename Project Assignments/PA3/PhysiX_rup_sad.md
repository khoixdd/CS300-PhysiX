# **PhysiX**

# **Software Architecture Document**

# **Version 1.0**

# **Revision History**

| Date | Version | Description | Author |
| ----- | ----- | ----- | ----- |
| 09/Nov/26 | 1.0 | Initial PA3 architecture document for the approved PhysiX demo scope. | Phy6 (Group 04) |

# **Table of Contents**

1. [Introduction](#introduction)
2. [Architectural Goals and Constraints](#architectural-goals-and-constraints)
3. [Use-Case Model](#use-case-model)
4. [Logical View](#logical-view)
   - [4.1 Logical components and communication](#logical-components-and-communication)
   - [4.2 Component: Client Application](#component-client-application)
   - [4.3 Component: Experiment Coordination](#component-experiment-coordination)
   - [4.4 Component: Simulation Core and Experiment Models](#component-simulation-core-and-experiment-models)
   - [4.5 Component: 3D Presentation](#component-3d-presentation)
   - [4.6 Component: Curriculum Content](#component-curriculum-content)
   - [4.7 Component: Contextual AI Adapter](#component-contextual-ai-adapter)
5. [Deployment](#deployment)
6. [Implementation View](#implementation-view)

# **Software Architecture Document**

## 1. **Introduction** {#introduction}

### Purpose

This document describes the proposed software structure for PhysiX and the responsibilities and interfaces of its principal components. It supports implementation and review of the PA3/Build 1 milestone and provides a baseline for the PA4 architecture update.

### Scope

PhysiX is a browser-based 3D physics laboratory for Grade 11 Physics (Kết nối tri thức với cuộc sống). The approved final runnable demonstrations are **Simple Pendulum** and **Ohm’s Law**. Guided Lab is the primary experience. A bounded Open Lab is secondary and is available after the Guided flow; it supports only the approved apparatus and behaviors. Each experiment provides authoritative simulation results to the 3D view, live measurements, labeled tables and graphs, and comparison of recorded trials. A Level 2 contextual AI assistant is required for the final demo. It receives the selected experiment and current Guided step, explains concepts and procedures, helps troubleshoot, and asks before applying a supported change. Deterministic experiment instructions and validation remain available if the AI provider is unavailable.

The architecture in this document covers the in-browser application, its experiment and simulation boundaries, and the planned server-side AI adapter. It does not make accounts, class management, grading, LMS integration, homework submission, CSV export, persistence, or arbitrary apparatus combinations part of the current core.

### Architecture status

The repository has a single Vite application package under `physix-platform/`. Its source tree now contains modules for experiment models, simulation contracts and solvers, rendering, features, stores, content, and service adapters. These files establish code boundaries but do not by themselves demonstrate an integrated lab. At the time of this document, `src/main.tsx` mounts `src/App.tsx`, and `App.tsx` renders an empty fragment. Treat component interactions and flows below as the architecture to implement/review, not proof that the end-to-end product is operational. The PA3 plan calls for the SAD’s Sections 1–4; deployment and implementation views are scheduled for PA4.

### Definitions and abbreviations

| Term | Meaning |
| --- | --- |
| Guided Lab | Prepared, experiment-specific workspace with instructions and validated steps. |
| Open Lab | Bounded workspace for supported apparatus, available after the Guided flow. |
| Simulation state | Authoritative domain state calculated by an experiment model or solver. |
| Trial snapshot | Immutable copy of confirmed measurements and settings for later comparison. |
| Level 2 contextual AI | AI assistance aware of the selected experiment and current Guided step; it cannot bypass deterministic validation and requires confirmation for supported changes. |
| R3F | React Three Fiber, the React renderer for Three.js. |
| SI | International System of Units. |
| [NEEDS-VERIFICATION] | A detail requiring confirmation against an approved specification, experiment procedure, or provider decision. |

### References

- [Contributor instructions and approved product direction](../../AGENTS.md)
- [Repository overview and setup audit](../../README.md) (audit snapshot dated 26 October 2026; re-check implementation claims against the current checkout)
- [PA2 Vision, version 2.1](../PA2/02_Vision/PhysiX_Vision.docx.md)
- [PA2 Use-Case Specification, version 2.3](../PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.docx.md)
- [PA2 Software Development Plan, version 2.0](../PA2/01_Project_Plan/PhysiX_Project_Plan.docx.md)
- [PA3 RUP SAD template](rup_sad.docx.md)
- `PHYSIX_PA2_SKILL.md` v1.1 (27 October 2026), Product Owner approved baseline; its canonical shared location has not been confirmed in this repository.

The contributor instructions state that the official PA2 brief and RUP templates govern submission requirements. They also identify conflicts in older PA2 drafts. Where a conflict exists, this document follows the newer approved contributor baseline and records unresolved details rather than treating the older draft as approval.

## 2. **Architectural Goals and Constraints** {#architectural-goals-and-constraints}

### Goals

- Keep scientific calculation deterministic, reproducible, expressed in SI units internally, and independent of React, Three.js, browser APIs, and external services.
- Maintain one authoritative experiment state. The renderer, instruments, measurements, graph, and trial snapshots consume that state; they must not implement parallel physics calculations.
- Keep each experiment’s model, validated parameters, supported actions, and Guided workflow in a testable experiment module.
- Translate pointer/keyboard input into validated commands. Reject invalid or out-of-order actions with recoverable feedback and preserve the last valid state.
- Keep presentation responsive without tying the numerical integration rate to React rendering. The proposed fixed timestep is `1/120 s`; it remains a target until implemented and verified. Bound catch-up work and interpolate presentation state.
- Preserve confirmed trial snapshots when resetting a current trial. Restart semantics and exact labels remain experiment-specific and must follow approved specifications.
- Make AI optional to runtime availability: provider failure must not prevent an experiment from running. AI suggestions are advisory; deterministic validation and user confirmation govern state changes.
- Keep browser-visible values public. Any AI provider key or future service credential must stay on the server side.
- Support the initial desktop/laptop browser target with hardware-accelerated WebGL 2.0. Mobile support is outside the current target.

### Constraints and decisions

- **Approved stack:** React and TypeScript; Three.js through React Three Fiber and Drei; experiment-specific pure TypeScript scientific models; Rapier only when collision or joint behavior warrants it. The two approved demo models do not depend on Rapier for scientific measurements.
- **Single package:** commands and application source belong to `physix-platform/`; this repository is not an npm workspace. The actual entry is `src/main.tsx` → `src/App.tsx`.
- **State coordination:** Zustand is present in the package and store modules exist. Its use as the coordinating state implementation is a technical direction in the PA2 plan, but module integration must be confirmed in code review. High-frequency numerical stepping must not rely on React render frequency.
- **Graphs:** Recharts and uPlot are both dependencies. The selected graph library is [NEEDS-VERIFICATION]; the domain contract should not depend on either rendering library.
- **AI provider/server:** a server-side adapter is required by the plan to protect provider credentials, but provider, model, hosting platform, request schema, retention policy, and final acceptance tests are [NEEDS-VERIFICATION]. Do not send personal data in experiment context. No browser-side provider secret.
- **Persistence and accounts:** excluded from the approved current core. Do not infer that the Supabase client dependency or history adapter makes authentication or cloud persistence an approved feature.
- **Experiment procedures:** exact Pendulum and Ohm’s Law step rules, supported ranges, invalid-action messages, and trial-reset labels must follow verified procedures and approved experiment-specific use cases. Do not derive restrictions from historical draft conflicts.
- **Numerical targets:** the proposed `<=1%` target is not a universal accuracy guarantee. Each solver needs a documented reference equation, assumptions, input domain, and suitable absolute/relative tolerances. Performance targets in PA2 Vision are acceptance targets, not measured results.
- **PA3 scope:** the plan names the Simple Pendulum Guided experiment and Experiment Library as Build 1. Ohm’s Law, integrated AI, and Open Lab integration are later build work. The architecture allows these modules without claiming they are complete in Build 1.

### Conflicts and verification notes

- The current approved direction limits the final demo to Simple Pendulum and Ohm’s Law, excludes account and export features from core, and bounds Open Lab. PA2 Vision 2.1 and Use-Case Specification 2.3 contain older account/history/export flows and broad Open Lab wording; these are not treated as current architectural requirements.
- PA2 Vision describes Grades 6–12 broadly, while the approved product direction targets Grade 11 Kết nối tri thức for PhysiX’s current product baseline. The catalog may represent future curriculum content, but additional interactive experiments are not final-demo commitments.
- The PA2 documents include detailed Simple Pendulum procedures and accuracy criteria. Those details must be reconciled with the approved experiment-specific specification before they are enforced by code. [NEEDS-VERIFICATION]

## 3. **Use-Case Model** {#use-case-model}

The actor model below uses **Student** as the primary actor and **Teacher** as a secondary actor using the same lab interface. PA2 UC identifiers are shown where they are useful for traceability, but IDs and flows must be reconciled with the approved current use-case registry before release. The older UC01/UC07/UC08 account, history, and export cases are outside this architecture’s current core.

```mermaid
flowchart LR
    Student([Student])
    Teacher([Teacher])
    AIProvider([External AI provider])
    UC02([Browse experiment library\nUC02, registry needs alignment])
    Intro([Review experiment introduction])
    Pendulum([Perform Guided Simple Pendulum\nUC03.1])
    Ohm([Perform Guided Ohm's Law\nUC03.2])
    Results([View live readings, record trials,\nview graph and compare trials\nUC04, registry needs alignment])
    Open([Explore bounded Open Lab\nUC06, registry needs alignment])
    AskAI([Ask contextual AI assistant\nUC05, registry needs alignment])
    Explain([Explain concept/procedure or\ntroubleshoot current step])
    Suggest([Suggest supported change\nand request user confirmation])
    Student --> UC02
    Teacher --> UC02
    UC02 --> Intro
    Intro --> Pendulum
    Intro --> Ohm
    Pendulum --> Results
    Ohm --> Results
    Results --> Open
    Pendulum --> AskAI
    Ohm --> AskAI
    Open --> AskAI
    AskAI --> Explain
    AskAI --> Suggest
    AskAI -. provider request .-> AIProvider
```

**PA3/Build 1 path:** Browse the available experiment entry, review the Simple Pendulum introduction, run its Guided flow, and inspect measurements/results. The final demonstration also includes Ohm’s Law. Both must provide live readings, labeled data tables and graphs, and multi-trial comparison. Open Lab is entered after the Guided flow and supports only an approved subset. Exact unlock and guest behavior is [NEEDS-VERIFICATION].

**AI boundary:** For the final demo, the assistant receives only the context needed to answer about the selected experiment and current Guided step. It may explain, troubleshoot, or propose a supported change. A proposed change is presented to the user; after confirmation it still goes through the same command validation as a manual action. It cannot calculate authoritative measurements, skip a Guided step, record a trial, or override a solver. If the service fails or times out, deterministic built-in instructions remain usable.

## 4. **Logical View** {#logical-view}

### 4.1 Logical components and communication {#logical-components-and-communication}

The core runs in one browser application. Components communicate through typed in-process TypeScript interfaces and application events. The browser uses HTTPS for any future server request. AI calls are routed through a server-side adapter; the specific hosting and transport details remain undecided. There is no approved database dependency in the current core.

```mermaid
flowchart TB
    User[Student or Teacher]
    subgraph Browser[PhysiX browser application]
      UI[Client Application\nReact screens and controls]
      Orchestrator[Experiment Coordination\nmode, step, command validation, trial lifecycle]
      Model[Experiment Modules + Simulation Core\nauthoritative state and measurements]
      Render[3D Presentation\nR3F scenes, apparatus, instruments]
      Content[Curriculum Content\nexperiment and apparatus definitions]
      Store[Application State\ncoordination and bounded telemetry]
      AIClient[AI Client Adapter\ncontext request and response handling]
      UI --> Orchestrator
      Orchestrator <--> Store
      Orchestrator --> Model
      Content --> Orchestrator
      Model --> Render
      Model --> UI
      Render --> Orchestrator
      Orchestrator --> AIClient
    end
    AIClient -->|HTTPS; provider and host TBD| Server[Server-side AI adapter]
    Server -->|provider API| Provider[AI provider]
    User --> UI
```

The arrows describe intended ownership and data flow, not a claim that the modules are all connected. `simulation-core` must not import UI, rendering, store, or service modules. Render and UI emit proposed user actions; experiment validation decides whether they can change domain state. Measurements, graphs, and trial snapshots derive from the accepted domain state.

### 4.2 Component: Client Application {#component-client-application}

**Responsibility:** Own the application entry, navigation/screen composition, accessibility and localization-ready user interface. It presents the Experiment Library, experiment introduction and lab workspace. It renders state and dispatches typed actions; it contains no experiment formula or authoritative physics calculation.

**Interface:** React components receive view state and callbacks from coordination. User actions are passed to the experiment coordinator. The actual `src/main.tsx` entry mounts `App.tsx`; the current `App.tsx` is empty, so the screens are planned, not integrated behavior.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class App {
      +renderApplication()
    }
    class ExperimentLibraryView {
      +selectExperiment(experimentId)
    }
    class ExperimentIntroductionView {
      +startGuided()
      +openLab()
    }
    class LabWorkspaceView {
      +dispatch(action)
      +renderMeasurements()
    }
    App --> ExperimentLibraryView
    App --> ExperimentIntroductionView
    App --> LabWorkspaceView
```

These are logical responsibilities, not a promise that classes with these names exist; the implementation may use React function components.

### 4.3 Component: Experiment Coordination {#component-experiment-coordination}

**Responsibility:** Coordinate selected experiment, lab mode, Guided step, validated user commands, simulation lifecycle, and confirmed trial snapshots. It routes accepted state to presentation and measurement consumers. It must preserve confirmed snapshots when the current trial is reset. Restart behavior that clears a run requires the agreed confirmation semantics.

**Interface:** Accepts commands such as `SetParameter`, `Run`, `Pause`, `ResetCurrentTrial`, `RecordTrial`, `AdvanceStep`, and `RequestAssistantHelp`. Commands are checked against the current mode and experiment-specific rules before being applied. Exact command names are illustrative and must follow the implementation contract.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class ExperimentSession {
      +experimentId
      +mode
      +guidedStep
      +dispatch(command)
    }
    class CommandValidator {
      +validate(command, state)
    }
    class TrialRecorder {
      +snapshot(state)
      +resetCurrentTrial()
    }
    class MeasurementProjector {
      +deriveReadings(state)
    }
    ExperimentSession --> CommandValidator
    ExperimentSession --> TrialRecorder
    ExperimentSession --> MeasurementProjector
```

### 4.4 Component: Simulation Core and Experiment Models {#component-simulation-core-and-experiment-models}

**Responsibility:** Define renderer-independent contracts, parameter validation, deterministic solvers, and fixed-step execution. The Simple Pendulum and Ohm’s Law modules own their model assumptions, ranges, units, supported actions, and derived quantities. The simulation core is the sole authority for values used by scene animation and displayed measurements.

**Interfaces and constraints:** TypeScript contracts describe experiment identity, inputs, state, actions and measurements. Solvers operate on SI values and finite validated inputs. UI display conversions and rounding occur at presentation boundaries only. Use a fixed simulation timestep independent of frame frequency; `1/120 s` is the current proposal. Rapier is an optional adapter for collision/joint presentation where needed and is not the measurement authority for these experiments.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class ExperimentDefinition {
      +id
      +validateParameters(input)
      +initialState(parameters)
      +step(state, dt)
      +measure(state)
    }
    class PendulumExperiment {
      +release(angle)
      +measurePeriod()
    }
    class OhmsLawExperiment {
      +setCircuit(parameters)
      +measureCurrent()
    }
    class FixedTimestepRunner {
      +advance(elapsed)
    }
    class MeasurementSet {
      +valuesSI
      +units
    }
    ExperimentDefinition <|.. PendulumExperiment
    ExperimentDefinition <|.. OhmsLawExperiment
    FixedTimestepRunner --> ExperimentDefinition
    ExperimentDefinition --> MeasurementSet
```

The diagram describes interfaces and responsibilities. Detailed physical equations, error models, reference tolerances, and verified parameter ranges belong in the experiment specification and scientific tests; they are not inferred from this overview.

### 4.5 Component: 3D Presentation {#component-3d-presentation}

**Responsibility:** Present the accepted simulation state as an interactive scene using Three.js/R3F and Drei. Render experiment apparatus, camera, meters and supported manipulation affordances. Convert pointer/keyboard input into typed requests to the coordinator. It may interpolate state for smooth display but must not advance a competing physics model or supply authoritative measurement values.

**Interfaces:** Consumes immutable render state and emits actions such as apparatus adjustment, wire connection, or pendulum release request. The coordinator validates each action and returns accepted state or recoverable feedback. Instrument visuals read formatted measurements from the authoritative measurement projection.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class LabScene {
      +render(renderState)
    }
    class ApparatusView {
      +render(apparatusState)
    }
    class InteractionAdapter {
      +toCommand(pointerEvent)
    }
    class InstrumentView {
      +render(reading, unit)
    }
    LabScene *-- ApparatusView
    LabScene *-- InstrumentView
    LabScene --> InteractionAdapter
    InteractionAdapter ..> ExperimentCoordinator : validated command request
```

### 4.6 Component: Curriculum Content {#component-curriculum-content}

**Responsibility:** Store versioned experiment metadata, lesson references, apparatus catalog entries, instructions, supported defaults and schema definitions. Content references must be validated; textbook coverage is recorded only after verification. The catalog can list future experiments as unavailable without implying they are implemented.

**Interface:** Provides validated definitions to the library and experiment coordinator. Content is data, not executable authority for solver formulas or validation logic. Experiment-specific code remains responsible for scientific behavior.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class ExperimentCatalog {
      +listAvailable()
      +get(experimentId)
    }
    class ExperimentContent {
      +id
      +title
      +lessonReference
      +guidedInstructions
    }
    class ApparatusCatalog {
      +get(apparatusId)
    }
    class ContentSchema {
      +validate(document)
    }
    ExperimentCatalog o-- ExperimentContent
    ExperimentCatalog --> ContentSchema
    ApparatusCatalog --> ContentSchema
```

### 4.7 Component: Contextual AI Adapter {#component-contextual-ai-adapter}

**Responsibility:** Provide Level 2 contextual help for the final demo while keeping provider credentials outside the browser. The browser-side client sends a minimized context containing experiment ID, current Guided step, relevant validated state summary and the user’s question. A server-side adapter validates and forwards the request to the selected provider, then returns a response for display. Provider/model/hosting details are [NEEDS-VERIFICATION].

**Trust boundary and behavior:** AI responses are untrusted suggestions. The adapter does not directly write simulation state. Any supported change must be shown to the user for confirmation and then submitted as a normal typed command for deterministic validation. It cannot authoritatively calculate scientific measurements, bypass workflow rules, or record/confirm a trial. Timeouts and provider errors produce a retry/fallback message; built-in experiment instructions remain available. Do not include personal data or secrets in the context.

**Conceptual class/component diagram:**

```mermaid
classDiagram
    class AssistantClient {
      +buildContext(experiment, step, stateSummary)
      +ask(question, context)
    }
    class AssistantServerAdapter {
      +validateRequest(request)
      +callProvider(request)
    }
    class AssistantResponse {
      +explanation
      +suggestedAction
      +requiresConfirmation
    }
    class ExperimentCoordinator {
      +dispatch(validatedCommand)
    }
    AssistantClient --> AssistantServerAdapter : HTTPS request
    AssistantServerAdapter --> AssistantResponse
    AssistantResponse ..> ExperimentCoordinator : confirmed suggestion re-enters validation
```

## 5. **Deployment** {#deployment}

PA3 deliverable boundary: the PA2 Software Development Plan schedules the SAD’s Sections 1–4 for PA3 and Sections 5–6 for PA4. Deployment mapping is therefore deferred to the PA4 revision. The intended product is a desktop/laptop browser application; the production host, serverless AI adapter host, domain, and deployment topology are [NEEDS-VERIFICATION].

## 6. **Implementation View** {#implementation-view}

PA3 deliverable boundary: implementation folder mapping is deferred to the PA4 SAD update per the project plan. The current repository is a single Vite package in `physix-platform/`; its evolving module boundaries are visible in the source tree. Do not interpret the directory names or placeholder adapters as evidence that all components described above are integrated or operational.
