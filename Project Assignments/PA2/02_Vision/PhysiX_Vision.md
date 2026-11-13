# **PhysiX - Vision Document**

# **Version 2.1**

# **Revision History**

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 18/Oct/26 | 1.0 | Initial Vision Document for PA1, based on the PA0 proposal and preliminary user research. | Phy6 (Group 04) |
| 26/Oct/26 | 1.1 | Expanded Section 5 with measurable accuracy, performance, usability, and reliability criteria. | NVLBao |
| 26/Oct/2026 | 1.2 | Significantly revised Sections 3.2, 3.3, 3.4, and 4 to incorporate PA2 scope refinements. Detailed task analysis for user environments, established strict WebGL/Desktop hardware constraints, expanded competitive analysis, and mapped finalized Product Features directly to Use Cases (UC01–UC06). | VQLinh |
| 30/Oct/26 | 1.3 | Revised Sections 1, 2.1, 2.2, 3.2, 3.3, 3.4, and 4 to clarify target users, student and teacher needs, usage scenarios, user environments, competitor positioning, and proposed product features. Added evidence-based competitor comparison and provisional feature-to-Use-Case traceability. | VQLinh |
| 01/Nov/26 | 1.4 | Rewrote Section 5 (Non-Functional Requirements) per TA feedback: added a verifiable usability acceptance checklist; specified supported operating systems and minimum browser versions with screenshot evidence; defined performance targets per feature group; added verification methods for reliability, maintainability, and physics consistency; moved experiment-specific accuracy requirements to the corresponding features and Guided Use Cases; removed Projectile Motion. | NVLBao |
| 01/Nov/26 | 2.0 | Rewrote the document for customer readers (schools, physics departments, teachers). Section 1: new purpose and scope (Grades 6-12, Guided Experiments and Open Lab). Section 2: replaced the shared problem statement with a school-focused problem statement; added a school product position; corrected the teacher position heading. Section 3: replaced project-internal stakeholders with schools, physics department heads, the physics content expert, parents, the national curriculum and Phy6; added age, usage frequency and experience to user groups; added other applications to the user environment; rewrote the competitor analysis as text to follow the template. Section 4: nine features mapped one-to-one to use cases UC01-UC09, with experiment-specific parameters and accuracy for Simple Pendulum and Ohm’s Law. Section 5: acceptance by the school representative; added interface language, availability and capacity, security and privacy, documentation and help, design constraints and dependencies, and NFR priorities; converted tables to lists to follow the template. | VQLinh, DTTKhoi |
| 08/Nov/26 | 2.1 | Feature 3 (Simple Pendulum): stated the simulation model and its assumptions; aligned the completion rule with UC03.1.2 and UC03.1.4 (six trials in three controlled pairs). Updated the page header to the current version. | NVLBao |

# **Table of Contents**

1. Introduction 5  
2. Positioning 5  
   2.1 Problem Statement 5  
   2.2 Product Position Statement 6  
3. Stakeholder and User Descriptions 8  
   3.1 Stakeholder Summary 8  
   3.2 User Summary 8  
   3.3 User Environment 11  
   3.4 Alternatives and Competition 11  
4. Product Features 12  
5. Non-Functional Requirements 15  

---

# **Vision**

## **1. Introduction**

The purpose of this Vision document is to define the high-level needs and features of PhysiX, a web-based 3D virtual physics laboratory for Vietnamese students in Grades 6-12 and their teachers. It explains who uses PhysiX, which problems it solves for them, which features it provides and the quality levels it must meet. How each feature behaves step by step is described in the PhysiX Use-Case Specification.

PhysiX lets students carry out physics experiments in a virtual laboratory on a computer. It offers two laboratory modes. In Guided Experiments, a student chooses an experiment from the textbooks of the national General Education Programme 2018 (GDPT 2018), finds the required apparatus already set up on the bench, and follows step-by-step instructions shown on the right side of the screen. In Open Lab, a student opens an apparatus drawer, takes out any apparatus and builds their own setup. In both modes, students read values from virtual instruments, record trials in a data table, view graphs and ask an AI lab assistant for explanations.

This document is written for schools and physics departments considering PhysiX, for the teachers and students who will use it, for the physics content expert who reviews its scientific content, and for the Phy6 team that builds and operates the product.

## **2. Positioning**

### **2.1 Problem Statement**

The following statements summarize the problems PhysiX addresses for students, teachers and schools.

**1. Student-focused Problem Statement**

