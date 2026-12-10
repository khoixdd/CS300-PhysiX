# PhysiX PA5 Submission Checklist

| Thông tin | Nội dung |
| --- | --- |
| Phiên bản / ngày kiểm tra | 1.0 — 10/12/2026 |
| Người điều phối | Khôi — PM / PO / BA; AI hỗ trợ tổng hợp |
| Thuyết trình | **13:00, 29/12/2026**; 15 phút trình bày, tối đa 10 phút Q&A |
| Hạn nộp | **31/12/2026** |
| Baseline code được kiểm tra | `aaaf9af5a014e8ebf15d07acb23a00d193b3760d`, khớp origin/main khi kiểm tra; tài liệu phạm vi/checklist được chuẩn bị sau baseline này, không phải một lần chạy test mới |
| Jira hiện tại | **3 Done / 4 In Review / 6 In Progress / 2 To Do**, 15 issue Sprint 5 |
| Phạm vi sản phẩm | Hai demo Pendulum và Ohm; Guest; AI Level 2; **tạm hoãn user/account và cloud History** |

Đây là checklist điều phối nội bộ bằng tiếng Việt. Các báo cáo nộp theo template vẫn cần hoàn thiện bằng tiếng Anh, định dạng tốt và có revision history. “Đã có” chỉ xác nhận tài liệu/code/bằng chứng tồn tại; không đồng nghĩa đã nghiệm thu. Chỉ đóng một mục khi phần còn thiếu được xử lý và reviewer ghi nhận kết quả.

Nguồn: [đề PA5](PA5.pdf), [phạm vi UC/feature](PhysiX_PA5_Scope_and_Acceptance_Matrix.md), [snapshot Jira 10/12](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), [chỉ mục PA4](../PA4/README.md), [chỉ mục PA5](README.md) và lịch sử Git. Bản Word/Excel trên Drive, slides hoặc sản phẩm chưa chia sẻ chưa được kiểm tra. Không chạy lại application tests trong lượt lập checklist này.

