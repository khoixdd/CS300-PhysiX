# **PhysiX**

# **Use-Case Specification**

# 

# **Version \<1.1\>**

# **Revision History**

| Date | Version | Description | Author |
| ----- | ----- | ----- | ----- |
| 25/10/2026 | 1.0 | Added use-case model and UC1, UC3. | TTPhuc |
| 26/10/2026 | 1.1 | Added complete UC04 measurement, trial logging, graph comparison, reset and exception specification. | NVLBao |
| 26/10/2026 | 1.2 | Added complete specifications for UC05 (Request Contextual AI Guidance) and UC06 (Export or Submit Experiment Results) to align with PA2 requirements.  | VQLin |
|  |   |  |  |

# **Table of Contents**

1\.	Use-case Model	[4](#use-case-model)

2\.	Use-case Specifications	[4](#use-case-specifications)

2.1	Use-case: Add a product to cart	[4](#heading=h.tzr3hzce308g)  
2.2	Use-case: Create a new account	[5](#use-case:-uc02-–-conduct-guided-experiment)

3\.	Measure and Analyze Experiment Results	15  
	3.1      Use-case Identification	15  
	3.2      Preconditions	15  
	3.3      Postconditions	15  
	3.4      Basic Flow (Main Success Scenario)	15  
	3.5      Alternative Flows and Exception Handling	16  
	3.6      Special Requirements / Acceptance Criteria	16  
	3.7      Related Use Cases	16

1. # **Use-case Model** {#use-case-model}

![][image1]

| @startuml title Use-case Model for PhysiX left to right direction skinparam backgroundColor white skinparam shadowing false skinparam actorStyle stickman skinparam packageStyle rectangle skinparam linetype polyline actor Teacher as T actor "AI Assistant" as AI actor Student as S actor Admin as A rectangle "PhysiX" {     ' Teacher use cases     usecase "Manage Classes" as UC1     usecase "Create Experiment\\nLessons" as UC2     usecase "Demonstrate\\nExperiments" as UC3     usecase "Review Student\\nResults" as UC4     usecase "Track Students'\\nProgress" as UC5     usecase "Configure\\nExperiment Scenario" as UC6     usecase "Prepare Equipment\\nSetup" as UC7     usecase "View Analytics\\n(performance charts)" as UC8     ' AI Assistant use cases     usecase "Provide Experiment\\nGuidance" as UC9     ' Student use cases     usecase "Join Classes" as UC10     usecase "Explore 3D\\nLaboratory" as UC11     usecase "Perform Experiments" as UC12     usecase "Review Completed\\nTrials & Results" as UC13     usecase "Ask AI Assistant" as UC14     usecase "View Study\\nActivity Charts" as UC15     usecase "Adjust Parameters" as UC16     usecase "Operate Virtual\\nInstruments" as UC17     usecase "Record Measurements" as UC18     ' Admin use cases     usecase "Manage User\\nAccounts" as UC19     usecase "Manage Experiment\\nLibrary" as UC20     usecase "Manage AI\\nKnowledge Base" as UC21     usecase "Configure System\\nSettings" as UC22     ' Teacher relationships     T \-- UC1     T \-- UC2     T \-- UC3     T \-- UC4     T \-- UC5     UC2 ..\> UC6 : \<\<include\>\>     UC2 ..\> UC7 : \<\<include\>\>     UC5 ..\> UC8 : \<\<include\>\>     ' AI Assistant relationships     AI \-- UC9     AI \-- UC7     ' Student relationships     S \-- UC10     S \-- UC11     S \-- UC12     S \-- UC13     S \-- UC14     S \-- UC15     UC12 ..\> UC16 : \<\<include\>\>     UC12 ..\> UC17 : \<\<include\>\>     UC12 ..\> UC18 : \<\<include\>\>     UC14 ..\> UC9 : \<\<include\>\>     ' Admin relationships     A \-- UC19     A \-- UC20     A \-- UC21     A \-- UC22 } @enduml |
| :---- |

# 

2. # **Use-case Specifications** {#use-case-specifications}

   1. ## **Student Use Cases**

   ### *UC-01: Explore 3D Laboratory*

| Use case Name | Explore 3D Laboratory  |
| :---- | :---- |
| Brief description | This use case describes how students access and explore the interactive 3D laboratory, including virtual equipment and available experimental environments. |
| Actors | Student |
| Basic Flow | Student accesses the PhysiX application. Student selects the "Open Laboratory" option. System loads the 3D laboratory environment. Student navigates the laboratory using camera controls. Student browses and selects available equipment. System displays the selected equipment and allows supported interactions. |
| Alternative Flows | **Alternative flow 1: Laboratory fails to load.** At step 3, the system encounters a loading or rendering error. System displays an error message with a retry option. Student retries loading the laboratory. **Alternative flow 2: Unsupported equipment interaction.** At step 5, student attempts an unsupported action. System displays feedback explaining the limitation. |
| Pre-conditions | Student has opened PhysiX using a supported web browser and device. |
| Post-conditions | Student successfully enters the 3D laboratory and can explore and interact with supported equipment. |

### *UC-02: Perform Experiments* 

### *UC-03: Adjust Parameters*

| Use case Name | Adjust Parameters |
| :---- | :---- |
| Brief description | This use case describes how students modify supported physical parameters to investigate their effects on an experiment. |
| Actors | Student |
| Basic Flow | Student opens an experiment. System displays adjustable parameters with their values, units, and valid ranges. Student modifies a parameter using a slider or input field. System validates the new value. System updates the simulation according to the selected parameter. Student observes the resulting changes. |
| Alternative Flows | **Alternative flow 1: Invalid value.** At step 4, the value is invalid. System rejects it and displays the allowed range. Student enters another value. **Alternative flow 2: Parameter cannot be changed while running.** At step 3, student tries to change a restricted parameter. System asks the student to pause or reset the experiment first. |
| Pre-conditions | A supported experiment is loaded and exposes adjustable parameters. |
| Post-conditions | Valid parameter changes are applied to the simulation. |

### *UC-04: Operate Virtual Instruments* 

### *UC-05: Record Measurements* 

### *UC-06: Review Completed Trials & Results* 

### *UC-07: Ask AI Assistant* 

### *UC-08: Join Classes* 

### *UC-09: View Study Activity Charts*

2. ## **Teacher Use Cases**

   ### *UC-10: Manage Classes* 

   ### *UC-11: Create Experiment Lessons* 

   ### *UC-12: Demonstrate Experiments* 

   ### *UC-13: Review Student Results* 

   ### *UC-14: Track Students' Progress* 

   3. ## **Shared and AI-Assisted Use Cases**

### *UC-15: Configure Experiment Scenario* 

### *UC-16: Prepare Equipment Setup* 

### *UC-17: View Analytics* 

### *UC-18: Provide Experiment Guidance* 

4. ## **Admin Use Cases**

   ### *UC-19: Manage User Accounts* 

### *UC-20: Manage Experiment Library* 

### *UC-21: Manage AI Knowledge Base* 

### *UC-22: Configure System Settings*

## 

5. ## **Use-case: UC02 – CONDUCT GUIDED EXPERIMENT** {#use-case:-uc02-–-conduct-guided-experiment}

	 **1\. Use-Case Identification**

* **Use-Case ID:** UC02  
* **Use-Case Name:** Conduct Guided Experiment  
* **Package:** Experiment Execution Subsystem

  ## **2\. Brief Description**

  This use case describes the step-by-step procedure for a secondary-school physics student (or teacher) to perform a curriculum-aligned physical experiment in **Guided Mode** (e.g., *Investigation of Simple Pendulum Motion*).

  In this guided laboratory environment:

* All necessary apparatus is pre-arranged on the 3D workbench. Auxiliary parameters not under current investigation (such as bob mass *m \= 200 g* and Earth gravitational acceleration *g \= 9.8 m/s²*) are fixed by default to ensure focus on textbook learning objectives.  
* The student interacts directly through **3D Drag-and-Drop manipulation** on the physical objects (adjusting string length via the ruler slider/mount clamp, and pulling the pendulum bob to set the initial angle).  
* The workflow is strictly **goal-oriented**. Actions in subsequent steps remain locked until the objective of the current step is completed.  
* The interaction follows a realistic physical sequence: the student arms the measurement session first (Start Measurement), pulls the bob, and upon releasing the mouse, the pendulum begins free oscillation immediately while mouse interaction on the bob is locked to prevent interference.  
* Multiple trials can be recorded, analyzed via real-time dynamic graphs, and exported as a CSV report.

  ## **3\. Actors**

* **Primary Actor:** Student (Secondary-school student in Grades 10–12 conducting practical physics experiments).  
* **Secondary Actor:** Physics Teacher (Conducting classroom demonstrations or preparing lesson materials).

  ## **4\. Preconditions**

1. The student is on the Main Menu / Curriculum Experiment Library (UC01).  
2. The student has selected the experiment *"Investigation of Simple Pendulum Motion"* and clicked **"Start Guided Experiment"**. *(Note: The "Open Laboratory" sandbox mode is accessible via its own distinct entry point on the Main Menu).*

   ## **5\. Postconditions**

   ### **5.1 Success Postconditions**

1. The physical phenomenon is simulated accurately according to verified numerical differential equations (ODE solver).  
2. The student successfully records at least one valid measurement trial into the data table and reviews percentage errors relative to theoretical predictions.  
3. The measurement data is stored and can be exported as a CSV file.

   ### **5.2 Reset Trial Postconditions**

1. When the student clicks **"Reset Trial"**, the pendulum returns to its rest position and the timer resets to 0.00s, while **all previously recorded trial rows in the table are strictly preserved** to allow subsequent trial comparisons.

   ### **5.3 Restart Whole Experiment Postconditions**

1. When the student confirms **"Restart Experiment"**, all recorded table rows are cleared, and the workflow resets to Step 1\.

   ## **6\. Basic Flow (Main Success Scenario)**

| Step | Step Objective | Actor Action | System Response |
| ----- | :---- | :---- | :---- |
| **1** | **Step 1: Set String Length** | The student drags the ruler slider (or mount clamp on the 3D stand) to set the string length (e.g., *l \= 1.00 m*), then clicks **"Confirm Length"**. | Updates the 3D string length instantly. Displays the calculated theoretical period (*T ≈ 2.006 s*). Marks Step 1 as completed with a green checkmark, and **unlocks the "Start Measurement" button** (▶) on the bottom control bar. |
| **2** | **Step 2: Arm Measurement Session** | The student clicks the **"Start Measurement"** button (▶) on the control bar. | Transitions system into **"Armed / Ready to Measure"** state: zeroes timer to 0.00s, and **unlocks mouse interaction on the 3D pendulum bob**. Displays an onboarding hint: *"Step 3: Click and drag the bob to deflect an angle, then release to swing."* |
| **3** | **Step 3: Pull & Release Bob** | The student clicks and drags the 3D bob sideways to a small angle (approx. 10°) and **releases the mouse**. | The virtual protractor displays real-time angle deflection during dragging. **Upon mouse release:** The bob drops and begins free harmonic oscillation immediately. The stopwatch timer starts running, and the real-time α(t) angle graph begins streaming. **System immediately locks mouse interaction on the bob** to prevent mid-air tampering, and updates the control button to **"Pause"** (II). |
| **4** | **Step 4: Observe & Pause** | The student observes oscillation over several cycles (5–10 periods), then clicks **"Pause"** (II). | Freezes pendulum motion and stops the stopwatch timer at the exact clicked timestamp. **Unlocks the "Record Trial" button** in the Measurement Panel. |
| **5** | **Step 5: Record Trial Data** | The student clicks the **"Record Trial"** button. | Calculates measured period and automatically appends a new row to the **Measurement Table** (*Trial 1, Length 1.00m, Measured Period Tmeas, Theoretical Period Ttheo, Error %*). Displays two action choices: **"Next Trial"** or **"Export CSV Report"**. |
| **6** | **Next Trial (Repeat for Correlation)** | The student clicks **"Next Trial"**. | Returns pendulum to rest, resets timer to 0.00s, preserves Trial 1 data in the table, and returns workflow to Step 1 with prompt: *"Adjust to a new string length to measure Trial 2."* |
| **7** | **Complete Experiment** | The student clicks **"Export CSV Report"**. | Downloads the formatted .csv data table to the local device and displays a completion toast message. |

   ## **7\. Alternative Flows (Out-of-Order & Exception Handling)**

   ### **Alternative Flow A1: Dragging Bob Before Starting Measurement**

   **Trigger:** At Step 1, the student attempts to click and drag the 3D pendulum bob before clicking **"Start Measurement"**.

   **System Action:**

1. The bob remains locked in the vertical equilibrium position (0°).  
2. The "Start Measurement" button flashes a blue highlight.  
3. Displays an anchored tooltip pointing to the control bar:  
   * **Tooltip Message:** "Please click 'Start Measurement' on the bottom bar before pulling the pendulum\!"

   ### **Alternative Flow A2: Attempting to Record Before Oscillation Runs**

   **Trigger:** The student has clicked "Start Measurement" but has not yet pulled and released the bob (timer is still 0.00s), and clicks "Record Trial".

   **System Action:**

1. Prevents adding an empty data row.  
2. Displays an inline warning toast:  
   * **Toast Message:** "Pendulum has not oscillated\! Please pull the bob and release it to start measuring."

   ### **Alternative Flow A3: Attempting to Grab Bob During Active Oscillation**

   **Trigger:** While the pendulum is actively oscillating in Step 3, the student attempts to click on the moving bob.

   **System Action:**

1. Blocks raycasting interaction on the bob.  
2. Cursor changes to a prohibited icon (⊘).  
3. Displays a brief notification:  
   * **Message:** "Pendulum is in motion\! Please click 'Pause' or 'Reset Trial' if you wish to adjust the initial angle."

   ### **Alternative Flow A4: Initial Angle Exceeds Standard Practical Limit (\> 15°)**

   **Trigger:** During Step 3, the student drags the bob to an excessive initial angle (α₀ \> 20°, up to 45° – 60°).

   **System Action:**

1. The protractor scale highlights the angle in amber/red.  
2. Displays an educational guidance modal:  
   * **Modal Title:** Angle Exceeds Standard  
   * **Modal Body:** "Textbook lab requires small angles (α₀ ≤ 15°) to satisfy simple harmonic motion (sin α ≈ α). Would you like to snap back to the standard 10° angle?"  
   * **Option 1:** \[Snap to Standard 10°\] (Automatically sets bob to 10°).  
   * **Option 2:** \[Keep Current Angle\] (Acknowledges non-linear ODE calculation).

   ### **Alternative Flow A5: Resetting Active Trial (Reset Trial)**

   **Trigger:** During an active measurement run, the student clicks **"Reset Trial"** (↺).

   **System Action:**

1. Returns pendulum to rest position and resets timer to 0.00s.  
2. **All previously recorded rows in the Measurement Table are strictly preserved.**  
3. Restores workflow to Step 2 (ready to click "Start Measurement" again).

   ### **Alternative Flow A6: Restarting Whole Experiment (Restart Experiment)**

   **Trigger:** The student clicks **"Restart Experiment"** on the top navigation bar.

   **System Action:**

1. Displays a confirmation dialog:  
   * **Modal Title:** Clear Data & Restart?  
   * **Modal Body:** "This will permanently erase all recorded trial data in the table and reset the experiment to Step 1."  
   * **Confirm Button (Red):** \[Clear & Restart\]  
   * **Cancel Button:** \[Cancel\]

   # **3\. Measure and Analyze Experiment Results**

1. ## **Use-Case Identification**

   * Use-Case ID: UC04  
   * Use-Case Name: Measure and Analyze Experiment Results  
   * Package: Experiment Execution and Results Analysis Subsystem  
   * Primary Actor: Student  
   * Secondary Actor: Physics Teacher (for demonstrations or guided review)  
   * Brief Description: The student uses virtual ruler, stopwatch, and/or protractor tools to capture observations, record trial data, inspect dynamically updated graphs, compare multiple trials, and export results where supported.

2. ##  **Preconditions**

* A supported experiment (initial candidates: Simple Pendulum or Projectile Motion) is loaded and its measurement panel is available.  
* The experiment setup and required parameters have passed validation; parameter values and units are visible.  
* The simulation is in a state that permits the selected instrument action. For the guided pendulum workflow, the student clicks Start Measurement before dragging and releasing the bob.

3. ## **Postconditions**

* Success: Valid observations are associated with the current trial, shown in the measurement table and represented in the appropriate graph; recorded rows remain available for comparison and optional CSV export.  
* Reset Trial: Current motion and timer are reset to the ready state, while previously recorded trial rows and graph series are preserved.  
* Restart Experiment: After explicit confirmation, the experiment returns to its initial state and all recorded rows/graph series for that experiment are cleared.

4. ## **Basic Flow (Main Success Scenario)**

| Step | Actor Action | System Response | UI / Data Outcome |
| :---- | :---- | :---- | :---- |
| 1 | Student opens the Measurement Panel for the loaded experiment. | System shows supported instruments, current parameter values/units, trial table, graph area, and available controls. | Panel remains associated with the active experiment; unsupported instruments are not offered. |
| 2 | Student selects or positions the virtual ruler/protractor, or prepares the stopwatch according to the experiment workflow. | System displays instrument scale/readout and guidance. Values are derived from simulation state. | Use SI-based values; display angles in degrees where appropriate for learners. |
| 3 | Student starts/arms measurement, then performs the experiment (e.g., releases the pendulum bob or launches the projectile). | System starts the timer at the defined measurement event, updates instrument readings, and streams the configured data series. | For pendulum, plot α(t) where supported; for projectile motion, plot supported position/time or trajectory series. |
| 4 | Student observes readings and the live graph, then pauses/stops the trial. | System freezes motion and finalizes the measurement interval and sampled values. | Graph stops advancing; Record Trial is enabled only if valid data exists. |
| 5 | Student clicks Record Trial. | System validates finite, valid observations, calculates derived values where defined (e.g., measured/theoretical period and percentage error), and appends a row. | Row includes trial index, relevant setup parameters, measured/reference result where applicable, and error if calculable. |
| 6 | Student chooses Next Trial and repeats, or selects recorded trials for comparison. | Next Trial resets only active trial state and preserves existing rows. Comparison overlays selected series when axes/units are compatible. | Legend distinguishes trials; axis labels and units remain visible. Incompatible series are not silently combined. |
| 7 | Student optionally clicks Export CSV Report. | System exports the recorded table and supported sampled data to CSV and displays success/failure feedback. | CSV contains headers, units, and one row per recorded trial; failed export leaves on-screen data intact. |

5. ## **Alternative Flows and Exception Handling**

   **A1 — Out-of-range or invalid parameter:** Reject non-numeric, non-finite, or out-of-range input; retain the last valid value and display the permitted range and correction hint. Do not change simulation or recorded data.  
   **A2 — Measurement before experiment is ready:** Prevent an empty row and explain the required action (e.g., start measurement, release the bob, then pause) if no valid samples exist.  
   **A3 — Unsupported instrument/quantity:** Explain that the instrument or quantity is unsupported for this experiment; do not create a measurement.  
   **A4 — Reset current trial:** Stop timer and motion, return apparatus to the ready state, clear unrecorded samples for the active trial, and preserve all recorded rows and comparison series.  
   **A5 — Restart whole experiment:** Show a confirmation dialog explaining recorded data will be erased. Cancel preserves state; confirmation clears rows and graph series and returns to the initial workflow.  
   **A6 — Invalid or incomplete sample data:** If calculation yields NaN/infinity or insufficient samples, mark the result unavailable, explain why, and exclude it from derived comparisons; preserve valid prior trials.  
   **A7 — Graph update/rendering failure:** Report the graph error, preserve the table and valid samples where possible, and offer retry/reset. A graph failure must not crash the lab or silently alter values.  
   **A8 — CSV export failure:** Show a failure message and keep on-screen rows available for retry. Do not show success unless the export action was initiated.

6. ## **Special Requirements / Acceptance Criteria**

   * All measurements use consistent SI-based internal values; units are visible in instrument readouts, table headers, and graph axes.  
   * Recorded rows are snapshots of completed trials; resetting a later trial must not overwrite earlier rows.  
   * Repeated runs with identical valid initial conditions must meet the accuracy/consistency tolerance specified in the Vision Document.  
   * Graphs require labeled axes, units, and a distinguishable legend for comparisons. Only dimensionally compatible quantities may share axes.  
   * Use the measurement-panel labels from Huy's prototype where available: Start Measurement, Pause, Reset Trial, Record Trial, Next Trial, Restart Experiment, and Export CSV Report. Align wording with the approved prototype before implementation if it differs.  
   * Parameter bounds must match those approved in the Vision Document; the physics owner must confirm proposed bounds before release.

7. ##  **Related Use Cases**

   * UC-01 Explore 3D Laboratory;   
   * UC-03 Adjust Parameters;   
   * UC02 Conduct Guided Experiment.   
   * UC04 extends the guided pendulum measurement/table/graph workflow and must remain consistent with its reset and CSV-export behavior.

   # **4\. Request Contextual AI Guidance**

1. ## **Use-Case Identification**

* **Use-Case ID:** UC05  
* **Use-Case Name:** Request Contextual AI Guidance  
* **Package:** AI Assistance Subsystem   
* **Primary Actor:** Student  
* **Secondary Actor:** Teacher  
* **Brief Description:** The student or teacher requests AI guidance to explain observed physical phenomena, understand the next procedural steps, or receive heuristic hints for continuous setup errors. The AI acts as a non-intrusive assistant, providing text-based explanations without automatically altering the authorized simulation state.  
2. **Preconditions**  
* The student is actively engaged in an experiment within the 3D Laboratory (Guided or Open Lab mode).  
* The client device has an active internet connection to communicate with the AI API service.  
3. **Postconditions**  
* **Success:** The student receives contextual educational guidance. The 3D experiment state remains completely unaltered unless the student explicitly performs a manual action based on the AI's advice.   
* **Dismissal:** The AI drawer is closed, and the student resumes the experiment seamlessly.  
4. **Basic Flow (Main Success Scenario)**

| Step | Actor Action  | System Response  | UI/Data Outcome  |
| :---- | :---- | :---- | :---- |
| 1 | Student clicks the "Ask AI Assistant" button on the interface.  | System pauses the current simulation (if running) and slides open the AI Chat Drawer.  | AI panel appears; simulation clock is temporarily paused to allow reading.  |
| 2 | Student types a question or selects a pre-defined prompt (e.g., "Why is the period not changing?").  | System captures the current 3D scene state (parameters, apparatus configuration) and sends the prompt to the AI service.  | Displays a loading indicator ("AI is thinking...").  |
| 3 | Student waits for the response.  | AI service analyzes the physics state and streams a contextual explanation back to the UI.  | Chat bubble displays the heuristic hint or physical principle explanation.  |
| 4\. | Student reads the guidance and clicks the "Close" (X) icon on the AI Drawer.  | System hides the AI Drawer and resumes the simulation clock.  | User regains full control of the 3D laboratory.  |

   

5. **Alternative Flows and Exception Handling**  
* **A1 \- AI Service Timeout / Network Error:** If the AI service fails to respond within 10 seconds, the system stops the loading indicator and displays a toast message: "AI service is currently unavailable. Please check your connection or try again later." The chat drawer remains open for a retry.   
* **A2 \- Out-of-Scope Questions:** If the student asks non-physics or inappropriate questions, the AI responds with a predefined fallback constraint: "I am a physics laboratory assistant. Please ask me questions related to the current experiment or physical concepts."  
* **A3 \- User Ignores AI Guidance:** The student reads the AI hint but chooses not to follow it. The system strictly respects user autonomy; no forced corrections are applied to the physics parameters.   
6. **Special Requirements / Acceptance Criteria**  
* AI API keys must remain strictly on the backend (Supabase/Node.js) and never be exposed in the frontend client.  
* AI responses must be strictly heuristic (hints) rather than direct absolute answers, encouraging student critical thinking.  
7. **Related Use Cases**  
* UC02 Conduct Guided Experiment.  
* UC03 Assemble and Run Experiment in Open Lab.

  # **5\. Request Contextual AI Guidance**

1. **Use-Case Identification**  
* **Use-Case ID:** UC06  
* **Use-Case Name:** Export or Submit Experiment Results   
* **Package:** Data Management & Classroom Subsystem   
* **Primary Actor:** Student  
* **Brief Description:** Enables students to export their empirical findings (measurement tables and dynamic graphs) locally as a CSV file, or submit them directly to a specific Teacher's Class Code for evaluation and tracking.  
2. **Preconditions**  
* The student has successfully recorded at least one valid measurement row in the Measurement Panel (UC04).   
3. **Postconditions**  
* **Success (Submit):** The trial data and parameters are securely uploaded to the system database under the provided Class Code.  
* **Success (Export):** A properly formatted .csv file is downloaded to the student's local device.   
4. **Basic Flow (Main Success Scenario)**  
   

| Step | Actor Action | System Response | UI/Data Outcome |
| :---- | :---- | :---- | :---- |
| 1 | Student clicks the "Export / Submit" button in the Measurement Panel.  | System displays a modal with two distinct options: "Export CSV locally" and "Submit to Class".  | Modal overlays the laboratory interface.  |
| 2 | Student selects "Submit to Class" and enters a 6-character alphanumeric Teacher's Class Code.  | System validates the code format and verifies its active status in the database.  | Shows a green checkmark if the Class Code is valid.  |
| 3 | Student clicks the "Confirm Submission" button.  | System packages the recorded trial rows, parameters, and user ID, transmitting them to the backend.  | Displays a loading spinner on the button.  |
| 4 | Student views the confirmation.  | System displays a success toast: *"Results successfully submitted to the class\!"* and closes the modal.  | Data is persisted in the database; UI returns to the Measurement Panel.  |

   

5. **Alternative Flows and Exception Handling**  
* **A1 \- Invalid Class Code:** At Step 2, if the student enters a non-existent or expired code, the system rejects it, highlights the input box in red, and displays: *"Invalid Class Code. Please verify with your teacher."* The modal remains open.  
* **A2 \- Network Error During Submission:** At Step 3, if the database upload fails, the system shows an error toast: *"Network error. Submission failed."* The system preserves the data and allows the student to either retry or use the "Export CSV locally" option as a fallback.  
* **A3 \- Local Export Workflow (CSV):** At Step 2, if the student selects "Export CSV locally", the system bypasses the Class Code validation, immediately generates a .csv file containing headers, SI units, and trial data, and triggers a browser download.   
6. **Special Requirements / Acceptance Criteria**  
* The submitted payload must include exact simulation constraints (e.g., gravity used, initial angles) to prevent data falsification.   
7. **Related Use Cases**  
* UC04 Measure and Analyze Experiment Results. 

[image1]: <data:image/png;base64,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>