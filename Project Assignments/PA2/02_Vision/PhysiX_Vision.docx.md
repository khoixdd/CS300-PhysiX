# **PhysiX**

# **Vision Document**

# 

# **Version 1.3**

# 

# **Revision History**

| Date | Version | Description | Author |
| :---- | :---- | :---- | :---- |
| 18/Oct/26 | 1.0 | Initial Vision Document for PA1, based on the PA0 proposal and preliminary user research. | Phy6 (Group 04\) |
| 26/Oct/26 | 1.1 | Expanded Section 5 with measurable accuracy, performance, usability, and reliability criteria. | NVLBao |
| 26/Oct/2026 | 1.2 | Significantly revised Sections 3.2, 3.3, 3.4, and 4 to incorporate PA2 scope refinements. Detailed task analysis for user environments, established strict WebGL/Desktop hardware constraints, expanded competitive analysis, and mapped finalized Product Features directly to Use Cases (UC01–UC06).  | VQLinh |
| 29/Oct/2026 | 1.3 | Substantially rewrote Section 5 (Non-Functional Requirements) with testable operation-class performance, desktop browser/OS test matrix, robustness/fallback specifications, and rigorous scientific validation criteria for Simple Pendulum and Ohm's Law. | NVLBao |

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

The following non-functional requirements specify the authoritative quality attributes, operational constraints, performance targets, and scientific consistency criteria for the PhysiX platform across its product features. 

> [!NOTE]
> All quantitative metrics stated below represent **engineering acceptance targets** for the MVP design and validation gates. In accordance with course guidelines, these targets are strictly distinguished from empirical benchmark results, which will be measured and documented during Sprint 2 and Sprint 4 testing.

1. ## **Usability Requirements**

* **NFR-USE-01 (Dual-Mode Affordance):** The UI shall maintain an unambiguous visual distinction between the structured *Curriculum Experiment Library (Guided Mode)* and the open-ended *Open Laboratory (Sandbox Mode)* through persistent navigation headers, distinct breadcrumbs, and mode-specific toolbar actions.
* **NFR-USE-02 (Instrument Legibility & Explicit Units):** Virtual instruments (ruler, protractor, stopwatch, photogate, DC voltmeter, DC ammeter, multimeter) shall feature high-contrast, scalable digital readouts and dial markings with explicitly labeled SI units (m, cm, s, ms, degrees °, V, mV, A, mA, Ω).
* **NFR-USE-03 (Consolidated Workspace Navigation):** Users shall be able to start, pause, resume, reset an active trial (`Reset Trial`), append a snapshot (`Record Trial`), advance to setup (`Next Trial`), compare overlaid graph series, and inspect tabular data without navigating away from the 3D experiment viewport or reloading the page.
* **NFR-USE-04 (Inline Error Feedback & Recovery):** Any invalid user action (e.g., entering out-of-range parameters, attempting to grab an oscillating bob, or configuring an unsafe electrical short circuit) shall produce an inline, non-modal toast or tooltip within 200 ms explaining the exact limitation and offering a single-click recovery action (e.g., snapping to standard angle, resetting rheostat).
* **NFR-USE-05 (Accessibility & Ergonomics):** Core interactive controls (sliders, buttons, toggles) shall support keyboard focus navigation (Tab/Shift+Tab, Enter, Space, Arrow keys) and meet WCAG 2.1 AA visual contrast ratios (minimum 4.5:1 for standard text and control labels).

2. ## **Performance Requirements per Operation Class**

To prevent numerical integration jitter and ensure responsive 3D manipulation, system performance is specified across four distinct operation classes:

