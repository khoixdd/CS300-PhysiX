# PhysiX - Software Development Plan

**Version:** 1.3

## Revision History

| Date | Version | Description | Author |
| :---: | :---: | :--- | :--- |
| 16/Oct/26 | 1.0 | Introduction & Project Overview | All team members |
| 16/Oct/26 | 1.1 | Project Organization, Project Plan | Đặng Trần Tuấn Khôi |
| 18/Oct/26 | 1.2 | Project Monitoring and Control | Đặng Trần Tuấn Khôi |
| 18/Oct/26 | 1.3 | Update team name, role responsibilities, Reporting, and PA2 target date. | All team members |

---

## Table of Contents

* [1. Introduction](#1-introduction)
* [2. Project Overview](#2-project-overview)
  * [2.1 Project Purpose, Scope, and Objectives](#21-project-purpose-scope-and-objectives)
  * [2.2 Assumptions and Constraints](#22-assumptions-and-constraints)
  * [2.3 Project Deliverables](#23-project-deliverables)
* [3. Project Organization](#3-project-organization)
  * [3.1 Organizational Structure](#31-organizational-structure)
  * [3.2 Roles and Responsibilities](#32-roles-and-responsibilities)
* [4. Management Process](#4-management-process)
  * [4.1 Project Estimates](#41-project-estimates)
  * [4.2 Project Plan](#42-project-plan)
    * [4.2.1 Phase and Iteration Plan](#421-phase-and-iteration-plan)
    * [4.2.2 Releases](#422-releases)
    * [4.2.3 Project Schedule](#423-project-schedule)
  * [4.3 Project Monitoring and Control](#43-project-monitoring-and-control)
    * [4.3.1 Reporting](#431-reporting)
    * [4.3.2 Risk Management](#432-risk-management)
    * [4.3.3 Configuration Management](#433-configuration-management)

---

# Software Development Plan

<a id="1-introduction"></a>

## 1. Introduction

This Software Development Plan defines the scope, team responsibilities, five-sprint schedule, software builds, and progress reporting for PhysiX. It guides the Phy6 team through the Inception, Elaboration, and Construction phases of the CS300 project.

---

<a id="2-project-overview"></a>

## 2. Project Overview

<a id="21-project-purpose-scope-and-objectives"></a>

### 2.1 Project Purpose, Scope, and Objectives

**Purpose:** Develop PhysiX, a web-based 3D physics laboratory that helps secondary-school students in Grades 6–12 understand physics through experiments and measurements. Teachers can use it for classroom demonstrations.

**Scope:** The project will focus on delivering a core set of features for students and teachers. The main functionalities will include:

* A Curriculum Experiment Library with ready-to-launch experiments.
* An Open Laboratory for free exploration and apparatus assembly.
* Interactive 3D simulations for an initial selection of physics experiments. Simple Pendulum and Projectile Motion are the initial candidates.
* Experiment controls (start, pause, reset, parameter adjustment).
* Virtual measuring tools and dynamic results/graphs plotting.
* An optional AI-driven contextual assistant for guidance.
* The initial scope will not include a native mobile application, multiplayer collaboration, or user account management.

**Objectives:** By the end of the project, we aim to achieve the following objectives:

* Deliver a deployed, working web application with all the features defined in the scope.
* Implement the selected experiments with consistent physics calculations, virtual instrument readings, and result graphs.
* Ensure the platform is user-friendly and provides clear, understandable measurements and visual feedback to students.

<a id="22-assumptions-and-constraints"></a>

### 2.2 Assumptions and Constraints

**Assumptions:**

* The 5-person team can complete the defined scope within the 5-sprint schedule, leveraging free or education-tier development tools.
* A functional 3D rendering engine (e.g., Three.js/Babylon.js) can be successfully integrated with React on the frontend.
* Analytical formulas for the selected experiments are available and verifiable against standard physics textbooks.

**Constraints:**

* **Schedule:** The project has a fixed, non-negotiable 10-week (5-sprint) deadline (October–December 2026).
* **Team:** The project team is fixed at 5 members with limited time alongside other coursework.
* **Environment:** Desktop/laptop web browsers with WebGL support are the primary target; mobile 3D optimization is excluded.
* **Budget:** This is a zero-budget project. All tools, assets, and hosting must be from free-tier plans.

<a id="23-project-deliverables"></a>

### 2.3 Project Deliverables

| Deliverable | Description / Acceptance Evidence | Target Date |
| :--- | :--- | :---: |
| **PA1 Package** | Initial SDP and Vision, 3–6 main-screen sketches, and two Sprint 1 weekly reports; package reviewed before submission. | 18/Oct/2026 |
| **PA2 Requirements and feasibility baseline** | Revised plan, use-case model/specifications and weekly reporting; runnable apparatus-interaction prototype and recorded experiment scope and 3D framework decisions. | 01/Nov/2026 |
| **PA3 Architecture and Build 1** | Architecture, class/data design as needed, use-case updates, weekly reporting and a working first experiment with controls, measurements, and reference tests. | 15/Nov/2026 |
| **PA4 Test plan, UI and Build 2** | Integrated guided/open-lab workflows for the agreed subset, test plan, refined UI, weekly reporting and integration results. | 29/Nov/2026 |
| **PA5 Build 3 and final handover** | Test results, resolved blocking defects, source and run instructions, user guidance, final documents and project demonstration. | 13/Dec/2026 |

#### Management Artifacts

| Artifact | Description / Location | Update Frequency |
| :--- | :--- | :---: |
| **Jira Project Board** | Live tracking of all sprint tasks, issues, and progress. | Updated Daily |
| **Meeting Minutes** | Records of formal team meetings, stored in the shared Google Drive folder. | Weekly / Post-meeting |
| **Weekly Reports** | Summaries of completed work, blockers, and next steps (PA1 includes 2 initial reports). | End of each week |

---

<a id="3-project-organization"></a>

## 3. Project Organization

<a id="31-organizational-structure"></a>

### 3.1 Organizational Structure

*[Organizational Structure diagram]*

Phy6 consists of five members led by the Project Manager, who also performs business analysis. The Software Architect defines the technical structure. Frontend and backend developers implement the application, while two members share testing responsibilities. The instructor and teaching assistants review deliverables and provide feedback.

Members collaborate across requirements analysis, design, implementation, testing, and documentation. Each work item has one responsible owner and a reviewer. The Project Manager coordinates release approval; work completed by the manager is reviewed by another team member.

<a id="32-roles-and-responsibilities"></a>

### 3.2 Roles and Responsibilities

The following responsibilities define the primary contribution of each team member. Documentation and testing are shared activities.

| Person | Role(s) | Key Responsibilities |
| :--- | :--- | :--- |
| **Đặng Trần Tuấn Khôi** | Project Manager, Business Analyst | Plan sprints, maintain Jira, track deadlines, and coordinate submissions. Collect user needs, define scope and acceptance criteria, and review requirements with the team. |
| **Trần Thiên Phúc** | Software Architect, Developer | Define the system architecture and component interfaces. Evaluate the 3D engine, implement scenes and equipment interactions, and review integration and performance. |
| **Võ Quốc Linh** | Backend Developer, Tester | Develop backend services and external API connections. Protect API keys, prepare and execute tests, report defects, and verify fixes. |
| **Trần Đặng Lê Huy** | UI/UX Designer, Frontend Developer | Design UI prototypes and implement experiment browsing, laboratory navigation, parameter controls, instruments, and result views. |
| **Nguyễn Văn Lê Bảo** | Developer, Tester | Implement physics models, define units and model assumptions, and validate motion, readings, and graphs against reference cases. |

---

<a id="4-management-process"></a>

## 4. Management Process

<a id="41-project-estimates"></a>

### 4.1 Project Estimates

*(Project effort and detailed sprint estimates are established in the Elaboration phase; baseline scope planning is detailed in Section 4.2).*

<a id="42-project-plan"></a>

### 4.2 Project Plan

<a id="421-phase-and-iteration-plan"></a>

#### 4.2.1 Phase and Iteration Plan

| Phase / sprint | Dates in 2026 | Objectives and exit criteria |
| :--- | :---: | :--- |
| **Inception / S1** | 05–18 Oct | Agree on the two-mode product direction, consolidate available user evidence, prepare Vision/SDP and 3–6 UI sketches, produce two weekly reports, and establish assigned tracking tasks. |
| **Elaboration / S2** | 19 Oct–01 Nov | Confirm the initial experiment/apparatus subset; refine use cases; test equipment discovery, placement, supported setup validation and reset; record technical choices and revised estimates. |
| **Elaboration / S3** | 02–15 Nov | Produce architecture and a working first experiment: open a prepared experiment, interact with supported apparatus in Open Lab, run/pause/reset, and check initial measurements against references. |
| **Construction / S4** | 16–29 Nov | Complete the agreed experiment subset across the two modes; integrate instruments, data and graphs; refine UI and execute integration tests. Add optional AI only if core work is stable. |
| **Construction / S5** | 30 Nov–13 Dec | Run regression, browser, usability and performance checks; fix blocking defects; finalize documentation and demonstrate the tested build. |

At sprint planning, the team selects tasks, assigns owners, identifies dependencies, and defines acceptance criteria. At sprint review, members demonstrate completed work and record outstanding defects. A retrospective identifies improvements for the next sprint.

<a id="422-releases"></a>

#### 4.2.2 Releases

| Build / target | Type | Planned content and testing |
| :--- | :---: | :--- |
| **Build 1 / 15 Nov** | Internal demo | One selected experiment with prepared setup, a limited Open Lab apparatus set, simulation controls, initial instruments, and physics reference tests. |
| **Build 2 / 29 Nov** | Integrated demo | Integrated guided and open-laboratory workflows for the selected experiments, with apparatus interaction, measurements, and results. Test experiment switching, reset, and data consistency. |
| **Build 3 / 13 Dec** | Final demo | A stable application with regression, compatibility, usability, and performance results; deployment/run instructions and user guidance. Verify AI failure handling if AI support is included. |

Three software builds will be produced for testing. A technical prototype in Sprint 2 will evaluate apparatus interaction and rendering feasibility. Changes are tested and reviewed before integration into a release build.

<a id="423-project-schedule"></a>

#### 4.2.3 Project Schedule

| Sprint / target | Key tasks and owners | Dependencies and evidence |
| :--- | :--- | :--- |
| **S1 / 18 Oct** | **Linh and Huy:** prepare planning documents and UI sketches. **Khoi:** set up task tracking, review and submit PA1. **Phuc:** establish repository conventions. **Bao:** review physics content. | Deliver Vision, SDP, UI sketches and two weekly reports. Record task assignments and document/repository links. |
| **S2 / 01 Nov** | **Khoi:** define requirements and acceptance criteria. **Phuc:** prototype equipment interaction and define component interfaces. **Bao:** specify physics calculations and units. **Huy:** design both user flows and implement navigation. **Linh:** set up backend/API support and prepare tests. | Use the reviewed requirements and UI sketches. Complete the prototype and select the initial experiment/apparatus subset and technical approach. |
| **S3 / 15 Nov** | **Phuc:** implement scenes and equipment interactions. **Bao:** implement the first physics model and reference tests. **Huy:** build laboratory controls. **Linh:** implement required backend interfaces and test workflows. **Khoi:** coordinate integration and review Build 1. | Requires the Sprint 2 interfaces and selected scope. Deliver architecture, Build 1 and reference test results. |
| **S4 / 29 Nov** | **Phuc, Huy and Bao:** complete the selected experiment subset, instruments and graphs. **Linh:** execute integration tests and prepare the test plan. **Khoi:** integrate Build 2. | Extend the working first experiment. Deliver Build 2, refined UI, test plan and defect records. Schedule AI support after core integration. |
| **S5 / 13 Dec** | **Linh:** coordinate regression testing. **Phuc:** optimize rendering. **Huy:** improve usability and browser compatibility. **Bao:** validate physics. **Khoi:** prepare the final build and demonstration. | Complete integration testing before regression. Deliver Build 3, test results, user/run instructions and final presentation materials. |

---

<a id="43-project-monitoring-and-control"></a>

### 4.3 Project Monitoring and Control

<a id="431-reporting"></a>

#### 4.3.1 Reporting

Project progress and team communication will be managed through the following channels:

* **Messenger:** Send team announcements, communicate urgent changes, and hold quick discussions.
* **Slack:** Send task reminders, follow up on deadlines, and remind members to update their progress.
* **Jira:** Assign tasks, identify responsible members, schedule work by sprint, and track task status. Members update their tasks and link completed work to documents, code changes, or test results.
* **Weekly reports:** Summarize completed work, ongoing tasks, blockers, and next steps. The Project Manager consolidates the report. PA1 includes two reports for the two weeks of Inception.
* **Meetings and minutes:** Review progress and resolve blockers during weekly meetings. Store decisions, assigned actions, and deadlines in the shared Google Drive folder.

<a id="432-risk-management"></a>

#### 4.3.2 Risk Management

*(Risk register is updated continuously starting in Sprint 2 based on technical spikes and requirement clarifications).*

<a id="433-configuration-management"></a>

#### 4.3.3 Configuration Management

* **Source code:** GitHub stores application code, physics models, configuration, and technical documentation. Members develop on task branches and submit pull requests for review before merging into the main branch. Release tags identify packaged builds.
* **Documents and assets:** A shared Google Drive workspace stores plans, reports, meeting records, UI designs, and submission files. Revision histories identify document changes. Jira tasks link to the relevant source changes and deliverables.
* **Configuration and change control:** Environment variables and protected server configuration store credentials. Dependency versions and third-party asset licenses are recorded. Changes to scope or requirements are reviewed for schedule and implementation impact, then reflected in the affected documents and Jira tasks.
