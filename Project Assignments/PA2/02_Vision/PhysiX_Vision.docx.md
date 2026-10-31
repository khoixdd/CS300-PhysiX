# **PhysiX**

# **Vision Document**

# 

# **Version 1.0**

# 

# **Revision History**

| Date | Version | Description | Author |
| :---- | :---- | :---- | :---- |
| 18/Oct/26 | 1.0 | Initial Vision Document for PA1, based on the PA0 proposal and preliminary user research. | Phy6 (Group 04\) |
| 26/Oct/26 | 1.1 | Expanded Section 5 with measurable accuracy, performance, usability, and reliability criteria. | NVLBao |
| 26/Oct/2026 | 1.2 | Significantly revised Sections 3.2, 3.3, 3.4, and 4 to incorporate PA2 scope refinements. Detailed task analysis for user environments, established strict WebGL/Desktop hardware constraints, expanded competitive analysis, and mapped finalized Product Features directly to Use Cases (UC01–UC06).  | VQLinh |
| 30/Oct/26 | 1.3 | Revised Sections 1, 2.1, 2.2, 3.2, 3.3, 3.4, and 4 to clarify target users, student and teacher needs, usage scenarios, user environments, competitor positioning, and proposed product features. Added evidence-based competitor comparison and provisional feature-to-Use-Case traceability. | VQLinh |
| 01/Nov/26 | 1.4 | Rewrote Section 5 (Non-Functional Requirements) per TA feedback (SCRUM-79): added a verifiable usability acceptance checklist; specified supported operating systems and minimum browser versions with screenshot evidence; defined performance targets per feature group; added verification methods for reliability, maintainability, and physics consistency; moved experiment-specific accuracy requirements to the corresponding features and Guided Use Cases; removed Projectile Motion. | NVLBao |

# **Table of Contents**

1\.	Introduction	4

2\.	Positioning	4

2.1	Problem Statement	4  
2.2	Product Position Statement	4

3\.	Stakeholder and User Descriptions	5

3.1	Stakeholder Summary	5  
3.2	User Summary	6  
3.3	User Environment	8  
3.4	Alternatives and Competition	9

4\.	Product Features	9

5\.	Non-Functional Requirements	11

# **Vision**

1. # **Introduction**

The purpose of this Vision Document is to collect and define the initial high-level needs and capabilities of PhysiX, a browser-based interactive 3D physics laboratory intended to complement physics teaching and physical experiments. It identifies the main user groups, the problems that motivate the product, the expected benefits, the principal features, and the quality requirements that should guide development.  
This document presents the revised product vision of PhysiX for PA2, incorporating the team's updated product decisions, stakeholder analysis, textbook research, and teaching assistant feedback. It defines the intended users, their needs and working environments, the product's positioning against existing alternatives, and the capabilities expected of the proposed system.

The long-term product vision targets lower-secondary and upper-secondary students in Vietnam, together with physics teachers. For the current PA2 project, the team focuses its curriculum documentation on verified experimental activities in Grade 11 Physics – Kết nối tri thức. However, the current executable MVP is limited to two end-to-end experiment workflows: Simple Pendulum and Ohm's Law. This implementation boundary does not restrict the intended long-term educational audience of PhysiX.

The document describes proposed system capabilities and expected quality attributes; it does not imply that all proposed features have already been implemented or validated.

2. # **Positioning**

   1. ## **Problem Statement**

The following statement summarizes the problem that PhysiX is intended to address.

1. Student-focused Problem Statement

| The problem of | Students having insufficient opportunities to actively perform, repeat, and quantitatively investigate physics experiments when access to physical laboratory equipment, preparation time, classroom resources, or appropriate supervision is limited. |
| :---- | :---- |
| affects | Lower-secondary and upper-secondary physics students in Vietnam who need to develop conceptual understanding through experimental observation and practice, including students who study independently or have limited access to physical laboratories. |
| the impact of which is | Students may understand theoretical explanations but still struggle to connect physics concepts with experimental actions, parameter changes, measurements, and observable results. Limited access to apparatus and laboratory time can restrict opportunities to repeat experiments, investigate different conditions, and compare measured outcomes. Consequently, students may have fewer opportunities to develop practical experimental reasoning and interpret scientific evidence independently. |
| a successful solution would be | An accessible, repeatable, and interactive virtual physics laboratory that provides curriculum-related experiments, understandable 3D apparatus interactions, guided experimental procedures, controllable parameters, virtual measurements, and clear result analysis. It should help students connect theoretical principles with observable experimental outcomes while complementing rather than replacing physical laboratory activities. |