| Operation Class | Scope of Operations | Engineering Target | Performance Gate & Measurement Method |
| :--- | :--- | :--- | :--- |
| **Class 1: Scene & Asset Initialization** | Loading 3D workbench, glTF/GLB models, shaders, and UI layout. | **$\le 5.0\text{ s}$** interactive load time on benchmark desktop with cached assets; **$< 8.0\text{ s}$** cold load over a stable 15 Mbps connection. | Measured via `PerformanceNavigationTiming` API (from DOM load start to first interactive frame). |
| **Class 2: Real-time Physics & Rendering Loop** | Deterministic ODE stepping ($dt = 1/120\text{ s}$), collision detection (where applicable), and Three.js 60 FPS rendering. | **Median $\ge 60\text{ FPS}$**; **$p95\text{ frame time} \le 20.0\text{ ms}$**; physics integration step time **$\le 4.0\text{ ms}$** per physics tick. | Profiled via Chrome DevTools Performance panel and in-app FPS telemetry under standard laboratory load. |
| **Class 3: Measurement & Control Interactions** | User dispatch of `Start Measurement`, `Pause`, `Reset Trial`, `Record Trial`, `Next Trial`. | **$\le 200\text{ ms}$** visual state transition and control acknowledgment (excluding physical settling time). | Measured from mouse/keyboard event dispatch to state dispatch and DOM/WebGL state update. |
| **Class 4: Dynamic Telemetry & Graph Streaming** | Sampling physical state variables, buffer ingestion, and real-time SVG/Canvas graph rendering. | Graph refresh rate **$\ge 10\text{ Hz}$** (target 30–60 Hz synced with requestAnimationFrame); bounded telemetry buffer capped at **5,000 points/trial**. | Telemetry stream profiling; verified zero dropped frames or UI thread blocking during continuous sampling. |

3. ## **Browser / OS Support Targets and Test Matrix**

PhysiX is engineered specifically for desktop and laptop computers to support precise pointer manipulation and multi-pane spatial layout. Mobile web platforms, smartphones, and small-screen tablets are explicitly excluded from the MVP constraint.

* **Target Hardware Profile (Reference Benchmark Machine):** Intel Core i5 / AMD Ryzen 5 (quad-core $\ge 2.5\text{ GHz}$), 8 GB RAM, integrated graphics (Intel Iris Xe / AMD Radeon) or dedicated GPU, display resolution $\ge 1366 \times 768$ (recommended $1920 \times 1080$).
* **Graphics API Requirement:** WebGL 2.0 with standard 32-bit floating-point texture support and hardware acceleration enabled in browser settings.

### *Target Browser and Operating System Support Matrix*

| Operating System | Google Chrome (v115+) | Microsoft Edge (v115+) | Mozilla Firefox (v115+) | Apple Safari (v16.4+) | Testing & Verification Status |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Windows 11 (64-bit)** | **Tier 1 (Target)** | **Tier 1 (Target)** | **Tier 1 (Target)** | N/A | Primary team development and automated Playwright test baseline. |
| **Windows 10 (64-bit)** | **Tier 1 (Target)** | **Tier 1 (Target)** | **Tier 1 (Target)** | N/A | High-school computer lab representative target; manual verification in S2/S4. |
| **macOS 13+ (Ventura/Sonoma)** | **Tier 1 (Target)** | Tier 2 (Supported) | Tier 2 (Supported) | **Tier 1 (Target)** | Cross-browser compatibility verification gate prior to release. |
| **Ubuntu Linux 22.04 LTS** | Tier 2 (Supported) | Tier 2 (Supported) | **Tier 1 (Target)** | N/A | Secondary developer environment and headless CI test execution. |
| **Mobile / Tablet OS** | Excluded | Excluded | Excluded | Excluded | Explicitly out of scope for PA2/PA3 desktop MVP. |

4. ## **Robustness, Fallback, and Security Requirements**

