# PhysiX documentation

Start with the [PA5 document register](<../Project Assignments/PA5/README.md>). It lists the Build 3 / MVP 1.1 deliverables, SAD v2.7.1, the release evidence, Week 9–10 drafts and the system/automated-testing reports, and shows which deliverables still require completion or acceptance. Vision, use cases, SDP and test-plan/workbook baselines remain in the [PA4 register](<../Project Assignments/PA4/README.md>); the [PA5 UI v1.5 implementation draft](<../Project Assignments/PA5/PhysiX_UI_Design_v1.5.md>) records later workspace/camera changes and open review evidence.

The [PA5 Scope and Acceptance Matrix](<../Project Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md>), dated 10 December, defines the two-demo execution/test scope, deferred accounts, supporting UC traceability, existing PDF/API regression slices and the initial functional-feature denominator.

The [PA5 Submission Checklist](<../Project Assignments/PA5/PhysiX_PA5_Submission_Checklist.md>) and [Individual Interview Preparation](<../Project Assignments/PA5/PhysiX_PA5_Individual_Interview_Preparation.md>) track artifact gaps/owners and evidence-based preparation for each member's role and teammate knowledge. Their [10 December Jira snapshot](test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json) is separate from the earlier dated report checkpoints.

The PA4 test artifacts were synchronized from Khôi's supplied package on **7 December 2026**: **Master Test Plan v1.1** and **693 designed cases** replace Plan v1.0 and the earlier 668-case workbook at their existing paths. All workbook cases remain Not Run; the synchronization is not evidence of test execution.

The [report preparation register](<../Project Assignments/PA5/README.md#current-documentation-register--8-december-2026>) links the current drafts. [Live Jira and CI/health metadata](test/evidence/2026-12-08-document-sync/) support the 8 December checkpoint; recorded test results retain their original dates.

## Course references and implementation records

- [Assignment documents and earlier coursework](<../Project Assignments/>) retain the PA0–PA5 briefs and milestones. PA0–PA4 are earlier submissions; PA5 holds the current versioned artifacts.
- [Requirements notes](requirements/) contain the Grade 11 curriculum inventory and its source transcription of textbook Lesson 26.
- [Analysis and design notes](analysis-and-design/) contain the earlier Build 1 UI documentation and screenshots. The current architecture is [SAD v2.7.1](<../Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md>) in PA5.
- [Release and deployment](release/) holds the [deployment guide](release/PhysiX_Deployment_Guide.md) (Cloudflare Worker via Wrangler, configuration, smoke test, rollback) and the [mvp-1.1 release notes](release/mvp-1.1-release-notes.md). Sections 5–6 of [SAD v2.7.1](<../Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md>) describe the same deployment and implementation.
- [Test records](test/) contain task-level validation reports, such as [SCRUM-96 Ohm's Law workflow and session data integrity](test/SCRUM-96_Ohms_Law_Validation_Report.md) and [SCRUM-33 3D performance and accessibility](test/SCRUM-33_Performance_Accessibility_Report.md) (raw measurements in [test/evidence/SCRUM-33](test/evidence/SCRUM-33/)), [SCRUM-100 unit-testing agents](test/SCRUM-100_Unit_Testing_Agents_Report.md) and the [SCRUM-102 code-coverage scope and results](test/PhysiX_Code_Coverage_Scope.md).
- [Management records](management/) contain the Build 1 source audit, Build 2 integration report and [Nguyễn Văn Lê Bảo’s Jira task register](management/Nguyen_Van_Le_Bao_Jira.md) with the 28 December scientific review status. Read each report with its recorded date and code baseline.
- [Application engineering documentation](../physix-platform/docs/) contains physics model notes and the textbook verification log.
- [Custom backend documentation](../physix-server/README.md) explains backend setup and boundaries.

Local audit handoffs, screenshots from temporary evaluations, and generated document exports are kept outside the versioned document set. They do not replace the PA4/PA5 artifacts or their recorded test evidence.

The [coverage reconciliation](test/evidence/2026-12-08-document-sync/coverage-reconciliation.json) distinguishes old-commit measurements from current code, corrects the documented system function count and retains native/exported line representations. Linh's review and a final-baseline rerun remain open.