| The problem of | Students rarely carry out physics experiments themselves. School laboratories often lack working apparatus or laboratory time, and an experiment seen in class cannot be repeated at home. |
| :--- | :--- |
| **affects** | Students in Grades 6-12 who study physics (within Natural Science in Grades 6-9 and Physics in Grades 10-12), especially those at schools with limited laboratory equipment and those who study at home. |
| **the impact of which is** | Students memorize formulas without seeing how changing a condition changes the result. In a survey of 25 learners, 84% had done no more than two hands-on physics experiments in their most recent year of physics. Students also get little practice in reading instruments, recording data and drawing conclusions from repeated measurements. |
| **a successful solution would be** | A virtual laboratory that students can open in a web browser at school or at home, in which they set up and run textbook experiments, change conditions, read instruments, repeat trials as often as they need and see the results in tables and graphs. |

**2. Teacher-focused Problem Statement**

| The problem of | Teachers cannot demonstrate or run every experiment in the curriculum, because the apparatus is missing, broken or inaccurate, and preparing a practical lesson takes time. |
| :--- | :--- |
| **affects** | Physics teachers in secondary schools, especially those with large classes or limited laboratory hours. |
| **the impact of which is** | Some experiments are only explained in words or shown on video. In large classes, not every student can see the apparatus or take part. Teachers we interviewed reported old or broken meters, too few electrical kits, and students connecting ammeters and voltmeters incorrectly, all of which slow down practical lessons. |
| **a successful solution would be** | A ready-to-use virtual experiment that the teacher can open in front of the class on a projector, run step by step, repeat with different conditions and explain using live readings, data tables and graphs, without preparing physical apparatus. |

**3. School-focused Problem Statement**

| The problem of | Equipping and maintaining a physics laboratory for every experiment in the GDPT 2018 curriculum is costly, and the apparatus wears out or breaks. |
| :--- | :--- |
| **affects** | School principals, vice-principals and physics department heads responsible for curriculum delivery and laboratory equipment. |
| **the impact of which is** | Schools cannot give every class regular practical work, so the quality of practical physics teaching depends on each school’s budget and facilities. |
| **a successful solution would be** | A web-based laboratory that runs on the school’s existing computers without installation, covers textbook experiments, and complements rather than replaces the real experiments the school can provide. |

### **2.2 Product Position Statement**

PhysiX is a web-based 3D physics laboratory organized around the Vietnamese physics textbooks. The statements below describe its position for students, teachers and schools.

**1. Student Position**

| For | Vietnamese students in Grades 6-12 who want to explore and practice physics experiments. |
| :--- | :--- |
| **Who** | Need to connect textbook formulas to experimental results, want to repeat trials, and lack working equipment or laboratory time at school. |
| **The PhysiX is** | An interactive 3D virtual physics laboratory that runs in a web browser. |
| **That** | Lets students run curriculum experiments with step-by-step guidance, explore equipment freely in Open Lab, record measurements in tables and graphs, and ask an AI lab assistant for explanations. |
| **Unlike** | Textbook diagrams, pre-recorded videos and simulations that allow only fixed settings. |
| **Our product** | Combines guided textbook experiments with open-ended apparatus assembly and contextual AI assistance in one 3D environment. |

**2. Teacher Position**

| For | Physics teachers in Vietnamese secondary schools. |
| :--- | :--- |
| **Who** | Want to demonstrate textbook experiments clearly, let students observe results directly, and have limited laboratory time or equipment. |
| **The PhysiX is** | A classroom-ready 3D experiment demonstration and practice platform. |
| **That** | Provides ready-to-use textbook experiments with clear steps, accurate formulas, reliable instruments and exportable data tables and graphs. |
| **Unlike** | Video recordings, which cannot be adjusted, and 2D applets that do not show the real apparatus setup. |
| **Our product** | Lets teachers demonstrate experiments with adjustable parameters and live readings, and gives students the same environment for independent practice at home. |

**3. School Position**

| For | Principals and physics department heads of secondary schools. |
| :--- | :--- |
| **Who** | Must deliver the practical requirements of the GDPT 2018 curriculum with limited budgets for physical apparatus. |
| **The PhysiX is** | A curriculum-aligned virtual laboratory platform for classroom demonstration and self-study. |
| **That** | Runs on existing school computers in modern web browsers without installation or maintenance costs. |
| **Unlike** | Expensive physical kits that wear out, require dedicated rooms, and can be used by only a few students at a time. |
| **Our product** | Makes every textbook experiment accessible to every student, complements physical laboratory work, and provides consistent measurements verified against standard physics formulas. |