## 1. Bộ hồ sơ và bằng chứng PA5

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| S01 | Test Cases đã thực thi — PA5(b) | [Workbook PA4](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx), 693 case thiết kế; bản được cung cấp vẫn Not Run | Chọn/map tập PA5 theo UC thực thi, không gom toàn bộ case tương lai. Mỗi UC ≥3 case; chạy các case của tập này, điền Actual Result, Status, Tester, Date Tested và ghi build/môi trường | Linh điều phối, tester được giao theo case; Khôi review — SCRUM-32 |
| S02 | Test/Defect Report theo template — PA5(b) | [System Test Report v0.7 draft](PhysiX_System_Test_Report.md), log lịch sử, index 7 defect/observation | Hoàn thiện 5 tổng số UC/case/pass/fail/defect từ tập thực thi; reconcile ID/duplicate/retest. 7 dòng hiện có không phải tổng defect cuối | Linh; Khôi — SCRUM-32 |
| S03 | Testing agents — PA5(c.1) | [10 agents và report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md); 377 pass được ghi ở `89b2e61` | Review oracle/component ownership/reproducibility; chạy ở accepted build; bổ sung README chính. Không thay bằng số 401 trong audit khác khi chưa có raw evidence được review | Phúc; Bảo hỗ trợ, Linh review — SCRUM-100, In Review |
| S04 | Automated system/UI scenarios — PA5(c.2) | Playwright và Cypress classroom scripts | ≥5 scenario mỗi UC theo accounting đã chốt; UC/case/scenario/script mapping, actual results, skip/fail và môi trường. Kịch bản chuẩn bị chưa phải case đã pass | Huy; Linh — SCRUM-101, To Do |
| S05 | Functional coverage ≥80% — PA5(c.2) | [Inventory 43 feature](PhysiX_PA5_Scope_and_Acceptance_Matrix.md#5-functional-feature-inventory) là baseline mapping ban đầu | Huy/Linh review granularity, map execution theo F ID và tính tỷ lệ thật. Với 43 feature cần ít nhất 35 được test tự động; hiện chưa có tỷ lệ đo được | Huy; Linh review, Khôi quản lý thay đổi scope — SCRUM-101 |
| S06 | Unit code coverage — PA5(c.3) | [Export/scope](../../docs/test/PhysiX_Code_Coverage_Scope.md): statements 88.77% ở `89b2e61` | Chạy lại trên accepted build; statements ≥80%; có lines/functions/branches, source boundary/exclusions, SHA/tool/environment và ảnh/export; Linh review | Phúc; Linh — SCRUM-102, In Review |
| S07 | System code coverage — PA5(c.3) | Frontend statements 82.56% theo số đếm ở `89b2e61`; functions 80.87%; [raw reconciliation](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json) | Chạy trong lúc system tests exercise ứng dụng thật; statements ≥80%; giải thích native/Istanbul line counts, review backend boundary; không gán số cũ cho code mới | Phúc; Linh — SCRUM-102 |
| S08 | Một Automated Testing Report tổng hợp — PA5(c.4) | [v0.3 draft](PhysiX_Automated_Testing_Report.md) | Đủ agents/components, từng case/script/result, feature mapping/functional coverage, unit/system metrics và ảnh/export. Khớp reports gốc và tập thực thi cuối | Linh; Khôi — SCRUM-103, To Do |
| S09 | Source code và README | Hai package frontend/backend, lockfiles, Node pin; hướng dẫn chuyên đề tồn tại | [README gốc](../../README.md) còn ghi MVP 1.0; [README frontend](../../physix-platform/README.md) còn checkpoint 141 test. Thêm setup cho cả hai package, `test:unit`, system/UI và `coverage:system`, browser/config cần thiết; kiểm tra tái lập từ checkout sạch | Phúc chủ trì setup/backend; Huy rà UI instructions; Khôi kiểm tra gói — SCRUM-34/99 |
| S10 | Execution & Tracking — PA5(d) | [Tracking v0.6](Project_Execution_and_Tracking.md), Git/Jira evidence | Report đang ở checkpoint 08/12; bổ sung diễn biến 10/12, quyết định 95/99 về In Progress, owner review và kế hoạch tiếp theo. Effort/estimate chưa xác nhận; không tự suy từ commit hay status | Khôi; mọi owner cung cấp thực tế — SCRUM-99 |
| S11 | Weekly reports — PA5(e) | [Week 9 v0.5](Week09_Report.md), [Week 10 v0.2](Week10_Report.md), đúng nội dung cột template | Chốt %/kết quả thực tế, review từng tuần; Week 10 hiện là checkpoint giữa tuần. Tiếp tục 14–20/12, 21–27/12 và phần cuối dẫn tới buổi trình bày; không ghi trước thành tích tương lai | Khôi tổng hợp; từng thành viên xác nhận — SCRUM-99 |

PA5 yêu cầu unit và system statement coverage ≥80% **riêng từng mức**. Function/branch phải báo cáo nhưng không có ngưỡng 80% bổ sung trong đề. Functional coverage là tỷ lệ feature được automated system tests exercise, không phải code coverage hoặc tỷ lệ test pass.

## 2. Sản phẩm và cam kết nội bộ cần nghiệm thu

Các mục này phục vụ working software, tài liệu hiện hành và các cam kết của nhóm; không phải mỗi dòng là một hạng mục điểm riêng trong đề PA5.

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| P01 | Scope và quyết định sản phẩm | [Scope Matrix v1.0](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); hai demo, Guest, user hoãn | Review mapping/test accounting với Linh/Huy; ghi quyết định NFR-U7 và camera lúc đo; duy trì link chung theo đúng revision | Khôi; Phúc/Huy/Linh góp ý — SCRUM-99 |
| P02 | AI Level 2 thật | Backend proxy, adapter, panel built-in | Nối UI → backend → provider cho hai lab/modes; context đúng, suggestion confirmation/validation, locks, late response và fallback; bằng chứng request thực. Health flag không đủ | Linh; Phúc review/hỗ trợ backend/deploy, Huy hỗ trợ UI — SCRUM-94, In Progress |
| P03 | Pendulum Open Lab và tương tác | Guided/Open Lab/Results có code; hướng dẫn timing và milestones đã có | Chọn N=5/20 và validation/restore đúng; original-Edge bob-drag retest/disposition. Ghi nhận feedback Bảo, bổ sung visual giải thích nửa/full cycle theo task; vẫn đo thủ công | Huy; Bảo review vật lý, Phúc hỗ trợ camera — SCRUM-95, In Progress |
| P04 | Ohm workflow và data integrity | [SCRUM-96 report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md), Jira Done; diagnosis mới đã có | Regression code mới: wiring faults, six-step plan, X/Y sequence, provisional/Confirm/Measure Again, session và Restart. Giữ rõ baseline report cũ và review cuối | Phúc; Bảo review — SCRUM-96/97; Linh tổng hợp 32 |
| P05 | Scientific validation | [SCRUM-97 report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), independent fixtures, 33 recorded checks và precision fixes | Review ảnh hưởng diagnosis mới, assumption/tolerance, hướng dẫn chu kỳ; scientific approval thực và integration vào final test report; OBS-97-01 chưa tự đóng | Bảo; Linh — SCRUM-97, In Review |
| P06 | UI Design cuối và screenshots | [PA4 UI v1.4](../PA4/PA4-Group04/PhysiX_UI_Design.docx), [PA5 v1.5 draft](PhysiX_UI_Design_v1.5.md) | Huy review, screenshots build cuối, VI/EN/keyboard/panel walkthrough; cập nhật counting aid khi thực hiện; không coi feedback “80%” là nghiệm thu | Huy; Khôi — SCRUM-35/98 |
| P07 | User Guide / Teacher Guide / Help | Có Help trong app và yêu cầu Jira; chưa tìm thấy hai guide hoàn chỉnh trong repo | Cung cấp link/bản thật, VI/EN, khớp UI mới, manual timing, data retention, AI limits; thực hiện reviewer walkthrough. Nếu đã có trên Drive thì owner dẫn link để kiểm tra | Huy; Khôi, Bảo rà timing — SCRUM-35, In Progress |
| P08 | Vision / UC / SDP / SAD hiện hành | [PA4 baseline](../PA4/README.md), [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Rà khác biệt scope/AI limits/interaction/export và cập nhật revision cần thiết. Giữ bản PA4 đã nộp; không viết lại mọi tài liệu chỉ vì sang PA5 | Khôi điều phối; Phúc SAD; Huy UI; Linh/Bảo phần mình phụ trách — SCRUM-35/99 |
| P09 | Usability / performance / compatibility | [SCRUM-33 report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), Jira Done; scripts/checks có sẵn | Bằng chứng máy tham chiếu và browser còn thiếu; NFR-U1–U8, actual reviewer/customer status. Checklist chưa ký không được ghi đã chấp thuận | Phúc performance/platform; Huy UX; Khôi acceptance — SCRUM-33/98/32 |
| P10 | Release / deployment cuối | Published mvp-1.1, Cloudflare Worker, CI/CD và [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md); SCRUM-34 Done | Chốt accepted SHA, chạy final smoke/end-to-end, đối chiếu source–release–deployment–test report và ghi known limitations. Chưa kiểm tra health lại trong lượt checklist này | Phúc; Linh review, Khôi chốt — SCRUM-34/99 |

## 3. Thuyết trình và vấn đáp cá nhân

| ID | Cần chuẩn bị | Hiện trạng đã xác minh | Việc còn làm | Owner |
| --- | --- | --- | --- | --- |
| O01 | Slides | Chưa có deck/link trong repo hoặc register được kiểm tra | Khoảng 15–20 slide được đề khuyến nghị; đủ problem/product position/users, quản lý nhóm, UC/NFR, architecture/tech, testing và demo | Khôi tổng hợp; mỗi người viết phần mình — SCRUM-36 |
| O02 | Phân vai và thời lượng | Có roles; chưa có speaking allocation/timing record | Mọi thành viên ≥2 phút trừ ngoại lệ thầy cho phép; cả bài ≤15 phút; chuẩn bị Q&A tối đa 10 phút | Khôi và cả nhóm |
| O03 | Demo script | Có app và test flows; chưa có script trình diễn cuối | Một key scenario end-to-end; chuẩn bị cả hai lab theo cam kết nhóm, AI thật, dữ liệu hợp lệ và known limitations. Nếu dùng session đã chuẩn bị thì nói rõ | Khôi điều phối; Huy/Phúc/Linh/Bảo chuẩn bị phần mình |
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

SCRUM-100–103 chưa có due date; actual effort/remaining estimates chưa được xác nhận. Khôi lấy estimate từ owner trước khi chốt lịch. Task role, Jira Done, số commit và cảm nhận “80%” không tự chứng minh tỷ lệ hoàn thành hay mức hiểu biết cá nhân.

## Revision history

| Ngày | Version | Thay đổi |
| --- | --- | --- |
| 10/12/2026 | 1.0 | Lập checklist từ repo/Jira hiện tại; tách hồ sơ bắt buộc, cam kết sản phẩm, đóng gói và vấn đáp cá nhân; ghi rõ owner/evidence/gaps và giữ user ngoài scope. |
