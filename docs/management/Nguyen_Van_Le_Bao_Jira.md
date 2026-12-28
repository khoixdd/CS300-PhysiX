# Nguyễn Văn Lê Bảo · Physics development and scientific testing

**Jira review · 28 December 2026 (UTC+7) · 9 Done · 1 In Review**

The [PhysiX board](https://physix.atlassian.net/jira/software/projects/SCRUM/boards/1) has seven tasks and three subtasks assigned to Bảo Nguyễn Văn Lê. This snapshot covers the entire SCRUM project across sprints and statuses. Six of the seven tasks are Done. All three subtasks belong to SCRUM-48 and are counted separately in the ten issues below.

| Jira | Type | Responsibility | Status | Evidence |
| --- | --- | --- | --- | --- |
| [SCRUM-48](https://physix.atlassian.net/browse/SCRUM-48) | Task | PA2 measurement, analysis and estimates | Done | [Requirements and estimates](<../requirements/PA2_Measurements_and_Estimates.md>) |
| [SCRUM-63](https://physix.atlassian.net/browse/SCRUM-63) | Subtask | Use cases for both results screens | Done | [UC03.1.4 and UC03.2.4](<../../Project Assignments/PA2/03_UseCase_Specs/PhysiX_UseCase_Specs.md>) |
| [SCRUM-64](https://physix.atlassian.net/browse/SCRUM-64) | Subtask | Vision requirements for units and recorded trials | Done | [§5, NFR-U2 and NFR-U3](<../../Project Assignments/PA2/02_Vision/PhysiX_Vision.md>) |
| [SCRUM-65](https://physix.atlassian.net/browse/SCRUM-65) | Subtask | Project effort estimate | Done | [Project Plan §4.1](<../../Project Assignments/PA2/01_Project_Plan/PhysiX_Project_Plan.md>) |
| [SCRUM-76](https://physix.atlassian.net/browse/SCRUM-76) | Task | Grade 11 KNTT inventory, Chapters 3–4 | Done | [Lesson 26 and scope note](<../requirements/Grade11_KNTT_Experiments_Inventory_Ch3_Ch4.md>) |
| [SCRUM-79](https://physix.atlassian.net/browse/SCRUM-79) | Task | Measurable non-functional requirements | Done | [Vision §5](<../../Project Assignments/PA2/02_Vision/PhysiX_Vision.md>) |
| [SCRUM-19](https://physix.atlassian.net/browse/SCRUM-19) | Task | Simple Pendulum model | Done | [Model and six trial settings](<../test/SCRUM-19_20_Pendulum_References.md>) |
| [SCRUM-20](https://physix.atlassian.net/browse/SCRUM-20) | Task | Pendulum reference tests | Done | [26 recorded passes on 6 December](<../test/evidence/SCRUM-97/full-suite.json>) |
| [SCRUM-88](https://physix.atlassian.net/browse/SCRUM-88) | Task | Ohm’s Law solver and reference tests | Done | [X and Y, five settings, two meter modes](<../test/SCRUM-88_Ohm_References.md>) |
| [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97) | Task | Final scientific validation of both labs | In Review | [Review update and original run](<../test/SCRUM-97_Final_Scientific_Validation_Report.md>) |

## What remains for SCRUM-97

The due date was 10 December. [Khôi confirmed receipt](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10100) of the 6 December submission. The latest [production evidence](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10406) covers two P24 unlock cases. Jira still shows **In Review**.

| Owner | Remaining decision or check |
| --- | --- |
| Bảo with Linh | Compare the original Edge drag failure (OBS-97-01) with the later passing run. Record whether any measurement was affected. |
| Bảo with Phúc and Huy | Compare 5.250° with 5.251° on both sides of vertical on the demo build. A rounded label can make the rejected value look acceptable. |
| Linh, requested reviewer | Record a scientific decision for each lab, including the pendulum counting method and Ohm meter and lead assumptions. Carry the accepted findings into the [system test report](<../../Project Assignments/PA5/PhysiX_System_Test_Report.md>). |

The [PA5 tracking report](<../../Project Assignments/PA5/Project_Execution_and_Tracking.md>) covers wider team responsibilities. This register counts assigned issues only. Completion of SCRUM-76 retains the [inventory’s coverage limitation](../requirements/PA2_Measurements_and_Estimates.md).