---

## **3. Stakeholder and User Descriptions**

This section describes the people and organizations who have an interest in PhysiX, who uses it, in which environments it runs, and how it compares with existing alternatives.

### **3.1 Stakeholder Summary**

| Stakeholder | Role in the project | Main concerns and expectations |
| :--- | :--- | :--- |
| **Schools (principals and vice-principals)** | Decide whether the school adopts PhysiX as a teaching resource. | Low cost, no installation or maintenance burden, curriculum alignment, data privacy of students and teachers. |
| **Physics department heads** | Coordinate physics teaching across grades and approve supplementary resources. | Experiments match the approved textbooks, measurements follow official formulas, teaching time is used effectively. |
| **Physics teachers** | Use PhysiX for classroom demonstrations and recommend it to students for self-study. Direct users (Section 3.2). | Apparatus and procedures match the textbook, controls are easy to explain, results are reproducible and accurate. |
| **Students (Grades 6-12)** | Use PhysiX to do experiments, practice readings and review lessons. Direct users (Section 3.2). | Clear instructions, 3D scenes look like real equipment, results are easy to record, questions are answered helpfully. |
| **Physics content expert** | An experienced physics teacher or educator who reviews experiment procedures and formulas before release. | Formulas, units, instrument ranges and simplifying assumptions are scientifically sound and match Vietnamese textbooks. |
| **Parents** | Pay attention to student progress and study resources at home. | Safe online environment, no intrusive advertising, supports homework and exam preparation. |
| **Ministry of Education and Training (GDPT 2018 curriculum)** | Author of the national curriculum and approved textbook series. | Experiment titles, apparatus lists, procedures and learning objectives match the official syllabus. |
| **Phy6 development team** | Designs, builds, tests and operates PhysiX. | Feasible scope for each release, clear requirements, reliable architecture, verified physics behavior. |

### **3.2 User Summary**

PhysiX has two main user groups: students and physics teachers.

**1. Student Profile**

* **Who they are:** Students in Vietnamese secondary schools, divided into two stages:
  * Lower secondary (Grades 6-9, ages 11-15): study physics as part of Natural Science (Khoa học tự nhiên). They are beginners in laboratory work and need simple instructions and pre-arranged apparatus.
  * Upper secondary (Grades 10-12, ages 15-18): study Physics as a separate subject (Vật lí). They learn quantitative relationships, work with formulas, calculate measurement uncertainties and need to adjust parameters across multiple trials.
* **Usage frequency:** Once or twice a week, during practical lessons at school or while doing homework at home; more frequently before exams.
* **Experience level:** Familiar with smartphones and web browsers, but varied experience with 3D controls and virtual instruments.
* **Key needs:**
  * Find the experiment of today's lesson quickly.
  * Follow step-by-step guidance without getting lost.
  * Adjust conditions (length, mass, voltage, resistance) and see immediate, realistic changes.
  * Read instruments easily (stopwatch, ruler, voltmeter, ammeter) without confusing markings.
  * Record values into a clean table and see the graph plotted automatically.
  * Get explanations when a result does not make sense.

**2. Teacher Profile**

* **Who they are:** Physics teachers in secondary schools, teaching 3 to 6 classes of 35-45 students each.
* **Usage frequency:** Weekly, during classroom demonstrations, pre-lab preparation and assignment reviews.
* **Experience level:** Experienced in teaching physics and operating physical apparatus; varied experience with educational software.
* **Key needs:**
  * Open an experiment immediately on a classroom projector without setup delays.
  * Show large, legible readings that all students in the room can see.
  * Demonstrate "what happens if" by changing parameters live.
  * Compare trials on a single graph to explain a physical law.
  * Rely on accurate physics formulas and standard units (SI).
  * Assign virtual practice to students and receive exportable result tables.

### **3.3 User Environment**

PhysiX is designed to run in three settings:

* **School computer room:** Desktop computers connected to a local network, running Windows or Linux with a shared internet connection. Students often share computers (2-3 students per PC). The interface must be clear enough to be read from a short distance and must respond quickly on computers with integrated graphics.
* **Physics classroom:** A teacher's laptop connected to a projector or an interactive display. The teacher controls the experiment while explaining to 35-45 students. Instrument displays, labels and graph lines must remain legible at 1024x768 projection resolutions.
* **Home:** Desktops and laptops used by students on home internet connections (Wi-Fi, 4G). The application must save results reliably even if the connection drops temporarily.