2. Teacher-focused Problem Statement

| The problem of | Physics teachers having difficulties preparing, demonstrating, and supervising experimental activities when laboratory apparatus is insufficient, damaged, difficult to prepare, or unavailable within the available classroom time. |
| :---- | :---- |
| affects | Physics teachers working in lower-secondary and upper-secondary educational environments who need to explain physical phenomena, demonstrate experimental procedures, and help students interpret experimental measurements. |
| the impact of which is | Teachers may need to spend additional time preparing equipment, arranging demonstrations, and troubleshooting experimental setups. Large class sizes and limited laboratory resources can make it difficult for all students to observe apparatus behavior clearly or participate in repeated experimental activities. Teachers may also have limited opportunities to demonstrate how changes in experimental conditions affect measurements and results. |
| a successful solution would be | A prepared interactive virtual laboratory that allows teachers to demonstrate supported experiments using pre-arranged apparatus, experiment-specific controls, guided procedures, and real-time visual feedback. Integrated measurements, data tables, and graphs should help teachers explain experimental relationships and discuss observed results with students. |

3. Shared Access Barriers and Expected Benefits

| The problem of | The gap between theoretical physics instruction and opportunities to conduct meaningful experimental activities due to limitations in equipment availability, preparation effort, classroom time, and access to repeatable experimental environments. |
| :---- | :---- |
| affects | Both students and physics teachers who require practical ways to observe physical phenomena, manipulate experimental conditions, obtain measurements, and discuss the relationship between experimental evidence and scientific principles. |
| the impact of which is | Students may receive insufficient opportunities to investigate cause-and-effect relationships through experimentation, while teachers may find it difficult to provide consistent demonstrations and repeated practice. The separation between theoretical explanations and experimental observations can make physics learning less connected to practical scientific investigation. |
| a successful solution would be | A supplementary virtual laboratory that combines guided experimental procedures, interactive apparatus, direct and precise parameter controls, virtual measurements, data visualization, and contextual educational support. It should reduce dependence on physical apparatus for supplementary practice while preserving the importance of authentic hands-on laboratory experience. |

## 

   2. ## **Product Position Statement**

PhysiX is positioned as a supplementary learning environment that combines guided curriculum experiments with an open-ended virtual laboratory space.

1. Student Product Position

| For | Vietnamese lower-secondary and upper-secondary students who need accessible and interactive ways to understand physics concepts, explore experimental phenomena, and practice scientific investigation. |
| :---- | :---- |
| Who | Need to connect theoretical physics knowledge with experimental practice through direct interaction with virtual apparatus, controlled experimental conditions, meaningful measurements, and understandable result analysis. They may need additional opportunities to repeat experiments and investigate physical relationships when physical laboratory access is limited. |
| The (product name) | PhysiX is a proposed browser-based interactive 3D physics laboratory designed to supplement physics education for lower-secondary and upper-secondary students in Vietnam. |
| That | Provides a curriculum-organized experiment library and Guided Lab as the default experience for conducting supported experiments. It combines experiment-specific 3D workspaces, direct apparatus manipulation, precision parameter controls, sequential instructions, live measurements, data tables, graphs, multi-trial comparison, and contextual Level 2 AI assistance. A bounded Open Lab is provided as a secondary environment for exploring supported apparatus configurations. |
| Unlike | Traditional textbooks, recorded demonstrations, isolated interactive simulations, and virtual laboratory platforms that may focus on different aspects of experimental learning. PhysiX aims to combine curriculum-oriented guided procedures, 3D apparatus interaction, integrated measurement analysis, and controlled independent exploration in one browser-based environment. |
| Our product | PhysiX proposes an integrated 3D learning environment that helps students understand the relationships between experimental actions, physical parameters, and measured outcomes. Its long-term target audience includes lower-secondary and upper-secondary students. The current MVP focuses on Grade 11 Physics – Kết nối tri thức, with two executable experiments: Simple Pendulum and Ohm's Law. Broader curriculum coverage and additional executable experiments are intended for future expansion. |

