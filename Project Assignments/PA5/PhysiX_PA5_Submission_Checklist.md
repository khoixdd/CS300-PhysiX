# PhysiX PA5 Submission Checklist

| Thông tin | Nội dung |
| --- | --- |
| Phiên bản / ngày kiểm tra | 1.1 — 15/12/2026 |
| Người điều phối | Khôi — PM / PO / BA; AI hỗ trợ tổng hợp |
| Thuyết trình | **13:00, 29/12/2026**; 15 phút trình bày, tối đa 10 phút Q&A |
| Hạn nộp | **31/12/2026** |
| Bản kiểm tra | Main `f50d5ea`. Nhánh Huy `87f44f6` chưa merge. Phúc đo ngày 13/12 trên `ff6fa00` có chỉnh script báo cáo. |
| Jira ngày 15/12 | **4 Done / 4 In Review / 7 In Progress / 0 To Do**, 15 task Sprint 5 |
| Phạm vi sản phẩm | Hai demo Pendulum và Ohm; Guest; AI Level 2; **tạm hoãn user/account và cloud History** |

Đây là checklist điều phối nội bộ bằng tiếng Việt. Các báo cáo nộp theo template vẫn cần hoàn thiện bằng tiếng Anh, định dạng tốt và có revision history. “Đã có” chỉ xác nhận tài liệu/code/bằng chứng tồn tại; không đồng nghĩa đã nghiệm thu. Chỉ đóng một mục khi phần còn thiếu được xử lý và reviewer ghi nhận kết quả.

Nguồn: [đề PA5](PA5.pdf), [phạm vi UC/feature](PhysiX_PA5_Scope_and_Acceptance_Matrix.md), [snapshot Jira 10/12](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), [chỉ mục PA4](../PA4/README.md), [chỉ mục PA5](README.md) và lịch sử Git. Bản Word/Excel trên Drive, slides hoặc sản phẩm chưa chia sẻ chưa được kiểm tra. Không chạy lại application tests trong lượt lập checklist này.

**Đối chiếu Jira.** Đã đọc [29 bình luận trong 15 task](PA5_Jira_Review_2026-12-15.md). SCRUM-95 đã Done trên Jira nhưng chưa merge. SCRUM-101 và 103 đang In Progress. Khôi cần chốt NFR-U7 với Huy và lấy quyết định review từ Linh cho 97, 100 và 102.

