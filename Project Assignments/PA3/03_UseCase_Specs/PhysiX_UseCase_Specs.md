# **PhysiX**

# **Use-Case Specification**

# **Version 2.5.1**

# **Revision History**

| Date | Version | Description | Author |
| ----- | ----- | ----- | ----- |
| 25/Oct/2026 | 1.0 | Added use-case model and UC1, UC3. | TTPhuc |
| 26/Oct/2026 | 1.1 | Added complete UC04 measurement, trial logging, graph comparison, reset and exception specification. | NVLBao |
| 26/Oct/2026 | 1.2 | Added complete specifications for UC05 (Request Contextual AI Guidance) and UC06 (Export or Submit Experiment Results) to align with PA2 requirements.  | VQLinh |
| 30/Oct/2026 |  1.3 | Review draft: scope, provisional registry, use-case model, distinct experiment flows, and pending approvals. | TTPhuc |
| 31/Oct/2026 | 1.4 | Refined UC-E01 (Pendulum), reviewed UC-E02 (Ohm’s Law), and updated UC-S04 (Open Lab), including basic flows, step gating, and exception handling. | TĐLHuy |
| 01/Nov/2026 | 2.0 | Rebuilt the document on the course template from the customer’s perspective. Section 1: new use-case diagram with actors User, Student, Physics Teacher and AI Service, and use cases UC01-UC09 mapped one-to-one to the nine features in the Vision document; added descriptions of actors and relationships. Section 2: removed the draft sections “Scope and Status”, “Provisional Use-Case Registry” and “Pending Inventory and Approval Decisions”; rewrote every specification in the template table (name, brief description, actors, basic flow, alternative flows, pre-conditions, post-conditions); added UC01 Sign up and sign in, UC07 View experiment history, UC08 Export experiment results and UC09 Report a content error; replaced the bounded Open Lab with UC06 Experiment freely in Open Lab; removed the class-code submission use case. | VQLinh, DTTKhoi  |
| 02/Nov/2026  | 2.1 | Reorganized the catalogue into 17 experiment groups with separate Introduction, Guided, Open Lab and Results use cases. Added UC03.13.1, removed the shared UC04 specification, aligned AI references and DOCX export behavior, clarified actor roles and account access conditions, and updated headings and the Table of Contents.  | TDLHuy, TTPhuc, NVLBao |
| 03/Nov/2026 | 2.2 | Changed the report export format to PDF and aligned UC08  | TDLHuy |
| 08/Nov/2026  | 2.3 | Simple Pendulum (UC03.1.1–UC03.1.3): changed the trial 6 release angle from 15° to 5° so that every Guided trial stays within the 1°–10° small-angle domain defined in the Vision; stated the physics model and its assumptions in the introduction; added release-angle bounds to the Guided alternative flows; resolved the Open Lab angle bounds.  | NVLBao |
| 15/Nov/2026 | 2.4 | Logged the use-case model revision of 13–14/Nov/2026: Section 1 split into a system overview and five module diagrams (1.1–1.6), added the Email Notification Service actor, and added actor, relationship and feature traceability tables (1.7). Applied the Product Owner decisions of 15/Nov/2026: removed Teacher Demo Mode (teachers use the same interface and use cases as students); the Open Lab of an experiment is unlocked for the current browser session after its Guided assessment is passed, guest users included (UC03.n.2–UC03.n.4); UC08 exports a PDF lab report only, and CSV, PNG and .physix exports are proposed future scope. Replaced photogate timing with the manual stopwatch in the Module 3 diagram, replaced the non-standard «precedes» and «realizes» relationships with notes, aligned the Module 5 diagram with the 17 experiment groups of Section 2, and corrected the module numbering of Diagram 1.1. | TTPhuc (13–14/Nov), Phy6 (Group 04) |
| 15/Nov/2026 | 2.4.1 | Module 2 diagram and Section 1.7.2: the AI confirmation step is an «extend» of UC05 that occurs only when the AI proposes a setting change, instead of an «include» executed on every request; renamed the pendulum timing inclusion to match the Module 3 diagram. | Phy6 (Group 04) |
| 15/Nov/2026 | 2.4.2 | Corrected the titles “Boyle's Law”, “Charles's Law” and “Electromagnetic Induction” (Sections 2.16, 2.17, 2.19); Module 5 diagram: experiment groups drawn as rectangles instead of use cases. | Phy6 (Group 04) |
| 15/Nov/2026 | 2.5 | Added Section 2.24 with a main flow for each of the 21 included and extending use cases shown in the diagrams of Section 1; aligned three diagram labels with their specifications (Filter by grade, Filter history by grade or status, Email the review result within 7 working days). | Phy6 (Group 04) |
| 15/Nov/2026 | 2.5.1 | Ohm's Law (UC03.2.1–UC03.2.4): fixed conductor X = 20 Ω and Y = 100 Ω, the source settings 2, 4, 6, 8 and 10 V, and the assessment rule (each U/I and the fitted resistance within 5% of the nominal value, using the recorded readings); removed the draft wording. | Phy6 (Group 04) |

# **Table of Contents**