2. # Physics Teacher Product Position Statement

| For | Physics teachers in Vietnamese lower-secondary and upper-secondary schools who need accessible resources to demonstrate experiments, explain physical phenomena, and support students' experimental learning. |
| :---- | :---- |
| Who | Need to prepare and present experimental procedures, demonstrate apparatus behavior, explain the effects of changing experimental conditions, and help students interpret measurements within limited classroom time and equipment availability. |
| The (product name) | PhysiX is a proposed browser-based interactive 3D physics laboratory that complements classroom physics instruction through guided virtual experiments and visual experimental analysis. |
| That | Offers prepared experiment-specific workspaces with interactive 3D apparatus, sequential Guided workflows, direct and precision controls, virtual measuring instruments, live readings, tables, graphs, and multi-trial comparisons. Contextual Level 2 AI assistance supports explanations and troubleshooting within existing experiments. |
| Unlike | Static teaching materials or demonstrations that may require teachers to rely entirely on available physical equipment, PhysiX provides an additional interactive environment in which supported experiments can be demonstrated and repeated consistently. |
| Our product | PhysiX aims to support teachers in demonstrating experimental procedures and explaining physical relationships without replacing physical laboratory instruction. The current MVP provides two experiment workflows that teachers can operate through the same interface available to students. A broader range of curriculum activities is part of the proposed long-term product direction. |

   # 

3. # **Stakeholder and User Descriptions**

This section summarizes the groups with an interest in PhysiX, the intended users, their working environment, and the needs that justify the proposed features. PA0 research provides useful early signals but is limited in size and does not fully validate the needs of every intended grade range. The roles below describe anticipated project stakeholders and user groups; they do not imply that a school or institution has formally committed to deploying the product.

1. ## **Stakeholder Summary**

The following are non-end-user stakeholder groups with an interest in the project. Teachers who directly use PhysiX are described separately in Section 3.2.

| Name | Description | Responsibilities |
| :---- | :---- | :---- |
| Group 04 development team | The student team responsible for planning, designing, implementing, and evaluating PhysiX for CS300. | Defines a feasible scope; translates educational needs into features; maintains the code and project artifacts; verifies physics behavior and usability; tracks risks and progress. |
| CS300 course staff (instructor / teaching / assistants) | Academic stakeholders who review and assess the project deliverables and development process. | Provide feedback against course expectations; evaluate whether the team documents needs and scope clearly; identify areas that should be clarified in later assignments. |
| Schools / educational institutions (prospective) | Potential institutional adopters or contexts in which PhysiX could be used for supplementary learning or teacher-led demonstrations. No partner school has been confirmed in the materials reviewed for this document. | Would be interested in curriculum relevance, usability in available classrooms, low setup burden, appropriate handling of student information, and the ability to complement existing laboratory activities. |
| Physics content reviewers / educators | People with suitable physics and teaching expertise who may review supported experiment procedures, parameters, and explanations. | Check that modeled relationships and units are appropriate; flag misleading assumptions; review curriculum mapping and any AI-provided guidance before it is treated as instructional content. |

2. ## **User Summary**

The primary users of PhysiX are lower-secondary and upper-secondary students in Vietnam. Physics teachers are secondary users who may use the platform to support classroom demonstrations and students' experimental learning.

Students use PhysiX to explore physics concepts through interactive experiments, manipulate virtual apparatus, perform measurements, and analyze experimental results. Teachers use the same experiment environment to demonstrate procedures, explain physical phenomena, and support students' understanding.

The following descriptions summarize the intended user groups, their characteristics, and their interactions with the proposed system.

