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
|  |  |  |  |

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
This is an initial PA1 document based on the Group 04 PA0 project proposal and the preliminary user research available at this stage. It describes the intended direction rather than a completed system: feature priorities, the initial feedback from students and teachers. This document does not revise or replace the PA0 proposal.

2. # **Positioning**

   1. ## **Problem Statement**

The following statement summarizes the problem that PhysiX is intended to address.

| The problem of | Students having limited opportunities to conduct or repeat hands-on physics experiments when laboratory apparatus, classroom time, or supporting resources are insufficient or unavailable. |
| :---- | :---- |
| affects | Secondary-school physics students, especially students studying independently, as well as physics teachers who need to demonstrate experimental procedures or provide supplementary practice. |
| the impact of which is | Students may have to rely heavily on explanations, diagrams, or demonstrations without being able to manipulate conditions, take their own measurements, and connect observed outcomes with the underlying physics. Teachers may also have difficulty arranging enough equipment and time for repeated practice. |
| a successful solution would be | A repeatable, interactive virtual laboratory that makes supported experiments easier to access, allows students to manipulate apparatus or parameters, provides understandable measurements and visual results, and complements rather than replaces physical laboratory work. |

2. ## **Product Position Statement**

PhysiX is positioned as a supplementary learning environment that combines guided curriculum experiments with an open-ended virtual laboratory space.

| For | Vietnamese secondary-school physics students and physics teachers who need accessible ways to explore or demonstrate selected experiments. |
| :---- | :---- |
| Who | Need to connect physics concepts to experimental actions and results, including opportunities to repeat trials and explore equipment when suitable physical apparatus or classroom time is limited. |
| The (product name) | PhysiX is a browser-based interactive 3D physics laboratory for educational use. |
| That | Offers a curriculum-organized experiment library with pre-arranged apparatus, alongside an open laboratory where users can browse, pick, and arrange supported apparatus for their own explorations. It also aims to support experiment controls, virtual measurements, result visualization, and optional contextual guidance. |
| Unlike | Textbook diagrams, pre-recorded videos, or simulations that support only a predefined interaction path. |
| Our product | Aims to combine ready-to-start curriculum experiments with free apparatus-based exploration in one 3D space. The degree of differentiation, learning benefit, and feasible initial scope will need to be validated during subsequent project iterations. |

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

The primary users of the PhysiX platform are High School Students and Physics Teachers. A detailed task analysis reveals distinct interaction patterns based on the context of use:

* **Pre-Class Preparation (Teacher):**  
  * Frequency: 1-2 times per week.  
  * Task Profile: Teachers authenticate into the system to browse the Curriculum Experiment Library. They pre-configure simulation parameters, review the pedagogical objectives, and generate unique Class Codes to assign specific experiments to their students.  
* **In-class Demonstration (Teacher & Students):**  
  * Frequency: 1-2 times per week.  
  * Task Profile: During a 10 to 15-minute lecture segment, teachers project the PhysiX Guided Experiment mode onto a large screen. The focus is on visual pedagogy-using the 3D WebGL environment to demonstrate abstract mechanical concepts in real-time, pausing the simulation to highlight critical physics phenomena before students attempt it themselves.  
* **At-Home Application & Practice (Student):**  
  * Frequency: 2-3 times per week.  
  * Task Profile: Students log in to complete assignments. In the Open Laboratory mode, they engage in highly interactive tasks: searching for apparatus in the virtual cabinet, spatially assembling components on the 3D workbench, manipulating input variables, capturing dynamic measurements, and analyzing generated graphs to validate textbook theories.

PhysiX is intended for lower- and upper-secondary students in Vietnam, as well as physics teachers. However, the PA0 research provides the strongest direct evidence regarding the needs of high-school students and physics teachers. The specific needs of lower-secondary students have not yet been directly validated and require further investigation.