## 1. Bộ hồ sơ và bằng chứng PA5

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| S01 | Test Cases đã thực thi — PA5(b) | [Workbook PA4](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx), 693 case thiết kế; bản được cung cấp vẫn Not Run | Chọn/map tập PA5 theo UC thực thi, không gom toàn bộ case tương lai. Mỗi UC ≥3 case; chạy các case của tập này, điền Actual Result, Status, Tester, Date Tested và ghi build/môi trường | Linh điều phối, tester được giao theo case; Khôi review — SCRUM-32 |
| S02 | Test/Defect Report theo template — PA5(b) | [System Test Report v0.8 draft](PhysiX_System_Test_Report.md), log lịch sử, index 7 defect/observation | Hoàn thiện 5 tổng số UC/case/pass/fail/defect từ tập thực thi; reconcile ID/duplicate/retest. 7 dòng hiện có không phải tổng defect cuối | Linh; Khôi — SCRUM-32 |
| S03 | Testing agents — PA5(c.1) | [10 agents và 401 ca đạt](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/unit-test-report.md) ngày 13/12, gồm 265 ca sinh tự động và 136 ca viết tay | Linh kiểm tra cách xác định kết quả kỳ vọng, phạm vi và khả năng chạy lại trên bản tích hợp. | Phúc; Bảo hỗ trợ, Linh review — SCRUM-100, In Review |
| S04 | Automated system/UI scenarios — PA5(c.2) | Playwright và Cypress classroom scripts | ≥5 scenario mỗi UC theo accounting đã chốt; UC/case/scenario/script mapping, actual results, skip/fail và môi trường. Kịch bản chuẩn bị chưa phải case đã pass | Huy; Linh — SCRUM-101, In Progress |
| S05 | Functional coverage ≥80% — PA5(c.2) | [Inventory 43 feature](PhysiX_PA5_Scope_and_Acceptance_Matrix.md#5-functional-feature-inventory) là baseline mapping ban đầu | Huy/Linh review granularity, map execution theo F ID và tính tỷ lệ thật. Với 43 feature cần ít nhất 35 được test tự động; hiện chưa có tỷ lệ đo được | Huy; Linh review, Khôi quản lý thay đổi scope — SCRUM-101 |
| S06 | Unit code coverage — PA5(c.3) | [Unit 89,38%](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) trên frontend logic và backend | Đo lại bản chốt. Lưu đủ statement, line, function, branch và môi trường. | Phúc; Linh — SCRUM-102, In Review |
| S07 | System code coverage — PA5(c.3) | [System 81,17%](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/system-coverage-summary.json) trên frontend, 13 đạt và 1 bỏ qua | Đo sau merge, rà phạm vi backend, giữ riêng số dòng native và Istanbul. | Phúc; Linh — SCRUM-102 |
| S08 | Một Automated Testing Report tổng hợp — PA5(c.4) | [v0.4 draft](PhysiX_Automated_Testing_Report.md) | Đủ agents/components, từng case/script/result, feature mapping/functional coverage, unit/system metrics và ảnh/export. Khớp reports gốc và tập thực thi cuối | Linh; Khôi — SCRUM-103, In Progress |
| S09 | Source code và README | [README gốc](../../README.md) tại ff6fa00 có hướng dẫn cài đặt, chạy và kiểm thử | Chạy thử trên checkout sạch và kiểm tra lại hướng dẫn khi chốt bản demo. | Phúc chủ trì setup/backend; Huy rà UI instructions; Khôi kiểm tra gói — SCRUM-34/99 |
| S10 | Execution & Tracking — PA5(d) | [Tracking v0.7](Project_Execution_and_Tracking.md) có 15 issue và mốc Git 15/12 | Xác minh bình luận, giờ làm, phần trăm và quyết định review mới. | Khôi; mọi owner cung cấp thực tế — SCRUM-99 |
| S11 | Weekly reports — PA5(e) | [Week 9 v0.6](Week09_Report.md), [Week 10 v0.3](Week10_Report.md), [Week 11 v0.1](Week11_Report.md) | Xác nhận công việc và tỷ lệ từng tuần. Chốt Week 11 ngày 20/12, tiếp tục Week 12 và các ngày dẫn tới 29/12. | Khôi tổng hợp; từng thành viên xác nhận — SCRUM-99 |

PA5 yêu cầu unit và system statement coverage ≥80% **riêng từng mức**. Function/branch phải báo cáo nhưng không có ngưỡng 80% bổ sung trong đề. Functional coverage là tỷ lệ feature được automated system tests exercise, không phải code coverage hoặc tỷ lệ test pass.

## 2. Sản phẩm và cam kết nội bộ cần nghiệm thu

Các mục này phục vụ working software, tài liệu hiện hành và các cam kết của nhóm; không phải mỗi dòng là một hạng mục điểm riêng trong đề PA5.

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| P01 | Scope và quyết định sản phẩm | [Scope Matrix v1.1](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); hai demo, Guest, user hoãn | Review mapping/test accounting với Linh/Huy; ghi quyết định NFR-U7 và camera lúc đo; duy trì link chung theo đúng revision | Khôi; Phúc/Huy/Linh góp ý — SCRUM-99 |
| P02 | AI Level 2 thật | Backend proxy, adapter, panel built-in | Nối UI → backend → provider cho hai lab/modes; context đúng, suggestion confirmation/validation, locks, late response và fallback; bằng chứng request thực. Health flag không đủ | Linh; Phúc review/hỗ trợ backend/deploy, Huy hỗ trợ UI — SCRUM-94, In Progress |
| P03 | Pendulum Open Lab và tương tác | Huy báo test 1171734 trên Edge đạt 16, bỏ qua 1. Nhánh có N tùy chọn và video hiển thị mốc 0–10. Guided vẫn bấm giờ thủ công. | Sau merge, kiểm tra N=5/20, khôi phục, kéo trên Edge, Bảo rà vật lý và Khôi quan sát người học. | Huy; Bảo review vật lý, Phúc hỗ trợ camera — SCRUM-95, Done trên Jira |
| P04 | Ohm workflow và data integrity | [SCRUM-96 report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md), Jira Done; diagnosis mới đã có | Regression code mới: wiring faults, six-step plan, X/Y sequence, provisional/Confirm/Measure Again, session và Restart. Giữ rõ baseline report cũ và review cuối | Phúc; Bảo review — SCRUM-96/97; Linh tổng hợp 32 |
| P05 | Scientific validation | [SCRUM-97 report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), independent fixtures, 33 recorded checks và precision fixes | Review ảnh hưởng diagnosis mới, assumption/tolerance, hướng dẫn chu kỳ; scientific approval thực và integration vào final test report; OBS-97-01 chưa tự đóng | Bảo; Linh — SCRUM-97, In Review |
| P06 | UI Design cuối và screenshots | [PA4 UI v1.4](../PA4/PA4-Group04/PhysiX_UI_Design.docx), [PA5 v1.5.1 draft](PhysiX_UI_Design_v1.5.md) | Huy review, screenshots build cuối, VI/EN/keyboard/panel walkthrough; kiểm tra bộ đếm video sau tích hợp; không coi feedback “80%” là nghiệm thu | Huy; Khôi — SCRUM-35/98 |
| P07 | User Guide / Teacher Guide / Help | Có Help trong app và yêu cầu Jira; chưa tìm thấy hai guide hoàn chỉnh trong repo | Cung cấp link/bản thật, VI/EN, khớp UI mới, manual timing, data retention, AI limits; thực hiện reviewer walkthrough. Nếu đã có trên Drive thì owner dẫn link để kiểm tra | Huy; Khôi, Bảo rà timing — SCRUM-35, In Progress |
| P08 | Vision / UC / SDP / SAD hiện hành | [PA4 baseline](../PA4/README.md), [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Rà khác biệt scope/AI limits/interaction/export và cập nhật revision cần thiết. Giữ bản PA4 đã nộp; không viết lại mọi tài liệu chỉ vì sang PA5 | Khôi điều phối; Phúc SAD; Huy UI; Linh/Bảo phần mình phụ trách — SCRUM-35/99 |
| P09 | Usability / performance / compatibility | [SCRUM-33 report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), Jira Done; scripts/checks có sẵn | Bằng chứng máy tham chiếu và browser còn thiếu; NFR-U1–U8, actual reviewer/customer status. Checklist chưa ký không được ghi đã chấp thuận | Phúc performance/platform; Huy UX; Khôi acceptance — SCRUM-33/98/32 |
| P10 | Release / deployment cuối | Published mvp-1.1, Cloudflare Worker, CI/CD và [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md); SCRUM-34 Done | Chốt accepted SHA, chạy final smoke/end-to-end, đối chiếu source–release–deployment–test report và ghi known limitations. Chưa kiểm tra health lại trong lượt checklist này | Phúc; Linh review, Khôi chốt — SCRUM-34/99 |

## 3. Thuyết trình và vấn đáp cá nhân

| ID | Cần chuẩn bị | Hiện trạng đã xác minh | Việc còn làm | Owner |
| --- | --- | --- | --- | --- |
| O01 | Slides | [Đề cương 16 slide](PA5_Presentation_Plan.md), chưa có bản trình chiếu cuối trong repo | Hoàn thiện nội dung, hình ảnh đúng bản chạy và số liệu đã kiểm chứng. | Khôi tổng hợp; mỗi người viết phần mình — SCRUM-36 |
| O02 | Phân vai và thời lượng | Đã đề xuất phân vai cho 5 người trong 15 phút | Xác nhận lịch, đo thời lượng thật và bảo đảm mỗi người nói ít nhất 2 phút. | Khôi và cả nhóm |
| O03 | Demo script | Đã có kịch bản demo con lắc trong đề cương | Chạy thử đúng build, kiểm tra tương tác, đồng hồ và dữ liệu xác nhận. | Khôi điều phối; Huy/Phúc/Linh/Bảo chuẩn bị phần mình |
| O04 | Backup demo | Chưa thấy bản backup được dẫn link | Recording/screenshots của đúng build và phương án khi mạng/provider lỗi; đây là chuẩn bị thêm của nhóm | Khôi; Phúc/Huy hỗ trợ |
| O05 | Phỏng vấn từng người | Thầy nhắc từng người phải hiểu role/việc mình và teammate; đề có vấn đáp cá nhân 40/100 điểm presentation | Mỗi người hoàn thiện hồ sơ đóng góp có evidence, tự walkthrough phần mình, giải thích phần của cả bốn teammate và luyện trả lời độc lập | **Từng thành viên chịu trách nhiệm**; Khôi điều phối, xem [Interview Preparation](PhysiX_PA5_Individual_Interview_Preparation.md) |
| O06 | Tổng duyệt và mock interview | Chưa có execution record | Ghi thời lượng, câu hỏi, câu trả lời còn yếu, owner sửa và lần retest; không ghi Ready chỉ vì đã đọc tài liệu | Khôi tổ chức; cả nhóm tham gia |

**Điểm presentation mỗi người:** content 15, delivery 15, teamwork 15, demo 15, individual answers 40. Vắng mặt nhận 0 phần này. Mỗi người trả lời câu hỏi của mình, không nhờ teammate trả lời thay. Không chỉ học thuộc phần slides của bản thân.

## 4. Checklist đóng gói cuối

Các ô dưới đây là điều kiện đóng gói, chưa được đánh dấu hoàn tất:

- [ ] **Khôi:** có final version manifest: tên file, version/date, owner, reviewer, trạng thái, đường dẫn và accepted SHA khi liên quan; chưa có manifest hoàn chỉnh trong repo.
- [ ] **Từng document owner:** cung cấp bản mới nhất đã review; kiểm tra tên, nội dung, số liệu, revision history, sơ đồ/link/ảnh và tiếng Anh. Bản Word/Excel theo template trên Drive phải được đối chiếu thực tế; Markdown trong repo không chứng minh Word có revisions màu xanh.
- [ ] **Linh/Phúc/Huy:** tests, raw exports, ảnh và commands khớp report; lịch sử không bị đổi thành pass mới; feature/scenario/case IDs không trùng hoặc mất dấu vết.
- [ ] **Phúc:** source README chạy được từ checkout sạch với runtime/dependencies đã ghi; secrets thật không nằm trong gói source.
- [ ] **Khôi:** chỉ bản tài liệu mới nhất trong `PA5-Group04/`, kèm source/run/test instructions và evidence cần thiết; không lẫn archive cũ.
- [ ] **Khôi:** nén `PA5-Group04.zip`, giải nén kiểm tra file/link theo manifest; chưa có final archive được xác minh.
- [ ] **Khôi:** nếu file >10 MB, tạo file text chứa link Google Drive và kiểm tra quyền truy cập của giảng viên theo đề; không tự coi quyền của owner là quyền của thầy.
- [ ] **Khôi:** nộp trước hạn 31/12/2026, giữ đúng archive đã nộp và submission confirmation. Chưa có bằng chứng nộp bài trong checkpoint này.

## 5. Việc cần lấy từ mỗi người ngay

| Người | Bàn giao tiếp theo | Bằng chứng cần gửi |
| --- | --- | --- |
| Khôi | Scope decisions, kế hoạch đến 31/12, slides outline, tracking/weekly và manifest | Decision log, bản/link versioned, lịch được owner xác nhận |
| Phúc | README, agent/coverage review responses, final-run/deploy plan và architecture walkthrough | PR/commit/module, command, raw output/SHA/environment và review outcome |
| Huy | Selected N, counting aid/guide plan, scenario mapping, guides và UI walkthrough | PR/branch nếu có, mapping draft, screen/build, test evidence; không chỉ ảnh prototype |
| Bảo | Scientific/content review, original-Edge observation disposition, cycle explanation và physics walkthrough | Equation/assumptions/tolerances, fixtures/results, review/retest record |
| Linh | AI integration/context/safety plan, case execution allocation, review 100/102/97 và report consolidation | PR/branch hoặc bản đang làm, API request/tests, executed case IDs, review decisions và report links |

Đối chiếu Jira ngày 15/12, SCRUM-100–103 chưa có due date; actual effort/remaining estimates chưa được xác nhận. Khôi lấy estimate từ owner trước khi chốt lịch. Task role, Jira Done, số commit và cảm nhận “80%” không tự chứng minh tỷ lệ hoàn thành hay mức hiểu biết cá nhân.

## Revision history

| Ngày | Version | Thay đổi |
| --- | --- | --- |
| 10/12/2026 | 1.0 | Lập checklist từ repo/Jira hiện tại; tách hồ sơ bắt buộc, cam kết sản phẩm, đóng gói và vấn đáp cá nhân; ghi rõ owner/evidence/gaps và giữ user ngoài scope. |

| 15/12/2026 | 1.1 | Đối chiếu 29 bình luận Jira và cập nhật bằng chứng ngày 13/12, nhánh Huy, README, báo cáo và đề cương trình bày. |