* **Student – Guided Experiment Learning:**  
  * **Task Profile:** Students browse the experiment library, select an experiment, and enter a prepared 3D workspace. They follow step-by-step instructions, manipulate virtual apparatus, adjust experimental parameters, and perform the required actions to complete the experiment. During the experiment, students observe live measurements, record results, view graphs, and compare repeated trials. Contextual AI assistance is available to explain experimental steps, apparatus functions, and observed results when needed.  
* **Student – Independent Exploration:**  
  * **Task Profile:** After completing the required Guided workflow, students may access the secondary Open Lab environment. They explore available apparatus, select and arrange supported components, and investigate validated experimental configurations. The system provides compatibility validation and feedback to prevent unsupported apparatus combinations from being treated as valid experiments.  
* **Physics Teacher – Classroom Demonstration:**  
  * **Task Profile:** Teachers use the same experiment workflows available to students to demonstrate apparatus, explain experimental procedures, and illustrate physical phenomena. They may display the 3D workspace on a classroom screen or projector and use live measurements, data tables, and graphs to explain experimental results. Teachers may also guide students in interpreting observations and understanding the relationship between experimental conditions and physical outcomes.

| Name | Description | Responsibilities | Stakeholder |
| :---- | :---- | :---- | :---- |
| Lower Secondary School Students | Students in lower-secondary education are part of PhysiX's intended target audience. They may benefit from interactive visualizations, clear experimental instructions, and age-appropriate explanations of basic physics concepts. Their specific usability needs and learning preferences require further investigation, as the available PA0 research does not directly validate this user group. | Explore physics experiments appropriate to their grade level, follow experimental instructions, interact with supported virtual apparatus, observe physical phenomena, and interpret the resulting measurements to develop their understanding of physics concepts. | Physics teachers and schools / educational institutions. Further feedback from lower-secondary students is required. |
| High-School Students (Grade 10-12) | Upper-secondary students are an important target user group of PhysiX. Preliminary PA0 research involving high-school students indicates interest in interactive 3D apparatus, changing experimental parameters, repeating trials, and using virtual measuring instruments. These findings provide initial insights into their learning needs but should not be generalized to all upper-secondary students. | Browse and select curriculum-related experiments, follow Guided experimental procedures, adjust experimental parameters and manipulate virtual apparatus, record measurements and repeat trials, analyze graphs and compare experimental results, use contextual AI assistance when needed, and explore supported configurations in Open Lab. | Physics teachers and schools / educational institutions. |
| Physics teachers | Physics teachers are secondary users who use PhysiX to support physics instruction and experimental demonstrations. Preliminary PA0 interviews identified challenges such as insufficient or damaged laboratory equipment, large class sizes, and limited time for practical activities. Teachers also emphasized the importance of scientific accuracy and reviewing AI-provided guidance before using it in instruction. | Select and demonstrate supported physics experiments, operate experimental procedures and virtual apparatus, explain physical phenomena and experimental steps, use measurements and graphs to discuss results, support students in interpreting experimental observations, and review the scientific accuracy of simulated outcomes and AI-provided explanations. | Schools, educational institutions, and physics departments. Teachers are also direct users of PhysiX. |

  3. ## **User Environment**

The following user environment describes the expected conditions in which PhysiX will be accessed and used. The current MVP prioritizes desktop and laptop browsers because the supported experiments require clear 3D visualization, precise parameter control, and interactive manipulation of virtual apparatus. These assumptions will be evaluated through browser compatibility and usability testing.

**Physical Environment**  
PhysiX is proposed for use in school computer laboratories, physics classrooms, and students' homes. Students may conduct experiments independently or participate in teacher-guided classroom activities. Teachers may display an experiment on a shared screen or projector to demonstrate apparatus, experimental procedures, and physical phenomena.

These environments may involve limited classroom time, shared devices, different levels of supervision, and varying access to physical laboratory equipment. PhysiX is intended to complement these situations rather than replace hands-on laboratory activities.

**Devices and Technology**  
The current MVP targets desktop and laptop computers running modern web browsers with hardware-accelerated WebGL support. A keyboard and mouse or trackpad are expected for navigating the 3D workspace, selecting apparatus, manipulating objects, and entering precise experimental parameters.