| Name | Description | Responsibilities | Stakeholder |
| :---- | :---- | :---- | :---- |
| Lower Secondary School Students | Potential target users of PhysiX whose specific needs have not yet been directly validated through the PA0 survey or interviews. They may benefit from age-appropriate, curriculum-aligned experiments with clear instructions and pre-configured apparatus. Their usability needs, preferred level of guidance, and suitability of open-ended laboratory activities require further investigation. | Access curriculum-listed experiments appropriate to their grade level, follow the stated objectives and instructions, observe simulated physical phenomena, interact with supported controls, and interpret basic measurements. Explore available apparatus in the Open Laboratory when the relevant activities are supported. | Physics teachers and schools / educational institutions; direct feedback from lower-secondary students is still needed. |
| High-School Students (Grade 10-12) | This is the student group most directly represented in the PA0 research. The preliminary survey included Grade 12 students and university students or former high-school physics learners, while the interviews included a Grade 12 physics student. The findings indicate limited opportunities for hands-on experimentation among respondents and interest in interactive 3D equipment, changing experimental parameters, repeating trials, and using virtual measuring instruments. Respondents also raised concerns about simulation accuracy and the reliability of AI guidance. These findings are preliminary and should not be generalized to all high-school students. | Access curriculum-related experiments, adjust supported experimental parameters, repeat trials, operate virtual measuring instruments, observe and compare results, and seek optional guidance when needed. Use the Open Laboratory to explore available apparatus and construct supported experimental setups independently. | Physics teachers and schools / educational institutions. |
| Physics teachers | Teachers who teach physics and may use PhysiX to support classroom demonstrations, guided student activities, and supplementary experimentation. PA0 interviews identified practical constraints such as outdated or damaged equipment, insufficient apparatus, large class sizes, and limited time for laboratory activities. The interviewed teachers also emphasized reliable measurements and the need for teacher oversight of AI-suggested equipment and experimental procedures. These findings reflect a limited interview sample. | Select curriculum-relevant experiments, demonstrate apparatus and experimental procedures, guide students in conducting virtual experiments, and help them interpret measurements and results. Review the scientific accuracy of simulated outcomes and any AI-suggested equipment or procedures before using them in teaching. | Schools / educational institutions and physics department; teachers are also direct users and stakeholders. |

3. ## **User Environment**

To ensure a high-fidelity physics simulation and seamless 3D rendering, PhysiX operates under specific environmental and hardware constraints:

* **Hardware and Browser Specifications:** The application is strictly designed for Desktop and Laptop computers running modern web browsers (Chrome, Edge, Firefox, Safari) with hardware-accelerated WebGL support.  
* **Mobile Device Exclusion:** PhysiX explicitly does not support mobile web platforms or smartphones. The spatial complexity of 3D apparatus assembly, 360-degree camera rotation, and precise parameter adjustment require a mouse-and-keyboard interface. Mobile screens lack the real estate necessary to deliver a satisfactory user experience for the Open Lab mode.   
* **Network and Architecture:** A stable internet connection is required initially to authenticate users via Supabase and to fetch 3D assets (glTF/GLB models). However, following the architectural principles established in PA1, the physics simulation core (custom numerical solvers and Rapier rigid-body module) executes entirely on the client side. This architectural decision guarantees latency-free, deterministic real-time simulations, rendering the simulation loop immune to network fluctuations during the actual experiment.

Physical Environment  
PhysiX is designed for use in three main settings: school computer laboratories, physics classrooms, and students’ homes. Students may use the application individually or work with classmates during a lesson. Teachers may also display an experiment on a classroom screen or projector to demonstrate a physical phenomenon. These environments may involve limited lesson time, shared equipment, or occasional distractions.  
Devices and Technology  
The primary devices are desktop and laptop computers running a modern web browser. Users will need a keyboard and mouse or trackpad to navigate the interface and manipulate virtual apparatus. The 3D laboratory is expected to require WebGL-compatible graphics hardware and sufficient computing resources. The initial PA1 scope prioritizes desktop and laptop use; full mobile and tablet support is not assumed.  
Users’ Technical Skills  
Students and teachers may have different levels of experience with educational software and 3D interfaces. Familiarity with everyday digital devices does not necessarily mean that users know how to manipulate virtual laboratory equipment. PhysiX should therefore provide clear labels, recognizable controls, visual feedback, and simple instructions. Beginners should be able to follow guided experiments, while more experienced users should be free to explore the Open Laboratory independently.  
Typical Usage  
In the Curriculum Experiment Library, students select an experiment, review its learning objective, and enter a 3D scene where the required apparatus is already prepared. In the Open Laboratory, students explore shelves or cabinets, select available apparatus, and arrange it on a workbench to investigate their own ideas. Both modes should provide clear measurement readings and allow users to reset or repeat an experiment when necessary. Important instructions and feedback should be available visually and through text rather than relying on audio alone.  
Connectivity and Operating Constraints  
An internet connection is expected to access the web application and remotely hosted resources. Network quality and computer performance may vary between schools and homes, so loading states and errors should be communicated clearly. Optional AI assistance may require an internet connection and a hosted AI service. However, users should be able to understand and operate the core experiment workflow without relying on AI assistance. Minimum hardware requirements and supported browser versions should be confirmed through testing.

4. ## **Alternatives and Competition**

