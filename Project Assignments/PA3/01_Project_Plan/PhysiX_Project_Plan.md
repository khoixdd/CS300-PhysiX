# **PhysiX**

# **Software Development Plan**

# **Version 2.2**

# **Revision History**

| Date | Version | Description | Author |
| ----- | ----- | ----- | ----- |
| 16/Oct/26 | 1.0 | Introduction & Project Overview | All team members |
| 16/Oct/26 | 1.1 | Project Organization, Project Plan | Đặng Trần Tuấn Khôi |
| 18/Oct/26 | 1.2 | Project Monitoring and Control | Đặng Trần Tuấn Khôi |
| 18/Oct/26 | 1.3 | Update team name, role responsibilities, Reporting, and PA2 target date. | All team members  |
| 26/Oct/26 | 1.4 | Added Section 4.1 project effort, sprint estimates, zero-budget assumptions and re-estimation controls. | NVLBao |
| 01/Nov/26 | 2.0 | Revised the plan for the MVP scope: replaced Projectile Motion with Ohm's Law and made the AI lab assistant mandatory. Updated Sections 1, 2.1 (scope, roadmap, objectives), 2.2 (assumptions, technology stack), 2.3 (milestones PA1–PA5), 3 (review authorities, roles table restored to template), 4.1 (estimate review), 4.2 (phases, WBS, builds, schedule, Gantt chart) and 4.3 (reporting, 14-risk register, change control). | VQLinh, DTTKhoi  |
| 14/Nov/26 | 2.1 | Clarified developer role specializations for Bảo (Core Simulation & Numerical Solvers) and Phúc (Lead Software Architect & Full-stack System Integration); detailed 70h/member effort derivation (7h/week x 10 weeks = 70h; 350h total) and added WBS activity effort allocation table; balanced sprint schedule distribution; reduced R12 risk impact to Moderate (50) with updated exposure and priority. | TTPhuc, NVLBao |
| 15/Nov/26 | 2.2 | Sections 2.1, 2.3, 4.1 and 4.2.1–4.2.3: aligned with Vision 2.3 and Use-Case Specification 2.4 — replaced the obsolete use cases UC04 and UC06 with UC03.x.4 and UC03.x.3, and described Open Lab as a bounded exploration of each experiment, unlocked for the current browser session after its Guided part is passed. | Phy6 (Group 04) |

# **Table of Contents**