### **3.4 Alternatives and Competition**

| Alternative | What it offers | What it lacks compared to PhysiX |
| :--- | :--- | :--- |
| **Real school laboratory** | Real physical experience, tactile handling of apparatus, real measurement errors. | High equipment cost, broken or missing apparatus, dangerous for some experiments, limited class time, cannot be used at home. |
| **Textbook diagrams and photos** | Standard reference, approved by the Ministry, accessible to every student. | Static, no interaction, no motion, cannot change conditions or take readings. |
| **YouTube and video recordings** | Shows real apparatus in action, easy to watch. | Passive viewing, no parameter changes, no hands-on measurement, fixed viewing angle. |
| **PhET Interactive Simulations** | High quality, free, wide range of physics topics, proven educational value. | 2D only; not mapped to the Vietnamese textbook structure; does not offer Open Lab apparatus assembly or step-by-step Guided Lab aligned with GDPT 2018 lessons; no contextual AI assistant. |
| **Local 2D flash/web applets** | Simple, run in browsers. | Outdated graphics, limited to a single formula, no apparatus exploration, no data table or multi-trial comparison. |

---

## **4. Product Features**

The table below lists the product features of PhysiX, each mapped directly to a use case in the PhysiX Use-Case Specification.

| Feature ID | Feature Name | Description | Related Use Case | Priority |
| :---: | :--- | :--- | :---: | :---: |
| **FEAT-01** | **User Accounts and Profiles** | Sign up with email, sign in, manage profile and choose interface language (Vietnamese / English). | UC01 | High |
| **FEAT-02** | **Experiment Library** | Browse and search experiments organized by grade, textbook chapter and lesson. Each entry shows the experiment name, learning objective and apparatus list. | UC02 | High |
| **FEAT-03** | **Guided Experiments** | Step-by-step experiment execution with pre-arranged 3D apparatus, instruction panel, parameter controls, live instrument readings and validation rules. | UC03 | High |
| **FEAT-04** | **Measurements and Data Handling** | Virtual instruments (ruler, stopwatch, voltmeter, ammeter), live readings, data table recording, dynamic graph plotting and multi-trial comparison. | UC04 | High |
| **FEAT-05** | **AI Lab Assistant** | Context-aware AI assistant that answers questions about the current experiment, explains physical phenomena and suggests next steps with user confirmation. | UC05 | High |
| **FEAT-06** | **Open Laboratory** | An open 3D workbench with an apparatus drawer. Users select, place, connect and manipulate apparatus freely to build custom setups. | UC06 | Medium |
| **FEAT-07** | **Experiment History** | View past completed experiments, review recorded trials, inspect saved tables and re-plot graphs. | UC07 | Medium |
| **FEAT-08** | **Export and Share Results** | Export recorded measurement tables and graphs as PDF reports or formatted data for classroom submission. | UC08 | Medium |
| **FEAT-09** | **Content Error Reporting** | Send feedback or report an error in experiment descriptions, formulas or apparatus behavior directly to the Phy6 team. | UC09 | Low |

---

## **5. Non-Functional Requirements**

### **Usability**

The usability of PhysiX is verified using an acceptance checklist evaluated by teacher and student reviewers:

* **NFR-U1 (Navigation):** A new user can navigate from the home page to any guided experiment in at most 3 clicks.
* **NFR-U2 (Readability):** All labels, instrument markings and data table values are legible at 100% browser zoom on a 1366x768 display.
* **NFR-U3 (Feedback):** Every user action (dragging a bob, clicking a switch, recording a trial) produces visible feedback within 100 ms.
* **NFR-U4 (Step guidance):** In Guided Lab, the current step is highlighted, completed steps are checked, and invalid actions show an explanatory hint without blocking recovery.
* **NFR-U5 (Error recovery):** Invalid parameter inputs (out of range, non-numeric) are rejected with a clear message stating the valid range; the simulation does not crash.
* **NFR-U6 (Language):** All UI copy, experiment instructions and error messages are available in Vietnamese and English, selectable with one click.
* **NFR-U7 (Reset safety):** `Reset Trial` resets the current trial without deleting previously recorded rows; `Restart Experiment` requires explicit confirmation before clearing all trials.

### **Browser and Platform Compatibility**

PhysiX runs in a web browser on desktop and laptop computers with hardware-accelerated WebGL 2.0 graphics and needs no installation. The supported environments are:

