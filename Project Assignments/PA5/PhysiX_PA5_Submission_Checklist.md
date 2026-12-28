# PhysiX PA5 Submission Checklist

| Thông tin | Nội dung |
| --- | --- |
| Phiên bản / ngày kiểm tra | 1.5 — 28/12/2026 |
| Người điều phối | Khôi — PM / PO / BA; AI hỗ trợ tổng hợp |
| Thuyết trình | **13:00, 29/12/2026**; 15 phút trình bày, tối đa 10 phút Q&A |
| Hạn nộp | **31/12/2026** |
| Bản kiểm tra | `4bc5508` cho báo cáo gốc. `c185b8e` cho hai lượt kiểm tra lại P24 và coverage ngày 28/12. |
| Jira ngày 28/12 | 16 task · 8 Done, 4 Testing, 3 In Review, 1 In Progress |
| Phạm vi sản phẩm | Hai demo Pendulum và Ohm; Guest; AI Level 2; **tạm hoãn user/account và cloud History** |

## Phần còn chờ ngày 28/12

Khôi [đã duyệt phạm vi 264 ca](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413). Trong [báo cáo của Linh](../../docs/test/SCRUM-32_Execution_2026-12-28.md), 133 ca đạt, 22 ca lỗi, 100 ca bị chặn và 9 ca chưa chạy. Hai lần kiểm tra lại P24 đều đạt trên bản triển khai mới. Giữ kết quả gốc để đối chiếu.

| Người phụ trách | Cần bổ sung khi có kết quả |
| --- | --- |
| Linh | Xác nhận người chạy, rà 109 ca chưa có kết luận, kiểm tra Gemini trên hai thí nghiệm ở cả hai chế độ. |
| Phúc và Linh | Kiểm tra lại dữ liệu sau khi tải lại trang ở lượt 49, 50 và 51. Phúc bổ sung kiểm tra F43 cho bản triển khai. |
| Huy và Bảo | Huy kiểm tra Help và lượt dùng đầu tiên. Bảo đối chiếu số đo, sai số và phản hồi góc sát ngưỡng. |
| Khôi | Bấm giờ [bài nói của nhóm](presentation/talk-scripts/README.md), thử bản dự phòng, ghi kết quả vào SCRUM-36 và quyết định nghiệm thu vào SCRUM-99. Sau buổi trình bày, cập nhật báo cáo đến ngày 29/12. |

Thư mục nộp gồm README, PDF trình bày, Tracking, báo cáo tuần 09–12, kế hoạch kiểm thử, danh sách ca, hai báo cáo kiểm thử và bằng chứng HTML. Để riêng bài nói. Khi có kết quả mới, ghi người chạy, ngày, bản code, kết quả thực tế và đường dẫn bằng chứng trước khi sửa tổng số. Sau khi tự nén, kiểm tra bản giải nén và quyền truy cập nếu vượt 10 MB.

## Đối chiếu trước ngày 28/12

Các trạng thái bên dưới là lịch sử. Ưu tiên bảng ngày 28/12 và [Tracking](Project_Execution_and_Tracking.md) cho lần bàn giao này.

Đây là checklist điều phối nội bộ bằng tiếng Việt. Các báo cáo nộp theo template vẫn cần hoàn thiện bằng tiếng Anh, định dạng tốt và có revision history. “Đã có” chỉ xác nhận tài liệu/code/bằng chứng tồn tại; không đồng nghĩa đã nghiệm thu. Chỉ đóng một mục khi phần còn thiếu được xử lý và reviewer ghi nhận kết quả.

Nguồn: [đề PA5](PA5.pdf), [phạm vi UC/feature](PhysiX_PA5_Scope_and_Acceptance_Matrix.md), [snapshot Jira 10/12](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), [chỉ mục PA4](../PA4/README.md), [chỉ mục PA5](README.md) và lịch sử Git. Bản Word/Excel trên Drive, slides hoặc sản phẩm chưa chia sẻ chưa được kiểm tra. Không chạy lại application tests trong lượt lập checklist này.