Students and teachers can use several alternatives to support physics learning through experiments. Traditional physical laboratories provide hands-on experience with real equipment and allow students to observe physical phenomena directly. However, they require suitable facilities, sufficient apparatus, preparation, and supervision. Access to laboratory activities may also be limited by equipment availability and scheduled class time.  
Textbooks, classroom demonstrations, and online video resources are convenient ways to introduce physical concepts and explain experimental procedures. However, these resources generally provide limited opportunities for students to manipulate apparatus, modify experimental conditions, or investigate their own ideas through direct interaction.  
Interactive online physics simulations, such as PhET Interactive Simulations, allow learners to explore selected physical concepts by changing variables and observing the resulting behavior. Nevertheless, the available interaction depends on the design and scope of each simulation. A simulation focused on a particular concept may not provide an environment in which learners can freely select and arrange a wider range of apparatus to explore their own experimental questions.  
PhysiX is intended to complement these alternatives through two modes of learning. The Curriculum Experiment Library provides access to curriculum-related experiments with the required apparatus already arranged in the virtual laboratory, reducing the effort needed to prepare each activity. The Open Laboratory provides a more flexible 3D environment in which learners can explore available apparatus, select and arrange equipment, and investigate their own ideas. PhysiX is intended to make guided experimentation and independent exploration more accessible, rather than to replace the practical experience provided by physical laboratories.

| Alternative Solutions | Key Strengths | Key Weaknesses |
| :---- | :---- | :---- |
| Traditional Physical Laboratories | Provides authentic tactile feedback and develops essential psychomotor skills for handling real-world laboratory equipment.  | High procurement and maintenance costs; time-consuming setup/teardown phases; completely incapable of simulating ideal theoretical conditions (e.g., zero gravity, absolute vacuum, frictionless surfaces).  |
| Textbooks & Video Lectures  | Highly accessible, universally standardized academic content, and extremely cost-effective.  | Induces passive learning with zero interactivity. Students cannot manipulate variables to test "what-if" hypotheses, severely limiting empirical discovery.  |
| PhET Interactive Simulations  | Free, globally adopted, and highly optimized (lightweight HTML5) ensuring smooth performance even on low-end mobile devices.  | Confined mostly to 2D interfaces or rudimentary 3D; operates as closed-loop, isolated experiments without an "Open Lab" cross-assembly feature. Lacks integrated classroom assignment and automated submission workflows.  |
| PhysiX (Proposed System)  | Offers an immersive 3D WebGL environment with a clear paradigm separation (Guided Onboarding vs. Free-form Open Lab). Features real-time dynamic graphing and contextual AI guidance (UC05).  | Strictly desktop-bound, limiting on-the-go accessibility. The MVP scope (Build 1 & 2\) is constrained exclusively to classical mechanics (Simple Pendulum, Projectile Motion), offering less initial breadth than PhET.  |

4. # **Product Features**

PhysiX provides a browser-based 3D environment for learning physics through guided experiments and open-ended exploration. Its main features focus on helping learners access curriculum-related experiments, start experiments with prepared apparatus, and freely explore and arrange equipment in a virtual laboratory. The following table summarizes the proposed product features and their priorities.