The initial browser compatibility target includes current stable desktop versions of Chrome, Edge, Firefox, and Safari, subject to verification through a defined test matrix. Minimum hardware requirements and browser-specific limitations must be established through technical and usability testing. Full mobile and tablet support is not an acceptance target for the current MVP; this does not represent a permanent restriction of the proposed long-term product.

**Users’ Technical Skills**  
Students and teachers are expected to have basic familiarity with web browsers and common digital interactions. However, their experience with 3D laboratory environments and virtual scientific instruments may differ.

PhysiX should therefore provide recognizable apparatus representations, clearly labeled controls, visible units, understandable instructions, immediate interaction feedback, and recoverable error messages. Guided workflows should support beginners, while the bounded Open Lab environment may provide additional exploration opportunities to users who are familiar with the available apparatus and supported configurations.

**Typical Usage**  
In the Curriculum Experiment Library, students select an experiment, review its learning objective, and enter a 3D scene where the required apparatus is already prepared. In the Open Laboratory, students explore shelves or cabinets, select available apparatus, and arrange it on a workbench to investigate their own ideas. Both modes should provide clear measurement readings and allow users to reset or repeat an experiment when necessary. Important instructions and feedback should be available visually and through text rather than relying on audio alone.

**Connectivity and Operating Constraints**  
An internet connection is required to initially access the browser-based application, retrieve remotely hosted resources, and communicate with the contextual AI service. The core experiment simulation is intended to execute on the client side after the required application resources have loaded, so ordinary experiment interactions should not depend on a network request for every simulation update.

The Level 2 AI assistant may become unavailable due to network interruptions, service timeouts, or API errors. Such failures must not prevent users from performing basic experiment operations. PhysiX should display clear loading, failure, and recovery feedback while retaining the availability of the core simulation workflow.

The application should communicate unsupported browser capabilities, loading failures, and resource errors in a way that helps users understand the problem and recover where possible.

4. ## **Alternatives and Competition**

Several existing solutions support physics education through physical experiments, educational materials, interactive simulations, and virtual laboratories. Each alternative offers different capabilities and may be suitable for different instructional situations.

Traditional physical laboratories provide authentic hands-on experience and direct interaction with real apparatus. However, access depends on available equipment, laboratory facilities, preparation time, and appropriate supervision.

Textbooks and recorded video demonstrations provide structured explanations and curriculum-related knowledge. They are convenient reference materials but generally provide fewer opportunities for learners to directly manipulate experimental conditions, collect their own measurements, and repeat an experiment under different conditions.

PhET Interactive Simulations, developed by the University of Colorado Boulder, offers free, research-based interactive science and mathematics simulations. Its documented interaction methods include click-and-drag actions, sliders, selectable controls, measurement instruments, and multiple visual and numerical representations. PhET also provides immediate feedback and educational resources for teachers \[1\].

PraxiLabs provides virtual science laboratories with immersive 3D interaction and structured experiment practice. Its documented features include repeatable experiments, procedural tutorials, progress tracking, laboratory manuals, hints, walkthrough videos, and supplementary learning support. It also provides institutional learning and reporting capabilities \[2\].

PhysiX is proposed as a curriculum-oriented browser-based 3D physics laboratory. Its intended direction is to combine experiment-specific Guided workflows, direct 3D apparatus interaction, precise parameter controls, integrated measurements and analysis, and contextual Level 2 AI assistance. A bounded Open Lab environment is proposed as a secondary experience for supported apparatus configurations.

The current PhysiX MVP does not aim to match the breadth of existing educational simulation libraries. Instead, it focuses on establishing scientifically verifiable and clearly documented workflows for Simple Pendulum and Ohm's Law while maintaining a broader long-term direction for lower-secondary and upper-secondary physics education.