[**1\. Introduction	4**](#introduction)

[**2\. Project Overview	4**](#project-overview)

[*2.1 Project Purpose, Scope, and Objectives	4*](#project-purpose-scope-and-objectives)

[*2.2 Assumptions and Constraints	5*](#assumptions-and-constraints)

[*2.3 Project Deliverables	5*](#project-deliverables)

[**3\. Project Organization	7**](#project-organization)

[*3.1 Organizational Structure	7*](#organizational-structure)

[*3.2 Roles and Responsibilities	7*](#roles-and-responsibilities)

[**4\. Management Process	8**](#management-process)

[*4.1 Project Estimates	8*](#project-estimates)

[*4.2 Project Plan	10*](#project-plan)

[4.2.1 Phase and Iteration Plan	10](#phase-and-iteration-plan)

[4.2.2 Releases	11](#releases)

[4.2.3 Project Schedule	12](#project-schedule)

[*4.3 Project Monitoring and Control	16*](#project-monitoring-and-control)

[4.3.1 Reporting	16](#reporting)

[4.3.2 Risk Management	17](#risk-management)

[4.3.3 Configuration Management	19](#configuration-management)

# **Software Development Plan**

<a id="introduction"></a>

# **1. Introduction**

   This Software Development Plan describes how the Phy6 team will build the Minimum Viable Product (MVP) of PhysiX between 05 October and 13 December 2026. It defines what the project delivers and when, how the five team members are organized, how much effort the work is expected to take, how the work is divided into phases, sprints and builds, and how progress, risks and changes are controlled.

   The product itself, including its users, features and quality requirements, is described in the PhysiX Vision document, and the behaviour of each feature is described in the PhysiX Use-Case Specification. This plan is reviewed and updated at the end of every sprint.

<a id="project-overview"></a>

# **2. Project Overview**

<a id="project-purpose-scope-and-objectives"></a>

## **2.1 Project Purpose, Scope, and Objectives**

   **Purpose:** This project delivers the Minimum Viable Product (MVP) of PhysiX, the first release of the product described in the PhysiX Vision document. The MVP offers the complete PhysiX experience on two experiments: finding an experiment in the library, carrying it out with step-by-step guidance, recording and comparing results, asking the AI lab assistant for help, and exploring apparatus freely in Open Lab. This lets schools and Phy6 validate the product with real users before more experiments and account-based features are added.

**Scope:** The MVP includes the following features of the Vision document:

* Experiment Library (UC02): the full catalogue for Grades 6–12, organized by grade, chapter and lesson; only Simple Pendulum and Ohm’s Law can be started, and all other experiments are marked “Coming soon”.
* Guided Experiments (UC03): Simple Pendulum (UC03.1) and Ohm’s Law, Grade 11 Lesson 23 (UC03.2), with the parameters, ranges and accuracy stated in Feature 3 of the Vision document.
* Measurements and Results (UC03.1.4, UC03.2.4): data table, graph and trial comparison for both experiments.
* AI Lab Assistant (UC05): required in the MVP; both experiments must keep working when the AI service is unavailable.
* Open Lab (UC03.1.3, UC03.2.3): bounded exploration of each experiment with its own apparatus, unlocked for the current browser session after the Guided part of that experiment is passed (guest users included).
* The non-functional requirements of the Vision document that apply to these features: Usability (NFR-U1 to NFR-U7), Browser and Platform Compatibility, Performance, Reliability and Robustness, Maintainability, Physics Consistency, and Documentation and Help.
  The following are planned for later releases and are not part of this project: User Accounts (UC01), Experiment History (UC07), Export Results (UC08), Report a Content Error (UC09), the Security and Privacy and Availability and Capacity requirements that depend on accounts, and all further guided experiments.

  **Roadmap:** After the MVP, PhysiX is planned to grow in the following releases. Each release will have its own plan; no dates are committed in this plan.
* Release 2 – Accounts and results: user accounts, experiment history, export of results and content error reports (UC01, UC07, UC08, UC09).
* Release 3 onwards – Curriculum expansion: new guided experiments added chapter by chapter as specializations of UC03. The order is the remaining Grade 11 experiments identified in the textbook inventory first, then Grades 10 and 12, then Natural Science for Grades 6–9. Each new experiment brings its own bounded Open Lab.

**Objectives:** The MVP is accepted when, by 13/Dec/2026:

* both experiments can be completed from the library to the result summary, and their reference tests meet the accuracy stated in the Vision document (pendulum period within 1% of T = 2π√(l/g); displayed current equal to U/R after rounding);
* every item of the usability checklist (NFR-U1 to NFR-U7) passes and is signed by the customer representative;
* the compatibility smoke test passes on all five supported browser and operating-system combinations;
* the AI lab assistant answers a prepared set of questions for every step of both experiments, and both experiments keep working when the AI service is disconnected;
* the performance targets of the included features are met on the reference computer;
* the MVP is deployed at a public web address, with a user guide and a teacher guide.

<a id="assumptions-and-constraints"></a>

## **2.2 Assumptions and Constraints**

**Assumptions:**

* The five team members can deliver the MVP within the estimated 350 person-hours (Section 4.1) alongside their other courses.
* The technology comparison carried out in Sprint 2 shows that the planned 3D interactions can run in the browser with Three.js and React Three Fiber. At the end of Sprint 2, the code repository contains only the project setup; feature implementation starts in Sprint 3.
* The textbook formulas T = 2π√(l/g) and I = U/R are adequate reference models for the two experiments within the ranges stated in the Vision document.
* An AI service provider with a free usage tier sufficient for development and demonstration is available. The provider is selected in the first week of Sprint 3.
* A physics content expert (an experienced physics teacher) is available to review both experiments before Build 3\.
* Typical school computers are at least as capable as the reference computer defined in Section 5.3 of the Vision document.

**Constraints:**

* **Schedule:** the project has a fixed duration of 10 weeks, divided into five two-week sprints from 05/Oct/2026 to 13/Dec/2026. The milestone dates in Section 2.3 cannot be moved.
* **Team:** the team is fixed at five members; no members will be added.
* **Budget:** the cash budget is zero. Only free, open-source or education-tier tools and services are used, and the AI service is used within its free tier. Any expected paid cost is discussed with the customer representative before it is incurred.
* **Technology (selected in Sprint 2):** React with TypeScript and Vite for the web application; Three.js with React Three Fiber and Drei for the 3D laboratory; the team’s own TypeScript physics solvers, kept independent of the 3D display; the Rapier physics engine only for experiments that need collisions, which the MVP experiments do not; Zustand for application state; Recharts or uPlot for graphs; Tailwind CSS with shadcn/ui for interface components; Vitest and Playwright for automated tests. AI requests pass through a server-side adapter, so that the AI service key is never exposed in the browser. Babylon.js was evaluated and not selected.
* **Platform:** desktop and laptop browsers listed in Section 5.2 of the Vision document; phones and tablets are not supported.
* **Scope:** the MVP scope in Section 2.1 is fixed for this project. Any change is handled as a change request (Section 4.3.3).

<a id="project-deliverables"></a>

## **2.3 Project Deliverables**

| Deliverable | Description / Acceptance Evidence | Target Date |
| :---- | :---- | :---- |
| Project initiation (PA1) | Vision 1.0, Software Development Plan 1.0, 3-6 main-screen UI sketches, weekly reports Week 1-2. Evidence: package reviewed by all members and submitted. | 18/Oct/2026 |
| Requirements baseline (PA2) | UI interaction specification and prototype; 3D technology comparison; Grade 11 textbook experiment inventory (Chapters I=IV); updates to the requirement documents if Build 1 reveals changes; weekly reports Week 3-4. Evidence: submitted package and reviewed Jira tasks. | 01/Nov/2026 |
| Architecture and Build 1 (PA3) | Vision 2.0, Use-Case Specification 2.0 and Software Development Plan 2.0 written for customer readers; Software Architecture Document, sections 1-4; Build 1 – the Experiment Library and the Simple Pendulum guided experiment working end to end (UC02, UC03.1); pendulum reference test results; weekly reports Week 5-6. Evidence: Build 1 demo video, test log, documents. | 15/Nov/2026 |
| Test plan and Build 2 (PA4) | Test plan and test cases; Software Architecture Document, sections 5-6; Build 2 – Ohm’s Law guided experiment (UC03.2), AI lab assistant (UC05) and Open Lab (UC03.1.3, UC03.2.3) integrated with Build 1; integration test results; refined UI; weekly reports Week 7-8. Evidence: Build 2 demo video, integration test log, documents. | 29/Nov/2026 |
| MVP release and handover (PA5) | Build 3 – the MVP deployed at a public web address; test report (usability checklist, browser compatibility, performance, physics reference tests); user guide and teacher guide; source code with run instructions; final presentation and demo; weekly reports Week 9–10. Evidence: signed usability checklist, test report, deployed MVP. | 13/Dec/2026 |

<a id="project-organization"></a>

# **3. Project Organization**

<a id="organizational-structure"></a>

## **3.1 Organizational Structure**

*[Organizational Structure diagram]*
Phy6 consists of five members. The Project Manager, who is also the Business Analyst, leads the team, plans the sprints and is accountable for every deliverable. The Software Architect owns the technical structure of the application. The other three members own the user interface, the physics models, and the AI and quality assurance work. Each work item in Jira has exactly one owner and one reviewer; work done by the Project Manager is reviewed by another member.

Two review authorities sit outside the team. The customer representative, a role played in this project by the course instructor and teaching assistants, reviews every milestone deliverable and accepts the MVP. The physics content expert, an experienced physics teacher engaged as an adviser, reviews the procedure, formulas and accuracy of each experiment before it is released.

<a id="roles-and-responsibilities"></a>

## **3.2 Roles and Responsibilities**

   Each member has one primary role and also reviews other members’ work. Documentation and testing are shared by all members.

| Person | Role |
| :---- | :---- |
| Đặng Trần Tuấn Khôi | Project Manager, Business Analyst. Plans sprints and maintains Jira; tracks progress, effort and risks; writes the weekly reports and the decision log; owns the requirement scope and acceptance criteria; runs milestone reviews and the final presentation; approves scope changes. |
| Trần Thiên Phúc | Lead Software Architect & Full-stack System Integration Developer. Owns the overall system architecture (C4 Level 1–4 and SAD), repository structure, CI/CD pipeline, state management integration, Three.js 3D workbench scene graph and lighting, apparatus interaction controls (drag, snaps, wiring), and build assembly across Sprints 1–5. |
| Võ Quốc Linh | Backend and AI Developer, Quality Assurance. Builds the AI lab assistant and its server-side adapter; prepares the experiment catalogue data; maintains traceability between the Vision, the use cases and the tests; writes the test plan and the test report and coordinates system testing. |
| Trần Đặng Lê Huy | UI/UX Designer, Frontend Developer. Designs the user interface; builds the Experiment Library, step list, controls, data table, graph and comparison view; runs the usability checklist; writes the user guide and the teacher guide. |
| Nguyễn Văn Lê Bảo | Core Simulation & Numerical Solvers Developer, Physics Validation Lead. Owns the authoritative pure TypeScript physics solvers (analytical and RK4/Verlet numerical integration), physical constants, SI unit conversions, textbook reference accuracy benchmarks, scientific error bounds (≤1% domain verification), and automated physics test suites. |

<a id="management-process"></a>

# **4. Management Process**

<a id="project-estimates"></a>

## **4.1 Project Estimates**

**Estimation basis and calculation:**
The baseline estimate covers all project activities required to deliver the PhysiX MVP across the fixed 10-week academic timeframe (05/Oct/2026 – 13/Dec/2026, comprising five 2-week sprints): requirements, architecture, implementation, testing, integration, documentation, and project governance.
- **Per-Member Weekly Commitment:** Each of the 5 team members commits an average of **7.0 productive person-hours per week** (~14.0 person-hours per 2-week sprint) dedicated to PhysiX. This allocation conforms to standard university guidelines for a 3-credit senior software engineering capstone course taken concurrently with 3–4 other final-year academic subjects:
  $$\text{Individual Effort} = 7.0\text{ hours/week} \times 10\text{ weeks} = 70.0\text{ person-hours per member}$$
- **Total Team Effort:**
  $$\text{Total Project Effort} = 5\text{ members} \times 70.0\text{ person-hours} = 350.0\text{ person-hours}$$

The bottom-up estimation was synthesized from the Work Breakdown Structure (WBS) in Section 4.2.1, reviewed during Sprint 2 planning poker sessions, and validated against early spikes.

**Effort distribution by WBS activity:**

| WBS Activity Group | Scope and Key Deliverables | Total Effort (h) | Share (%) | Avg / Member (h) |
| :--- | :--- | :---: | :---: | :---: |
| **WBS 1: Project Management & Governance** | Sprint planning, daily Jira maintenance, weekly progress reports, risk/decision logs, milestone reviews | 30 | 8.6% | 6.0 |
| **WBS 2: Requirements & Pedagogical Analysis** | User interviews, survey analysis, Vision, Use-Case Specifications, GDPT 2018 experiment inventory, UI prototyping | 50 | 14.3% | 10.0 |
| **WBS 3: Architecture & System Design** | C4 Level 1–4 architecture, 3D technology spikes, RUP SAD documentation, data & solver contracts | 55 | 15.7% | 11.0 |
| **WBS 4: Core Implementation & 3D Integration** | Physics solvers (Pendulum & Ohm), Three.js workbench scenes, interaction controls, UI components, AI adapter | 130 | 37.1% | 26.0 |
| **WBS 5: Quality Assurance & Physics Testing** | Unit tests, numerical reference verification, integration testing, usability checklist, test plan & report | 65 | 18.6% | 13.0 |
| **WBS 6: Deployment, Documentation & Handover** | Public cloud deployment, CI/CD pipelines, user guide, teacher guide, final presentation & demo rehearsal | 20 | 5.7% | 4.0 |
| **Total Project Effort** | **Full 10-week lifecycle across all 5 team members** | **350** | **100%** | **70.0** |

**Effort allocation by team member:**

| Team member / role | Primary estimate focus | Effort (person-hours) | Share |
| :---- | :---- | :---- | :---- |
| Đặng Trần Tuấn Khôi \- Project Manager / Business Analyst | Sprint planning, Jira, weekly reports and decision log, requirement scope and acceptance criteria, milestone reviews, final presentation | 70 | 20.0% |
| Trần Thiên Phúc \- Lead Software Architect / Full-stack Developer | Software Architecture Document, project setup and deployment, pendulum and circuit 3D scenes, apparatus interactions, Open Lab, build integration | 70 | 20.0% |
| Võ Quốc Linh \- Backend and AI Developer / QA | Experiment catalogue data, AI lab assistant and server-side adapter, traceability, test plan, system testing, test report | 70 | 20.0% |
| Trần Đặng Lê Huy — UI/UX Designer / Frontend Developer | UI design, Experiment Library, step list, controls, data table, graph and comparison, usability checklist, user guide and teacher guide | 70 | 20.0% |
| Nguyễn Văn Lê Bảo — Core Simulation Developer / Physics Lead | Pendulum and Ohm’s law solvers, reference tests, units, ranges and accuracy, physics validation of readings and graphs | 70 | 20.0% |
| Total | Five members; reviews and shared testing included | 350 | 100% |

**Sprint effort allocation (person-hours):**

| Sprint / dates | Planned effort | Avg / Member | Re-estimation checkpoint & Focus |
| :---- | :---: | :---: | :--- |
| S1 – 05-18 Oct | 55 | 11.0 h | Inception: baseline scope, initial documents and UI sketches, task ownership and first risks. |
| S2 – 19 Oct-01 Nov | 70 | 14.0 h | Elaboration: requirements baseline, 3D tech spike, inventory; estimate reviewed at sprint end. |
| S3 – 02-15 Nov | 75 | 15.0 h | Elaboration / Build 1: architecture baseline, Simple Pendulum end-to-end, core UI pipeline. |
| S4 – 16-29 Nov | 80 | 16.0 h | Construction / Build 2: Ohm’s Law, AI adapter, Open Lab, integration tests; protect MVP scope. |
| S5 – 30 Nov-13 Dec | 70 | 14.0 h | Transition / Handover: regression testing, usability checklist sign-off, user/teacher guides, deployment. |

**Estimate review at the end of Sprint 2 (01/Nov/2026):** During Sprint 2 the scope changed. Projectile Motion was replaced by Ohm’s Law, the AI lab assistant became mandatory instead of optional, and Open Lab was limited to the apparatus of the two experiments. Ohm’s Law replaces an experiment rather than adding one, and limiting Open Lab reduces its effort, so this plan keeps the total at 350 person-hours. Because the AI lab assistant is now mandatory, its work starts in Sprint 3 instead of being left until the end (Section 4.2.3). The team confirms or adjusts these figures at Sprint 3 planning on 02/Nov/2026. From Sprint 3, actual hours are recorded in Jira for every task and compared with this estimate at every sprint review.

**Budget and tools:** The planned cash budget is zero. The team uses free, open-source or education-tier tools: Jira for task tracking, GitHub for source code and continuous integration, Google Drive for documents, Figma for UI design, a free hosting service with serverless functions for deployment, and the free tier of the selected AI service. No paid service or 3D asset is assumed. If a free-tier limit threatens delivery, the team first chooses a free alternative or reduces non-essential work; any expected cost is discussed with the customer representative before it is incurred.

**Estimation method and control:** At each sprint planning meeting, the team estimates every task of the sprint in ideal hours using planning poker, taking one already-completed task as the reference. At each sprint review, the Project Manager compares estimated and actual hours, completed acceptance criteria and open defects, and records the revised forecast in Jira and the weekly report. The end date cannot move, so if the work falls behind, scope is protected in this order: Guided Experiments and Measurements and Results (UC03, UC03.1, UC03.2, including UC03.x.4) first, then the AI lab assistant (UC05), then the Experiment Library (UC02), and finally Open Lab interactions (UC03.x.3), which are the first to be simplified.

<a id="project-plan"></a>

## **4.2 Project Plan**

<a id="phase-and-iteration-plan"></a>

### *4.2.1 Phase and Iteration Plan*

| Phase / sprint | Dates in 2026 | Objectives and exit criteria |
| :---- | :---- | :---- |
| Inception / S1 | 05-18 Oct | Objectives: agree on the product idea and its users based on interviews and the survey; prepare Vision 1.0, SDP 1.0 and UI sketches; set up Jira and GitHub. Exit criteria: PA1 submitted; product direction agreed by all members. |
| Elaboration / S2 | 19 Oct-01 Nov | Objectives: requirements baseline (Vision, use cases, non-functional requirements), Grade 11 textbook experiment inventory, comparison and selection of the 3D technology, UI interaction specification. Exit criteria: PA2 submitted; MVP scope agreed; technology stack selected; Sprint 3 tasks estimated. |
| Elaboration / S3 | 02-15 Nov | Objectives: architecture (SAD sections 1–4), proven by Build 1 (Experiment Library and Simple Pendulum end to end); AI service selected. Exit criteria: Build 1 passes the pendulum reference tests and is demonstrated; SAD reviewed; PA3 submitted. |
| Construction / S4 | 16-29 Nov | Objectives: Ohm’s Law experiment, AI lab assistant, Open Lab; test plan and test cases; SAD sections 5–6. Exit criteria: Build 2 contains every MVP feature; integration tests pass with no open blocking defect; PA4 submitted. |
| Transition / S5 | 30 Nov-13 Dec | Objectives: system testing against the Vision requirements, defect fixing, deployment, user and teacher guides, final presentation. Exit criteria: every objective in Section 2.1 is met; usability checklist signed; MVP deployed; PA5 submitted and demonstrated. |

   Every sprint starts on Monday with a planning meeting, at which the team selects tasks from the Jira backlog, estimates them with planning poker, assigns one owner and one reviewer to each task and agrees its acceptance criteria. A short check-in at the end of the first week compares progress with the plan. On the last day of the sprint (Sunday), the sprint review demonstrates the completed work and records open defects, and the retrospective agrees on one or two improvements for the next sprint.

**Work breakdown structure**

1. Project management – 1.1 sprint planning and reviews; 1.2 weekly reports and decision log; 1.3 risk and change management; 1.4 milestone submissions.
2. Requirements – 2.1 interviews and survey; 2.2 Vision; 2.3 Use-Case Specification; 2.4 textbook experiment inventory; 2.5 UI interaction specification and prototype.
3. Architecture and design – 3.1 3D technology comparison; 3.2 Software Architecture Document; 3.3 experiment data format and catalogue structure.
4. Implementation – 4.1 project setup and continuous integration; 4.2 Experiment Library (UC02); 4.3 guided-experiment framework and step list (UC03); 4.4 Simple Pendulum: solver, 3D scene, controls (UC03.1); 4.5 Ohm’s Law: solver, circuit scene, wiring (UC03.2); 4.6 measurements, data table, graph and comparison (UC03.x.4); 4.7 AI lab assistant and server-side adapter (UC05); 4.8 bounded Open Lab for both experiments (UC03.1.3, UC03.2.3).
5. Testing – 5.1 physics reference tests; 5.2 test plan and test cases; 5.3 integration tests; 5.4 system tests (usability, browser compatibility, performance); 5.5 defect fixing; 5.6 test report.
6. Deployment and handover – 6.1 deployment at a public web address; 6.2 user guide and teacher guide; 6.3 final presentation and demo.

**Milestones**

* M1 – Project initiation (PA1), 18/Oct/2026: Vision 1.0 and SDP 1.0 submitted.
* M2 – Requirements baseline (PA2), 01/Nov/2026: requirements documents submitted; MVP scope and technology stack agreed.
* M3 – Architecture and Build 1 (PA3), 15/Nov/2026: Simple Pendulum works end to end and passes its reference tests.
* M4 – Test plan and Build 2 (PA4), 29/Nov/2026: every MVP feature integrated; integration tests pass.
* M5 – MVP release (PA5), 13/Dec/2026: every objective in Section 2.1 met; MVP deployed and demonstrated.

<a id="releases"></a>

### *4.2.2 Releases*

| Build / target | Type | Planned content and testing |
| :---- | :---- | :---- |
| Build 1 / 15 Nov | Internal demo (architecture baseline) | Content: Experiment Library with the Grades 6–12 catalogue, in which only Simple Pendulum can be started; Simple Pendulum guided experiment with step list, controls, live readings, data table, T–l graph and trial comparison (UC02, UC03.1). Testing: pendulum reference tests (period within 1%); manual run of every UC03.1 alternative flow; smoke test in Chrome on Windows. |
| Build 2 / 29 Nov | Integrated demo (all MVP features) | Content: Build 1 plus the Ohm’s Law guided experiment with wiring and wrong-connection messages (UC03.2), the AI lab assistant with confirmation and fallback (UC05), and the Open Lab of both experiments (UC03.1.3, UC03.2.3). Testing: Ohm’s law reference tests; integration tests for moving between experiments and Open Lab; AI disconnection test; test cases from the test plan. |
| Build 3 / 13 Dec | MVP release (deployed at a public web address) | Content: every MVP feature with known defects fixed; user guide and teacher guide. Testing: full test plan, including the usability checklist NFR-U1 to NFR-U7 signed by the customer representative, browser compatibility on all five combinations, performance on the reference computer, and regression testing of Builds 1 and 2. |

  Each build is tagged in GitHub (build-1, build-2, mvp-1.0) and demonstrated at the sprint review. A change enters a build only after its automated tests pass and another member has reviewed it.

<a id="project-schedule"></a>

### *4.2.3 Project Schedule*

| Sprint / target | Key tasks and owners | Dependencies and evidence |
| :---- | :---- | :---- |
| S1 / 05-18 Oct | **Khôi:** set up Jira, GitHub and the responsibility matrix; consolidate interviews and the survey; submit PA1.  **Linh and Huy:** draft the Vision and SDP; prepare 3-6 UI sketches. **Phúc:** set repository conventions. **Bảo:** review physics content. | Depends on the PA0 proposal and interviews. Evidence: PA1 package; weekly reports Week 1-2. |
| S2 / 19 Oct-01 Nov  | **Phúc:** 3D technology comparison, repository baseline, use-case model, SDP revision. Linh: Vision, AI use case, textbook inventory Chapters I–II, traceability checklist. **Bảo:** measurement use case, non-functional requirements, textbook inventory Chapters III–IV, effort estimates. **Huy:** Guided Lab interaction specification and UI prototype. **Khôi:** product baseline, cross-review, weekly reports, PA2 submission. **Linh (30 Oct-01 Nov):** rewrite the Vision, Use-Case Specification and SDP as version 2.0 for customer readers. | Depends on PA1 and course feedback. Evidence: PA2 package; weekly reports Week 3-4. |
| S3 / 02-15 Nov | **Week 5 (02–08 Nov):** **Phúc:** SAD sections 1-4 draft; project setup with React, TypeScript, React Three Fiber and continuous integration. **Bảo:** pendulum solver and reference tests (due 08 Nov). **Linh:** AI service selection and adapter spike (due 08 Nov); experiment catalogue data. Huy: Experiment Library screens. Khôi: weekly report Week 5\. **Week 6 (09-15 Nov): Phúc:** pendulum 3D scene and drag controls; integrate Build 1 (due 14 Nov). **Huy:** step list, controls, data table, T–l graph and comparison view. **Bảo:** validate the pendulum readings shown in the interface. **Linh:** start the AI lab assistant; Build 1 test log. **Khôi:** Build 1 review, weekly report Week 6, PA3 submission (15 Nov). | Depends on the S2 technology decision and use cases. Evidence: Build 1 tag, reference test results, SAD sections 1-4, PA3 package. |
| S4 / 16-29 Nov | **Week 7 (16–22 Nov): Bảo:** Ohm’s law solver and reference tests (due 22 Nov). **Phúc:** circuit scene, wiring and detection of wrong connections. **Huy:** Ohm’s Law controls; refine the comparison view. **Linh:** AI lab assistant with experiment context, confirmation and fallback; test plan draft (due 22 Nov). **Khôi:** weekly report Week 7; traceability check of Vision, use cases and tests with Linh. **Week 8 (23–29 Nov):** **Phúc and** **Huy:** Open Lab of both experiments; integrate Build 2 (due 28 Nov). **Phúc:** SAD sections 5-6.  **Linh and Khôi:** test cases and integration tests. Bảo: validate Ohm’s law readings and graphs. **Khôi:** weekly report Week 8, PA4 submission (29 Nov). | Depends on Build 1 and the measurement features (UC03.x.4). Evidence: Build 2 tag, integration test log, test plan and test cases, PA4 package. |
|  | **Week 9 (30 Nov–06 Dec):** **System testing led by Linh:** usability checklist (Huy), browser compatibility (Huy, Phúc), performance (Phúc), physics reference tests (Bảo), AI tests (Linh). **Phúc, Huy and Bảo:** fix defects. **Phúc:** deploy to the public web address. **Khôi:** weekly report Week 9; send the usability checklist to the customer representative for sign-off. **Week 10 (07–13 Dec):** **Phúc, Huy and Bảo:** fix the remaining defects (code freeze 11 Dec). **Huy:** user guide and teacher guide. **Linh:** test report. **Khôi:** final presentation and demo rehearsal; weekly report Week 10; PA5 submission (13 Dec). | Depends on Build 2 and the test plan. Evidence: mvp-1.0 tag, test report, signed usability checklist, user and teacher guides, PA5 package. |

<a id="project-monitoring-and-control"></a>

## **4.3 Project Monitoring and Control**

<a id="reporting"></a>

### *4.3.1 Reporting*

Project status is reported and controlled through the following channels and artifacts:

* **Jira board (updated daily):** every task has one owner, one reviewer, an estimate and a status (To Do → In Progress → In Review → Testing → Done). A task is Done only when the reviewer has accepted it and the evidence (document section, commit, build or screenshot) is linked. Owners post progress as a comment in the format \[PROGRESS yyyy-mm-dd\]: done since last update, remaining work, blockers, evidence, actual and remaining hours, reviewer.
* **Weekly report (every Sunday):** prepared by the Project Manager on the course template, listing achievements with percentage complete, issues with their impact, owner and action date, and next week’s goals, each linked to its Jira evidence.
* **Sprint meetings:** planning on the first day of each sprint, a check-in at the end of the first week, and review and retrospective on the last day. Minutes, decisions and actions are stored in the shared Google Drive folder.
* **Decision log:** every scope or product decision is recorded with its date, the person who decided, the reason and the affected documents.
* **Risk register:** the risks in Section 4.3.2 are reviewed at every weekly meeting, and the top five are reported in the weekly report.
* **Quick communication:** Messenger for urgent messages and short discussions; Slack for task reminders and deadline follow-up.
* **Escalation:** a blocker that is not solved within two days is raised to the Project Manager, who decides on an action at the next meeting or earlier.

<a id="risk-management"></a>

### *4.3.2 Risk Management*

  Risks are identified, analysed and prioritized with the method of the course (LN03). Probability is rated Unlikely (10), Seldom (25), Occasional (50), Likely (75) or Frequently (90). Impact (loss) is rated Negligible (10), Insignificant (25), Moderate (50), Serious (75) or Catastrophic (90). Risk exposure is Probability × Impact, and risks are ranked by exposure. The register is reviewed at every weekly meeting and re-assessed at the end of every sprint.

| Risk ID | Risk Description | Probability | Impact | Risk Exposure | Priority | Mitigation Strategy or Contingency Plan |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| R01 | Building the 3D apparatus interactions (dragging the bob, connecting wires, placing apparatus in Open Lab) takes much longer than estimated. | Likely (75) | Serious (75) | 5625 | 1 | Mitigation: build the pendulum interaction first in Week 5 as a spike; use Drei interaction helpers; let wire ends snap to terminals; always offer typed values as an alternative to dragging. Contingency: simplify Open Lab to placing and connecting the apparatus of the two experiments. |
| R02 | Members have less time than planned because of other courses and end-of-semester exams (late November – December). | Likely (75) | Serious (75) | 5625 | 2 | Mitigation: finish all feature work by Build 2 (29 Nov) so that Sprint 5 is testing only; name a backup for each work area; track actual hours weekly. Contingency: move visual polish to Release 2 while keeping every MVP objective. |
| R03 | Requirements or document format change late, as happened in Sprint 2\. | Likely (75) | Moderate (50) | 3750 | 3 | Mitigation: freeze the MVP scope at PA3; handle every change as a change request with its effect on effort and dates (Section 4.3.3); keep traceability between the Vision, use cases and tests so that affected parts are found quickly. |
| R04 | No AI service with a free tier meets the needs for answer quality, speed and cost, or its limits are reached during testing or the demo. | Occasional (50) | Serious (75) | 3750 | 4 | Mitigation: compare at least two providers in Week 5; use an adapter so that the provider can be changed; limit questions to 30 per hour; cache answers to prepared questions. Contingency: answer prepared questions from a reviewed built-in answer set when the service fails. |
| R05 | The AI lab assistant gives incorrect or misleading physics explanations. | Occasional (50) | Serious (75) | 3750 | 5 | Mitigation: send only the current experiment context; restrict answers to the current experiment; quote values only from PhysiX’s instruments; have Bảo and the physics content expert review the answers to the prepared question set; show a warning under every answer and a ‘Report this answer’ link. |
| R06 | The physics solvers, the 3D scene and the interface do not work together correctly (for example, readings differ from the animation). | Occasional (50) | Serious (75) | 3750 | 6 | Mitigation: one shared state store; solver interfaces defined in the SAD before coding; integrate continuously; continuous integration runs all tests on every pull request. |
| R07 | Effort is underestimated because the team has no historical data. | Occasional (50) | Serious (75) | 3750 | 7 | Mitigation: estimate with planning poker; compare estimated and actual hours at every sprint review from Sprint 3; Sprint 5 contains no new features and acts as a buffer. |
| R08 | 3D scenes run too slowly on school computers with integrated graphics. | Occasional (50) | Moderate (50) | 2500 | 8 | Mitigation: low-polygon models, few lights and shadows; measure on the reference computer from Build 1\. Contingency: provide a lower-quality graphics setting. |
| R09 | A supported browser, especially Safari on macOS, shows the 3D scene or graphs incorrectly. | Occasional (50) | Moderate (50) | 2500 | 9 | Mitigation: run the compatibility smoke test on every build, not only in Sprint 5; use only WebGL 2.0 features supported by all listed browsers; arrange access to a Mac before Build 1\. |
| R10 | The physics content expert is not available in time to review the experiments. | Occasional (50) | Moderate (50) | 2500 | 10 | Mitigation: contact the expert in Sprint 3 and agree on review dates before Build 2; Bảo prepares a short review pack. Contingency: ask the physics teachers interviewed in PA0 to review. |
| R11 | Simulated results do not match the textbook because of a formula, unit or rounding error. | Seldom (25) | Serious (75) | 1875 | 11 | Mitigation: solvers independent of the 3D display, with reference tests run in continuous integration; every formula change reviewed by a second member and the physics content expert. |
| R12 | Preparing the Grades 6-12 catalogue data (chapters, lessons and experiments) takes longer than planned. | Likely (75) | Insignificant (25) | 1875 | 12 | Mitigation: complete Grade 11 first and list other grades at chapter and lesson level; fill in experiments gradually and mark them “Coming soon”. |
| R13 | A key member becomes unavailable (for example, through illness or exam crunch) temporarily just before a build. | Seldom (25) | Moderate (50) | 1250 | 13 | Mitigation: every work area has a designated backup who reviews its code; comprehensive architecture and setup docs are kept in the repository; modular task decoupling allows members to assist. |
| R14 | Limits of the free hosting service (bandwidth, request limits, slow start-up) affect the demo. | Seldom (25) | Moderate (50) | 1250 | 14 | Mitigation: deploy early, at Build 2; keep 3D assets small. Contingency: run the final demo from a local build. |

<a id="configuration-management"></a>

### *4.3.3 Configuration Management*

  **Source code:** A GitHub repository stores the application code, physics solvers, tests, 3D assets and technical notes. The main branch is protected. Each Jira task is developed on its own branch named after the task (for example, SCRUM-90-pendulum-solver) and merged through a pull request only after at least one other member has approved it and continuous integration (linting, unit tests and physics reference tests) has passed. Builds are tagged build-1, build-2 and mvp-1.0. Dependency versions are fixed in the committed lock file.

  **Documents:** A shared Google Drive folder stores plans, requirements, designs, reports and meeting minutes, with one subfolder per milestone (PA1–PA5). Files are named Phy6-PhysiX-\<Document\>-v\<version\>, every document keeps its revision history, and a read-only copy of each submitted version is kept. Jira tasks link to the documents and commits they produce.

  **Secrets and third-party assets:** The AI service key is stored only in the server-side environment variables of the hosting service and is never committed to the repository; the repository contains an example file listing only the variable names. The licence of every third-party library and 3D model is recorded in a credits file.

  **Change control:** Anyone may request a change by adding a \[CHANGE yyyy-mm-dd\] comment in Jira, stating the old and new requirement, the reason, who requested it, the affected documents and tasks, and the expected effect on effort and dates. The Project Manager assesses the request with the owners of the affected work. An approved change is applied to every affected document (Vision, Use-Case Specification, SDP), with a new revision history entry, and is reported in the weekly report. A rejected change is recorded together with the reason.