**Đối chiếu Jira.** [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104) đã chuyển sang In Review. Phúc xác nhận AI hoạt động sau đăng nhập. Khôi đã duyệt khóa VI/EN từ lúc bấm Chuẩn bị đến khi dừng đồng hồ ở cả hai chế độ Con lắc đơn. Quyết định nghiệm thu bản phát hành vẫn thuộc SCRUM-99.

## Đồng bộ 23/12/2026

Jira có 11 Done, 4 In Progress, 1 In Review. SCRUM-32 và 94 đã Done, cần bổ sung link bằng chứng bàn giao. [Slide và bài nói chung](presentation/README.md) đã có bản tập luyện, chưa ghi nhận rehearsal. Phần việc còn lại theo [Tracking](Project_Execution_and_Tracking.md).

## 1. Bộ hồ sơ và bằng chứng PA5

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| S01 | Test Cases đã thực thi — PA5(b) | [Workbook PA4](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx), 693 case thiết kế; bản được cung cấp vẫn Not Run | Chọn/map tập PA5 theo UC thực thi, không gom toàn bộ case tương lai. Mỗi UC ≥3 case; chạy các case của tập này, điền Actual Result, Status, Tester, Date Tested và ghi build/môi trường | Linh điều phối, tester được giao theo case; Khôi review — SCRUM-32 |
| S02 | Test/Defect Report theo template — PA5(b) | [System Test Report v0.10 draft](PhysiX_System_Test_Report.md), log lịch sử, index 7 defect/observation | Hoàn thiện 5 tổng số UC/case/pass/fail/defect từ tập thực thi; reconcile ID/duplicate/retest. 7 dòng hiện có không phải tổng defect cuối | Linh; Khôi — SCRUM-32 |
| S03 | Testing agents — PA5(c.1) | [441 ca đạt](../../docs/test/evidence/SCRUM-104-2026-12-18/unit-test-report.txt) trên 3d77aef, loại HTTP system tests bằng bản chỉnh cục bộ. | Linh kiểm tra cách xác định kết quả kỳ vọng, phạm vi và khả năng chạy lại trên bản tích hợp. | Phúc; Bảo hỗ trợ, Linh review — SCRUM-100, Done |
| S04 | Automated system/UI scenarios — PA5(c.2) | [Ma trận 25 đơn vị UC](../../docs/test/SCRUM-101_Traceability.md). Phúc báo 41 ca Playwright đạt, 1 bỏ qua trên 10a89ee. | ≥5 scenario mỗi UC theo accounting đã chốt; UC/case/scenario/script mapping, actual results, skip/fail và môi trường. Kịch bản chuẩn bị chưa phải case đã pass | Huy; Linh — SCRUM-101, In Progress |
| S05 | Functional coverage ≥80% — PA5(c.2) | Đề xuất 41/43 (95,35%). F28/F29 mới có bằng chứng một phần ở Guided. | Huy/Linh review granularity, map execution theo F ID và tính tỷ lệ thật. Với 43 feature cần ít nhất 35 được test tự động; hiện chưa có tỷ lệ đo được | Huy; Linh review, Khôi quản lý thay đổi scope — SCRUM-101 |
| S06 | Unit code coverage — PA5(c.3) | [Unit 92,06%](../../docs/test/evidence/SCRUM-104-2026-12-18/unit-clean.txt) trên 3d77aef. | Đo lại bản chốt. Lưu đủ statement, line, function, branch và môi trường. | Phúc; Linh — SCRUM-102, Done |
| S07 | System code coverage — PA5(c.3) | [System 84,82%](../../docs/test/evidence/SCRUM-104-2026-12-18/system-repeat.json) trên frontend 3d77aef. | Đo sau merge, rà phạm vi backend, giữ riêng số dòng native và Istanbul. | Phúc; Linh — SCRUM-102 |
| S08 | Một Automated Testing Report tổng hợp — PA5(c.4) | [v0.6 draft](PhysiX_Automated_Testing_Report.md) | Đủ agents/components, từng case/script/result, feature mapping/functional coverage, unit/system metrics và ảnh/export. Khớp reports gốc và tập thực thi cuối | Linh; Khôi — SCRUM-103, In Progress |
| S09 | Source code và README | [README gốc](../../README.md) tại ff6fa00 có hướng dẫn cài đặt, chạy và kiểm thử | Chạy thử trên checkout sạch và kiểm tra lại hướng dẫn khi chốt bản demo. | Phúc chủ trì setup/backend; Huy rà UI instructions; Khôi kiểm tra gói — SCRUM-34/99 |
| S10 | Execution & Tracking — PA5(d) | [Tracking v0.11](Project_Execution_and_Tracking.md) có 16 task, cập nhật 20/12. | Xác minh bình luận, giờ làm, phần trăm và quyết định review mới. | Khôi; mọi owner cung cấp thực tế — SCRUM-99 |
| S11 | Weekly reports — PA5(e) | [Week 9](Week09_Report.md), [Week 10](Week10_Report.md), [Week 11 v0.4](Week11_Report.md), [Week 12 v0.2](Week12_Report.md) dự kiến. | Xác nhận công việc và tỷ lệ từng tuần. Chốt Week 11 ngày 20/12, tiếp tục Week 12 và các ngày dẫn tới 29/12. | Khôi tổng hợp; từng thành viên xác nhận — SCRUM-99 |

