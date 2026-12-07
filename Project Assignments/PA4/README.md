# PA4 document set

The current PA4 documents supplied by Khôi are in [PA4-Group04](PA4-Group04/). The initial set was copied into the repository on 30 November 2026. On **7 December 2026**, the newer Master Test Plan v1.1 and 693-case workbook were synchronized from Khôi's `PA4-Group04.zip`, preserving their original bytes under the existing repository filenames. The other eight supplied documents match the repository byte for byte. Use this set when reviewing the PA4 documents; the PA0–PA3 directories retain earlier coursework.

| Artifact | Current file |
| --- | --- |
| Software Development Plan v2.5 | [Phy6-PhysiX-SDP-v2.5.docx](PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx) |
| Vision v2.6 | [PhysiX_Vision_v2.6.docx](PA4-Group04/PhysiX_Vision_v2.6.docx) |
| Use-Case Specification v3.0 | [PhysiX_UseCase_Specification_v3.0.docx](PA4-Group04/PhysiX_UseCase_Specification_v3.0.docx) |
| Software Architecture Document v2.6 | [PhysiX_SAD_v2.6.docx](PA4-Group04/PhysiX_SAD_v2.6.docx) |
| UI Design v1.4 | [PhysiX_UI_Design.docx](PA4-Group04/PhysiX_UI_Design.docx) |
| Master Test Plan v1.1 | [PhysiX_Test_Plan.docx](PA4-Group04/PhysiX_Test_Plan.docx) |
| Functional test cases — 693 cases, all Not Run in the supplied workbook | [PhysiX_Test_Cases.xlsx](PA4-Group04/PhysiX_Test_Cases.xlsx) |
| Project execution and tracking for Sprint 4 | [Project_Execution_and_Tracking.docx](PA4-Group04/Project_Execution_and_Tracking.docx) |
| Week 7 report, 16–22 November 2026 | [Week07_Report.docx](PA4-Group04/Week07_Report.docx) |
| Week 8 report, 23–29 November 2026 | [Week08_Report.docx](PA4-Group04/Week08_Report.docx) |

The supplied set contains 10 files. A separate System Test Report is not included. Execution results and known defects must be reported against the tested software commit; document versions alone do not establish implementation or test completion.

## Document synchronization history

| Date | Source / change |
| --- | --- |
| 30 November 2026 | Initial 10-file PA4 consolidation: Master Test Plan v1.0 and 668 designed cases. |
| 7 December 2026 | Imported `PhysiX_Test_Plan_2.docx` as `PhysiX_Test_Plan.docx` and `PhysiX_Test_Cases_2.xlsx` as `PhysiX_Test_Cases.xlsx`. Plan v1.1 aligns OpenAI GPT-4o mini, provisional/confirmed Ohm readings, session restoration and AI context/accessibility requirements. The workbook adds 25 unique case IDs, for 693 total; every case remains Not Run, with Actual Result, Tester and Tested Date empty. No execution result is inferred from this synchronization. |

`PhysiX_UI_Design_PA3_Portrait_v1.4.docx` in the supplied ZIP is identical to the existing `PhysiX_UI_Design.docx`; it was not duplicated. The new test files retain their embedded revision history. Earlier repository versions remain in Git history.

## Assignment and software references

- [Official PA4 assignment](PA4.pdf)
- [Working software repository](https://github.com/khoixdd/CS300-PhysiX)
- [Build 2 release v0.2.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/v0.2.0), commit `30527c210fdbdeb5d296bd0ca81408b92a59c631`
- [Repository documentation index](../../docs/README.md)

## Historical working files

[04_Rup_Sad/PhysiX_rup_sad.md](04_Rup_Sad/PhysiX_rup_sad.md) is the earlier Markdown SAD v2.5.2. It remains available for its history; the Word SAD v2.6 above is the current supplied PA4 architecture document. The Markdown file is not an automatically synchronized copy of the Word document.

Earlier PA3 UI alternatives and their source prototypes are in [PA3/05_UI_Design](<../PA3/05_UI_Design/PhysiX_UI_Design_PA3.md>). The current final selection is recorded in the PA4 UI Design document above.

## Verify the copied files

[SHA256SUMS](SHA256SUMS) records the checksums of the 10 supplied files. From this directory on Linux or Git Bash, run:

```bash
sha256sum --check SHA256SUMS
```

After an authorized document revision, update the matching checksum. Keep generated exports and local audit packages outside this document set.

## Later PA5 implementation update

The original PA4 files above remain unchanged. [UI Design v1.5 draft](../PA5/PhysiX_UI_Design_v1.5.md) documents the later shared workspace, instructions/diagnosis and camera changes at main 317e533. It retains open screenshot/usability/guide review and does not claim to be a newly approved Word submission. See the [current PA5 register](../PA5/README.md).