| Alternative Solutions | Key Strengths | Key Weaknesses |
| :---- | :---- | :---- |
| Traditional Physical Laboratories | Provide authentic physical apparatus, tactile feedback, and hands-on laboratory skills. Allow students to observe real experimental phenomena. | Require equipment, laboratory space, maintenance, preparation time, and supervision. Limited equipment availability may restrict repeated practice. |
| Textbooks & Video Lectures  | Provide structured curriculum content, theoretical explanations, illustrations, and demonstrations that are easy to distribute. | Generally provide fewer opportunities for direct experimental manipulation and independently generated measurements. |
| PhET Interactive Simulations  | Offers free, research-based interactive simulations, parameter controls, multiple representations, measurement instruments in supported simulations, and immediate feedback. \[1\] | Capabilities and interactions depend on individual simulation designs. It should not be assumed that every simulation supports general-purpose 3D apparatus assembly. |
| PraxiLabs | Provides immersive 3D virtual laboratories, repeatable practice, guided tutorials, hints, laboratory manuals, walkthrough videos, and learning support. \[2\] | Its broad virtual laboratory offering is not automatically equivalent to alignment with the verified Vietnamese Grade 11 Kết nối tri thức inventory. Institutional fit and specific workflow requirements need evaluation. |
| PhysiX (Proposed System)  | Proposes Vietnamese curriculum-oriented experiment workflows, dedicated 3D workspaces for Simple Pendulum and Ohm's Law, direct and precision controls, measurement analysis, contextual Level 2 AI, and bounded Open Lab exploration. | The initial executable MVP is limited to two experiments. Scientific accuracy, usability, performance, browser compatibility, and educational effectiveness still require implementation and testing. |

# Competitor Research Sources

# \[1\] University of Colorado Boulder, PhET Interactive Simulations, "About PhET." Available at: [https\://phet.colorado.edu/en/about](https://phet.colorado.edu/en/about) (Accessed: 30 October 2026).

# \[2\] PraxiLabs, "All Virtual Labs Features." Available at: [https\://praxilabs.com/en/virtual-labs](https://praxilabs.com/en/virtual-labs) (Accessed: 30 October 2026).

4. # **Product Features**

PhysiX provides a proposed browser-based interactive 3D environment for learning physics through guided experimentation and controlled independent exploration. Its main features focus on helping students access curriculum-related activities, conduct supported experiments through sequential instructions, manipulate virtual apparatus, obtain measurements, and interpret experimental results.

Guided Lab is the default experience for conducting supported experiments. It provides prepared apparatus and experiment-specific procedures with validated step progression. Open Lab is a secondary, bounded environment that allows users to explore supported apparatus configurations after completing the required Guided workflow.

The PA2 documentation scope focuses on verified experimental activities identified in Grade 11 Physics – Kết nối tri thức. This documentation coverage does not imply that every activity is executable in the current MVP. The executable MVP focuses on two distinct experiments: Simple Pendulum and Ohm's Law.

The following table summarizes the proposed product features and their priorities for the current development direction.

| No. | Feature | Description | Priority |
| :---- | :---- | :---- | :---- |
| 1 | Curriculum Experiment Library | Provides a structured library that allows users to browse, search, and filter physics experiments by educational level, grade, curriculum, and topic. Each experiment presents its learning objectives, description, and required apparatus. \[Traceability: Browse and Search Curriculum Experiments – UC ID pending registry approval.\] | High |
| 2 | Guided Experiment Workflows | Provides pre-arranged apparatus and experiment-specific, step-by-step instructions as the default way to conduct experiments. The system enforces sequential progression, validates user actions, and provides clear feedback for invalid or out-of-order actions. Each experiment follows its own procedures and completion conditions. \[Traceability: Separate experiment-specific Guided Use Cases – UC IDs pending registry approval.\] | High |
| 3 | Experiment-Specific 3D Workspaces | Provides dedicated 3D workspaces for supported experiments, displaying relevant apparatus, physical components, parameters, and observable phenomena. Each workspace has experiment-specific interactions and visual feedback while allowing reusable interface components across experiments. | High |
| 4 | Direct Manipulation and Precision Controls | Allows users to interact directly with virtual apparatus through 3D manipulation, such as dragging and positioning components. Precision controls, including sliders and numeric inputs, provide accurate parameter adjustment with synchronized values, units, and validation. | High |
| 5 | Virtual Instruments and Live Measurements | Provides experiment-appropriate virtual instruments and live measurements with clearly displayed values and physical units. Users can record experimental data associated with individual trials, with measured and calculated values clearly distinguished where applicable. \[Traceability: Measure and Record Experiment Results – shared UC pending registry approval.\] | High |
| 6 | Results, Graphs, and Multi-Trial Comparison | Provides measurement tables, experiment-specific graphs, and multi-trial comparison. Users can record, review, repeat, and compare experiments under different valid conditions to understand relationships between physical parameters and experimental outcomes. \[Traceability: Analyze and Compare Experimental Trials – shared UC pending registry approval.\] | High |
| 7 | Contextual AI Assistance (Level 2\) | Provides contextual AI assistance for explaining experimental steps, apparatus functions, physical phenomena, and measurement results. It also offers troubleshooting suggestions based on the current experiment context. AI-proposed changes require user confirmation, and the assistant must not fabricate measurements or generate unrestricted experiments. Core simulation remains usable when the AI service is unavailable. \[Traceability: Request Contextual Level 2 AI Assistance – shared UC pending registry approval.\] | High |
| 8 | Bounded Open Laboratory | Provides a secondary Open Lab environment accessible through a bottom-right interface option after the required Guided workflow is completed. Users can select and arrange supported apparatus to explore validated configurations. The system enforces apparatus compatibility and prevents unsupported setups from being executed. \[Traceability: Enter Bounded Open Lab and Configure Supported Apparatus – UC ID pending registry approval.\] | Medium – Secondary Experience |