* **NFR-ROB-01 (Strict Input Validation):** All user input fields and sliders shall enforce strict bounds checking before values are passed to the simulation engine. Non-numeric, non-finite ($NaN$, $\pm\infty$), and out-of-bounds inputs shall be immediately intercepted, keeping the last validated state intact.
* **NFR-ROB-02 (WebGL Context Loss Resilience):** The application shall listen for the `webglcontextlost` DOM event. In the event of a GPU driver crash or memory purge, the application shall halt simulation ticks, display a graceful notification ("Graphics context lost. Restoring 3D laboratory..."), and automatically reinitialize the canvas when `webglcontextrestored` fires without requiring a full browser page refresh.
* **NFR-ROB-03 (Circuit Overload Protection):** For DC circuit simulations, virtual apparatus shall model physical component tolerances. Configuring a zero-resistance branch across a voltage source shall trigger a simulated fuse trip/circuit breaker event within 1 simulation tick, zeroing current and preventing mathematical division-by-zero errors.
* **NFR-ROB-04 (Client-Side Simulation Isolation):** The simulation engine (`simulation-core`) shall run 100% locally on the client machine via pure TypeScript ODE solvers. Once curriculum assets are loaded, temporary network dropouts or backend latency shall cause zero degradation to ongoing physical simulations, instrument readouts, or graph rendering.
* **NFR-ROB-05 (Credential & API Key Security):** Supabase service-role keys, private AI API tokens, and administrative credentials shall remain strictly isolated in server-side environment variables and Supabase edge functions. Only public browser configuration keys (`VITE_*`) may be bundled into client-side code.

5. ## **Scientific Consistency and Scientific Validation Specification**

To guarantee curriculum alignment with Grade 11 Vietnamese Physics (*Kết nối tri thức với cuộc sống*), the simulation models for the initial scope are strictly defined as **Simple Pendulum** (Harmonic Motion) and **Ohm's Law / DC Circuits** (Current & Resistance). Outdated references to Projectile Motion are superseded by these curriculum-aligned models.

### *Scientific Evidence and Model Specification Table*