* Google Chrome 120+ on Windows 10/11, macOS 13+, Ubuntu 22.04+
* Mozilla Firefox 120+ on Windows 10/11, macOS 13+, Ubuntu 22.04+
* Microsoft Edge 120+ on Windows 10/11
* Apple Safari 17+ on macOS 13+

Phones and tablets are not supported.  
**Verification:** for each supported operating system and browser, Phy6 opens the Experiment Library, completes one guided experiment, records two trials, views the graph and the trial comparison, and opens Open Lab. The evidence for each environment is a screenshot of the running experiment together with the browser version page and the operating system version. In a browser without WebGL 2.0, PhysiX shows a message naming the missing capability instead of a blank screen; this is verified by turning off hardware acceleration in one browser and capturing the message.

### **Performance**

Performance targets are set per feature group, because some operations, such as loading 3D apparatus or waiting for the AI service, naturally take longer than others. The targets apply on a reference computer typical of school computer rooms (Intel Core i3 8th generation or equivalent, 8 GB RAM, integrated graphics) with a 20 Mbps internet connection:

| Operation | Target Response Time | Acceptance Criterion |
| :--- | :---: | :--- |
| **Initial app load** | <= 3.0 s | First Contentful Paint from public hosting |
| **Experiment 3D scene load** | <= 2.5 s | From clicking an experiment to interactive 3D scene |
| **Simulation frame rate** | >= 30 fps (target 60 fps) | Stable render loop during active simulation |
| **Physics solver step** | <= 2 ms per step |authoritative pure numerical integration at 120 Hz |
| **Data table row addition** | <= 50 ms | Instant snapshot into state and UI |
| **Graph re-render** | <= 100 ms | Re-plot on parameter or trial update |
| **AI assistant response** | <= 4.0 s | First token displayed from external service |

**Verification:** each operation is measured with the browser’s developer tools or timing built into PhysiX on the reference computer. The reported value is the median of 10 runs and is compared with the target in the performance test report.

### **Reliability and Robustness**

PhysiX rejects non-numeric, out-of-range or otherwise invalid values before applying them, keeps the last valid value and shows the allowed range; the range of each parameter is stated in Feature 3. Reset Trial stops the current trial and clears its unrecorded readings but keeps all recorded trials; Restart Experiment asks for confirmation before clearing all trials. If an experiment fails to load or a calculation fails, PhysiX shows a clear error and lets the user retry or restart without reloading the whole page. If the AI service is unavailable, all other features keep working. If saving fails because the connection is lost, recorded trials stay on screen and are saved when the connection returns; no recorded trial of a signed-in user is lost.

**Verification:** automated tests enter boundary, out-of-range and non-numeric values for every parameter of every experiment; manual tests cover Reset Trial, Restart Experiment, a failed experiment load, a disconnected AI service and a lost connection while saving. Evidence is the test log and screenshots of each error and recovery message.

### **Security and Privacy**

PhysiX stores passwords only in hashed form and sends all data over HTTPS. It collects only the user’s name, email address and grade, and does not share personal data with third parties; the questions and experiment context sent to the AI service contain no personal data. Saved results are kept until the user deletes them or deletes their account; a user can delete their account and all saved results from their profile at any time. Personal data is handled in accordance with applicable Vietnamese personal data protection law.

**Verification:** a database inspection confirms that no password is stored in plain text; a browser check confirms that every page and request uses HTTPS; a test request to the AI service is inspected to confirm it contains no personal data; a test account is deleted and the database is checked to confirm that its data has been removed.

### **Maintainability**

Each experiment is built as a separate module containing its own formulas, parameter ranges, units and reference tests, so that a new experiment can be added without changing existing ones. Every change to a formula or parameter range is reviewed by a second engineer and approved by the physics content expert before release.

**Verification:** the physics reference tests of every experiment run without the user interface; the release notes list each formula or range change together with its reviewer and approver.

### **Physics Consistency (all experiments)**

All calculations use SI units, and every unit conversion is explicit. Rounding a value for display does not change the stored value. Repeating an experiment with the same settings gives the same results. Any simplifying assumption of an experiment (for example, ideal meters or no air resistance) is stated in the experiment’s introduction page. Each experiment is reviewed by the physics content expert before it is released.

**Verification:** automated tests run 10 identical simulation runs for each experiment and compare the recorded measurement values; they must match to within 1e-6 relative difference. Reference formulas from the Grade 11 textbook are tested against known analytical solutions.