PA5 yêu cầu unit và system statement coverage ≥80% **riêng từng mức**. Function/branch phải báo cáo nhưng không có ngưỡng 80% bổ sung trong đề. Functional coverage là tỷ lệ feature được automated system tests exercise, không phải code coverage hoặc tỷ lệ test pass.

## 2. Sản phẩm và cam kết nội bộ cần nghiệm thu

Các mục này phục vụ working software, tài liệu hiện hành và các cam kết của nhóm; không phải mỗi dòng là một hạng mục điểm riêng trong đề PA5.

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| P01 | Scope và quyết định sản phẩm | [Scope Matrix v1.3](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); hai demo, Guest, user hoãn | Review mapping/test accounting với Linh/Huy; kiểm tra F34 theo NFR-U7 đã duyệt và chốt camera lúc đo; duy trì link chung theo đúng revision | Khôi; Phúc/Huy/Linh góp ý — SCRUM-99 |
| P02 | AI Level 2 thật | [Gemini chạy thật trên hai Guided lab ở local](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md). Phúc báo đã thử thành công sau đăng nhập trên production. | Linh kiểm tra từng mode, ngữ cảnh, xác nhận, phản hồi trễ và fallback. Khôi đã duyệt Gemini Helium ngày 20/12. Khôi và Phúc kiểm tra quyền truy cập của giảng viên trước buổi tập. | Linh; Phúc review/hỗ trợ backend/deploy, Huy hỗ trợ UI — SCRUM-94, Done trên Jira, chờ link bàn giao |
| P03 | Pendulum Open Lab và tương tác | Huy báo test 1171734 trên Edge đạt 16, bỏ qua 1. Nhánh có N tùy chọn và video hiển thị mốc 0–10. Guided vẫn bấm giờ thủ công. | Sau merge, kiểm tra N=5/20, khôi phục, kéo trên Edge, Bảo rà vật lý và Khôi quan sát người học. | Huy; Bảo review vật lý, Phúc hỗ trợ camera — SCRUM-95, Done trên Jira |
| P04 | Ohm workflow và data integrity | [SCRUM-96 report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md), Jira Done; diagnosis mới đã có | Regression code mới: wiring faults, six-step plan, X/Y sequence, provisional/Confirm/Measure Again, session và Restart. Giữ rõ baseline report cũ và review cuối | Phúc; Bảo review — SCRUM-96/97; Linh tổng hợp 32 |
| P05 | Scientific validation | [SCRUM-97 report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), independent fixtures, 33 recorded checks và precision fixes | Review ảnh hưởng diagnosis mới, assumption/tolerance, hướng dẫn chu kỳ; scientific approval thực và integration vào final test report; OBS-97-01 chưa tự đóng | Bảo; Linh — SCRUM-97, Done |
| P06 | UI Design cuối và screenshots | [PA4 UI v1.4](../PA4/PA4-Group04/PhysiX_UI_Design.docx), [PA5 v1.5.2 draft](PhysiX_UI_Design_v1.5.md) | Huy review, screenshots build cuối, VI/EN/keyboard/panel walkthrough; kiểm tra bộ đếm video sau tích hợp; không coi feedback “80%” là nghiệm thu | Huy; Khôi — SCRUM-35/98 |
| P07 | User Guide / Teacher Guide / Help | Đã merge [Student](../../docs/guides/Student.md) và [Teacher](../../docs/guides/Teacher.md). | Huy bổ sung ngoại lệ khi đo con lắc vào Help VI/EN. Linh kiểm tra đổi ngôn ngữ sau khi dừng, trước khi ghi và sau khi ghi. Ghi nhận quan sát người dùng lần đầu. | Huy; Khôi, Bảo rà timing — SCRUM-35, Done |
| P08 | Vision / UC / SDP / SAD hiện hành | [PA4 baseline](../PA4/README.md), [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Rà khác biệt scope/AI limits/interaction/export và cập nhật revision cần thiết. Giữ bản PA4 đã nộp; không viết lại mọi tài liệu chỉ vì sang PA5 | Khôi điều phối; Phúc SAD; Huy UI; Linh/Bảo phần mình phụ trách — SCRUM-35/99 |
| P09 | Usability / performance / compatibility | [SCRUM-33 report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), Jira Done; scripts/checks có sẵn | Bằng chứng máy tham chiếu và browser còn thiếu; NFR-U1–U8, actual reviewer/customer status. Checklist chưa ký không được ghi đã chấp thuận | Phúc performance/platform; Huy UX; Khôi acceptance — SCRUM-33/98/32 |
| P10 | Release / deployment cuối | 10a89ee đã triển khai, 7 workflow đạt. SCRUM-104 In Review, hạn 21/12. | Kiểm tra quyền truy cập của giảng viên, bản dự phòng và bằng chứng đúng SHA trước khi chốt. | Phúc; Linh review, Khôi chốt — SCRUM-34/99 |

## 3. Thuyết trình và vấn đáp cá nhân

| ID | Cần chuẩn bị | Hiện trạng đã xác minh | Việc còn làm | Owner |
| --- | --- | --- | --- | --- |
| O01 | Slides | [18 slide chính + 2 slide phụ](presentation/PhysiX_PA5_Presentation.pdf), có [bài nói](presentation/talk-scripts/PhysiX_PA5_Full_Team_Script.md); bản tập luyện | Hoàn thiện nội dung, hình ảnh đúng bản chạy và số liệu đã kiểm chứng. | Khôi tổng hợp; mỗi người viết phần mình — SCRUM-36 |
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

Đối chiếu Jira ngày 20/12, SCRUM-100–103 chưa có due date; actual effort/remaining estimates chưa được xác nhận. Khôi lấy estimate từ owner trước khi chốt lịch. Task role, Jira Done, số commit và cảm nhận “80%” không tự chứng minh tỷ lệ hoàn thành hay mức hiểu biết cá nhân.

## Revision history

| Ngày | Version | Thay đổi |
| --- | --- | --- |
| 10/12/2026 | 1.0 | Lập checklist từ repo/Jira hiện tại; tách hồ sơ bắt buộc, cam kết sản phẩm, đóng gói và vấn đáp cá nhân; ghi rõ owner/evidence/gaps và giữ user ngoài scope. |

| 15/12/2026 | 1.1 | Đối chiếu 29 bình luận Jira và cập nhật bằng chứng ngày 13/12, nhánh Huy, README, báo cáo và đề cương trình bày. |
| 20/12/2026 | 1.2 | Cập nhật Jira, kiểm thử, tài liệu hướng dẫn và bản demo có kiểm soát truy cập. |
| 20/12/2026 | 1.3 | Ghi nhận quyết định đổi provider cho UC05. Linh tiếp tục nghiệm thu SCRUM-94. Đã duyệt ngoại lệ NFR-U7 cho con lắc. |
| 23/12/2026 | 1.4 | Đồng bộ trạng thái Jira và thêm slide, bài nói, runbook. Rehearsal và bằng chứng nghiệm thu vẫn cần hoàn thiện. |
| 28/12/2026 | 1.5 | Cập nhật phạm vi đã duyệt, kết quả P24, tài liệu trình bày và phân công các việc còn chờ. |