| Experiment | Apparatus Catalog | Physical Variables & Units | Governing Formulas | Physical Assumptions & Operating Domain | Valid Bounds & Resolution | Deterministic Reference Cases | Verification & Acceptance Plan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Simple Pendulum** (*Con lắc đơn*) | Rigid stand, clamp mount, inextensible string, spherical metallic bob ($m = 0.20\text{ kg}$), meter ruler (1 mm div), protractor (1° div), optical photogate / digital timer (0.001 s res). | - String length $l$ ($\text{m}$)<br>- Deflection angle $\alpha(t)$ ($\text{rad}$ or $^\circ$)<br>- Period $T$ ($\text{s}$)<br>- Gravity $g$ ($\text{m/s}^2$)<br>- Mass $m$ ($\text{kg}$) | - Small-angle linear period:<br>$$T_{\text{theo}} = 2\pi\sqrt{\frac{l}{g}}$$<br>- Non-linear ODE:<br>$$\frac{d^2\alpha}{dt^2} + \frac{g}{l}\sin\alpha = 0$$ | - Idealized string: zero mass, inextensible.<br>- Point-mass bob, fixed pivot.<br>- Zero air damping ($b = 0$).<br>- Uniform gravity ($g = 9.80\text{ m/s}^2$ or $9.81\text{ m/s}^2$ explicitly declared).<br>- Harmonic linear regime valid for $\alpha_0 \le 15^\circ$ ($\sin\alpha \approx \alpha$). | - Length $l$: $[0.10, 2.00]\text{ m}$, res $0.001\text{ m}$.<br>- Angle $\alpha_0$: $[0^\circ, 45^\circ]$, res $0.5^\circ$.<br>- Small-angle warning threshold: $\alpha_0 > 15^\circ$. | **Case P1 ($l = 1.00\text{ m}$, $g = 9.80\text{ m/s}^2$, $\alpha_0 = 10^\circ$):**<br>$T_{\text{theo}} = 2.007\text{ s}$.<br>**Case P2 ($l = 0.25\text{ m}$, $g = 9.80\text{ m/s}^2$, $\alpha_0 = 8^\circ$):**<br>$T_{\text{theo}} = 1.003\text{ s}$. | - Run deterministic unit tests in Vitest.<br>- Numerical deviation between solver period and $T_{\text{theo}}$ must satisfy $\le 1.0\%$ within linear regime ($\alpha_0 \le 10^\circ$).<br>- Verify energy conservation: $\Delta E/E_0 < 0.05\%$ over 20 continuous cycles. |
| **Ohm's Law & DC Circuit** (*Định luật Ohm & Pin điện hoá*) | DC power source / 1.5V electrochemical cells (new & depleted), variable rheostat $R$ ($0\text{--}100\ \Omega$), fixed protective resistor $R_0 = 10\ \Omega$, digital DC voltmeter (0.01 V res), digital DC ammeter (0.1 mA res), switch $K$, breadboard. | - Voltage $U$ ($\text{V}$)<br>- Current $I$ ($\text{A}$ or $\text{mA}$)<br>- Resistance $R$ ($\Omega$)<br>- Source EMF $\xi$ ($\text{V}$)<br>- Internal resistance $r$ ($\Omega$) | - Ohmic resistor:<br>$$I = \frac{U}{R} \iff U = I \cdot R$$<br>- Complete closed circuit:<br>$$I = \frac{\xi}{R + R_0 + r}$$<br>- Terminal voltage:<br>$$U = \xi - I \cdot r$$ | - Pure Ohmic conductors: resistance independent of temperature/current.<br>- Ideal wire resistance: $R_{\text{wire}} = 0\ \Omega$.<br>- Ideal meters: Ammeter $R_A = 0\ \Omega$, Voltmeter $R_V = \infty\ \Omega$.<br>- Constant EMF $\xi$ and internal resistance $r$ during individual trial run. | - Supply Voltage: $[0.0, 15.0]\text{ V}$, res $0.01\text{ V}$.<br>- Rheostat $R$: $[1.0, 100.0]\ \Omega$, res $0.5\ \Omega$.<br>- Max current safety trip: $I > 1.50\text{ A}$. | **Case O1 (Resistor Ohm's Law):**<br>$U = 6.00\text{ V}$, $R = 20.0\ \Omega \implies I_{\text{theo}} = 0.300\text{ A}$ ($300.0\text{ mA}$).<br>**Case O2 (Cell EMF & Internal $r$):**<br>$\xi = 1.50\text{ V}$, $r = 0.50\ \Omega$, $R_0 = 10.0\ \Omega$, $R = 14.5\ \Omega \implies I_{\text{theo}} = 60.0\text{ mA}$, $U_{\text{term}} = 1.47\text{ V}$. | - Unit tests verify $V = IR$ linear scaling across 10 distinct resistance steps.<br>- Calculated currents and terminal voltages must match theoretical analytical values within $\le 0.5\%$ or display quantization limit ($\pm 1$ LSD).<br>- Verify linear slope $r = |\Delta U / \Delta I|$ regression in virtual lab data table. |

6. ## **Maintainability and Testability Requirements**

* **NFR-MNT-01 (Zero-Coupling Simulation Core):** The `src/simulation-core/` subsystem shall remain strictly decoupled from React, Three.js, React Three Fiber, and Zustand. All physics contracts, numerical ODE solvers, and unit conversions must be executable and testable in headless Node.js/Vitest environments without a browser DOM.
* **NFR-MNT-02 (Curriculum & Apparatus Schema Isolation):** All experiment metadata, apparatus catalogs, and instructional steps shall reside in version-controlled JSON schemas under `src/content/`. Adding or modifying an experiment's parameter ranges shall require editing JSON configurations without modifying physics solver logic.
* **NFR-MNT-03 (Automated Regression Gates):** Every physical formula change, parameter bound modification, or solver refinement must pass automated unit and reference test suites before merging into the main branch. Any pull request degrading performance below 60 FPS or violating numerical bounds shall be blocked by continuous integration workflows.

These are verified, measurable acceptance criteria for the initial scope. The engineering team shall validate these parameter bounds and performance metrics during Sprint 2 and Sprint 4 automated testing, recording empirical results in test logs and revising thresholds at sprint reviews.