| No. | Feature | Description | Priority |
| :---- | :---- | :---- | :---- |
| 1 | Curriculum Experiment Library | A structured catalog allowing users to browse, search, and filter pre-defined experiments categorized by educational playlists (Grade 10, 11, and 12\) or specific physics topics. \[Traceability: Maps to UC01 \- Browse and Search Curriculum Experiments\]  | High |
| 2 | Prepared Experiment Launch | Provides a pre-assembled 3D laboratory environment equipped with a step-by-step onboarding spotlight. The system enforces mandatory procedural steps and issues real-time warnings to prevent invalid experimental setups. \[Traceability: Maps to UC02 \- Conduct Guided Experiment\]  | High |
| 3 | Open Laboratory and Apparatus Exploration | A sandbox environment where students can search for components in a virtual cabinet, drag-and-drop apparatus onto the 3D workbench, apply spatial rotations, and rely on rule-based validation to ensure physics compatibility before running the simulation. \[Traceability: Maps to UC03 \- Assemble and Run Experiment in Open Lab\]  | High |
| 4 | Interactive 3D Scene | Let users view and interact with supported apparatus and modeled physical motion in a coherent 3D workspace. Selection and placement feedback should make spatial actions understandable. | High |
| 5 | Experiment Controls | Provide experiment-appropriate controls for supported parameters and actions such as start, pause/resume, reset, and repeat. Controls should show valid ranges and units where applicable. | High |
| 6 | Virtual Instruments and Measurements | An integrated analytical suite providing virtual measuring tools (ruler, stopwatch, protractor). It enables real-time data logging, dynamic plot generation, and multi-trial comparisons to validate theoretical models. \[Traceability: Maps to UC04 \- Measure and Analyze Experiment Results\]  | High |
| 7 | Results and Visualization | Show the results needed to interpret a trial, such as measurement tables or simple plots where relevant. Where comparison is implemented, allow users to compare observations from repeated trials. | High |
| 8 | Optional Contextual AI Assistance | A non-intrusive AI service designed to offer contextual explanations of observed physics phenomena and provide heuristic hints when a student encounters continuous setup errors. \[Traceability: Maps to UC05 \- Request Contextual AI Guidance\]  | Medium |
| 9 | Save / Export Observations | Enables students to export their empirical findings (measurement tables, dynamic graphs, and personal notes) locally or submit them directly to a specific Teacher's Class Code for evaluation. \[Traceability: Maps to UC06 \- Export or Submit Experiment Results\]  | Low |
| 10 | Natural-Language Experiment Generation | The long-term proposal mentions translating free-form experiment descriptions into executable scenarios. This is not assumed to be part of the initial PA1 release because simulation validity and feasible scope require separate design and verification. | Low/Future |
| 11 | Lightweight Classroom Management  | A streamlined administrative module allowing teachers to generate unique Class Codes, assign specific curriculum experiments to their classes, and monitor basic submission statuses. \[Traceability: Maps implicitly to the Teacher Actor's workflow and serves as the receiving endpoint for UC06\]  | Low |

5. # **Non-Functional Requirements**

The following non-functional requirements describe the expected quality attributes of PhysiX across its product features.

* Usability: The interface shall distinguish Curriculum Experiment Library and Open Laboratory navigation. In the measurement panel, the ruler, stopwatch, and protractor shall be clearly labeled and show values with units; the trial table shall identify each trial and its measured/theoretical values where applicable. Users shall be able to start, pause, resume, reset the current trial, record a trial, compare recorded trials, and view the associated graph without navigating away from the experiment. Invalid actions shall produce an inline message that explains the problem and how to recover.  
* Browser Compatibility: PhysiX shall run in a current desktop/laptop browser with WebGL enabled and no separate desktop installation. The exact supported browser/version matrix and minimum hardware remain to be confirmed by compatibility testing; mobile optimization is outside the current project constraint.  
* Performance: On the agreed representative desktop/laptop test machine and a stable connection, the main lab scene should become interactive within 5 seconds after required assets are available. Measurement-panel actions (start/pause/reset/record) should update visible state within 200 ms, excluding simulation time. A graph should refresh at least 10 times per second during an active trial where the browser can sustain that rate, without blocking core controls. These are initial acceptance targets and must be re-evaluated on Sprint 2 and Sprint 4 test evidence.  
* Simulation Accuracy and Consistency: The initial models are Simple Pendulum and Projectile Motion. Unless a particular experiment explicitly states otherwise, use idealized assumptions: uniform gravitational acceleration g \= 9.81 m/s²; no air resistance; point-mass projectile; and, for the simple-pendulum small-angle model, a massless/inextensible string and small initial angle (recommended α₀ ≤ 10°). For a pendulum, compare the measured/reference period with T \= 2π√(L/g); for projectile motion launched at speed v₀ and angle θ, compare against x(t)=v₀cos(θ)t and y(t)=y₀+v₀sin(θ)t−½gt². Internal calculations use SI units (m, s, kg, rad or degrees for displayed angles, and m/s); unit conversions must be explicit. For deterministic reference cases, calculated scalar values should differ from analytical formulas by no more than 1% or the declared numerical/display resolution, whichever is larger. Display rounding must not alter the underlying stored value. Re-running with the same parameters and initial conditions shall produce the same results within that tolerance. Any model that includes effects beyond these assumptions must label them and use a matching reference model.  
* Reliability: The application shall reject non-numeric, non-finite, or out-of-range parameter inputs before applying them. Initial validation bounds for the first experiment set are: pendulum length 0.10–2.00 m; initial angle 0–45° (angles above 10° show a warning that the small-angle period formula is less accurate); projectile launch speed 0–50 m/s; launch angle 0–90°; launch height 0–10 m; and g fixed at 9.81 m/s² for the initial baseline. These are proposed implementation bounds and must be confirmed by the physics owner before release. Invalid input shall retain the last valid configuration and show the permitted range. Reset Trial shall stop motion and zero the timer while preserving previously recorded rows; Restart Experiment shall request confirmation before clearing all rows. If scene initialization or simulation calculation fails, show an actionable error and allow retry/reset without requiring a full-page reload where feasible.  
* Maintainability: Physics formulas, parameter bounds, unit conversions, measurement capture, and graph series definitions should be separated from UI presentation so they can be tested independently. Each supported experiment should have reference test cases covering typical values, boundary values, and invalid values. Changes to formulas or bounds should be recorded in version control and reviewed by a second team member.

These are proposed measurable acceptance criteria for the initial scope, not claims of completed validation. The team shall confirm parameter bounds and browser/test hardware assumptions during implementation; record results and revise targets at sprint reviews.