[**1\. Use-case Model**](#use-case-model)

- [1.1 System-Level Architecture: Functional Modules Overview](#11-system-level-architecture-functional-modules-overview)
- [1.2 Module 1: User Accounts, Authentication & History Management](#12-module-1-user-accounts-authentication--history-management)
- [1.3 Module 2: Experiment Library & Contextual AI Guidance](#13-module-2-experiment-library--contextual-ai-guidance)
- [1.4 Module 3: Virtual Laboratory & Core Demonstration Workflows](#14-module-3-virtual-laboratory--core-demonstration-workflows)
- [1.5 Module 4: Results Export & Quality Feedback Subsystem](#15-module-4-results-export--quality-feedback-subsystem)
- [1.6 Module 5: Unified GDPT 2018 Experiment Framework](#16-module-5-unified-gdpt-2018-experiment-framework)
- [1.7 Actors, Relationships, and Feature Traceability](#17-actors-relationships-and-feature-traceability)

[**2\. Use-case Specifications**](#use-case-specifications)

[2.1 Use-case: UC01 User Accounts](#use-case:-uc01-user-accounts)

- [2.1.1 UC01.1 Sign up for an account](#use-case:-uc011-sign-up-for-an-account)

- [2.1.2 UC01.2 Sign in to account](#use-case:-uc012-sign-in-to-account)

[2.2 Use-case: UC02 Browse and search experiments](#use-case:-uc02-browse-and-search-experiments)

2.3 Use-case : Simple Pendulum

2.4 Use-case : Ohm's Law

2.5 Use-case : Measurement Uncertainty

2.6 Use-case : Average and Instantaneous Speed

2.7 Use-case : Free Fall Acceleration

2.8 Use-case : Resultant of Forces

2.9 Use-case : Momentum in Collisions

2.10 Use-case : Sound Frequency

2.11 Use-case : Speed of Sound by Resonance

2.12 Use-case : Battery EMF and Internal Resistance

2.13 Use-case : Heat Capacity of Water

2.14 Use-case : Latent Heat of Fusion of Ice

2.15 Use-case : Latent Heat of Vaporization of Water

2.16 Use-case : Boyle's Law

2.17 Use-case : Charles's Law

2.18 Use-case : Magnetic Flux Density from Force

2.19 Use-case : Electromagnetic Induction

2.20 Use-case: UC05 Ask the AI lab assistant

2.21 Use-case: UC07 View experiment history

2.22 Use-case: UC08 Export experiment results

2.23 Use-case: UC09 Report a content error

2.24 Included and Extending Use Cases

# <a id="use-case-model"></a>**1. Use-case Model**

The PhysiX **Use-Case Model** defines the behavioral boundaries, actor interactions, and functional capabilities of the interactive 3D virtual physics laboratory. Rather than packing the entire system into a single monolithic, illegible diagram containing over 75 interconnected use cases, the model is architecturally decomposed into **5 distinct functional modules** and an overarching **System-Level Overview Diagram**. Each diagram adheres strictly to the UML standards specified in FIT HCMUS CS300 (*LN07: UML and C4 Introduction*), featuring clear actor stick figures, rectangular system boundaries, standardized use-case ovals, unambiguous dependency stereotypes (`«include»`, `«extend»`, `«precedes»`), and explicit protocol annotations.

---

## <a id="11-system-level-architecture-functional-modules-overview"></a>**1.1 System-Level Architecture: Functional Modules Overview**

The system-level overview diagram illustrates how primary human actors (`Student` and `Physics Teacher`, generalizing an abstract `User`) and external system actors (`External AI Service` and `Email Notification Service`) interface with the 5 high-level functional subsystems comprising PhysiX:
1. **Module 1 (User Accounts & History Management):** Manages account lifecycle, local-to-cloud session synchronization, authentication, and past experiment trial exploration.
2. **Module 2 (Experiment Library & Catalog):** Provides hierarchical curriculum browsing, topic search, apparatus kit inspection, and contextual Level 2 AI guidance.
3. **Module 3 (Virtual Laboratory & Simulation Core):** Delivers the interactive 3D laboratory bench, physical parameter controls, instrument measurement, and trial data tables for both Guided Lab and Open Lab.
4. **Module 4 (Results Export & Quality Feedback):** Enables PDF laboratory report export (Release 2) and formal content defect reporting.
5. **Module 5 (Unified GDPT 2018 Experiment Framework):** Standardizes the 4-facet experiment execution lifecycle across all 17 experiment groups specified in Section 2.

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

---

## <a id="12-module-1-user-accounts-authentication--history-management"></a>**1.2 Module 1: User Accounts, Authentication & History Management**

Module 1 encompasses user account registration, authentication, password recovery, session state synchronization, and long-term experiment history exploration (`UC01.1`, `UC01.2`, and `UC07`).
- **Zero-Friction Guest Mode:** PhysiX is fully accessible without an account. Local trial runs and worksheet progress are cached in the browser's local storage.
- **Account Creation (`UC01.1`):** When registering, the system automatically synchronizes active in-memory trial snapshots and completed progress into the newly created account.
- **Authentication & Recovery (`UC01.2`):** Users sign in via email and password. If a password is forgotten, an alternative flow triggers a 30-minute time-limited cryptographic token dispatched by the `Email Notification Service`.
- **History Exploration (`UC07`):** Authenticated users review historical experiment records, inspect parameter snapshots, and filter past trials by curriculum chapter or date.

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

---

## <a id="13-module-2-experiment-library--contextual-ai-guidance"></a>**1.3 Module 2: Experiment Library & Contextual AI Guidance**

Module 2 governs curriculum catalog discovery (`UC02`), pre-laboratory theoretical preparation (`UC03.x.1`), and real-time intelligent pedagogical scaffolding (`UC05`).
- **Catalog Navigation (`UC02`):** Experiments are indexed against the Vietnamese GDPT 2018 Grade 11 physics curriculum. Users search by apparatus keyword or filter by thematic unit (Oscillations, Waves, Electricity, Magnetism, Thermodynamics).
- **Pre-Lab Introduction (`UC03.x.1`):** Displays pedagogical learning goals, 3D apparatus previews with technical specifications, safety protocols, and theoretical equations before launching the bench.
- **Contextual Level 2 AI Guidance (`UC05`):** Students query the AI assistant for step explanations, physical formula derivations, or troubleshooting assistance. Crucially, any parameter alteration proposed by the AI must be explicitly confirmed by the student (`Confirm apparatus parameter adjustment` extends `UC05` only when the AI proposes a setting change), preventing accidental or automated tampering with the deterministic simulation.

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

---

## <a id="14-module-3-virtual-laboratory--core-demonstration-workflows"></a>**1.4 Module 3: Virtual Laboratory & Core Demonstration Workflows**

Module 3 represents the core simulation and measurement engine, detailing the committed flagship demonstration experiments: **Simple Pendulum (`UC03.1`)** and **Ohm’s Law (`UC03.2`)**.
- **Guided Experiment Execution (`UC03.1.2`, `UC03.2.2`):** Step-by-step verified procedures where the user configures parameters within authorized physical domains, executes runs, records telemetry, and populates data tables.
- **Measurements & Results Evaluation (`UC03.1.4`, `UC03.2.4`):** Aggregates multiple trial snapshots, performs linear regressions or ratio analyses, calculates percentage deviations, and validates physical laws.
- **Open Laboratory Access (`UC03.1.3`, `UC03.2.3`):** Bounded exploration with the apparatus of the same experiment, unlocked only after a successful assessment of all required Guided trials. The unlock lasts for the current browser session and is available to guest users.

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

---

## <a id="15-module-4-results-export--quality-feedback-subsystem"></a>**1.5 Module 4: Results Export & Quality Feedback Subsystem**

Module 4 provides academic reporting mechanisms (`UC08`) and continuous content quality assurance (`UC09`).
- **PDF Export (`UC08`, Release 2):** Students generate a structured PDF laboratory report with the recorded data table, graph and conclusion answers. CSV, PNG and `.physix` exports are proposed future scope and are not modeled as use cases.
- **Defect Reporting Subsystem (`UC09`):** Users encountering pedagogical inaccuracies or software defects submit formal error tickets. The system captures an automated diagnostic snapshot of active simulation parameters, issues a persistent tracking code (format: `R-2026-xxxx`), enforces a rate limit of 10 reports/day/user, and dispatches an email confirmation with an investigation commitment within 7 working days.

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

---

## <a id="16-module-5-unified-gdpt-2018-experiment-framework"></a>**1.6 Module 5: Unified GDPT 2018 Experiment Framework**

Module 5 reconciles the 17 GDPT 2018 experiment groups specified in Section 2 (UC03.1–UC03.17) with the core application architecture (the "15+5" design model). Every experiment across Mechanics, Oscillations, Electricity, and Thermodynamics inherits and implements a standardized **4-Facet Lifecycle Interface**:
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

---

## <a id="17-actors-relationships-and-feature-traceability"></a>**1.7 Actors, Relationships, and Feature Traceability**

### 1.7.1 Actor Definitions and Hierarchy

| Actor Name | UML Stereotype | Role & Operational Scope | Associated Use Cases |
| :--- | :--- | :--- | :--- |
| **`User`** | `«actor»` (Abstract) | Any human user operating the PhysiX laboratory interface. Provides foundational session and interaction capabilities. | `UC01.1`, `UC01.2`, `UC02`, `UC03.x.1`, `UC03.x.2`, `UC03.x.3`, `UC03.x.4`, `UC05`, `UC07`, `UC08`, `UC09` |
| **`Student`** | `«actor»` | Primary learner conducting experiments according to curriculum guidelines, recording data, analyzing results, and asking AI for conceptual hints. | Inherits all `User` use cases. |
| **`Physics Teacher`** | `«actor»` | Secondary educator role using the laboratory for live classroom demonstrations on a projector. Uses the same interface as students; there is no teacher-only mode. | Inherits all `User` use cases. |
| **`External AI Service`** | `«actor»` `«System»` | Remote Large Language Model API (Google Gemini / OpenAI) providing step-by-step guidance and theoretical explanations. Strictly advisory; cannot alter physics state directly. | `UC05` |
| **`Email Notification Service`** | `«actor»` `«System»` | Transactional email delivery infrastructure (SMTP / SendGrid API) transmitting password reset tokens and error resolution updates. | `UC01.2`, `UC09` |

### 1.7.2 Formal UML Relationship Semantics

1. **Generalization (`Student -|> User`, `Teacher -|> User`):** Both `Student` and `Teacher` specialize `User`. They share the identical 3D workbench, parameter controls, and data tables. Teachers use the same interface and have no additional use cases.
2. **Direct Association (`Actor -- UseCase`):** Solid lines indicate direct two-way communication between an actor and a use case. Supporting systems (`External AI Service` and `Email Notification Service`) connect only to the use cases they support.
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
5. **Precedence & Access Gating Constraints:**
   - `UC03.x.2 Guided` precedes `UC03.x.4 Results`: Guided trials produce the immutable trial records evaluated in Results.
   - `UC03.x.3 Open Lab` is gated by `UC03.x.4 Results`: Open Lab is unlocked only after the user achieves a passing evaluation on all required guided trials (e.g. 6 trials for Simple Pendulum; 2 five-point series for Ohm's Law). The unlock applies to that experiment only, lasts for the current browser session, and is available to guest users.

### 1.7.3 Traceability Matrix: Use Cases to Product Features

| Use Case ID | Use Case Name | Primary Actor | Target Feature (Vision Doc) | Architecture Module |
| :--- | :--- | :--- | :--- | :--- |
| **UC01.1** | Sign up for an account | User (Student / Teacher) | Feature 1: User Accounts | Module 1: Accounts & History |
| **UC01.2** | Sign in to account | User (Student / Teacher) | Feature 1: User Accounts | Module 1: Accounts & History |
| **UC02** | Browse and search experiments | User (Student / Teacher) | Feature 2: Experiment Library | Module 2: Catalog & AI |
| **UC03.x.1** | View experiment introduction | User (Student / Teacher) | Feature 2: Experiment Library | Module 2: Catalog & AI |
| **UC03.x.2** | Perform Guided experiment | Student, Teacher | Feature 3: Guided Experiments | Module 3: Virtual Laboratory |
| **UC03.x.3** | Perform in Open Lab | Student, Teacher | Feature 6: Open Laboratory | Module 3: Virtual Laboratory |
| **UC03.x.4** | View and compare results | Student, Teacher | Feature 4: Measurements & Results | Module 3: Virtual Laboratory |
| **UC05** | Ask the AI lab assistant | Student, Teacher | Feature 5: Contextual AI Assistant | Module 2: Catalog & AI |
| **UC07** | View experiment history | User (Student / Teacher) | Feature 7: Experiment History | Module 1: Accounts & History |
| **UC08** | Export experiment results | User (Student / Teacher) | Feature 8: Export Results | Module 4: Export & Feedback |
| **UC09** | Report a content error | User (Student / Teacher) | Feature 9: Content Error Reporting | Module 4: Export & Feedback |

---

# <a id="use-case-specifications"></a>**2. Use-case Specifications**

## <a id="use-case:-uc01-user-accounts"></a>**2.1 Use-case: UC01 User Accounts**

### <a id="use-case:-uc011-sign-up-for-an-account"></a>**2.1.1 Use-case: UC01.1 Sign up for an account**

| Use case Name | UC01.1 – Sign up for an account |
| :---- | :---- |
| Brief description | This use case describes how a new user creates an account in PhysiX with their name, email address, password, and grade level, so that their experiment trial data, progress history, and report submissions can be persisted across sessions. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1. On any screen, the user clicks the ‘Sign in’ button in the top-right corner, then selects ‘Create an account’ (or clicks ‘Sign up’).<br>2. The system displays the Sign up form with fields ‘Full name’, ‘Email’, ‘Password’, ‘Confirm password’, ‘Grade’ (dropdown: Grade 6 to Grade 12, or ‘Teacher’), and a checkbox ‘I agree to the Terms of Use and Privacy Policy’.<br>3. The user enters their full name, valid email address, chooses a password, confirms the password, selects their grade, checks the agreement box, and clicks ‘Create account’.<br>4. The system validates that all fields are filled, the email has a valid format and is not already registered, the password contains at least 8 characters with at least one letter and one number, the two passwords match, and the policy agreement is checked.<br>5. The system creates the account, hashes the password, automatically authenticates the user, and closes the form.<br>6. The system displays the user’s name in the top-right corner. If the user was running an active experiment with recorded trials, those trial records are automatically associated with the new account. |
| Alternative Flows | **Alternative flow 1: Invalid registration data**<br>- From step 4 of the basic flow, if validation fails (e.g., email already registered, password too weak, passwords do not match, or agreement not checked), the system highlights the erroneous fields with descriptive error messages.<br>- The system preserves all entered values except passwords.<br>- The user corrects the invalid fields and clicks ‘Create account’ again; continue at step 4.<br><br>**Alternative flow 2: Network failure during account creation**<br>- From step 4 of the basic flow, if the system cannot reach the authentication server, it displays: “Cannot connect to PhysiX authentication server. Please check your network connection. You can continue experimenting as a Guest or try again.”<br>- The system preserves the entered form data and active experiment session.<br>- The user clicks ‘Try again’ when network connectivity is restored, or closes the dialog to remain in local Guest mode. |
| Pre-conditions | PhysiX is open in a supported browser, the user is not currently signed in, and the user has access to a valid email address. |
| Post-conditions | A new user account is registered in the system storing the user’s name, email, and grade. The user is signed in, their name is displayed in the navigation header, and active experiment trials are linked to the account. If registration fails or is cancelled, the user remains an unauthenticated Guest with local session functionality intact. |

### <a id="use-case:-uc012-sign-in-to-account"></a>**2.1.2 Use-case: UC01.2 Sign in to account**

| Use case Name | UC01.2 – Sign in to account |
| :---- | :---- |
| Brief description | This use case describes how an existing registered user authenticates into PhysiX using their email and password to access their saved experiment history, continue unlocked Open Lab activities, and submit content error reports. It also describes signing out and requesting a password reset link. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1. On any screen, the user clicks the ‘Sign in’ button in the top-right corner.<br>2. The system displays the Sign in form with fields ‘Email’ and ‘Password’, the button ‘Sign in’, and links ‘Create an account’ and ‘Forgot password?’.<br>3. The user enters their registered email address and password, then clicks ‘Sign in’.<br>4. The system verifies that the email and hashed password match an existing registered account.<br>5. The system signs the user in, closes the form, and updates the top-right header to display the user’s name.<br>6. The system synchronizes any trials recorded during the active session to the user’s account without interrupting the active experiment.<br>7. Clicking the user’s name opens a dropdown menu with options: ‘Experiment History’ and ‘Sign out’. |
| Alternative Flows | **Alternative flow 1: Incorrect email or password**<br>- From step 4 of the basic flow, if credentials do not match, the system displays: “The email or password is incorrect.”<br>- The system preserves the email field and clears the password field.<br>- If 5 consecutive failed attempts occur on the same email within 15 minutes, the system temporarily locks sign-in for that email for 15 minutes and displays the remaining cooldown time.<br>- The user corrects the credentials; continue at step 3.<br><br>**Alternative flow 2: Forgot password**<br>- From step 2 of the basic flow, the user clicks ‘Forgot password?’.<br>- The system prompts for the user’s email address.<br>- The user enters the email and clicks ‘Send reset link’.<br>- The system displays: “If this email is registered, we have sent you a password reset link.” To prevent account enumeration, the identical message is displayed whether or not the email exists.<br>- If registered, the system dispatches an email containing a secure, single-use token valid for 30 minutes.<br>- The user opens the reset link in their browser, enters a new password twice, and submits.<br>- The system validates password complexity rules, updates the hashed password, and presents the Sign in form; continue at step 3.<br>- If the link has expired, the system displays “This reset link has expired.” with a button ‘Request a new link’.<br><br>**Alternative flow 3: The user signs out**<br>- While signed in, the user clicks their name in the top-right header and selects ‘Sign out’.<br>- If all recorded experiment trials have synced successfully, the system signs the user out, reverts the top-right display to the ‘Sign in’ button, and hides ‘History’.<br>- If un-synced local trials exist (e.g., due to temporary network loss), the system prompts: “Some recent results have not synced to the server yet. Sign out anyway?” with options ‘Cancel’ and ‘Sign out’.<br>- If ‘Cancel’ is selected, the user remains signed in. If ‘Sign out’ is selected, the session is cleared and the user returns to Guest mode.<br><br>**Alternative flow 4: Network failure during sign-in**<br>- From step 4 of the basic flow, if the authentication service is unreachable, the system displays: “Cannot connect to PhysiX authentication server. Check your network connection. You may continue experimenting in Guest mode or try again.”<br>- The active experiment remains fully usable with local browser storage. |
| Pre-conditions | PhysiX is open in a supported browser, the user possesses a registered account, and is not currently signed in. |
| Post-conditions | The user is authenticated, their profile name is shown in the top header, and subsequent trial records are attached to their account. If sign-in fails or is aborted, the user continues uninterrupted as a Guest. |

## <a id="use-case:-uc02-browse-and-search-experiments"></a>**2.2 Use-case: UC02 Browse and search experiments**

| Use case Name | UC02 \- Browse and search experiments  |
| :---- | :---- |
| Brief description | This use case describes how a user finds an experiment in the Experiment Library, either by grade, chapter and lesson or by searching. The library follows the GDPT 2018 curriculum and the Kết nối tri thức textbooks for Grades 6–12. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1. The user opens PhysiX, or clicks ‘Library’ in the top menu.<br>2. The system displays the Experiment Library with the grade tabs ‘Grade 6’ to ‘Grade 12’ and a search box at the top. The selected grade is the grade the user viewed last, the signed-in user’s grade, or Grade 6 on the first visit.<br>3. The user clicks a grade tab. The system displays the chapters of that grade in textbook order. Each chapter expands to show its lessons, and each lesson shows its experiment cards.<br>4. A card shows the experiment name, the lesson number and title, the expected duration and a status label: ‘Available’ or ‘Coming soon’.<br>5. The user clicks an experiment card with the status ‘Available’ to open its introduction page. |
| Alternative Flows | **Alternative flow 1: No matching experiment found**<br>- From step 2 of the basic flow, if no experiments match the search keyword or filter, the system displays “No experiments found matching your criteria” along with a ‘Clear filters’ button.<br>- The user clears filters or revises the search query; continue at step 2.<br><br>**Alternative flow 2: Planned experiment selected**<br>- From step 4 of the basic flow, if the user selects an experiment card with status ‘Coming soon’, the system displays its introduction, objectives, and theoretical background, but disables ‘Start Guided’ and ‘Open Lab’ buttons with the label “Interactive simulation currently in development for subsequent releases.”<br>- The user reviews the theoretical introduction or clicks ‘Back to library’ to return to the catalog.<br><br>**Alternative flow 3: Catalog loading error**<br>- From step 1 of the basic flow, if curriculum catalog JSON fails to load, the system displays: “Failed to load experiment catalog. Please check your connection and try again.” along with a ‘Retry’ button.<br>- The user clicks ‘Retry’; continue at step 1. |
| Pre-conditions | PhysiX is open in a browser and the computer is connected to the internet. Signing in is not required. |
| Post-conditions | The selected introduction is open, or the library remains usable with the user's search state preserved.  |

## **2.3 Simple Pendulum**

### **Use-case: UC03.1.1 View Simple Pendulum introduction**

| Use case Name | UC03.1.1 \- View Simple Pendulum introduction |
| :---- | :---- |
| Brief description | The user reviews the learning objectives, apparatus kit, theoretical principles, model assumptions, and operating rules of the Simple Pendulum experiment before choosing to start the Guided experiment or enter the unlocked Open Lab workspace. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1. From UC02 (Library) or UC07 (History), the user selects Simple Pendulum.<br>2. The system displays the experiment title, curriculum mapping (Grade 11, Chapter I), learning objectives, required apparatus list, physical principles, and model assumptions.<br>3. The system presents key physical constraints: string length $l \in [0.20, 1.50]\text{ m}$, bob mass $m \in [50, 200]\text{ g}$, release angle $\alpha_0 \in [1^\circ, 10^\circ]$ (small-angle approximation domain), fixed gravitational acceleration $g = 9.8\text{ m/s}^2$, and manual timing protocol of 10 oscillations.<br>4. The system presents navigation options: ‘Back to library’, primary ‘Start Guided’ button, and ‘Open Lab’ button.<br>5. The system verifies whether the current browser session has completed the Guided experiment. If not completed, the ‘Open Lab’ button remains visible but disabled with an explanatory tooltip.<br>6. Clicking ‘Start Guided’ opens UC03.1.2. If unlocked, clicking ‘Open Lab’ opens UC03.1.3. Clicking ‘Back to library’ returns to UC02. |
| Alternative Flows | **Alternative flow 1: Open Lab locked**<br>- From step 4 of the basic flow, if the user hovers over or clicks the disabled ‘Open Lab’ button, the system displays: “Complete all 6 trials of the Guided experiment and pass the evaluation to unlock Open Lab.”<br>- Direct URL navigation to Open Lab without completion also redirects to the introduction with this explanation.<br><br>**Alternative flow 2: 3D apparatus assets fail to load**<br>- From step 2 of the basic flow, if 3D apparatus models or curriculum JSON fail to load, the system displays an error banner with a ‘Retry loading’ button while keeping readable text available.<br>- The user clicks ‘Retry loading’; continue at step 2.<br><br>**Alternative flow 3: Previously completed Guided experiment**<br>- From step 5 of the basic flow, if the user has previously completed Guided Simple Pendulum, the ‘Open Lab’ button is enabled immediately without requiring a repeated pass. |
| Pre-conditions | The user selected this experiment. Interactive entry also requires supported graphics and loaded apparatus. |
| Post-conditions | The user stays on the introduction, returns to the library or enters an allowed workspace. Viewing the introduction alone never unlocks Open Lab. |

### **Use-case: UC03.1.2 Perform the Guided Simple Pendulum experiment**

| Use case Name | UC03.1.2 \- Perform the Guided Simple Pendulum experiment |
| :---- | :---- |
| Brief description | The user performs the 6-trial guided investigation of string length, bob mass, and initial release angle on pendulum period using manual stopwatch timing. Measurements are collected without correctness indicators during execution, followed by comprehensive multi-criteria assessment in UC03.1.4. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1. From UC03.1.1, the user selects ‘Start Guided’. The system loads the prepared apparatus on the virtual lab bench (support stand, string, bob, ruler, angular protractor, and digital chronometer) and displays the guided step list with Trial 1 of 6 active.<br>2. The user sets mass and string length via apparatus controls or precise numeric inputs. The ‘Run’ button remains disabled until both parameters match the active trial requirements.<br>3. The six required settings across three controlled pairs are:<br>   - Trial 1: $l = 0.50\text{ m}$, $m = 100\text{ g}$, $\alpha_0 = 10^\circ$<br>   - Trial 2: $l = 1.00\text{ m}$, $m = 100\text{ g}$, $\alpha_0 = 10^\circ$ (Pair 1: Vary length $l$)<br>   - Trial 3: $l = 0.80\text{ m}$, $m = 50\text{ g}$, $\alpha_0 = 10^\circ$<br>   - Trial 4: $l = 0.80\text{ m}$, $m = 200\text{ g}$, $\alpha_0 = 10^\circ$ (Pair 2: Vary mass $m$)<br>   - Trial 5: $l = 0.80\text{ m}$, $m = 100\text{ g}$, $\alpha_0 = 10^\circ$<br>   - Trial 6: $l = 0.80\text{ m}$, $m = 100\text{ g}$, $\alpha_0 = 5^\circ$ (Pair 3: Vary release angle $\alpha_0$)<br>4. The user clicks ‘Run’. Apparatus adjustment controls are locked, and the bob becomes draggable to the initial release angle.<br>5. The user drags the bob to the required angle and releases it. Oscillation begins, but the chronometer remains at zero.<br>6. The user clicks ‘Start timer’ (or presses hotkey ‘T’) at their chosen transit point to begin timing.<br>7. The user mentally counts 10 complete oscillations, then clicks ‘Stop timer’ (or presses ‘T’). The system freezes both the timer and the pendulum at that exact instant (no auto-stop).<br>8. The system populates a provisional row in the data table showing trial parameters, oscillation count $N = 10$, measured elapsed time $t$, and calculated period $T_{\text{meas}} = t/10$. The system does not show theoretical values, percentage error, or pass/fail flags during data collection.<br>9. For trials 1 through 5, clicking ‘Next trial’ confirms the provisional measurement snapshot, appends it to the table, and resets the apparatus and timer for the next trial settings. Clicking ‘Retry’ discards only the provisional row and allows repeating the current trial.<br>10. At trial 6, clicking ‘Confirm measurements’ commits the final row and advances directly to the results evaluation view (UC03.1.4).<br>11. In UC03.1.4, the user compares the three experimental pairs and submits conclusion selections. Only a passing evaluation completes the Guided experiment and unlocks Open Lab. |
| Alternative Flows | **Alternative flow 1: Incorrect parameter setup**<br>- From step 2 of the basic flow, if string length or mass does not match the active trial's specification, the system keeps ‘Run’ disabled and highlights the mismatched field with the exact expected value.<br><br>**Alternative flow 2: Out-of-order interaction or timing input**<br>- From step 5–7 of the basic flow, timer input before bob release is ignored. Once timing is active, only ‘Stop timer’ (or key ‘T’) is accepted. Rapid key repeat on ‘T’ is debounced.<br><br>**Alternative flow 3: Disallowed interaction during active oscillation**<br>- From release until ‘Stop timer’, parameter adjustments, dragging the bob, camera panning, and navigating away are locked to ensure timing integrity.<br><br>**Alternative flow 4: Retry current trial before confirmation**<br>- From step 8 of the basic flow, if the user suspects a miscount, clicking ‘Retry’ clears only the unconfirmed provisional row, resets the chronometer to zero, and returns the apparatus to preparation. All previously confirmed trial snapshots are preserved.<br><br>**Alternative flow 5: Numerical simulation or WebGL exception**<br>- If a rendering or numerical integration anomaly occurs, the system halts the current trial safely, notifies the user with diagnostic advice, and allows retrying the trial without losing previously confirmed rows.<br><br>**Alternative flow 6: Failed final assessment**<br>- In UC03.1.4, if any individual deviation exceeds 5%, any pair ratio deviation exceeds 5%, or conclusion answers are incorrect, the guided attempt fails. The system displays explanatory feedback and offers ‘Restart experiment’ or ‘Exit experiment’. Restarting requires confirmation before resetting the attempt's working data back to trial 1.<br><br>**Alternative flow 7: Early exit from experiment**<br>- If the user navigates away before completing all 6 trials and assessment, the system warns: “Your experiment progress is incomplete. Leaving now will not record a completed Guided pass.” Unsaved working data is preserved locally in the active session.<br><br>**Alternative flow 8: Contextual AI assistance**<br>- The user may invoke UC05 (AI Lab Assistant) during setup or review phases (disabled during the active release-to-stop timing interval). The assistant explains physical concepts and procedural steps, but cannot operate the timer or bypass validation.<br><br>**Alternative flow 9: Release angle out of bounds**<br>- From step 5 of the basic flow, if the user attempts to drag the bob beyond $10^\circ$ or release below $1^\circ$, the system snaps the bob to the nearest allowed bound ($1^\circ - 10^\circ$) and displays: “Allowed release angle: 1°–10° (small-angle oscillation domain).” |
| Pre-conditions | UC03.1.1 is open; the prepared apparatus is loaded. $l$ is measured from suspension point to bob centre. $g = 9.8\text{ m/s}^2$ is fixed. Completion is recorded for the current browser session (guest or signed-in user). |
| Post-conditions | Success: Six trials are confirmed, all six individual errors and all three pair ratio errors are at most 5%, and all four conclusion groups are answered correctly. The system records Guided completion and unlocks Pendulum Open Lab. Failure/exit: Guided completion is not granted; an unlock already earned in the current browser session is preserved. |

### **Use-case: UC03.1.3 Perform the Simple Pendulum experiment in Open Lab**

| Use case Name | UC03.1.3 \- Perform the Simple Pendulum experiment in Open Lab |
| :---- | :---- |
| Brief description | The unlocked user uses the same Pendulum apparatus and manual-timing tools without a Guided step list, required six-trial plan or Guided conclusion assessment. This is a proposed elaboration of the owner's Open Lab definition. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter through the enabled bottom-right Open Lab option on its introduction or successful Guided result. Check availability and this browser session's Pendulum unlock. 2\. Load stand, string, bob, ruler, angle reference and stopwatch. Show live length, mass, angle and stopwatch readings; keep g=9.8 m/s² and l measured from pivot to bob centre. 3\. Between runs, change supported l/m values through apparatus manipulation or precise inputs and choose the intended positive integer oscillation count N. The release angle is limited to 1°–10°, the domain in which the small-angle reference applies. 4\. Run arms release without starting the clock. Drag and release the bob; press T or Start timer to begin the actual measured interval and T or Stop timer to freeze motion and clock. Do not impose automatic theoretical timing. 5\. Review the provisional row, then Retry or Record trial. Repeat with self-chosen supported conditions; preserve confirmed rows across a trial reset. 6\. Open UC03.1.4 to graph/compare the labeled Open Lab records or UC08 to export. Exit/Restart experiment use the shared preservation/confirmation rules. |
| Alternative Flows | A1. No corresponding account unlock or unavailable workspace: refuse entry and explain the applicable reason. A2. Invalid l/m, N≤0/noninteger or a missing timing interval: block the affected run/record and show the required correction. A3. Parameter changes while a timed run is active require stopping/resetting that unconfirmed run first; retained recordings are immutable. A4. Release angle outside 1°–10°: the system does not accept the release and shows the allowed range. Larger amplitudes are future scope; when added, their data must be labelled as outside the small-angle reference domain. Never claim angle independence for arbitrary amplitudes. A5. No Guided pass/fail or six-trial checklist is applied. Open Lab records cannot grant Guided completion. |
| Pre-conditions | The current browser session has a successful Pendulum Guided completion and the workspace is available. Open Lab uses the Guided parameter bounds (l 0.20–1.50 m, m 50–200 g, release angle 1°–10°); the length and mass bounds remain subject to review by the physics content expert. |
| Post-conditions | Valid self-selected Pendulum snapshots are available for Results/export. The prior unlock remains unchanged; history auto-save policy remains pending. |

### **Use-case: UC03.1.4 View and compare Simple Pendulum results**

| Use case Name | UC03.1.4 \- View and compare Simple Pendulum results |
| :---- | :---- |
| Brief description | This use case records and presents Pendulum trial snapshots, plots and comparisons for both modes. Guided additionally requires six measurements, three pair checks and a four-part conclusion. Open Lab does not inherit Guided completion requirements. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. While collecting data, each stopped measurement produces a provisional row. Next trial or Confirm measurements commits it; the confirmed settings and readings then remain snapshots. 2\. The user opens Results. The table identifies trial, mode, l (m), m (g), release angle (°), required N, measured t (s), Tmeasured=t/N (s), and, at the final Guided result, Treference=2π√(l/9.8) (s) and individual deviation (%). N=10 is the requested count, not proof that the user counted correctly. 3\. The system plots the measured T against l and the reference curve with units and a legend. For the three Guided pairs, show the settings held constant and the measured period comparison. Do not average periods at different lengths into one experimental period. 4\. The user selects compatible trials for comparison. The system keeps mode labels and experimental conditions explicit. For Open Lab, present available records without applying the six-trial Guided checklist. 5\. For final Guided assessment, calculate each individual deviation as \|Tmeasured-Treference\|/Treference × 100%. All six must be ≤5%; compare unrounded values. 6\. For each Guided pair, set Rmeasured=Tlater/Tearlier. Rrequired is √(l2/l1)=√2 for trials 1-2, and 1 for trials 3-4 and 5-6. Pair deviation is \|Rmeasured-Rrequired\|/Rrequired × 100%. All three must be ≤5%. Passing individual checks does not imply passing pair checks. 7\. The user ticks correct statements/formulas in four groups: Effect of string length, Effect of bob mass, Effect of initial angle, and Period formula. The correct scientific content is T proportional to √l; no mass dependence in the ideal model; near independence from angle within the small-angle domain; and T=2π√(l/g). Do not preselect answers. \[NEEDS-VERIFICATION: candidate statements and exact answer sets.\] 8\. The user selects Submit conclusions. The system assesses the four groups and the measurement checks. A pass requires all four groups correct, all six individual checks passing and all three pair checks passing. 9\. On pass, mark Guided completed for the current browser session and enable Pendulum Open Lab. Offer Open Lab, Export report (UC08) and return navigation. On failure, show Not passed with reasons and offer Restart experiment or Exit experiment only. |
| Alternative Flows | A1. No recorded data: show an empty state. Do not fabricate rows, curves or a successful completion. A2. Incompatible comparison: explain why selected quantities/conditions cannot be compared directly; retain the records. A3. Incomplete final data or missing conclusions: do not produce a pass. The UI explains missing inputs; final scoring is not performed during trial collection. A4. A measurement, pair relationship or conclusion fails: do not unlock on this attempt. The complete attempt must be restarted or exited; no selective trial correction after failure. A5. Graph rendering fails: keep the table and records, offer retry and avoid drawing a substitute theoretical dataset as measured results. A6. Saved history result: display recorded values read-only. Starting a new experiment does not overwrite the saved entry. A7. Open Lab result: omit Guided completion questions and unlocking effects. Preserve mode labels when displaying or exporting. \[NEEDS-VERIFICATION: whether Open Lab sessions persist in History.\] |
| Pre-conditions | A current Pendulum workspace or an accessible saved Pendulum result is open. Full Guided assessment requires six confirmed trial rows. |
| Post-conditions | Results are displayed without changing recorded values. Only a passing Guided result grants completion/unlock. Open Lab viewing or export never grants Guided completion. |

## **2.4 Ohm's Law**

### **Use-case: UC03.2.1 View Ohm's Law introduction**

| Use case Name | UC03.2.1 \- View Ohm's Law introduction |
| :---- | :---- |
| Brief description | Review Grade 11 lesson 23 objectives, conductor X/Y setup, assumptions and available modes before entering the dedicated electrical workspace. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open the Ohm introduction from UC02 or an Ohm history item. 2\. Read objectives: obtain U-I pairs for two identified conductors, inspect U/I where defined, plot I against U and compare series under fixed conductor conditions. 3\. Review adjustable DC source, switch, conductors X/Y, series ammeter and parallel voltmeter; I=U/R applies to an ohmic conductor at unchanged temperature/conditions. 4\. Review direct terminal wiring, source-voltage precision control, live U (V)/I (mA), conductor labels and connection validation. The source range is 0–12 V; conductor X is a 20 Ω and conductor Y a 100 Ω ohmic resistor. 5\. Choose Back to library or primary Start Guided (UC03.2.2). The bottom-right Open Lab option (UC03.2.3) is visible and disabled with the completion reason until Ohm Guided has been passed in the current browser session; check availability separately. |
| Alternative Flows | A1. Locked direct Open Lab link: refuse entry and explain Complete this Guided experiment once to unlock Open Lab. A2. Unsupported graphics or missing assets: keep content readable and offer retry without entering a broken circuit. A3. The workbook NTC extension is not a separate catalogue row and is not silently included in the linear-law proof. Show it only as future scope with its distinct nonlinear model. |
| Pre-conditions | The user selected Ohm; introduction content exists. The Open Lab unlock is held per browser session for guests and signed-in users alike. |
| Post-conditions | The selected allowed workspace is opened, or the user returns to Library. Introduction viewing never grants an unlock. |

### **Use-case: UC03.2.2 Perform the Guided Ohm's Law experiment**

| Use case Name | UC03.2.2 \- Perform the Guided Ohm's Law experiment |
| :---- | :---- |
| Brief description | Electrical procedure based on VL11-B23 row 11: measure conductor X (20 Ω) then Y (100 Ω) at five source settings and determine whether their individual U-I relationships support Ohm's law. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load source, switch, X/Y conductors, meters and experiment-specific circuit diagram. Show wiring preparation as the first Guided step. 2\. With the switch open and source at zero, select conductor X, wire the ammeter in series and voltmeter across X using the 3D terminals. Precision controls expose source voltage and meter ranges. 3\. Validate the circuit, selected meter mode/range, polarity and allowed source/component bounds. Only then enable switch closure. 4\. Close the switch, vary source voltage to the next assigned value and wait for valid live U and I. Plan: source settings 2.0, 4.0, 6.0, 8.0 and 10.0 V for each conductor (five distinct nonzero points within 0–12 V). 5\. Record each settled U/I pair as a snapshot. Retry affects an unconfirmed reading; Next setting advances only after Record trial. Do not replace the reading with a formula answer. 6\. Open the switch and return the source to zero. Replace X with Y, revalidate connections, and repeat the five-point series with conductor identity retained. 7\. Open the switch and confirm both series. Enter UC03.2.4, compare I-U slopes/U/I and submit the conductor-model conclusions. 8\. Completion: both five-point series are recorded; for each conductor every U/I ratio and the resistance fitted through the origin are within 5% of the nominal value (20 Ω or 100 Ω), using the readings as recorded; and the conclusions on proportionality, resistance and model limits are correct. Both Guided conductors are ohmic resistors; non-ohmic conductors are outside the current scope. |
| Alternative Flows | A1. Open/short circuit, meter in wrong position, reversed/range-invalid measurement: identify the fault and block unsafe/undefined operation, with recoverable wiring feedback. A2. Change conductor/wires only with switch open and source safe. Confirmed X/Y points are retained as separate series. A3. At U=I=0, a point may be retained as a labeled origin but U/I is undefined and does not count toward the five nonzero settings. A4. Duplicate voltage does not advance distinct-setting progress; preserve it as a repeat only if the user deliberately records one. A5. Missing required series/conclusions: explain missing work without inventing a pass. Incorrect conclusions may be reviewed and resubmitted; the Pendulum restart-only failure rule is not copied. A6. AI may explain wiring or graph interpretation, but applies changes only after confirmation and circuit revalidation. |
| Pre-conditions | UC03.2.1 opened an available workspace. Conductor X (20 Ω), conductor Y (100 Ω), the 0–12 V source and the five-setting plan are configured. |
| Post-conditions | Confirmed X/Y snapshots are available. Successful final assessment marks Ohm Guided completed and unlocks only Ohm Open Lab for the current browser session; incomplete/invalid/unconfigured assessment cannot grant it. |

### **Use-case: UC03.2.3 Perform the Ohm's Law experiment in Open Lab**

| Use case Name | UC03.2.3 \- Perform the Ohm's Law experiment in Open Lab |
| :---- | :---- |
| Brief description | Explore the same supported X/Y circuit apparatus without the Guided step list, five-point plan or Guided conclusion gate. Connection and component validation remain active. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Verify this browser session's Ohm completion and workspace availability, then load its circuit with no Guided checklist. 2\. Select X or Y, connect/reconfigure while the switch is open, and use precise source-voltage and meter-range controls within supported ratings. 3\. Close a validated circuit and observe live U/I while varying the allowed source voltage. Open the switch before changing wiring/conductors. 4\. Choose Record trial for valid readings or Retry for the unconfirmed state, retaining conductor/mode labels; collect any supported number of points. 5\. Open UC03.2.4 to compare individual-conductor series, or export existing confirmed data through UC08. |
| Alternative Flows | A1. Missing unlock or unavailable workspace: refuse entry with the applicable reason. A2. Invalid wiring/range/short circuit or unsupported hot change: prevent the operation, retain valid data and explain correction. A3. Zero-current ratios are undefined; no Guided completion or new unlock follows from Open Lab exploration. |
| Pre-conditions | Ohm Guided has been passed at least once in the current browser session. Component models and ranges are defined. |
| Post-conditions | Supported self-selected electrical readings are available for Results; the mode remains Open Lab and no Guided checklist is imposed. |

### **Use-case: UC03.2.4 View and compare Ohm's Law results**

| Use case Name | UC03.2.4 \- View and compare Ohm's Law results |
| :---- | :---- |
| Brief description | Present X/Y electrical results from Guided or Open Lab, including the actual recorded table, experiment-specific graphs and conductor comparison. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or an accessible saved result; keep session, mode and conductor identity. 2\. Show trial, conductor ID, mode, U (V), I (mA), SI current (A), meter metadata and U/I (Ω) where defined. 3\. Plot I (A or mA, explicitly labeled) against U (V) with separate X/Y series. An ohmic series has I-U slope 1/R when I is in A; convert mA slopes before calculating Ω. 4\. Compare each conductor's U/I consistency, fitted trend and conditions. Never infer an ohmic constant from a nonlinear series without explaining its model. 5\. Guided: show required-series progress, then ask whether each series supports proportionality and what its resistance/slope means. Assess the conclusions and the recorded data before marking completion/unlocking: for each conductor, every U/I ratio (I in A, points with I = 0 excluded) and R_fit = ΣUI/ΣI² must be within 5% of the nominal resistance. 6\. Open Lab: show only available electrical data, analysis and comparisons, without Guided progress/questions. Offer UC08 using the same raw snapshots and experiment template. |
| Alternative Flows | A1. No data: display an empty state; insufficient distinct points: retain rows but disable a misleading fit/assessment. A2. At I=0, display a dash for U/I and exclude it from a ratio average; do not turn it into 0 Ω. A3. Different conductor temperatures/models or incompatible meter ranges: identify the conditions and keep comparisons explicitly separated. A4. Graph/AI/export failure does not erase the electrical table or change completion. Saved results stay read-only. |
| Pre-conditions | An Ohm result is selected. Guided assessment additionally requires both configured series and conclusion inputs. |
| Post-conditions | Labeled electrical results are displayed. A configured successful Guided assessment grants its Open Lab unlock for the current browser session; viewing/exporting or Open Lab analysis does not. |

## **2.5 Measurement Uncertainty**

### **Use-case: UC03.3.1 View Measurement Uncertainty introduction**

| Use case Name | UC03.3.1 \- View Measurement Uncertainty introduction |
| :---- | :---- |
| Brief description | Measure a toy car travel distance and time repeatedly; distinguish direct and indirect measurements and report average speed with uncertainty. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Measure a toy car travel distance and time repeatedly; distinguish direct and indirect measurements and report average speed with uncertainty. 3\. Review apparatus: Battery-powered toy car, marked track, ruler with 1 mm divisions and stopwatch with 0.01 s resolution. 4\. Review model and limits: Average speed is distance divided by travel time, not the final instantaneous speed. Use the workbook convention: mean absolute deviation plus half an instrument division for total absolute uncertainty; this is a stated teaching convention, not a universal instrument rule. 5\. Review available manipulation/precision controls: Drag markers A/B and align the ruler zero; use precise marker positions in m and stopwatch Start/Stop. Instrument resolution is visible and read-only in Guided. 6\. Show Back to library, primary Start Guided (UC03.3.2) and bottom-right Open Lab (UC03.3.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.3.2 Perform the Guided Measurement Uncertainty experiment**

| Use case Name | UC03.3.2 \- Perform the Guided Measurement Uncertainty experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Measure a toy car travel distance and time repeatedly; distinguish direct and indirect measurements and report average speed with uncertainty. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Five confirmed distance-time trials for the same A/B interval and start condition, as listed in the workbook. 2\. Place A at the car release position and B ahead of A. Align the ruler zero and read the distance s; the car starts from rest at A. 3\. Verify positive separation and the assigned ruler/stopwatch resolution. Reset the car and stopwatch without clearing confirmed trials. 4\. Release the car and operate the stopwatch for its passage from A to B. Preserve the actual user timing interval; do not substitute an ideal travel time. 5\. Stop the timing, inspect s and t, then choose Retry or Record trial. Record commits a snapshot; an unconfirmed reading does not advance progress. 6\. Repeat until five trials have been confirmed with the same interval and apparatus. A changed interval starts a separate series rather than contaminating the mean. 7\. Open Results, calculate the means and absolute/relative uncertainties, and submit the experiment-specific interpretation. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.3.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Direct measurements are s and t; v is derived. Repetition estimates scatter but does not remove every systematic error. A quoted result requires value, unit and uncertainty. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. B is at/before A or outside the track: retain the last valid markers and disable release until corrected. A2. Stopwatch not started, t≤0, or the car has not completed the interval: do not record an average speed; offer Retry. A3. Instrument resolution or measured units are missing: block the affected uncertainty calculation and identify the missing metadata. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.3.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.3.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.3.3 Perform the Measurement Uncertainty experiment in Open Lab**

| Use case Name | UC03.3.3 \- Perform the Measurement Uncertainty experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Measurement Uncertainty apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Battery-powered toy car, marked track, ruler with 1 mm divisions and stopwatch with 0.01 s resolution. 3\. Operate supported controls freely between measurements: Drag markers A/B and align the ruler zero; use precise marker positions in m and stopwatch Start/Stop. Instrument resolution is visible and read-only in Guided. 4\. Explore: Choose new A/B positions, repeat user timing, change supported instrument resolution before a series, and record any number of valid trials without a five-trial checklist. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.3.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. B is at/before A or outside the track: retain the last valid markers and disable release until corrected. A3. Stopwatch not started, t≤0, or the car has not completed the interval: do not record an average speed; offer Retry. A4. Instrument resolution or measured units are missing: block the affected uncertainty calculation and identify the missing metadata. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.3.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.3.4 View and compare Measurement Uncertainty results**

| Use case Name | UC03.3.4 \- View and compare Measurement Uncertainty results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; interval/series ID; s (m); t (s); instrument resolutions; v=s/t (m/s). 3\. Derive analysis from those same raw records: For A=s or t: mean(A), mean absolute deviation, ΔA=mean absolute deviation+half the displayed resolution, and δA=100ΔA/mean(A). Calculate v=mean(s)/mean(t) and δv≈δs+δt for the quotient; report v with Δv=vδv/100 and consistent significant figures. 4\. Show graphs: Trial versus s and trial versus t with means/uncertainty; average-speed comparison with uncertainty bars. These are repeated measurements, not a trajectory reconstruction. 5\. Allow compatible selection/comparison: Compare repeats only within a common interval, start condition and instrument configuration; compare separate series with their conditions and uncertainties shown. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Direct measurements are s and t; v is derived. Repetition estimates scatter but does not remove every systematic error. A quoted result requires value, unit and uncertainty. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.6 Average and Instantaneous Speed**

### **Use-case: UC03.4.1 View Average and Instantaneous Speed introduction**

| Use case Name | UC03.4.1 \- View Average and Instantaneous Speed introduction |
| :---- | :---- |
| Brief description | Measure average speed between two photogates and approximate instantaneous speed at a photogate using the ball diameter. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Measure average speed between two photogates and approximate instantaneous speed at a photogate using the ball diameter. 3\. Review apparatus: Inclined track, steel ball, electromagnetic release, two photogates E/F, digital timer, plumb line, angle scale and vernier calipers. 4\. Review model and limits: For two-gate timing v\_average=s\_EF/t\_EF. For one-gate interruption v\_instantaneous≈d/t\_gate, provided speed changes little during beam interruption. The two quantities describe different intervals. 5\. Review available manipulation/precision controls: Drag the gates along the track and connect E/F to A/B; select MODE A↔B or A/B. Drag caliper jaws around the ball and read/enter d precisely; adjust track angle within supported bounds. 6\. Show Back to library, primary Start Guided (UC03.4.2) and bottom-right Open Lab (UC03.4.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.4.2 Perform the Guided Average and Instantaneous Speed experiment**

| Use case Name | UC03.4.2 \- Perform the Guided Average and Instantaneous Speed experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Measure average speed between two photogates and approximate instantaneous speed at a photogate using the ball diameter. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Two branches in this workbook entry: three confirmed two-gate trials and three confirmed single-gate trials. 2\. Mount and align the inclined track. Position E before F, connect E/F to the correct timer sockets and measure their separation s\_EF. 3\. Select MODE A↔B for the average-speed branch. Place the ball against the electromagnet and press Reset timer. 4\. Release the ball. The photogate events start and stop the digital timer automatically; read t\_EF without introducing a manual-stopwatch interval. 5\. Record or retry the reading. Complete three releases using the same track and gate positions for this branch. 6\. Open the instantaneous-speed branch. Measure the ball diameter d with the calipers and choose the single-gate timer MODE A or B matching the selected gate. 7\. Reset and release the ball; record its beam-interruption duration. Complete three releases at the same gate position. 8\. Confirm both branch tables, then inspect speed estimates and uncertainties in Results and submit the comparison. 9\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 10\. At UC03.4.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Average speed uses displacement along the measured interval and its elapsed time. A short beam-interruption interval approximates local speed. Timer mode determines what interval was measured. 11\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Wrong timer mode/socket, reversed two-gate order or an unaligned beam: disable release/recording and highlight the connection to correct. A2. d≤0, gate separation≤0 or t≤0: keep the reading provisional and show the invalid quantity. A3. A gate or track angle changes mid-run: stop that unconfirmed run and request a fresh release; retain confirmed series. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.4.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.4.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.4.3 Perform the Average and Instantaneous Speed experiment in Open Lab**

| Use case Name | UC03.4.3 \- Perform the Average and Instantaneous Speed experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Average and Instantaneous Speed apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Inclined track, steel ball, electromagnetic release, two photogates E/F, digital timer, plumb line, angle scale and vernier calipers. 3\. Operate supported controls freely between measurements: Drag the gates along the track and connect E/F to A/B; select MODE A↔B or A/B. Drag caliper jaws around the ball and read/enter d precisely; adjust track angle within supported bounds. 4\. Explore: Reposition gates, vary the track angle, select either timer mode, measure d and record valid releases in separately labeled branch/setup series. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.4.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Wrong timer mode/socket, reversed two-gate order or an unaligned beam: disable release/recording and highlight the connection to correct. A3. d≤0, gate separation≤0 or t≤0: keep the reading provisional and show the invalid quantity. A4. A gate or track angle changes mid-run: stop that unconfirmed run and request a fresh release; retain confirmed series. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.4.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.4.4 View and compare Average and Instantaneous Speed results**

| Use case Name | UC03.4.4 \- View and compare Average and Instantaneous Speed results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; branch; track angle (°); gate IDs/positions (m); s\_EF (m) or d (m); measured interval (s); derived speed (m/s); instrument resolution. 3\. Derive analysis from those same raw records: Calculate s\_EF/t\_EF and d/t\_gate in separate tables, with means and stated instrument/reading uncertainty. Never apply ball diameter to the two-gate interval or gate separation to one-gate interruption. 4\. Show graphs: Separate repeat-speed plots for each branch; optional speed versus gate position only for explicitly recorded position series. 5\. Allow compatible selection/comparison: Compare like branch/setup repeats first. Comparing average with local instantaneous speed must state the observation interval and ball acceleration; equality is not a required conclusion. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Average speed uses displacement along the measured interval and its elapsed time. A short beam-interruption interval approximates local speed. Timer mode determines what interval was measured. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.7 Free Fall Acceleration**

### **Use-case: UC03.5.1 View Free Fall Acceleration introduction**

| Use case Name | UC03.5.1 \- View Free Fall Acceleration introduction |
| :---- | :---- |
| Brief description | Estimate g from a body released from rest at measured drop heights and inspect the distance-time-squared relationship. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Estimate g from a body released from rest at measured drop heights and inspect the distance-time-squared relationship. 3\. Review apparatus: Vertical track and plumb line, steel cylinder, release mechanism, photogate and digital timer. 4\. Review model and limits: With release from rest, negligible drag and a timer measuring release-to-reference passage, s=gt²/2 and g=2s/t². The photogate reference and cylinder geometry must match the measured height. 5\. Review available manipulation/precision controls: Drag the photogate vertically, align the plumb line, read/set the release-to-trigger distance in m, and operate Reset and Release. 6\. Show Back to library, primary Start Guided (UC03.5.2) and bottom-right Open Lab (UC03.5.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.5.2 Perform the Guided Free Fall Acceleration experiment**

| Use case Name | UC03.5.2 \- Perform the Guided Free Fall Acceleration experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Estimate g from a body released from rest at measured drop heights and inspect the distance-time-squared relationship. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Five confirmed releases at each required height. Draft plan: two distinct positive heights in the configured track range; the workbook does not specify their numeric values or number of heights. 2\. Align the track vertically with the plumb reference. Place the cylinder at rest in the release mechanism. 3\. Position the photogate at the first assigned height and read s from the declared release/trigger references. Validate alignment and positive clearance. 4\. Select the release-to-gate timer mode and press Reset timer. Release the cylinder without an initial push. 5\. Read the automatic travel time, then Retry or Record trial. Repeat until five releases at this height are confirmed. 6\. Move the gate to the second configured height and perform the same five-release series. Record the actual height for every row. 7\. Open Results, compare g estimates and the s-versus-t² fit, and submit the model/measurement conclusion. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.5.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: For a release from rest, distance is proportional to t². Doubling drop height does not double fall time. A timing/height offset can bias the inferred g. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Cylinder path misses the beam or track is not vertical: keep Release disabled and show alignment feedback. A2. Release point, gate height or timer mode changes while falling: invalidate only the current unconfirmed run and reset safely. A3. Zero/negative s or t, or a gate-block duration used instead of flight time: do not calculate g; explain the required timing interval. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.5.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.5.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.5.3 Perform the Free Fall Acceleration experiment in Open Lab**

| Use case Name | UC03.5.3 \- Perform the Free Fall Acceleration experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Free Fall Acceleration apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Vertical track and plumb line, steel cylinder, release mechanism, photogate and digital timer. 3\. Operate supported controls freely between measurements: Drag the photogate vertically, align the plumb line, read/set the release-to-trigger distance in m, and operate Reset and Release. 4\. Explore: Select any supported height, release repeatedly and compare separate height series; retain alignment, timing-mode and valid-geometry checks. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.5.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Cylinder path misses the beam or track is not vertical: keep Release disabled and show alignment feedback. A3. Release point, gate height or timer mode changes while falling: invalidate only the current unconfirmed run and reset safely. A4. Zero/negative s or t, or a gate-block duration used instead of flight time: do not calculate g; explain the required timing interval. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.5.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.5.4 View and compare Free Fall Acceleration results**

| Use case Name | UC03.5.4 \- View and compare Free Fall Acceleration results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; height-series ID; s (m); flight time t (s); t² (s²); g\_estimate (m/s²); reference geometry and instrument resolution. 3\. Derive analysis from those same raw records: Calculate g\_i=2s\_i/t\_i². Report repeated-height means/scatter and fit s against t², whose slope is g/2 under the stated model. Report an intercept if fitted; do not force a zero intercept to hide an offset. 4\. Show graphs: s (m) versus t² (s²), measured points and fitted line; g estimates by height with uncertainty. 5\. Allow compatible selection/comparison: Compare g estimates across heights after accounting for timing reference and uncertainty. Do not average raw fall times from different heights. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): For a release from rest, distance is proportional to t². Doubling drop height does not double fall time. A timing/height offset can bias the inferred g. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.8 Resultant of Forces**

### **Use-case: UC03.6.1 View Resultant of Forces introduction**

| Use case Name | UC03.6.1 \- View Resultant of Forces introduction |
| :---- | :---- |
| Brief description | Determine the resultant of two concurrent forces and of two parallel forces acting in the same direction. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Determine the resultant of two concurrent forces and of two parallel forces acting in the same direction. 3\. Review apparatus: Steel board, magnets, rubber band and strings, spring balances, protractor and marker; parallel-force branch additionally uses a bar, weights and a sliding hook. 4\. Review model and limits: Concurrent: F²=F1²+F2²+2F1F2 cos α. Parallel, same direction: F=F1+F2 and F1d1=F2d2, where distances are from the resultant line of action. 5\. Review available manipulation/precision controls: Drag anchors and force directions on the board, rotate the protractor, adjust tensions/weights, drag the replacement-force hook and read exact N, ° and m controls. 6\. Show Back to library, primary Start Guided (UC03.6.2) and bottom-right Open Lab (UC03.6.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.6.2 Perform the Guided Resultant of Forces experiment**

| Use case Name | UC03.6.2 \- Perform the Guided Resultant of Forces experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Determine the resultant of two concurrent forces and of two parallel forces acting in the same direction. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Concurrent branch: at least three confirmed matched-position measurements. Parallel branch: draft minimum three different weight/position configurations; its count is not stated in the workbook. 2\. Select Concurrent forces, align strings in the board plane and centre the protractor at their meeting point. 3\. Apply F1 and F2, adjust the angle, and mark the equilibrium reference point A. Record both balance readings and α. 4\. Replace the two pulls with one spring balance. Adjust its direction and magnitude until the same point A is restored, then record the measured resultant. 5\. Repeat for at least three assigned force/angle settings; keep each pair and its matched replacement reading together. 6\. Select Parallel forces. Hang the assigned weights at the bar ends and mark the initial level position. 7\. Move the combined weights to the sliding hook and adjust its position until the bar returns to the marked level position. 8\. Record F1, F2, resultant F and distances d1/d2 for the configured parallel-force series. 9\. Open the two separate result sections and conclude how vector addition and moment balance determine the resultant. 10\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 11\. At UC03.6.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Concurrent force addition depends on the included angle. Same-direction parallel forces add in magnitude, while their line of action follows moment balance. 12\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Strings leave the board plane or the protractor is off-centre: prevent confirmation and show the misalignment. A2. Replacement force does not restore the marked point/bar position: keep the measurement provisional and allow adjustment. A3. Parallel branch uses opposing force directions or an undefined distance ratio: show that the selected procedure is for same-direction forces; do not apply its formula silently. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.6.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.6.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.6.3 Perform the Resultant of Forces experiment in Open Lab**

| Use case Name | UC03.6.3 \- Perform the Resultant of Forces experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Resultant of Forces apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Steel board, magnets, rubber band and strings, spring balances, protractor and marker; parallel-force branch additionally uses a bar, weights and a sliding hook. 3\. Operate supported controls freely between measurements: Drag anchors and force directions on the board, rotate the protractor, adjust tensions/weights, drag the replacement-force hook and read exact N, ° and m controls. 4\. Explore: Choose either supported branch freely; move force anchors or the bar hook, vary loads and record matched-equilibrium configurations without an assigned order. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.6.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Strings leave the board plane or the protractor is off-centre: prevent confirmation and show the misalignment. A3. Replacement force does not restore the marked point/bar position: keep the measurement provisional and allow adjustment. A4. Parallel branch uses opposing force directions or an undefined distance ratio: show that the selected procedure is for same-direction forces; do not apply its formula silently. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.6.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.6.4 View and compare Resultant of Forces results**

| Use case Name | UC03.6.4 \- View and compare Resultant of Forces results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; branch; F1/F2/F\_measured (N); concurrent α (°) and resultant direction; or parallel application positions and d1/d2 (m); equilibrium-match state. 3\. Derive analysis from those same raw records: Concurrent: compare measured resultant with vector prediction and direction. Parallel: compare F with F1+F2 and moments F1d1 with F2d2; zero-denominator ratios are undefined, not zero. 4\. Show graphs: Concurrent vector diagram and measured/predicted F by setting; parallel force-position diagram and opposing moment comparison. 5\. Allow compatible selection/comparison: Compare only the same branch and declared equilibrium reference. Keep force magnitudes, directions and application positions visible. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Concurrent force addition depends on the included angle. Same-direction parallel forces add in magnitude, while their line of action follows moment balance. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.9 Momentum in Collisions**

### **Use-case: UC03.7.1 View Momentum in Collisions introduction**

| Use case Name | UC03.7.1 \- View Momentum in Collisions introduction |
| :---- | :---- |
| Brief description | Measure signed cart velocities before and after sticking and separating collisions and examine momentum conservation for an approximately isolated system. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Measure signed cart velocities before and after sticking and separating collisions and examine momentum conservation for an approximately isolated system. 3\. Review apparatus: Level air track and air supply, two carts with flags and collision attachments, two photogates, digital timer and balance. 4\. Review model and limits: v=s\_flag/t with sign from travel direction; p=mv. Compare total signed momentum before and after. Near-isolation does not imply kinetic energy is conserved in every collision. 5\. Review available manipulation/precision controls: Drag carts and photogates, adjust track level and air supply, weigh each complete cart, set flag lengths precisely, and select sticking or separating attachments. 6\. Show Back to library, primary Start Guided (UC03.7.2) and bottom-right Open Lab (UC03.7.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.7.2 Perform the Guided Momentum in Collisions experiment**

| Use case Name | UC03.7.2 \- Perform the Guided Momentum in Collisions experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Measure signed cart velocities before and after sticking and separating collisions and examine momentum conservation for an approximately isolated system. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Both collision branches required. Draft minimum three confirmed valid collisions per branch, with at least one direction-sensitive comparison; repeat count is proposed, not specified in the workbook. 2\. Level the track, enable the air supply, weigh both assembled carts and measure each interruption flag length. 3\. Place the gates so their before/after passages can be assigned to the correct cart. Declare the positive track direction and verify the event labels. 4\. Choose the separating-collision attachments, position carts and reset the timer. Apply the assigned launch condition. 5\. Run the collision and capture the valid before/after gate events. Inspect cart identity and direction before confirming the snapshot. 6\. Repeat the required separating-collision trials, keeping masses and flags associated with their cart IDs. 7\. Fit the sticking attachments and reweigh if the assembled masses change. Run and record the sticking-collision series, including the common final velocity. 8\. Open Results and compare total signed momenta and, separately, kinetic energies. Submit the isolation/conservation conclusions. 9\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 10\. At UC03.7.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Momentum is a signed/vector quantity. Approximate conservation requires small external impulse. Sticking collisions need not conserve kinetic energy. 11\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Air supply off or track not level: block the assigned measurement and prompt apparatus preparation. A2. Overlapping/missing gate events or unidentified cart/direction: do not infer an arbitrary velocity; allow a fresh trial. A3. Zero flag duration, collision outside the observed region or a mass changed without reweighing: reject the provisional record and identify the cause. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.7.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.7.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.7.3 Perform the Momentum in Collisions experiment in Open Lab**

| Use case Name | UC03.7.3 \- Perform the Momentum in Collisions experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Momentum in Collisions apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Level air track and air supply, two carts with flags and collision attachments, two photogates, digital timer and balance. 3\. Operate supported controls freely between measurements: Drag carts and photogates, adjust track level and air supply, weigh each complete cart, set flag lengths precisely, and select sticking or separating attachments. 4\. Explore: Choose attachments, masses and supported launch directions; arrange gates and record valid collisions of either type in arbitrary order. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.7.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Air supply off or track not level: block the assigned measurement and prompt apparatus preparation. A3. Overlapping/missing gate events or unidentified cart/direction: do not infer an arbitrary velocity; allow a fresh trial. A4. Zero flag duration, collision outside the observed region or a mass changed without reweighing: reject the provisional record and identify the cause. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.7.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.7.4 View and compare Momentum in Collisions results**

| Use case Name | UC03.7.4 \- View and compare Momentum in Collisions results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; collision type; positive-axis definition; m1/m2 (kg); flag lengths (m); signed v1/v2 before and after (m/s); gate times (s); total p before/after (kg·m/s). 3\. Derive analysis from those same raw records: Use the event-associated flag lengths and velocity signs to calculate p\_before and p\_after. Show their difference with uncertainty; use an absolute comparison near zero total momentum. Compute kinetic energies separately, never as proof of momentum conservation. 4\. Show graphs: Signed momentum components and total before/after each collision; separate kinetic-energy comparison, with collision type in the legend. 5\. Allow compatible selection/comparison: Compare trials sharing a defined cart system and axis; distinguish sticking from separating collisions and changed masses/launch conditions. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Momentum is a signed/vector quantity. Approximate conservation requires small external impulse. Sticking collisions need not conserve kinetic energy. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.10 Sound Frequency**

### **Use-case: UC03.8.1 View Sound Frequency introduction**

| Use case Name | UC03.8.1 \- View Sound Frequency introduction |
| :---- | :---- |
| Brief description | Use a microphone and oscilloscope to measure a tuning-fork period and infer its frequency. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Use a microphone and oscilloscope to measure a tuning-fork period and infer its frequency. 3\. Review apparatus: Tuning fork and rubber hammer, microphone and amplifier, oscilloscope and leads. 4\. Review model and limits: For a stable periodic waveform f=1/T. Horizontal time scale determines period; vertical gain changes displayed amplitude, not the physical frequency. 5\. Review available manipulation/precision controls: Drag the microphone relative to the fork, strike the fork, connect the signal path, adjust time/div and volts/div, trigger/hold the display and position period cursors. 6\. Show Back to library, primary Start Guided (UC03.8.2) and bottom-right Open Lab (UC03.8.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.8.2 Perform the Guided Sound Frequency experiment**

| Use case Name | UC03.8.2 \- Perform the Guided Sound Frequency experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Use a microphone and oscilloscope to measure a tuning-fork period and infer its frequency. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft minimum three independent strikes with confirmed period readings for the assigned fork. The workbook specifies comparison with its label but no repeat count. 2\. Connect the microphone through the amplifier to the oscilloscope and place it approximately 20 cm from the tuning fork. 3\. Select AUTO trigger, strike the fork with the rubber hammer and observe the waveform. 4\. Adjust volts/div to avoid clipping and time/div so several cycles are visible; wait for a stable trigger. 5\. Hold the waveform and place two cursors on equivalent phase points. Read the time separation across one or more complete cycles and identify that cycle count. 6\. Record Δt, cycle count n and T=Δt/n, then repeat the required independent strikes rather than duplicating one saved waveform. 7\. Open Results, compare f=1/T with the fork label and submit the time-scale/frequency interpretation. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.8.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Period is the duration of a full cycle; frequency is its reciprocal. Horizontal and vertical oscilloscope scales control different displayed quantities. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Microphone disconnected, low signal/noise or clipped/unstable trace: allow gain/position/trigger adjustment and keep Record disabled. A2. Cursors select unlike phase points, n is not a positive integer or Δt≤0: explain the period selection and do not calculate f. A3. Changing time/div on a held trace must update its calibrated axis; never reinterpret the same divisions using an unrelated scale. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.8.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.8.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.8.3 Perform the Sound Frequency experiment in Open Lab**

| Use case Name | UC03.8.3 \- Perform the Sound Frequency experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Sound Frequency apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Tuning fork and rubber hammer, microphone and amplifier, oscilloscope and leads. 3\. Operate supported controls freely between measurements: Drag the microphone relative to the fork, strike the fork, connect the signal path, adjust time/div and volts/div, trigger/hold the display and position period cursors. 4\. Explore: Choose supported forks, microphone positions and scope scales, strike and capture freely, and record valid cursor measurements without a fixed strike count. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.8.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Microphone disconnected, low signal/noise or clipped/unstable trace: allow gain/position/trigger adjustment and keep Record disabled. A3. Cursors select unlike phase points, n is not a positive integer or Δt≤0: explain the period selection and do not calculate f. A4. Changing time/div on a held trace must update its calibrated axis; never reinterpret the same divisions using an unrelated scale. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.8.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.8.4 View and compare Sound Frequency results**

| Use case Name | UC03.8.4 \- View and compare Sound Frequency results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; fork ID and labeled f (Hz); microphone position; time/div (s/div); cursor Δt (s); n; T (s); measured f (Hz); trace/trigger quality. 3\. Derive analysis from those same raw records: T=Δt/n and f=n/Δt. Compare with the labeled frequency using instrument/cursor uncertainty; distinguish a label/reference from an observed value. 4\. Show graphs: Captured microphone signal versus calibrated time, plus measured frequency by independent strike with the labeled reference. 5\. Allow compatible selection/comparison: Compare repeated strikes of the same fork, or separate fork series with IDs shown. A gain adjustment alone must not be interpreted as a frequency change. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Period is the duration of a full cycle; frequency is its reciprocal. Horizontal and vertical oscilloscope scales control different displayed quantities. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.11 Speed of Sound by Resonance**

### **Use-case: UC03.9.1 View Speed of Sound by Resonance introduction**

| Use case Name | UC03.9.1 \- View Speed of Sound by Resonance introduction |
| :---- | :---- |
| Brief description | Find two adjacent resonant air-column lengths at a known frequency and estimate the speed of sound. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Find two adjacent resonant air-column lengths at a known frequency and estimate the speed of sound. 3\. Review apparatus: Adjustable air-column tube with piston and ruler; signal generator and speaker, or a tuning fork and rubber hammer. 4\. Review model and limits: For adjacent resonances of the same supported tube mode and frequency, λ=2(l2−l1), v=2f(l2−l1). Using the difference reduces a shared end-correction offset. 5\. Review available manipulation/precision controls: Drag the piston, use precise length input/readout, adjust source frequency and amplitude, and mark observed loudness maxima. 6\. Show Back to library, primary Start Guided (UC03.9.2) and bottom-right Open Lab (UC03.9.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.9.2 Perform the Guided Speed of Sound by Resonance experiment**

| Use case Name | UC03.9.2 \- Perform the Guided Speed of Sound by Resonance experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Find two adjacent resonant air-column lengths at a known frequency and estimate the speed of sound. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Three confirmed pairs of adjacent resonances at one assigned frequency, as stated in the workbook. 2\. Select the supported sound source, set/read its frequency f and place it at the tube opening with usable loudness. 3\. Move the piston slowly through the allowed range and listen for the first observed loudness maximum. Mark l1 using the ruler. 4\. Continue in the same direction to the next adjacent maximum without changing frequency. Mark l2. 5\. Inspect the two marked positions and source frequency, then Retry pair or Record pair. The system must not select resonance positions automatically in place of observation. 6\. Repeat until three resonance pairs are confirmed. Retain the same frequency and distinguish each independent search. 7\. Open Results, calculate wavelength and speed with uncertainty and submit the adjacent-resonance interpretation. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.9.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Successive resonant lengths differ by half a wavelength for the declared tube model. Frequency and wavelength together determine speed; loudness alone is not speed. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. l2≤l1, missing frequency or a frequency changed between marks: block confirmation and request a new pair. A2. A non-adjacent resonance is selected or the source is inaudible/clipped: explain how to search again rather than silently divide by an assumed mode number. A3. Millimetre ruler readings must be converted to metres before v is calculated; retain original display units in the row metadata. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.9.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.9.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.9.3 Perform the Speed of Sound by Resonance experiment in Open Lab**

| Use case Name | UC03.9.3 \- Perform the Speed of Sound by Resonance experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Speed of Sound by Resonance apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Adjustable air-column tube with piston and ruler; signal generator and speaker, or a tuning fork and rubber hammer. 3\. Operate supported controls freely between measurements: Drag the piston, use precise length input/readout, adjust source frequency and amplitude, and mark observed loudness maxima. 4\. Explore: Vary supported source frequency, piston position and source choice, mark resonance pairs and compare valid series without a three-pair requirement. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.9.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. l2≤l1, missing frequency or a frequency changed between marks: block confirmation and request a new pair. A3. A non-adjacent resonance is selected or the source is inaudible/clipped: explain how to search again rather than silently divide by an assumed mode number. A4. Millimetre ruler readings must be converted to metres before v is calculated; retain original display units in the row metadata. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.9.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.9.4 View and compare Speed of Sound by Resonance results**

| Use case Name | UC03.9.4 \- View and compare Speed of Sound by Resonance results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; source ID; f (Hz); l1/l2 (m); Δl (m); λ (m); v (m/s); frequency/length uncertainty; declared air conditions if available. 3\. Derive analysis from those same raw records: Δl=l2−l1, λ=2Δl and v=2fΔl. Propagate stated length and frequency uncertainty under the teaching convention. Compare references only for specified temperature/conditions, not an unconditional fixed sound speed. 4\. Show graphs: Observed resonance marks versus tube length and measured v by pair, with mean/uncertainty. Loudness is qualitative unless a calibrated level is supplied. 5\. Allow compatible selection/comparison: Compare same-frequency pair repeats; separate changed-frequency or changed-air-condition series and retain their assumptions. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Successive resonant lengths differ by half a wavelength for the declared tube model. Frequency and wavelength together determine speed; loudness alone is not speed. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.12 Battery EMF and Internal Resistance**

### **Use-case: UC03.10.1 View Battery EMF and Internal Resistance introduction**

| Use case Name | UC03.10.1 \- View Battery EMF and Internal Resistance introduction |
| :---- | :---- |
| Brief description | Estimate the EMF and internal resistance of an old and a new cell from terminal voltage-current graphs. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Estimate the EMF and internal resistance of an old and a new cell from terminal voltage-current graphs. 3\. Review apparatus: Old/new 1.5 V cells, 100 Ω rheostat, two digital multimeters, protective resistor R0, switch, wires and circuit board. 4\. Review model and limits: Terminal relation U=E−rI for the declared cell model. Graph intercept at I=0 estimates E; its negative slope estimates r. Current must be in A for resistance in Ω. 5\. Review available manipulation/precision controls: Connect terminals directly in 3D, place ammeter in series and voltmeter across the cell, drag/set the rheostat, operate the switch and select fit points on U-I graphs. 6\. Show Back to library, primary Start Guided (UC03.10.2) and bottom-right Open Lab (UC03.10.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.10.2 Perform the Guided Battery EMF and Internal Resistance experiment**

| Use case Name | UC03.10.2 \- Perform the Guided Battery EMF and Internal Resistance experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Estimate the EMF and internal resistance of an old and a new cell from terminal voltage-current graphs. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Five decreasing-rheostat measurements for the old cell, starting at 100 Ω, then five for the new cell; workbook and local Bài 26 transcript agree on the count. 2\. Select the old cell, connect the protective resistor and meters correctly and set the rheostat to 100 Ω while the switch is open. 3\. Validate meter mode/range, polarity, complete circuit and protective load before enabling the switch. 4\. Close the switch, wait for a valid reading, record terminal U and I, then open the switch. Keep the loaded interval short. 5\. Decrease the rheostat as assigned and repeat four further times, yielding five distinct-current snapshots for the old cell. 6\. With the switch open, replace the cell with the new cell and restore the rheostat to 100 Ω. Repeat the five-measurement series. 7\. Open Results, fit U against I for each cell and extend the fitted line to its U-axis intercept. 8\. Choose two distinct-current points on each fitted line, calculate r and inspect graph-based uncertainty; submit the cell-model conclusions. 9\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 10\. At UC03.10.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Terminal voltage under load differs from EMF in the internal-resistance model. Intercept and slope encode different parameters. The data, rather than the old/new label, determine their estimated values. 11\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Short circuit, missing protective resistor, incorrect meter wiring/range or an excessive current: refuse switch closure and highlight the required fix. A2. Changing cell/wires while loaded: request switch open first; never alter already recorded rows. A3. Fit has fewer than two distinct currents or selected fit points share I: do not calculate slope/r; keep the raw table. A4. A nonnegative fitted U-I slope is inconsistent with the stated positive-r model; flag the data/model issue rather than silently forcing a positive r. A5. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A6. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A7. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.10.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.10.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.10.3 Perform the Battery EMF and Internal Resistance experiment in Open Lab**

| Use case Name | UC03.10.3 \- Perform the Battery EMF and Internal Resistance experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Battery EMF and Internal Resistance apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Old/new 1.5 V cells, 100 Ω rheostat, two digital multimeters, protective resistor R0, switch, wires and circuit board. 3\. Operate supported controls freely between measurements: Connect terminals directly in 3D, place ammeter in series and voltmeter across the cell, drag/set the rheostat, operate the switch and select fit points on U-I graphs. 4\. Explore: Choose either cell and supported loads, wire and operate the validated circuit, record arbitrary valid load points and fit only adequately sampled individual-cell series. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.10.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Short circuit, missing protective resistor, incorrect meter wiring/range or an excessive current: refuse switch closure and highlight the required fix. A3. Changing cell/wires while loaded: request switch open first; never alter already recorded rows. A4. Fit has fewer than two distinct currents or selected fit points share I: do not calculate slope/r; keep the raw table. A5. A nonnegative fitted U-I slope is inconsistent with the stated positive-r model; flag the data/model issue rather than silently forcing a positive r. A6. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A7. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.10.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.10.4 View and compare Battery EMF and Internal Resistance results**

| Use case Name | UC03.10.4 \- View and compare Battery EMF and Internal Resistance results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; cell ID (old/new); rheostat R (Ω); protection R0 (Ω); U (V); I (mA and SI A); meter range/resolution; fitted E (V) and r (Ω) by series. 3\. Derive analysis from those same raw records: Fit U=E−rI separately per cell. E=U-axis intercept and r=(UM−UN)/(IN−IM) using points on the fitted line and I in A. Report fit/graph uncertainty separately from raw observations; do not prescribe old/new numerical outcomes before measuring. 4\. Show graphs: Separate old/new U-I scatter and fit lines with intercepts and selected M/N points, then E/r comparison with uncertainty. 5\. Allow compatible selection/comparison: Compare old/new cell estimates under stated load/meter conditions; never mix both cells into one fit. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Terminal voltage under load differs from EMF in the internal-resistance model. Intercept and slope encode different parameters. The data, rather than the old/new label, determine their estimated values. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.13 Heat Capacity of Water**

### **Use-case: UC03.11.1 View Specific Heat Capacity of Water introduction**

| Use case Name | UC03.11.1 \- View Specific Heat Capacity of Water introduction |
| :---- | :---- |
| Brief description | Estimate water specific heat capacity from electrical heating, mass and the temperature-time change. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Estimate water specific heat capacity from electrical heating, mass and the temperature-time change. 3\. Review apparatus: Water calorimeter, electrical heater, thermometer, power measurement/timer and a measured or supplied water mass with its provenance. 4\. Review model and limits: Under declared negligible heat loss and calorimeter/heater heat-capacity assumptions, c=Q/(mΔθ), with Q=P\_average Δt for approximately constant measured power. 5\. Review available manipulation/precision controls: Add/set water mass, place the probe and heater, switch heating, read power/time/temperature, and position analysis cursors on the temperature-time graph. 6\. Show Back to library, primary Start Guided (UC03.11.2) and bottom-right Open Lab (UC03.11.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.11.2 Perform the Guided Specific Heat Capacity of Water experiment**

| Use case Name | UC03.11.2 \- Perform the Guided Specific Heat Capacity of Water experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Estimate water specific heat capacity from electrical heating, mass and the temperature-time change. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft: one adequately sampled heating run with at least five confirmed time-temperature-power samples, plus a second mass/run for comparison. The workbook does not fix the sample or run count. 2\. Provide the measured water mass in kg with its measurement source. Place the heater and probe in the water and declare the thermal-model assumptions. 3\. Check that the water covers the heater, power is within the supported range and initial temperature is available. 4\. Start the power/timer together and observe temperature and actual power. Record the configured time-temperature-power samples while heating remains below boiling. 5\. Stop heating and confirm the run, preserving the sampled trace and instrument metadata. Retry affects only the unconfirmed run. 6\. Repeat the configured comparison run with its own water mass and initial state. 7\. Open Results, fit the eligible heating segment and select two analysis points M/N. Calculate c, discuss uncertainty/heat losses and submit conclusions. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.11.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Energy required for a temperature rise depends on mass and specific heat. Electrical input equals water heat gain only under the declared energy-loss assumptions. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Missing/nonpositive mass, dry/exposed heater, missing probe or unsupported power: keep heating disabled and identify the preparation issue. A2. No positive temperature/time interval or a boiling/phase-change segment: disable c for that interval and let the user select a valid heating segment. A3. Power is materially variable: use recorded integrated energy if supported; otherwise label the constant-power estimate inapplicable instead of substituting a nominal power. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.11.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.11.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.11.3 Perform the Specific Heat Capacity of Water experiment in Open Lab**

| Use case Name | UC03.11.3 \- Perform the Specific Heat Capacity of Water experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Specific Heat Capacity of Water apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Water calorimeter, electrical heater, thermometer, power measurement/timer and a measured or supplied water mass with its provenance. 3\. Operate supported controls freely between measurements: Add/set water mass, place the probe and heater, switch heating, read power/time/temperature, and position analysis cursors on the temperature-time graph. 4\. Explore: Choose supported masses, initial temperatures and heating powers; record/stop runs freely and analyse valid sub-boiling intervals without a prescribed sample checklist. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.11.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Missing/nonpositive mass, dry/exposed heater, missing probe or unsupported power: keep heating disabled and identify the preparation issue. A3. No positive temperature/time interval or a boiling/phase-change segment: disable c for that interval and let the user select a valid heating segment. A4. Power is materially variable: use recorded integrated energy if supported; otherwise label the constant-power estimate inapplicable instead of substituting a nominal power. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.11.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.11.4 View and compare Specific Heat Capacity of Water results**

| Use case Name | UC03.11.4 \- View and compare Specific Heat Capacity of Water results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Run; sample; mode; water mass m (kg); elapsed t (s); temperature θ (°C); measured P (W); selected interval; declared thermal assumptions; c (J/(kg·K)). 3\. Derive analysis from those same raw records: c=P\_average(tN−tM)/\[m(θN−θM)\] only for the stated constant-power model; use integrated recorded energy when available. A °C temperature difference equals the same K difference. Show estimated uncertainty and unaccounted heat-capacity/heat-loss limitations. 4\. Show graphs: Temperature versus time with chosen eligible segment and fit points; derived c estimates by run and declared reference if available. 5\. Allow compatible selection/comparison: Compare estimates from different water masses/powers only with their model and initial-state metadata. Do not fit unrelated runs as one continuous heating trace. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Energy required for a temperature rise depends on mass and specific heat. Electrical input equals water heat gain only under the declared energy-loss assumptions. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.14 Latent Heat of Fusion of Ice**

### **Use-case: UC03.12.1 View Specific Latent Heat of Fusion of Ice introduction**

| Use case Name | UC03.12.1 \- View Specific Latent Heat of Fusion of Ice introduction |
| :---- | :---- |
| Brief description | Identify the melting interval and estimate the energy per unit mass used for ice fusion. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Identify the melting interval and estimate the energy per unit mass used for ice fusion. 3\. Review apparatus: Ice and calorimeter, electrical heater, thermometer, measured ice mass and power/timer. 4\. Review model and limits: Q\_melting=mλ. Electrical energy over the actual melting interval may approximate Q\_melting only under declared loss/container assumptions; warming ice before melting must not be counted as latent heat. 5\. Review available manipulation/precision controls: Load measured ice, position heater/probe, start/stop heating, read power and temperature, and mark phase-interval boundaries and the graph-segment intersection. 6\. Show Back to library, primary Start Guided (UC03.12.2) and bottom-right Open Lab (UC03.12.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.12.2 Perform the Guided Specific Latent Heat of Fusion of Ice experiment**

| Use case Name | UC03.12.2 \- Perform the Guided Specific Latent Heat of Fusion of Ice experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Identify the melting interval and estimate the energy per unit mass used for ice fusion. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft: one complete recorded melting/heating trace and at least two confirmable analysis segments around melting completion. The workbook does not fix repeat count. 2\. Record ice mass and initial thermal state. For the proposed simplified route, prepare ice at the melting temperature; otherwise explicitly record the prior warming segment. 3\. Place heater/probe and verify supported power. Declare what calorimeter/heat-loss terms are neglected or corrected. 4\. Start heating and collect temperature, time and measured power through the melting interval and subsequent liquid warming. 5\. Stop heating and confirm the full trace, retaining the initial state and the observable phase-transition evidence. 6\. Open Results and fit the melting/post-melting segments. Locate the melting-completion intersection M and identify the start of melting independently. 7\. Calculate the energy only over that phase interval, estimate λ when the assumptions are valid and submit the energy/phase-change conclusions. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.12.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Heat supplied during melting changes phase without requiring a temperature rise in the ideal phase-change model. Latent heat excludes prior warming and depends on a correctly identified melting interval. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Initial ice temperature/melting start is unknown: preserve the trace but mark λ unavailable until the interval/correction is defined. A2. No identifiable phase interval or unstable segment fit: request better selection or a new run; do not invent an intersection. A3. m≤0, nonpositive interval or missing power history: block the numerical estimate and explain the missing physical input. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.12.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.12.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.12.3 Perform the Specific Latent Heat of Fusion of Ice experiment in Open Lab**

| Use case Name | UC03.12.3 \- Perform the Specific Latent Heat of Fusion of Ice experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Specific Latent Heat of Fusion of Ice apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Ice and calorimeter, electrical heater, thermometer, measured ice mass and power/timer. 3\. Operate supported controls freely between measurements: Load measured ice, position heater/probe, start/stop heating, read power and temperature, and mark phase-interval boundaries and the graph-segment intersection. 4\. Explore: Choose supported ice mass, initial state and power, record free heating traces and select physically valid melting intervals without Guided prompts. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.12.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Initial ice temperature/melting start is unknown: preserve the trace but mark λ unavailable until the interval/correction is defined. A3. No identifiable phase interval or unstable segment fit: request better selection or a new run; do not invent an intersection. A4. m≤0, nonpositive interval or missing power history: block the numerical estimate and explain the missing physical input. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.12.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.12.4 View and compare Specific Latent Heat of Fusion of Ice results**

| Use case Name | UC03.12.4 \- View and compare Specific Latent Heat of Fusion of Ice results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Run; mode; ice mass m (kg); initial state; t (s); θ (°C); measured P (W); melting-start/end times; selected fits; Q\_melting (J); λ (J/kg) when valid. 3\. Derive analysis from those same raw records: For valid approximately constant power, λ=P\_average(t\_melting\_end−t\_melting\_start)/m. The workbook expression P\_average·tM/m is applicable only if the clock origin is the melting start. Do not include preheating energy or copy the workbook example value as a calibration target. 4\. Show graphs: Temperature versus time with phase interval, fitted segments/intersection and the energy integration interval clearly distinguished. 5\. Allow compatible selection/comparison: Compare eligible melting runs with separate masses, initial states and correction assumptions; flag estimates based on unresolved intervals. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Heat supplied during melting changes phase without requiring a temperature rise in the ideal phase-change model. Latent heat excludes prior warming and depends on a correctly identified melting interval. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.15 Latent Heat of Vaporization of Water**

### **Use-case: UC03.13.1 View Specific Latent Heat of Vaporization of Water introduction**

| Use case Name | UC03.13.1 \- View Specific Latent Heat of Vaporization of Water introduction |
| :---- | :---- |
| Brief description | Estimate water vaporization energy per unit mass from steady-boiling mass loss and electrical energy. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Estimate water vaporization energy per unit mass from steady-boiling mass loss and electrical energy. 3\. Review apparatus: Water calorimeter, electrical heater, power/timer and balance measuring the water/apparatus mass. 4\. Review model and limits: During the declared steady-boiling interval, Q=m\_vaporized L. With approximately constant measured power, L=P\_average Δt/Δm, subject to heat-loss assumptions. 5\. Review available manipulation/precision controls: Set water quantity, tare/read the balance, place heater, start/stop heating, monitor boiling, and position two graph cursors on mass-time data. 6\. Show Back to library, primary Start Guided (UC03.13.2) and bottom-right Open Lab (UC03.13.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.13.2 Perform the Guided Specific Latent Heat of Vaporization of Water experiment**

| Use case Name | UC03.13.2 \- Perform the Guided Specific Latent Heat of Vaporization of Water experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Estimate water vaporization energy per unit mass from steady-boiling mass loss and electrical energy. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft: one steady-boiling run with at least five confirmed mass-time-power samples and one selected positive-mass-loss interval. The workbook does not state a mandatory repeat count. 2\. Prepare water and heater, identify the balance tare/apparatus mass, and confirm that enough water covers the heater. 3\. Begin heating and observe the warm-up. Do not count warm-up energy as vaporization energy. 4\. When steady boiling is established, start the recorded analysis interval and collect mass, time and actual power samples. 5\. Stop heating before the heater becomes exposed, and confirm the mass-time trace and boiling-state metadata. 6\. Open Results, fit the steady-boiling mass-loss line and select points P/Q with later time and lower mass. 7\. Calculate L from input energy and lost water mass, inspect uncertainty/heat losses and submit the phase-change conclusions. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.13.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Vaporization energy is associated with mass changing phase. A steady boiling temperature does not imply zero energy input. Warm-up and vaporization require different energy accounting. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Balance not tared, heater not submerged or water insufficient: keep heating/recording unavailable as appropriate and show the correction. A2. Selected interval includes warm-up, splashing/spillage or missing mass readings: exclude it from the simple vaporization estimate and explain the cause. A3. Δm≤0 or Δt≤0: do not divide or produce a numerical L; retain the trace and allow a new interval. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.13.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.13.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.13.3 Perform the Specific Latent Heat of Vaporization of Water experiment in Open Lab**

| Use case Name | UC03.13.3 \- Perform the Specific Latent Heat of Vaporization of Water experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Specific Latent Heat of Vaporization of Water apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Water calorimeter, electrical heater, power/timer and balance measuring the water/apparatus mass. 3\. Operate supported controls freely between measurements: Set water quantity, tare/read the balance, place heater, start/stop heating, monitor boiling, and position two graph cursors on mass-time data. 4\. Explore: Vary supported water masses and power, record heating/boiling traces and analyse valid mass-loss intervals without a required sample sequence. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.13.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Balance not tared, heater not submerged or water insufficient: keep heating/recording unavailable as appropriate and show the correction. A3. Selected interval includes warm-up, splashing/spillage or missing mass readings: exclude it from the simple vaporization estimate and explain the cause. A4. Δm≤0 or Δt≤0: do not divide or produce a numerical L; retain the trace and allow a new interval. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.13.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.13.4 View and compare Specific Latent Heat of Vaporization of Water results**

| Use case Name | UC03.13.4 \- View and compare Specific Latent Heat of Vaporization of Water results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Run; mode; balance/tare metadata; t (s); water or total mass with tare (kg); θ/boiling-state indicator; measured P (W); Δm (kg); selected interval; L (J/kg). 3\. Derive analysis from those same raw records: Δm=mP−mQ and Δt=tQ−tP; L=P\_average Δt/Δm for the eligible constant-power interval. Use recorded energy integration if supported. State heat-loss assumptions and distinguish evaporation mass loss from accidental spillage. 4\. Show graphs: Mass versus time with eligible steady-boiling fit and selected points; optional temperature-time trace marking warm-up versus boiling. 5\. Allow compatible selection/comparison: Compare independent steady-boiling runs and their powers/assumptions. Do not pool warm-up and boiling samples in a single latent-heat fit. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Vaporization energy is associated with mass changing phase. A steady boiling temperature does not imply zero energy input. Warm-up and vaporization require different energy accounting. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.16 Boyle's Law**

### **Use-case: UC03.14.1 View Boyle's Law introduction**

| Use case Name | UC03.14.1 \- View Boyle's Law introduction |
| :---- | :---- |
| Brief description | Investigate pressure-volume dependence for a fixed amount of gas at approximately constant temperature. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Investigate pressure-volume dependence for a fixed amount of gas at approximately constant temperature. 3\. Review apparatus: Graduated transparent cylinder, movable piston, pressure gauge, stand and scale; temperature-equilibrium indicator in the proposed workspace. 4\. Review model and limits: For fixed gas amount and temperature, p\_absolute V is constant. Gauge pressure requires a stated atmospheric-pressure conversion before the law is evaluated. 5\. Review available manipulation/precision controls: Drag the piston slowly, read/set volume within cylinder bounds, inspect the gauge and equilibrium indicator, and mark/record settled gas states. 6\. Show Back to library, primary Start Guided (UC03.14.2) and bottom-right Open Lab (UC03.14.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.14.2 Perform the Guided Boyle's Law experiment**

| Use case Name | UC03.14.2 \- Perform the Guided Boyle's Law experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Investigate pressure-volume dependence for a fixed amount of gas at approximately constant temperature. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft minimum five distinct settled volumes for a single sealed gas sample. The workbook lists a p-V table without a fixed point count. 2\. Assemble and seal the cylinder, declare the fixed gas sample and identify whether the gauge reports absolute or relative pressure. 3\. Read the initial volume, pressure and thermal-equilibrium state. Convert all calculation quantities to SI. 4\. Move the piston slowly to the first assigned volume and wait for temperature to return to the declared reference condition. 5\. Record the settled pressure-volume pair. Repeat for the configured distinct volumes without opening the gas container. 6\. Confirm the series and open Results to inspect pV and the p-versus-1/V relation. 7\. Submit conclusions about inverse proportionality and the roles of fixed temperature and gas amount. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.14.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: At constant temperature and fixed gas amount, pressure is inversely proportional to volume. Absolute pressure, not an unconverted gauge reading, belongs in pV. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Piston outside limits, V≤0 or nonpositive absolute pressure: block that state and retain the last valid one. A2. Fast compression/expansion leaves temperature unsettled: allow relaxation but disable confirmation as an isothermal sample until eligible. A3. Seal opened, gas leaked or atmospheric reference missing for a gauge reading: start a separate series or mark analysis unavailable; do not silently assume fixed gas amount/absolute pressure. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.14.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.14.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.14.3 Perform the Boyle's Law experiment in Open Lab**

| Use case Name | UC03.14.3 \- Perform the Boyle's Law experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Boyle's Law apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Graduated transparent cylinder, movable piston, pressure gauge, stand and scale; temperature-equilibrium indicator in the proposed workspace. 3\. Operate supported controls freely between measurements: Drag the piston slowly, read/set volume within cylinder bounds, inspect the gauge and equilibrium indicator, and mark/record settled gas states. 4\. Explore: Move the piston to arbitrary supported volumes, wait for valid states, change supported initial gas conditions between separate series and record without the Guided volume checklist. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.14.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Piston outside limits, V≤0 or nonpositive absolute pressure: block that state and retain the last valid one. A3. Fast compression/expansion leaves temperature unsettled: allow relaxation but disable confirmation as an isothermal sample until eligible. A4. Seal opened, gas leaked or atmospheric reference missing for a gauge reading: start a separate series or mark analysis unavailable; do not silently assume fixed gas amount/absolute pressure. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.14.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.14.4 View and compare Boyle's Law results**

| Use case Name | UC03.14.4 \- View and compare Boyle's Law results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; gas-series ID; V (mL and SI m³); indicated pressure and gauge type; atmospheric reference if needed; p\_absolute (Pa); temperature/equilibrium state; pV (J). 3\. Derive analysis from those same raw records: Calculate p\_absolute V and fit p\_absolute against 1/V with consistent SI units. Report scatter/uncertainty; a constant product is evaluated only for one sealed sample at the declared temperature. 4\. Show graphs: p\_absolute versus V with inverse trend, and p\_absolute versus 1/V with fit; labeled pV comparison by settled state. 5\. Allow compatible selection/comparison: Compare states sharing gas amount and temperature; separate different gas samples and thermal conditions. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): At constant temperature and fixed gas amount, pressure is inversely proportional to volume. Absolute pressure, not an unconverted gauge reading, belongs in pV. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.17 Charles's Law**

### **Use-case: UC03.15.1 View Charles's Law introduction**

| Use case Name | UC03.15.1 \- View Charles's Law introduction |
| :---- | :---- |
| Brief description | Investigate gas volume versus absolute temperature at approximately constant pressure. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Investigate gas volume versus absolute temperature at approximately constant pressure. 3\. Review apparatus: 50 mL graduated cylinder with free piston and sealed gas, thermometer, support, lubricant and room-temperature/ice/warm/hot water baths. 4\. Review model and limits: For fixed gas amount and constant pressure, V/T\_kelvin is constant. Use T(K)=θ(°C)+273.15; the workbook uses the rounded teaching conversion \+273. 5\. Review available manipulation/precision controls: Drag the cylinder between baths, lubricate/unlock the piston, read/set initial volume, inspect piston freedom and temperature, and record settled states. 6\. Show Back to library, primary Start Guided (UC03.15.2) and bottom-right Open Lab (UC03.15.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.15.2 Perform the Guided Charles's Law experiment**

| Use case Name | UC03.15.2 \- Perform the Guided Charles's Law experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Investigate gas volume versus absolute temperature at approximately constant pressure. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Initial room-temperature state near the source 30 mL setup, then ice, warm and hot baths: four equilibrium states. The source suggests about 3 minutes in the ice bath; equilibrium, not elapsed wall time alone, validates a reading. 2\. Lubricate the piston, set the initial gas volume to 30 mL, seal the gas and leave the piston free to move under the declared constant external load. 3\. Read the initial room-temperature gas volume and temperature after equilibrium, and record the baseline state. 4\. Place the cylinder in the ice-water bath. Wait for gas/bath equilibration, with elapsed simulated time shown, then record V and θ. 5\. Repeat equilibration and recording in the warm-water and hot-water baths without changing gas amount or piston load. 6\. Confirm the four-state series and open Results. Convert Celsius readings to Kelvin before computing V/T. 7\. Compare the V-T fit and ratio constancy, then submit the constant-pressure/absolute-temperature conclusion. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.15.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: At constant pressure, volume is proportional to absolute temperature. A free piston supports the pressure condition; a locked piston changes the experiment. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Piston stuck/locked or external load changed: the constant-pressure condition is not established; disable recording for this series until corrected. A2. Thermometer/gas not equilibrated: show Wait for thermal equilibrium and retain prior valid records. A3. Leak, unsupported bath temperature, V outside cylinder range or T≤0 K: reject the state or start a new gas series. Never calculate V/θ using Celsius. A4. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A5. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A6. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.15.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.15.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.15.3 Perform the Charles's Law experiment in Open Lab**

| Use case Name | UC03.15.3 \- Perform the Charles's Law experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Charles's Law apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: 50 mL graduated cylinder with free piston and sealed gas, thermometer, support, lubricant and room-temperature/ice/warm/hot water baths. 3\. Operate supported controls freely between measurements: Drag the cylinder between baths, lubricate/unlock the piston, read/set initial volume, inspect piston freedom and temperature, and record settled states. 4\. Explore: Choose supported bath temperatures/order, initial volume and external load between series; record equilibrated states without a required bath order. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.15.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Piston stuck/locked or external load changed: the constant-pressure condition is not established; disable recording for this series until corrected. A3. Thermometer/gas not equilibrated: show Wait for thermal equilibrium and retain prior valid records. A4. Leak, unsupported bath temperature, V outside cylinder range or T≤0 K: reject the state or start a new gas series. Never calculate V/θ using Celsius. A5. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A6. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.15.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.15.4 View and compare Charles's Law results**

| Use case Name | UC03.15.4 \- View and compare Charles's Law results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; gas-series/bath ID; equilibrium time/state; θ (°C); T (K); V (mL and SI m³); declared pressure/load; V/T (m³/K). 3\. Derive analysis from those same raw records: Convert T=θ+273.15 and calculate V/T. Fit V against Kelvin T for a common sealed sample under constant external pressure; indicate limited measured range rather than claiming a direct observation at absolute zero. 4\. Show graphs: V versus T in K with fit and uncertainty; V/T comparison across bath states. A secondary °C axis is allowed only with explicit conversion. 5\. Allow compatible selection/comparison: Compare the same gas amount and piston load across equilibrated baths; distinguish changed gas/load series. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): At constant pressure, volume is proportional to absolute temperature. A free piston supports the pressure condition; a locked piston changes the experiment. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.18 Magnetic Flux Density from Force**

### **Use-case: UC03.16.1 View Magnetic Flux Density from Force introduction**

| Use case Name | UC03.16.1 \- View Magnetic Flux Density from Force introduction |
| :---- | :---- |
| Brief description | Measure force on a current-carrying conductor in a magnetic field and infer B with a declared active conductor length. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Measure force on a current-carrying conductor in a magnetic field and infer B with a declared active conductor length. 3\. Review apparatus: Electromagnet, frame/lever and counterweight, force meter, two ammeters/rheostats, reversing switches, field-direction indicator and DC supplies; source frame: 200 turns with a 10 cm edge. 4\. Review model and limits: F=B I L\_effective sin α for the measured active conductors. If N equivalent turns each contribute one active length ℓ in the same field, L\_effective=Nℓ; never multiply by N again after using total active length. 5\. Review available manipulation/precision controls: Position the frame in the pole gap, tare the force meter/lever, set frame angle and currents precisely, reverse current and read signed force/field orientation. 6\. Show Back to library, primary Start Guided (UC03.16.2) and bottom-right Open Lab (UC03.16.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.16.2 Perform the Guided Magnetic Flux Density from Force experiment**

| Use case Name | UC03.16.2 \- Perform the Guided Magnetic Flux Density from Force experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Measure force on a current-carrying conductor in a magnetic field and infer B with a declared active conductor length. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Draft: direction checks for forward/reversed frame current and at least five positive-current force readings at α=90° with field current fixed. Point count is proposed, not specified in the workbook. 2\. Assemble the electromagnet and measuring circuit, balance/tare the force apparatus and record the active-length/turn-count calibration. 3\. Place the active frame section in the uniform field region and set α=90°. Establish and retain a fixed electromagnet current. 4\. Close the frame-current circuit at an allowed value and observe the force direction; reverse that current and record the changed direction. 5\. Return to the assigned polarity, vary frame current through the configured settings and record settled force and current snapshots. 6\. Open both circuits after measurement and confirm the series, retaining angle, current polarity, active length and tare metadata. 7\. Open Results, inspect F-I and calculate B only when the effective active length is unambiguous. Submit magnitude/direction conclusions. 8\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 9\. At UC03.16.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: Force direction changes when the current reverses. Magnitude depends on I, B, active length and sin α. A multi-turn frame requires the correct effective length. 10\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Untared force meter, frame outside the declared uniform region or invalid current wiring/range: block recording and identify the correction. A2. Electromagnet current changes during a frame-current series: separate the changed-field data rather than fitting one constant-B line. A3. I=0, sin α=0 or active length/turn participation unresolved: allow a labeled qualitative force observation but show B as undefined/unavailable. A4. The source gives 200 turns: do not treat both Nℓ and a second factor N as active length. Require the calibration metadata before numerical inference. A5. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A6. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A7. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.16.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.16.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.16.3 Perform the Magnetic Flux Density from Force experiment in Open Lab**

| Use case Name | UC03.16.3 \- Perform the Magnetic Flux Density from Force experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Magnetic Flux Density from Force apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Electromagnet, frame/lever and counterweight, force meter, two ammeters/rheostats, reversing switches, field-direction indicator and DC supplies; source frame: 200 turns with a 10 cm edge. 3\. Operate supported controls freely between measurements: Position the frame in the pole gap, tare the force meter/lever, set frame angle and currents precisely, reverse current and read signed force/field orientation. 4\. Explore: Vary supported frame angles/currents/field settings and polarity, record valid force observations and analyse separate constant-field/geometry series. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.16.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Untared force meter, frame outside the declared uniform region or invalid current wiring/range: block recording and identify the correction. A3. Electromagnet current changes during a frame-current series: separate the changed-field data rather than fitting one constant-B line. A4. I=0, sin α=0 or active length/turn participation unresolved: allow a labeled qualitative force observation but show B as undefined/unavailable. A5. The source gives 200 turns: do not treat both Nℓ and a second factor N as active length. Require the calibration metadata before numerical inference. A6. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A7. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.16.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.16.4 View and compare Magnetic Flux Density from Force results**

| Use case Name | UC03.16.4 \- View and compare Magnetic Flux Density from Force results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Trial; mode; frame and field currents (A); polarity; α (°); tare/raw/net F (N); N; active ℓ (m); L\_effective (m); field-region calibration; inferred B (T) if valid. 3\. Derive analysis from those same raw records: Use net magnetic force after tare. For fixed field, slope of F versus I equals B L\_effective sin α; infer B from the slope or valid individual rows with declared geometry. Keep uncertainty and model validity explicit. 4\. Show graphs: Signed force versus frame current with polarity and fixed-field series; separate direction observations and inferred B estimates. 5\. Allow compatible selection/comparison: Compare only a common field setting, active geometry and tare condition; distinguish polarity reversal from changed field magnitude. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): Force direction changes when the current reverses. Magnitude depends on I, B, active length and sin α. A multi-turn frame requires the correct effective length. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.19 Electromagnetic Induction**

### **Use-case: UC03.17.1 View Electromagnetic Induction introduction**

| Use case Name | UC03.17.1 \- View Electromagnetic Induction introduction |
| :---- | :---- |
| Brief description | Observe induced-current direction when magnetic flux changes through a coil, using magnet-motion and switched-electromagnet setups. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Open this experiment introduction from Library or an accessible matching History result. 2\. Read its own objective, lesson/source status, apparatus and assumptions. Objective: Observe induced-current direction when magnetic flux changes through a coil, using magnet-motion and switched-electromagnet setups. 3\. Review apparatus: Bar magnet, coil and galvanometer/leads; second setup uses electromagnet/primary coil, source, switch, rheostat and a secondary coil/galvanometer. 4\. Review model and limits: Qualitative Faraday/Lenz investigation: changing flux produces a transient response; a steady linked field need not. Any polarity conclusion requires declared winding, magnet pole, terminals and motion directions. No calibrated EMF is assumed. 5\. Review available manipulation/precision controls: Drag the magnet toward/away from the coil, orient its pole, connect galvanometer terminals and zero it; operate primary switch/rheostat and record needle events. 6\. Show Back to library, primary Start Guided (UC03.17.2) and bottom-right Open Lab (UC03.17.3). Check implementation availability and a successful completion of this same Guided experiment in the current browser session; locked Open Lab stays visible with its reason. 7\. Navigate only to an available, authorized mode; otherwise keep the readable introduction with the appropriate disabled-state explanation. |
| Alternative Flows | A1. No prior success for this experiment: disable Open Lab and show Complete this Guided experiment once to unlock Open Lab; enforce the same rule for direct entry. A2. Planned/unavailable workspace: disable interactive start actions with Planned experiment even if the introduction exists. A3. Missing content/assets: identify the failed section and offer retry without claiming apparatus readiness. |
| Pre-conditions | The selected catalogue record and readable introduction exist. No account is needed merely to read this page. |
| Post-conditions | The user remains on the introduction, returns to the previous library state or enters an available authorized workspace. Reading does not grant completion/unlock. |

### **Use-case: UC03.17.2 Perform the Guided Electromagnetic Induction experiment**

| Use case Name | UC03.17.2 \- Perform the Guided Electromagnetic Induction experiment |
| :---- | :---- |
| Brief description | Perform the experiment using its apparatus-specific Guided procedure, direct manipulation and precision controls. Observe induced-current direction when magnetic flux changes through a coil, using magnet-motion and switched-electromagnet setups. This generated procedure is a draft for scientific/UX review. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Select Start Guided. Load the dedicated apparatus, display the current step and required data plan. Plan: Magnet approach/withdrawal/stationary observations, then primary switch close/open and increasing/decreasing-current observations: seven labeled event types; this event set is a proposed explicit expansion of the workbook steps. 2\. Connect and zero the galvanometer, identify coil winding/terminal orientation and label the approaching magnet pole. 3\. Move that pole toward the coil, record needle direction and motion condition, then move it away and record the reversed-motion observation. 4\. Hold the magnet stationary and record the settled needle response, keeping transient and steady observations distinct. 5\. Select the electromagnet setup, connect primary/secondary circuits and declare their relative orientation. Check galvanometer zero again. 6\. Close and open the primary switch separately; capture the galvanometer transient associated with each event. 7\. With the primary circuit closed, increase and decrease rheostat-controlled current and record the corresponding transient directions. 8\. Open the primary circuit and confirm the observation log. Compare events in Results and submit the flux-change/Lenz conclusions. 9\. At each measurement stage, validate the current preparation/measurement before enabling the next action; show live readings with units. Record trial commits an immutable row/run, and the next required stage unlocks only after confirmation. 10\. At UC03.17.4, require the complete configured plan, valid recorded data and correct experiment-specific conclusions: A changing linked flux produces the observed transient; a steady field alone does not sustain it in this setup. Reversing the relevant flux change reverses response with orientation fixed, consistent with Lenz law. 11\. Only successful assessment marks this Guided experiment completed and unlocks its own Open Lab for the current browser session. Show completion and return/Open Lab/export options; do not unlock a different experiment. |
| Alternative Flows | A1. Galvanometer not zeroed, leads disconnected or primary wiring invalid: disable the affected event capture and highlight the apparatus issue. A2. Stationary response is mistaken for a missed transient: preserve event time and settling state, and allow a fresh event recording. A3. Unknown winding/terminal orientation: do not mark absolute left/right needle claims correct; require orientation or restrict the comparison to reversal relationships. A4. No calibrated current/EMF sensor: display needle deflection in divisions or direction only, never fabricate numerical amperes, volts or a percentage error. A5. Out-of-order or disabled action: retain the last valid apparatus/data state, explain the prerequisite and enable a recoverable correction; do not advance by clicking Next alone. A6. Retry clears only the current unconfirmed measurement/run. Restart experiment asks confirmation before clearing the full working attempt; retain previously saved history. A7. Missing plan values, apparatus calibration or answer key: show Assessment unavailable and do not grant a completion/unlock. AI failure leaves built-in instructions usable. |
| Pre-conditions | The workspace is available, introduction UC03.17.1 is selected, and the versioned plan/ranges/models/answer key are configured. These draft numeric choices remain subject to review. |
| Post-conditions | Valid confirmed measurements and observations are available in UC03.17.4. A successful configured assessment grants only an experiment-specific completion/unlock for the current browser session; incomplete or failed work does not. Previously earned unlocks are retained. |

### **Use-case: UC03.17.3 Perform the Electromagnetic Induction experiment in Open Lab**

| Use case Name | UC03.17.3 \- Perform the Electromagnetic Induction experiment in Open Lab |
| :---- | :---- |
| Brief description | Use the same Electromagnetic Induction apparatus without step-by-step guidance or the Guided plan/checklist. Keep physical validity, access and data-preservation rules. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Enter the bottom-right Open Lab option from this introduction or successful Guided result; check availability and the current browser session's unlock for this exact experiment. 2\. Load the same supported workspace with live measurements and no Guided step progression. Apparatus: Bar magnet, coil and galvanometer/leads; second setup uses electromagnet/primary coil, source, switch, rheostat and a secondary coil/galvanometer. 3\. Operate supported controls freely between measurements: Drag the magnet toward/away from the coil, orient its pole, connect galvanometer terminals and zero it; operate primary switch/rheostat and record needle events. 4\. Explore: Explore either setup in arbitrary order, change supported magnet motion/polarity or primary current, and record qualitative events with their orientations and conditions. 5\. Use Record trial to commit valid snapshots or Retry to discard the current provisional reading/run. Parameter/model changes create separately identified conditions/series rather than modifying recorded data. 6\. Open UC03.17.4 for analysis/comparison or UC08 for report export. Exit and experiment restart follow the shared confirmation/data-preservation rules. |
| Alternative Flows | A1. No same-experiment unlock or unavailable workspace: prevent entry and explain the applicable restriction. A2. Galvanometer not zeroed, leads disconnected or primary wiring invalid: disable the affected event capture and highlight the apparatus issue. A3. Stationary response is mistaken for a missed transient: preserve event time and settling state, and allow a fresh event recording. A4. Unknown winding/terminal orientation: do not mark absolute left/right needle claims correct; require orientation or restrict the comparison to reversal relationships. A5. No calibrated current/EMF sensor: display needle deflection in divisions or direction only, never fabricate numerical amperes, volts or a percentage error. A6. Changing a configuration during active acquisition invalidates only the affected unconfirmed measurement when that change would break its model; require stop/reprepare first. A7. No Guided checklist, required trial count, completion questions or unlock effect applies. Open Lab history retention follows the pending shared policy. |
| Pre-conditions | UC03.17.2 has been passed at least once in the current browser session and its supported workspace is available. Scientific model/ranges and calibration metadata are defined. |
| Post-conditions | Supported self-selected measurements/observations are recorded with Open Lab mode labels. Existing unlocks are unchanged; no new Guided completion is created. |

### **Use-case: UC03.17.4 View and compare Electromagnetic Induction results**

| Use case Name | UC03.17.4 \- View and compare Electromagnetic Induction results |
| :---- | :---- |
| Brief description | Show the actual experiment-specific results from Guided or Open Lab, including recorded tables, relevant graphs and compatible multi-trial/condition comparisons. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. Load confirmed snapshots from the current workspace or accessible saved result. Keep session, experiment, branch, configuration and mode labels; provisional readings remain distinct. 2\. Present these data fields with units: Event; mode; setup; pole/coil/terminal orientation; magnet motion or primary switch/current change; event time (s); needle direction; peak/settled deflection (divisions if available); user observation. 3\. Derive analysis from those same raw records: Compare induced-response directions for approach/withdrawal and switch close/open with orientation fixed. Distinguish transient response from steady state. Faraday/Lenz formulas are explanatory models; no numerical EMF is inferred from an uncalibrated needle. 4\. Show graphs: Galvanometer deflection versus time in instrument divisions, with labeled event markers; an observation comparison matrix for paired events. 5\. Allow compatible selection/comparison: Compare events only with the orientation/pole/terminal metadata shown. Reverse a declared condition explicitly; do not pool incompatible left/right conventions. 6\. For Guided, show the configured plan progress and collect the specific conclusion response(s): A changing linked flux produces the observed transient; a steady field alone does not sustain it in this setup. Reversing the relevant flux change reverses response with orientation fixed, consistent with Lenz law. All required data and all configured conclusion responses must be valid/correct before successful completion. 7\. For Open Lab, show its available data/analysis without the Guided checklist or completion effect. Offer Export report (UC08) from the same source snapshots; templates include this experiment's quantities and assumptions. |
| Alternative Flows | A1. No confirmed data: show an empty state without invented rows or a completion badge. A2. Missing denominator, calibration, model condition or insufficient fit points: keep raw data and show the derived value/fit as unavailable with a reason. A3. Incompatible units, branches or conditions: explain the comparison restriction and keep the selected records intact. A4. Graph rendering fails: retain the labeled table and retry; never substitute theoretical values as measured samples. A5. Incomplete plan/conclusions cannot pass. Proposed new-experiment conclusions may be reviewed/corrected; raw confirmed measurements remain immutable. The Pendulum restart-only failure policy is not implied. A6. Saved history is read-only. Export/AI errors do not change the observations, completion or unlock. |
| Pre-conditions | A matching current or saved result is selected. Numerical analysis requires its declared physical inputs; Guided assessment additionally requires the configured plan and answer key. |
| Post-conditions | The experiment-specific result, graph/comparison or explicit unavailable state is shown without rewriting records. Only successful configured Guided assessment grants the corresponding account unlock. |

## **2.20 Use-case: UC05 Ask the AI lab assistant**

| Use case Name | UC05 – Ask the AI lab assistant |
| :---- | :---- |
| Brief description | This use case describes how a user asks the AI lab assistant for help during a guided experiment or in Open Lab. The assistant knows the current experiment, step, settings and readings. It explains the current step, an apparatus or a result, and suggests how to fix a mistake. A setting it suggests is changed only after the user confirms and only if the value is allowed. The assistant does not create new experiments or invent measurements, and the experiment keeps working when the assistant is unavailable. |
| Actors | User (Student or Physics Teacher) – primary actor AI Service – secondary actor (external system that generates the answers) |
| Basic Flow |  In a Guided experiment (UC03.n.2) or an authorized Open Lab workspace (UC03.n.3), the user selects Ask AI when the current experiment state allows the panel to be opened The system opens the AI panel and displays the selected experiment, mode and current Guided step when applicable. It provides suggested questions relevant to the current context, a question box and the Send button. In Open Lab, the context describes the current configuration and activity without inventing a Guided step. The user types a question of up to 500 characters, or clicks a suggested question, and then clicks ‘Send’. The system shows the question in the panel and, within 200 ms, a loading indicator. The system sends the question to the AI Service together with the selected experiment, mode, current Guided step when applicable, current settings, readings and recorded trials. Personal account information is not included in the experiment context. The AI Service returns an answer. Within 15 seconds of step 3, the system displays the answer in the language of the interface (Vietnamese or English). Any value from the experiment is quoted exactly as the instruments show it. Under each answer, the system shows the note “AI answers can be wrong. Check with your textbook or teacher.” The user reads the answer and may ask a follow-up question by repeating steps 3–7. The conversation stays in the panel until the user leaves the experiment. The user clicks ‘Close’; the system closes the panel, and the experiment continues from the same state. |
| Alternative Flows | **Alternative flow 1: The assistant suggests changing a setting** From step 7 of the basic flow, if the answer suggests a new value for a setting, the system shows a box under the answer, for example “Suggested change: Source voltage 3.0 V → 6.0 V”, with the buttons ‘Apply’ and ‘Ignore’. If the user selects Apply, the system revalidates the suggested change against the selected experiment’s supported actions, parameter limits, current state, Guided step when applicable and access restrictions. It applies the change only if all checks pass and displays “Change applied.” Otherwise, it retains the current state and explains why the change cannot be applied. Confirmed trial records are never modified.  If the value is not allowed, the system does not apply it and shows “This change cannot be applied: \<reason\>“, for example “Allowed range: 0.0–12.0 V”. If the user clicks ‘Ignore’, nothing changes. Continue at step 8 of the basic flow. **Alternative flow 2: The question is outside the current experiment** From step 6 of the basic flow, if the question is not about the current experiment or the physics behind it (for example, homework in another subject, a personal question, or a request to create a new experiment), the answer explains that the assistant can only help with the current experiment and lists what it can help with. Continue at step 8 of the basic flow. **Alternative flow 3: The user asks for results that have not been measured** From step 6 of the basic flow, if the user asks the assistant to give measurement values or to complete the experiment for them, the answer explains that it cannot provide values that have not been measured, and describes how to measure them. Continue at step 8 of the basic flow. **Alternative flow 4: The AI Service does not respond** From step 6 of the basic flow, if the AI Service returns an error or does not respond within 15 seconds, the system displays “The AI lab assistant is not available right now. Your experiment is not affected.” with the button ‘Try again’. The step instructions, the ‘Hint’ links and all experiment controls continue to work. The user clicks ‘Try again’ (continue at step 4 of the basic flow) or ‘Close’. **Alternative flow 5: There is no internet connection** From step 1 of the basic flow, if the computer is offline, the system shows the ‘Ask AI’ button as ‘AI offline’ and disables the question box, with the message “Connect to the internet to use the AI lab assistant.” When the connection returns, the system enables the button again. **Alternative flow 6: The question is empty or too long** From step 3 of the basic flow, ‘Send’ is disabled while the question box is empty. If the question exceeds 500 characters, the character counter turns red and the system shows “Questions are limited to 500 characters.” **Alternative flow 7: The question limit is reached** From step 3 of the basic flow, if the user has already sent 30 questions in the last hour, the system does not send the question and displays “You have reached the limit of 30 questions per hour. You can ask again at 14:35.” **Alternative flow 8: The user thinks the answer is wrong** From step 7 of the basic flow, the user clicks ‘Report this answer’ under an answer. The system performs UC09 Report a content error, with the type ‘Wrong AI answer’ and the question and answer attached. **Alternative flow 9: AI interaction is temporarily locked**  In the Guided Simple Pendulum experiment, from bob release until Stop timer, the user cannot open or interact with the AI panel. If the panel is already open, question submission and Apply controls are unavailable during this interval. A pending AI response cannot trigger an experiment change or interrupt the measurement. AI interaction becomes available again when permitted by the experiment state.  |
| Pre-conditions | A supported Guided experiment (UC03.n.2) or authorized Open Lab workspace (UC03.n.3) is open, and its current state permits AI interaction. UC05 adds no sign-in requirement beyond the access conditions of the selected mode. A working network connection is required for external AI requests; built-in instructions and the experiment remain usable when the AI Service is unavailable.  |
| Post-conditions | The answer is displayed in the AI panel. A setting is changed only if the user clicked ‘Apply’ and the value passed the checks. Recorded trials are never changed by the assistant. If the assistant is unavailable, the experiment continues without any change. |

## **2.21 Use-case: UC07 View experiment history**

| Use case Name | UC07 – View experiment history |
| :---- | :---- |
| Brief description | This use case describes how a signed-in user sees the list of guided experiments they have carried out, opens an entry to review its data table and graph, and deletes entries they no longer need. |
| Actors | User (Student or Physics Teacher), signed in |
| Basic Flow | The signed-in user clicks their name in the top-right corner and then ‘History’. The system displays the History page, with entries ordered from newest to oldest, 20 per page. Each entry shows the experiment name, the grade and lesson, the date and time, the number of trials, and the status ‘Finished’ or ‘Not finished’. The user may filter the list by grade or status, or search by experiment name; the system updates the list. The user clicks an entry. The system displays the saved result: the experiment name, lesson, date and experiment version; the settings of each trial, the data table and the graph, with the same graph views as in the experiment-specific Results use case (UC03.n.4, n=1..17); the buttons ‘Export report’ (UC08), ‘Open this experiment’ (opens its introduction page, the corresponding experiment Introduction use case), ‘Delete’ and ‘Back to history’. The saved result is read-only. The user may tick two or more trials and click ‘Compare’; the system shows the comparison view as in the comparison flow of the corresponding Results use case. The user clicks ‘Back to history’; the system returns to the list with the same filter. |
| Alternative Flows | **Alternative flow 1: The user is not signed in** From step 1 of the basic flow, the ‘History’ menu item is not shown to guests. If a guest opens the History page through a saved link, the system displays “Sign in to see your experiment history.” with the button ‘Sign in’ (UC01). After signing in, continue at step 2 of the basic flow. **Alternative flow 2: There is no history yet** From step 2 of the basic flow, if the user has no saved experiments, the system displays “You have not carried out any experiments yet.” with the button ‘Go to library’ (UC02). **Alternative flow 3: No entry matches the filter** From step 3 of the basic flow, the system displays “No experiments match this filter.” with the button ‘Clear filter’. **Alternative flow 4: The user deletes an entry** From step 5 of the basic flow, the user clicks ‘Delete’. The system asks “Delete this experiment and all its trials from your history? This cannot be undone.” with the buttons ‘Cancel’ and ‘Delete’. If the user clicks ‘Delete’, the system permanently deletes the entry and its trials and returns to the list. **Alternative flow 5: The experiment has been updated since the entry was saved** From step 5 of the basic flow, if the experiment has been changed since the trials were recorded (for example, after a content error was corrected), the system shows the note “These results were recorded with an earlier version of this experiment (version 1.0).” The saved values are not changed. **Alternative flow 6: The history cannot be loaded** From step 2 or 5 of the basic flow, if the data cannot be loaded, the system displays “Your history could not be loaded. Check your internet connection and try again.” with the button ‘Try again’. |
| Pre-conditions | The user is signed in (UC01) and the computer is connected to the internet. |
| Post-conditions | The user has viewed their saved experiments and results. Nothing is changed unless the user deleted an entry, in which case the entry and its trials are permanently removed from the account. |

## **2.22 Use-case: UC08 Export experiment results as PDF**

| Use case Name | UC08 – Export experiment results as PDF |
| :---- | :---- |
| Brief description | The user opens a separate export page and downloads a PDF report containing selected confirmed measurements or observations from a Guided or Open Lab experiment. The report uses the same underlying recorded data as the corresponding experiment Results use case and an experiment-specific report template.  |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | From an experiment Results page or an accessible History result, the user selects Export report when that action is available. The system opens the export page and identifies the experiment, source session, mode and available confirmed records. The user selects the records and report sections to include, such as objectives, assumptions, apparatus, settings, tables, graphs, comparisons and user-provided observations. The system displays a report preview and a filename ending in .pdf. The user selects Download PDF. The system generates the PDF report from the same underlying snapshots used by UC03.n.4. It preserves units, experimental conditions and Guided/Open Lab mode labels without inventing measurements or conclusions. The browser downloads the PDF report. Exporting does not change recorded data, Guided completion or Open Lab access |
| Alternative Flows | **A1. No confirmed records:**  Disable Download PDF and explain that at least one confirmed measurement or observation is required.  **A2. No records or report sections selected:**  Keep Download PDF disabled and explain the required selection.  **A3. Report generation or download fails:**  Retain the user’s selections, display the failure and offer Try again. **A4. The user cancels:**  Return to the source Results or History page without changing recorded data.  **A5. An optional section has no available data:**  Omit it or identify it as unavailable. Do not invent measurements, observations, graphs or completion information.  |
| Pre-conditions | At least one confirmed measurement or observation is available in the current Guided/Open Lab result or an accessible History result. The source result allows export. Access to a History result requires the appropriate signed-in account.  |
| Post-conditions | A PDF report is offered for download, or a recoverable error is displayed. Recorded snapshots, completion status and Open Lab permissions remain unchanged. |

## **2.23 Use-case: UC09 Report a content error**

| Use case Name | UC09 – Report a content error |
| :---- | :---- |
| Brief description | This use case describes how a signed-in user reports a suspected error in an experiment, in Open Lab or in an AI answer, for example a wrong formula, unit, reading, instruction or translation. PhysiX attaches the experiment, step, settings and readings automatically. Phy6 and the physics content expert review every report, and the user is informed of the result by email. |
| Actors | User (Student or Physics Teacher), signed in |
| Basic Flow | In a guided experiment, on an experiment’s introduction page, on a result summary or in Open Lab, the user clicks ‘Report an error’ (the flag icon in the top-right corner). The system displays the Report form with: the information attached automatically and shown read-only, for example “Experiment: Ohm’s Law (version 1.0) – Step 5 of 7 – R \= 20 Ω, U \= 6.0 V, I \= 300 mA”; the list ‘Type of error’: Wrong formula or calculation, Wrong unit, Wrong reading or graph, Unclear or wrong instruction, Wrong translation, Wrong AI answer, Other; the field ‘Description’ (20–1000 characters); the check box ‘Attach a picture of the current screen’, ticked by default; the buttons ‘Send report’ and ‘Cancel’. The user selects the type of error, describes the problem and clicks ‘Send report’. The system checks that a type is selected and that the description has 20-1000 characters. The system saves the report with the attached information and the status ‘Received’, and displays “Thank you. Your report number is R-2026-0153. We will email you the result within 7 working days.” The system closes the form; the experiment or Open Lab continues unchanged. |
| Alternative Flows | **Alternative flow 1: The user is not signed in** From step 1 of the basic flow, if the user is a guest, the system displays “Sign in to report an error.” with the buttons ‘Sign in’ and ‘Cancel’. If the user clicks ‘Sign in’, UC01 is performed, after which the system continues at step 2 of the basic flow without changing the experiment. **Alternative flow 2: The form is not complete** From step 4 of the basic flow, if no type is selected or the description is shorter than 20 or longer than 1000 characters, the system highlights the field and shows what is missing, for example “Please describe the problem in at least 20 characters.” Continue at step 3 of the basic flow. **Alternative flow 3: The report cannot be sent** From step 5 of the basic flow, if the connection is lost, the system displays “Your report could not be sent. Your text has been kept. Try again when you are online.” with the button ‘Try again’. **Alternative flow 4: The user cancels** From step 2 or 3 of the basic flow, the user clicks ‘Cancel’; the system closes the form and nothing is sent. **Alternative flow 5: The daily limit is reached** From step 3 of the basic flow, if the user has already sent 10 reports today, the system displays “You can send at most 10 reports per day. Please try again tomorrow.” **Alternative flow 6: The user reports an AI answer** When the form is opened from ‘Report this answer’ (UC05, alternative flow 8), the type ‘Wrong AI answer’ is preselected, and the question and answer are attached. Continue at step 3 of the basic flow.  |
| Pre-conditions | The user is signed in (or signs in through alternative flow 1). A guided experiment, an introduction page, a result summary, Open Lab or an AI answer is open. The computer is connected to the internet. |
| Post-conditions | A report with a unique number, the attached information and the status ‘Received’ is stored for review by Phy6, and the user has seen the report number. The experiment or Open Lab is unchanged. |

## **2.24 Included and Extending Use Cases**

The use-case diagrams in Section 1 show smaller use cases that are included in («include») or extend («extend») the main use cases. Each of them is specified below so that every use case in the model has a main flow. Their identifiers combine the base use case with INC (included) or EXT (extending). An included use case always runs as part of its base use case; an extending use case runs only when its condition is met. Error handling that belongs to the base use case is not repeated here.

### **2.24.1 Module 1: User Accounts and History**

| Use case Name | UC01.1-INC1 – Sync active guest trial data to account |
| :---- | :---- |
| Relationship | Included by UC01.1 (step 6). The same behaviour is used at step 6 of UC01.2. |
| Brief description | Links the trials recorded during the current guest session to the account that has just been created or signed in. |
| Actors | User (Student or Physics Teacher) |
| Basic Flow | 1\. The system checks whether the current browser session contains confirmed trial records. 2\. If it does, the system attaches each confirmed record, unchanged, to the user's account. 3\. The system keeps the active experiment open in the same state. |
| Alternative Flows | **Alternative flow 1: No records in the session** – From step 1, nothing is attached and the base use case continues. **Alternative flow 2: Synchronization fails** – From step 2, the records stay in the browser session and the system retries later; the user can continue the experiment. |
| Pre-conditions | The account has just been created (UC01.1) or the user has just signed in (UC01.2). |
| Post-conditions | Confirmed trials of the session belong to the account. Recorded values are never modified. |

| Use case Name | UC01.2-EXT1 – Request password reset token |
| :---- | :---- |
| Relationship | Extends UC01.2 at step 2. Condition: the user clicks ‘Forgot password?’. Supporting actor: Email Notification Service. |
| Brief description | Lets a registered user set a new password by means of a single-use link that is valid for 30 minutes. |
| Actors | User; Email Notification Service |
| Basic Flow | 1\. The user clicks ‘Forgot password?’ and enters an email address, then clicks ‘Send reset link’. 2\. The system displays “If this email is registered, we have sent you a password reset link.” for every address. 3\. If the address is registered, the system asks the Email Notification Service to send a single-use link valid for 30 minutes. 4\. The user opens the link, enters a new password twice and submits it. 5\. The system checks the password rules, stores the new hashed password and shows the Sign in form. |
| Alternative Flows | **Alternative flow 1: Expired link** – From step 4, the system displays “This reset link has expired.” with the button ‘Request a new link’. |
| Pre-conditions | The Sign in form is open. |
| Post-conditions | The password is changed and the link can no longer be used, or nothing is changed. |

| Use case Name | UC01.2-EXT2 – Sign out of active session |
| :---- | :---- |
| Relationship | Extends UC01.2 after step 7. Condition: the signed-in user selects ‘Sign out’. |
| Brief description | Ends the signed-in session and returns the user to guest mode without losing unsynchronized results by accident. |
| Actors | User (signed in) |
| Basic Flow | 1\. The user clicks their name in the top-right header and selects ‘Sign out’. 2\. The system checks that all recorded trials have been synchronized. 3\. The system signs the user out, shows the ‘Sign in’ button again and hides ‘History’. |
| Alternative Flows | **Alternative flow 1: Unsynchronized results** – From step 2, the system asks “Some recent results have not synced to the server yet. Sign out anyway?”. ‘Cancel’ keeps the user signed in; ‘Sign out’ continues at step 3. |
| Pre-conditions | The user is signed in. |
| Post-conditions | The user is in guest mode. |

| Use case Name | UC07-INC1 – Inspect historical trial snapshot and graphs |
| :---- | :---- |
| Relationship | Included by UC07 (step 4). |
| Brief description | Shows a saved experiment read-only, with the same table and graph views as the Results use case of that experiment. |
| Actors | User (signed in) |
| Basic Flow | 1\. The system loads the selected history entry. 2\. The system displays the experiment name, lesson, date, experiment version, the settings of each trial, the data table and the graph. 3\. The user may select two or more trials and click ‘Compare’ to see the comparison view of the corresponding Results use case (UC03.n.4). |
| Alternative Flows | **Alternative flow 1: Older experiment version** – From step 2, the system adds the note that the results were recorded with an earlier version. The saved values are not changed. |
| Pre-conditions | The user has selected an entry on the History page. |
| Post-conditions | The saved entry is unchanged. |

| Use case Name | UC07-EXT1 – Filter history by grade or status |
| :---- | :---- |
| Relationship | Extends UC07 at step 3. Condition: the user sets a filter or types a search term. |
| Brief description | Narrows the History list by grade, by status (‘Finished’ or ‘Not finished’) or by experiment name. |
| Actors | User (signed in) |
| Basic Flow | 1\. The user selects a grade or a status, or types part of an experiment name. 2\. The system updates the list to the matching entries, newest first. 3\. The user opens an entry or clears the filter. |
| Alternative Flows | **Alternative flow 1: No match** – From step 2, the system displays “No experiments match this filter.” with the button ‘Clear filter’. |
| Pre-conditions | The History page is open. |
| Post-conditions | The list shows the matching entries; the filter is kept when the user returns from an entry. |

### **2.24.2 Module 2: Experiment Library and Contextual AI**

| Use case Name | UC02-EXT1 – Filter by grade |
| :---- | :---- |
| Relationship | Extends UC02 at step 3. Condition: the user selects a grade tab other than the one shown. |
| Brief description | Shows the chapters, lessons and experiment cards of the selected grade (Grade 6 to Grade 12). |
| Actors | User |
| Basic Flow | 1\. The user clicks a grade tab. 2\. The system displays the chapters of that grade in textbook order. 3\. The user expands a chapter to see its lessons and experiment cards. |
| Alternative Flows | **Alternative flow 1: Catalog cannot be loaded** – Handled by alternative flow 3 of UC02. |
| Pre-conditions | The Experiment Library is open. |
| Post-conditions | The selected grade is remembered for the next visit. |

| Use case Name | UC02-EXT2 – Search by apparatus keyword or experiment title |
| :---- | :---- |
| Relationship | Extends UC02 at step 2. Condition: the user types in the search box. |
| Brief description | Finds experiments whose name, lesson or apparatus matches a keyword. |
| Actors | User |
| Basic Flow | 1\. The user types a keyword in the search box. 2\. The system shows the experiment cards whose name, lesson or apparatus matches the keyword. 3\. The user opens a card with the status ‘Available’ or clears the search. |
| Alternative Flows | **Alternative flow 1: No match** – From step 2, the system displays “No experiments found matching your criteria” with the button ‘Clear filters’ (alternative flow 1 of UC02). |
| Pre-conditions | The Experiment Library is open. |
| Post-conditions | The list shows the matching experiments. |

| Use case Name | UC03.x.1-INC1 – Inspect virtual apparatus kit and 3D component specs |
| :---- | :---- |
| Relationship | Included by every introduction use case UC03.n.1 (step 2 of UC03.1.1). |
| Brief description | Shows the apparatus that will be on the bench and the limits of each adjustable quantity. |
| Actors | User |
| Basic Flow | 1\. The system displays the list of apparatus of the selected experiment. 2\. For each adjustable quantity, the system shows its allowed range and unit, for example string length 0.20–1.50 m for the Simple Pendulum. 3\. The user reviews the list before starting the experiment. |
| Alternative Flows | **Alternative flow 1: 3D assets fail to load** – Handled by alternative flow 2 of the introduction use case: readable text stays available and the user can retry. |
| Pre-conditions | An experiment introduction is open. |
| Post-conditions | No experiment state is changed. |

| Use case Name | UC03.x.1-INC2 – Review theoretical formulas and pedagogical objectives |
| :---- | :---- |
| Relationship | Included by every introduction use case UC03.n.1 (steps 2–3 of UC03.1.1). |
| Brief description | Shows the learning objectives, the formula being investigated and the assumptions of the simulation model. |
| Actors | User |
| Basic Flow | 1\. The system displays the curriculum mapping and learning objectives. 2\. The system displays the formula under investigation, for example T = 2π√(l/g), and the model assumptions, for example an inextensible massless string and no air resistance. 3\. The system displays the measurement protocol, for example timing 10 oscillations manually. |
| Alternative Flows | None beyond those of the base use case. |
| Pre-conditions | An experiment introduction is open. |
| Post-conditions | No experiment state is changed. |

| Use case Name | UC05-EXT1 – Request step-by-step procedure hint |
| :---- | :---- |
| Relationship | Extends UC05 at step 3. Condition: the user asks how to carry out the current step, or clicks a suggested question about it. |
| Brief description | Explains what the user should do in the current Guided step and why, without doing it for the user. |
| Actors | User; External AI Service |
| Basic Flow | 1\. The user asks about the current step or clicks a suggested question. 2\. The system sends the question with the experiment, mode and current step to the External AI Service. 3\. The system displays the answer with the note “AI answers can be wrong. Check with your textbook or teacher.” |
| Alternative Flows | **Alternative flow 1: AI service unavailable** – From step 2, the system shows the built-in instructions of the current step; the experiment continues. |
| Pre-conditions | The AI panel is open in a Guided experiment or in Open Lab. |
| Post-conditions | The experiment state is unchanged. |

| Use case Name | UC05-EXT2 – Explain physical anomaly or formula derivation |
| :---- | :---- |
| Relationship | Extends UC05 at step 3. Condition: the user asks why a reading or result looks unexpected, or how a formula is obtained. |
| Brief description | Explains a reading, a result or a formula of the current experiment using the values shown on the instruments. |
| Actors | User; External AI Service |
| Basic Flow | 1\. The user asks about a reading, a result or a formula. 2\. The system sends the question with the current settings, readings and recorded trials to the External AI Service. 3\. The system displays the explanation; any value from the experiment is quoted exactly as the instruments show it. |
| Alternative Flows | **Alternative flow 1: Request for unmeasured results** – From step 1, if the user asks the assistant to supply measurement values, the answer explains that it cannot provide values that have not been measured (alternative flow 3 of UC05). |
| Pre-conditions | The AI panel is open. |
| Post-conditions | The experiment state and recorded trials are unchanged. |

| Use case Name | UC05-EXT3 – Confirm apparatus parameter adjustment |
| :---- | :---- |
| Relationship | Extends UC05 at step 7. Condition: the AI answer suggests a new value for a setting (alternative flow 1 of UC05). |
| Brief description | Lets the user accept or ignore a setting change suggested by the AI. The change is applied only after confirmation and only if it passes the normal validation. |
| Actors | User |
| Basic Flow | 1\. The system shows the suggested change under the answer, for example “Suggested change: Source voltage 3.0 V → 6.0 V”, with the buttons ‘Apply’ and ‘Ignore’. 2\. The user clicks ‘Apply’. 3\. The system revalidates the change against the supported actions, parameter limits, current state, current Guided step and access restrictions. 4\. If all checks pass, the system applies the change and displays “Change applied.” |
| Alternative Flows | **Alternative flow 1: Value not allowed** – From step 3, the system keeps the current state and displays “This change cannot be applied: \<reason\>”, for example “Allowed range: 0.0–12.0 V”. **Alternative flow 2: The user ignores the suggestion** – From step 2, the user clicks ‘Ignore’; nothing changes. |
| Pre-conditions | An AI answer containing a suggested setting change is displayed. |
| Post-conditions | The setting is changed only if the user confirmed it and it passed validation. Confirmed trial records are never modified. |

### **2.24.3 Module 3: Virtual Laboratory**

| Use case Name | UC03.1.2-INC1 – Set length and mass to the prescribed trial values |
| :---- | :---- |
| Relationship | Included by UC03.1.2 (step 2). |
| Brief description | The user sets the string length and bob mass required by the active trial before running it. |
| Actors | User |
| Basic Flow | 1\. The system shows the required length and mass of the active trial (Trials 1–6 in step 3 of UC03.1.2). 2\. The user changes the length and mass by manipulating the apparatus or typing exact values. 3\. The system validates each value against the bounds (0.20–1.50 m, 50–200 g). 4\. When both values match the active trial, the system enables ‘Run’. |
| Alternative Flows | **Alternative flow 1: Value outside the allowed range** – From step 3, the system rejects the value, keeps the last valid value and shows the allowed range. |
| Pre-conditions | The Guided Simple Pendulum is open in setup state. |
| Post-conditions | The length and mass of the active trial are set; ‘Run’ is enabled. |

| Use case Name | UC03.1.2-INC2 – Displace bob to release angle |
| :---- | :---- |
| Relationship | Included by UC03.1.2 (steps 4–5). |
| Brief description | The user pulls the bob to the release angle of the active trial and releases it. |
| Actors | User |
| Basic Flow | 1\. After ‘Run’, the system locks the length and mass controls and makes the bob draggable. 2\. The user drags the bob; the system shows the current angle. 3\. The user releases the bob at the required angle (10° or 5°). 4\. The system starts the oscillation; the stopwatch stays at zero. |
| Alternative Flows | **Alternative flow 1: Angle outside 1°–10°** – From step 3, the system does not release the bob and shows the allowed range of 1°–10°. |
| Pre-conditions | ‘Run’ has been selected for the active trial. |
| Post-conditions | The bob is swinging; no time is being measured yet. |

| Use case Name | UC03.1.2-INC3 – Time 10 oscillations with the manual stopwatch |
| :---- | :---- |
| Relationship | Included by UC03.1.2 (steps 6–8). |
| Brief description | The user measures the time of 10 complete oscillations with the stopwatch; the system never stops the stopwatch automatically. |
| Actors | User |
| Basic Flow | 1\. The user clicks ‘Start timer’ (or presses T) when the bob passes a chosen reference point. 2\. The user counts 10 complete oscillations. 3\. The user clicks ‘Stop timer’ (or presses T); the system freezes the stopwatch and the bob at that instant. 4\. The system shows a provisional row with the trial settings, N = 10, the measured time t and T = t/10, without reference values, percentage error or pass/fail. |
| Alternative Flows | **Alternative flow 1: Retry** – From step 4, the user clicks ‘Retry’; the system discards only the provisional row and resets the stopwatch and apparatus for the same trial. |
| Pre-conditions | The bob has been released (UC03.1.2-INC2). |
| Post-conditions | A provisional reading exists until the user confirms it with ‘Next trial’ or ‘Confirm measurements’, or discards it with ‘Retry’. |

| Use case Name | UC03.2.2-INC1 – Connect circuit wiring |
| :---- | :---- |
| Relationship | Included by UC03.2.2 (steps 2–3). |
| Brief description | The user connects the source, switch, conductor, ammeter and voltmeter with the 3D terminals. |
| Actors | User |
| Basic Flow | 1\. With the switch open and the source at zero, the user selects the conductor (X, later Y). 2\. The user connects the ammeter in series and the voltmeter across the conductor. 3\. The system validates the circuit, the meter mode and range, and the polarity. 4\. When the circuit is valid, the system enables closing the switch. |
| Alternative Flows | **Alternative flow 1: Wrong connection** – From step 3, the system keeps the switch disabled and explains which connection is wrong. |
| Pre-conditions | The Guided Ohm's Law experiment is open. |
| Post-conditions | A valid circuit is on the bench; the switch can be closed. |

| Use case Name | UC03.2.2-INC2 – Adjust DC voltage supply |
| :---- | :---- |
| Relationship | Included by UC03.2.2 (step 4). |
| Brief description | The user sets the source to the next voltage of the plan (0–12 V, at least five distinct nonzero points for each conductor). |
| Actors | User |
| Basic Flow | 1\. The user closes the switch. 2\. The user sets the source voltage to the next value of the plan with the control or by typing it. 3\. The system validates the value against 0–12 V and the component ratings. 4\. The system shows the live voltmeter and ammeter readings. |
| Alternative Flows | **Alternative flow 1: Value outside the allowed range** – From step 3, the system rejects the value and shows the allowed range. |
| Pre-conditions | A valid circuit is connected (UC03.2.2-INC1). |
| Post-conditions | Valid live U and I readings are shown. |

| Use case Name | UC03.2.2-INC3 – Record voltmeter and ammeter telemetry |
| :---- | :---- |
| Relationship | Included by UC03.2.2 (step 5). |
| Brief description | The user records the settled voltage and current as one measurement point of the current conductor. |
| Actors | User |
| Basic Flow | 1\. When the readings have settled, the user clicks ‘Record trial’. 2\. The system stores the U and I pair, with the conductor identity, as a snapshot. 3\. The system advances to the next voltage of the plan. |
| Alternative Flows | **Alternative flow 1: Retry** – Before recording, ‘Retry’ affects only the unconfirmed reading; recorded points are kept. |
| Pre-conditions | Valid live readings are shown (UC03.2.2-INC2). |
| Post-conditions | A new measurement point is recorded; the system never replaces a reading with a value calculated from the formula. |

### **2.24.4 Module 4: Content Error Reporting**

| Use case Name | UC09-INC1 – Capture active simulation telemetry and configuration snapshot |
| :---- | :---- |
| Relationship | Included by UC09 (step 2). |
| Brief description | Attaches the experiment, version, step, settings and readings to the report automatically. |
| Actors | User (signed in) |
| Basic Flow | 1\. The system reads the current experiment, its version, the current step, the settings and the readings. 2\. The system shows this information read-only in the report form, for example “Experiment: Ohm's Law (version 1.0) – Step 5 of 7 – R = 20 Ω, U = 6.0 V, I = 300 mA”. 3\. If ‘Attach a picture of the current screen’ is ticked, the system attaches a picture of the screen. |
| Alternative Flows | **Alternative flow 1: Report about an AI answer** – The question and the answer are attached (alternative flow 6 of UC09). |
| Pre-conditions | The report form has been opened from an experiment, an introduction, a result summary, Open Lab or an AI answer. |
| Post-conditions | The experiment continues unchanged. |

| Use case Name | UC09-INC2 – Generate unique tracking code |
| :---- | :---- |
| Relationship | Included by UC09 (step 5). |
| Brief description | Gives every saved report a unique number that the user can quote later. |
| Actors | User (signed in) |
| Basic Flow | 1\. After the report is saved, the system generates the next report number in the format R-2026-xxxx. 2\. The system stores the number with the report and the status ‘Received’. 3\. The system displays “Thank you. Your report number is R-2026-0153. We will email you the result within 7 working days.” |
| Alternative Flows | **Alternative flow 1: The report cannot be saved** – No number is generated; alternative flow 3 of UC09 applies. |
| Pre-conditions | The report form is complete and valid. |
| Post-conditions | The report has a unique number. |

| Use case Name | UC09-INC3 – Email the review result within 7 working days |
| :---- | :---- |
| Relationship | Included by UC09 (post-processing after step 5). Supporting actor: Email Notification Service. |
| Brief description | Informs the user of the outcome of the review of their report. |
| Actors | Email Notification Service |
| Basic Flow | 1\. Phy6 and the physics content expert review the report and record the result. 2\. The system asks the Email Notification Service to send the user an email with the report number and the result. |
| Alternative Flows | **Alternative flow 1: Email cannot be delivered** – From step 2, the system keeps the result with the report and retries sending. |
| Pre-conditions | A report with a report number exists. |
| Post-conditions | The user has been informed of the result within 7 working days. |