5. # **Non-Functional Requirements**

The following non-functional requirements describe the expected quality attributes of PhysiX across its product features. Each requirement states a target and how the team will verify it, so that a reviewer can accept or reject it from evidence. Targets are proposed acceptance criteria for the current MVP, not measured results; measured results are recorded in the sprint test report and compared with these targets at sprint reviews. Accuracy requirements that depend on a specific physics experiment (formulas, parameter ranges, tolerances, reference cases) shall be specified in the corresponding experiment feature and Guided Use Case, not in this section.

1. ## **Usability**

Usability is accepted through a Usability Acceptance Checklist. The team proposes the checklist template below; the reviewing stakeholder (CS300 course staff: instructor and teaching assistants) confirms it before Sprint 4\. The team then executes the agreed checklist on every supported experiment and records Pass/Fail for each item with a screenshot as evidence. Usability is accepted when every item passes. A survey or test with a group of real users is a later, optional step and is not required for acceptance of the current MVP.

| ID | Requirement | Checklist verification | Evidence |
| :---- | :---- | :---- | :---- |
| NFR-U1 | The interface distinguishes Curriculum Experiment Library navigation from Open Laboratory navigation. | The reviewer can name the current mode from the screen without guidance. | Screenshot of both modes |
| NFR-U2 | Every measured or calculated value is shown with its physical unit. | Every value in instruments, data table and graph axes has a unit. | Screenshot per experiment |
| NFR-U3 | The trial table identifies each trial and distinguishes measured values from calculated values. | Each row has a trial number; measured and calculated columns are labelled. | Screenshot of a table with at least 2 trials |
| NFR-U4 | Users can start, pause, resume, reset the current trial, record a trial, compare recorded trials and view the graph without leaving the experiment workspace. | All seven actions are completed from the workspace with no page navigation. | Screen recording or screenshot sequence |
| NFR-U5 | An invalid action produces an inline message that states the problem and how to recover. | Trigger one invalid input and one out-of-order step; both show such a message. | Screenshot of each message |

2. ## **Browser and Platform Compatibility**

PhysiX runs in a desktop or laptop web browser with hardware-accelerated WebGL 2.0 and requires no separate installation. The supported environments for the current MVP are listed below. Mobile phones and tablets are not an acceptance target for the current MVP.

| Operating system (minimum) | Browser | Minimum browser version |
| :---- | :---- | :---- |
| Windows 10 (version 22H2, 64-bit) or Windows 11 | Google Chrome | 120 |
| Windows 10 (version 22H2, 64-bit) or Windows 11 | Microsoft Edge | 120 |
| Windows 10 (version 22H2, 64-bit) or Windows 11 | Mozilla Firefox | 128 |
| macOS 14 Sonoma or later | Apple Safari | 17 |
| macOS 14 Sonoma or later | Google Chrome | 120 |

**Verification:** for every row of the table, the team runs a compatibility smoke test: open the Experiment Library, complete one Guided experiment, record two trials, and view the graph and the trial comparison. Evidence for each row is a screenshot of the running experiment together with the browser's version page and the operating system version, collected in the compatibility test report. On a browser without WebGL 2.0, the application shall show a message naming the missing capability instead of a blank or broken scene; this is verified by disabling hardware acceleration in one browser and capturing the message.

3. ## **Performance**

Performance targets are defined per feature group, because some operations (such as loading 3D assets or waiting for the AI service) take longer than ordinary interactions. All targets apply on the reference test machine and network recorded in the test report. While an AI request or asset download is in progress, the simulation and measurement controls shall remain usable.

| Feature group | Operation | Target |
| :---- | :---- | :---- |
| Curriculum Experiment Library | Show results after a search or filter change | ≤ 1 s |
| Experiment-Specific 3D Workspaces | Scene becomes interactive after required assets are available | ≤ 5 s |
| Experiment-Specific 3D Workspaces (long-running) | First download of experiment assets on a new device | ≤ 20 s |
| Guided Experiment Workflows; Direct Manipulation and Precision Controls | Visible response to a control action or step validation (start, pause, reset, record, slider or numeric input), excluding simulation time | ≤ 200 ms |
| Virtual Instruments and Live Measurements; Results and Graphs | Live readings and graph refresh rate during an active trial, without blocking core controls | ≥ 10 updates per second |
| Results, Graphs, and Multi-Trial Comparison | Open the trial comparison view for the trials recorded in the session | ≤ 1 s |
| Contextual AI Assistance (long-running) | Show a loading indicator after a request | ≤ 200 ms |
| Contextual AI Assistance (long-running) | Show a response, or a timeout message with a retry option | ≤ 15 s |
| Bounded Open Laboratory | Show the compatibility validation result for an apparatus configuration | ≤ 500 ms |

**Verification:** each operation is measured with browser developer tools or timing instrumentation in the application; the reported value is the median of repeated runs. Results are recorded per operation in the performance test report at Sprint 4 and Sprint 5 and compared with the targets above.

4. ## **Reliability and Robustness**

The application shall reject non-numeric, non-finite, or out-of-range parameter inputs before applying them; the permitted range for each parameter is defined in the corresponding experiment feature. Invalid input shall retain the last valid configuration and show the permitted range. Reset Trial shall stop motion and zero the timer while preserving previously recorded rows; Restart Experiment shall request confirmation before clearing all rows. If scene initialization or a simulation calculation fails, the application shall show an actionable error and allow retry or reset without requiring a full-page reload where feasible. If the AI service is unavailable, the core experiment workflow shall remain usable.

**Verification:** automated tests feed boundary, out-of-range, non-numeric, and non-finite values to every parameter of each supported experiment; manual test cases cover Reset Trial, Restart Experiment, a simulated scene-loading failure, and a disconnected AI service. Evidence is the test run log and screenshots of the error and recovery messages.

5. ## **Maintainability**

Physics formulas, parameter bounds, unit conversions, measurement capture, and graph series definitions should be separated from UI presentation so they can be tested independently. Each supported experiment should have reference test cases covering typical values, boundary values, and invalid values. Changes to formulas or bounds should be recorded in version control and reviewed by a second team member.

**Verification:** the physics test suite runs without loading the user interface; the repository history shows a reviewed pull request for every change to formulas or bounds.

6. ## **Physics Consistency (all experiments)**

Internal calculations use SI units, and every unit conversion is explicit. Display rounding shall not alter the underlying stored value. Re-running an experiment with the same parameters and initial conditions shall produce the same results. Any modelled effect beyond an experiment's stated assumptions shall be labelled. The formulas, assumptions, valid ranges, reference cases, and tolerances of each experiment are specified in its feature and Guided Use Case.

**Verification:** the reference test cases of each experiment are run twice with identical inputs and must give identical outputs; a test compares stored values with displayed values after rounding.