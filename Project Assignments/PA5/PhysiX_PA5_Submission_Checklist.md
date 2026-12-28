# PhysiX PA5 Submission Checklist

| Thông tin | Nội dung |
| --- | --- |
| Phiên bản / ngày kiểm tra | 1.6 — 28/12/2026 |
| Người điều phối | Khôi — PM / PO / BA; AI hỗ trợ tổng hợp |
| Thuyết trình | **13:00, 29/12/2026**; 15 phút trình bày, tối đa 10 phút Q&A |
| Hạn nộp | **31/12/2026** |
| Bản kiểm tra | `4bc5508` cho báo cáo gốc. `c185b8e` cho hai lượt kiểm tra lại P24 và coverage ngày 28/12. Bản Help đã triển khai ở `d741c5d`. |
| Jira ngày 28/12 | 16 task · 8 Done, 4 Testing, 3 In Review, 1 In Progress |
| Phạm vi sản phẩm | Hai demo Pendulum và Ohm; Guest; AI Level 2; **tạm hoãn user/account và cloud History** |

## Phần còn chờ ngày 28/12

Khôi [đã duyệt phạm vi 264 ca](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413). [Báo cáo v0.12](../../docs/test/SCRUM-32_Execution_v0.12.md) ghi nhận 186 ca đạt, 38 ca lỗi, 40 ca bị chặn và 0 ca ở trạng thái Not Run. Cần phân loại 20 nhóm phát hiện trước khi chốt số lỗi sản phẩm. Hai lượt kiểm tra lại P24 trên `c185b8e` đều đạt. Giữ nguyên kết quả gốc trên `4bc5508`.

Trong thư mục nộp, mở `Testing Evidence/SCRUM-32/index.html` để tra cứu theo mã ca. Bản đầy đủ trên [Drive](https://drive.google.com/file/d/1tYhcLHOveDuo4IXrmDGZcArziZkiM_xl/view?usp=drive_link) cần quyền truy cập. Kiểm tra quyền của giảng viên trước khi gửi.

| Người phụ trách | Cần bổ sung khi có kết quả |
| --- | --- |
| Linh | Xác nhận người chạy, rà 40 ca bị chặn, kiểm tra lại 59 trong số 224 ca có kết quả trên Windows theo ENV-01. Kiểm tra Gemini ở cả hai chế độ của mỗi thí nghiệm. |
| Phúc và Linh | Kiểm tra lại dữ liệu sau khi tải lại trang ở lượt 49, 50 và 51. Phúc bổ sung kiểm tra F43 cho bản triển khai. |
| Huy và Bảo | Huy đã chuyển phản hồi của một bạn ngoài nhóm. Cần quan sát cách tìm hướng dẫn khi bảng trái thu gọn, đếm từ 0 và đo lại. Bảo đối chiếu số đo, sai số và phản hồi góc sát ngưỡng. |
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
| S01 | Test Cases đã thực thi — PA5(b) | Hai workbook v0.12 và index.csv khớp 264 mã ca và kết quả. 20/25 UC có đủ kết quả. | Rà 40 ca bị chặn, 59 ca cần kiểm tra lại trên Windows và tên người chạy. | Linh, Khôi — SCRUM-32 |
| S02 | Test/Defect Report theo template — PA5(b) | [System Test Report v0.12](PhysiX_System_Test_Report.md) ghi nhận 38 ca lỗi trong 20 nhóm. | Ưu tiên SESSION-51, LOAD-UI, GL-TIMER và PLOT-UI. Ghi kết quả theo từng bản. | Linh, Phúc, Khôi — SCRUM-32 |
| S03 | Testing agents — PA5(c.1) | 10 agent, 455 ca unit đạt trên c185b8e. | Giữ lệnh chạy và phạm vi đo đi kèm kết quả. | Phúc, Linh — SCRUM-100 |
| S04 | Automated system/UI scenarios — PA5(c.2) | 25 UC, 109 nhóm kịch bản, 178 liên kết. Trên c185b8e, 41 ca trình duyệt đạt và 1 ca bỏ qua. | Giữ riêng 5 kiểm tra dùng AI mô phỏng. | Huy, Linh — SCRUM-101 |
| S05 | Functional coverage ≥80% — PA5(c.2) | 40/43 tính năng (93,02%) trên 4bc5508, gồm cả ca lỗi. | Bổ sung bằng chứng F28, F29 và F43. | Huy, Linh, Phúc — SCRUM-101 |
| S06 | Unit code coverage — PA5(c.3) | Unit statement coverage 92,02% trên c185b8e. | Ghi rõ phạm vi mã ứng dụng và backend. | Phúc, Linh — SCRUM-102 |
| S07 | System code coverage — PA5(c.3) | System statement coverage 84,56% trên c185b8e. | Phạm vi chỉ gồm mã trình duyệt. | Phúc, Linh — SCRUM-102 |
| S08 | Một Automated Testing Report tổng hợp — PA5(c.4) | [Automated Testing Report v0.8](PhysiX_Automated_Testing_Report.md) ngày 27/12. | Đối chiếu phụ lục P24 với bản v0.12, giữ nguyên số liệu từng lần chạy. | Linh, Khôi — SCRUM-103 |
| S09 | Source code và README | [README](../../README.md) và README.txt trong bản nộp, checkout d741c5d. | Chạy thử trên checkout sạch và kiểm tra lại hướng dẫn khi chốt bản demo. | Phúc chủ trì setup/backend; Huy rà UI instructions; Khôi kiểm tra gói — SCRUM-34/99 |
| S10 | Execution & Tracking — PA5(d) | [Tracking v0.16](Project_Execution_and_Tracking.md) ghi nhận 16 task ngày 28/12. | Xác minh bình luận, giờ làm, phần trăm và quyết định review mới. | Khôi; mọi owner cung cấp thực tế — SCRUM-99 |
| S11 | Weekly reports — PA5(e) | Tuần 9–12. [Week 12 v0.7](Week12_Report.md) tách cập nhật ngày 28/12. | Bổ sung kết quả thực tế ngày 29/12 sau buổi trình bày. | Khôi và các thành viên — SCRUM-99 |

PA5 yêu cầu unit và system statement coverage ≥80% **riêng từng mức**. Function/branch phải báo cáo nhưng không có ngưỡng 80% bổ sung trong đề. Functional coverage là tỷ lệ feature được automated system tests exercise, không phải code coverage hoặc tỷ lệ test pass.

## 2. Sản phẩm và cam kết nội bộ cần nghiệm thu

Các mục này phục vụ working software, tài liệu hiện hành và các cam kết của nhóm; không phải mỗi dòng là một hạng mục điểm riêng trong đề PA5.

| ID | Hạng mục | Hiện đã có | Còn thiếu / điều kiện hoàn tất | Owner; reviewer / Jira |
| --- | --- | --- | --- | --- |
| P01 | Scope và quyết định sản phẩm | [Scope Matrix v1.3](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); hai demo, Guest, user hoãn | Review mapping/test accounting với Linh/Huy; kiểm tra F34 theo NFR-U7 đã duyệt và chốt camera lúc đo; duy trì link chung theo đúng revision | Khôi; Phúc/Huy/Linh góp ý — SCRUM-99 |
| P02 | AI Level 2 thật | [Gemini chạy thật trên hai Guided lab ở local](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md). Phúc báo đã thử thành công sau đăng nhập trên production. | Linh kiểm tra từng mode, ngữ cảnh, xác nhận, phản hồi trễ và fallback. Khôi đã duyệt Gemini Helium ngày 20/12. Khôi và Phúc kiểm tra quyền truy cập của giảng viên trước buổi tập. | Linh, Phúc, Huy — SCRUM-94, Testing |
| P03 | Pendulum Open Lab và tương tác | Huy báo test 1171734 trên Edge đạt 16, bỏ qua 1. Nhánh có N tùy chọn và video hiển thị mốc 0–10. Guided vẫn bấm giờ thủ công. | Sau merge, kiểm tra N=5/20, khôi phục, kéo trên Edge, Bảo rà vật lý và Khôi quan sát người học. | Huy; Bảo review vật lý, Phúc hỗ trợ camera — SCRUM-95, Done trên Jira |
| P04 | Ohm workflow và data integrity | [SCRUM-96 report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md), Jira Done; diagnosis mới đã có | Regression code mới: wiring faults, six-step plan, X/Y sequence, provisional/Confirm/Measure Again, session và Restart. Giữ rõ baseline report cũ và review cuối | Phúc; Bảo review — SCRUM-96/97; Linh tổng hợp 32 |
| P05 | Scientific validation | [SCRUM-97 report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), independent fixtures, 33 recorded checks và precision fixes | Review ảnh hưởng diagnosis mới, assumption/tolerance, hướng dẫn chu kỳ; scientific approval thực và integration vào final test report; OBS-97-01 chưa tự đóng | Bảo; Linh — SCRUM-97, Done |
| P06 | UI Design cuối và screenshots | [PA4 UI v1.4](../PA4/PA4-Group04/PhysiX_UI_Design.docx), [PA5 v1.5.2 draft](PhysiX_UI_Design_v1.5.md) | Huy review, screenshots build cuối, VI/EN/keyboard/panel walkthrough; kiểm tra bộ đếm video sau tích hợp; không coi feedback “80%” là nghiệm thu | Huy; Khôi — SCRUM-35/98 |
| P07 | User Guide / Teacher Guide / Help | [Student](../../docs/guides/Student.md), [Teacher](../../docs/guides/Teacher.md) và Help VI/EN đã cập nhật quy tắc khóa ngôn ngữ khi đo. | Bổ sung ba thao tác chưa có trong [phản hồi của bạn cùng lớp](../../docs/guides/Walkthrough.md). | Huy, Bảo, Khôi — SCRUM-35, In Review |
| P08 | Vision / UC / SDP / SAD hiện hành | [PA4 baseline](../PA4/README.md), [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Rà khác biệt scope/AI limits/interaction/export và cập nhật revision cần thiết. Giữ bản PA4 đã nộp; không viết lại mọi tài liệu chỉ vì sang PA5 | Khôi điều phối; Phúc SAD; Huy UI; Linh/Bảo phần mình phụ trách — SCRUM-35/99 |
| P09 | Usability / performance / compatibility | [SCRUM-33 report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), Jira Done; scripts/checks có sẵn | Bằng chứng máy tham chiếu và browser còn thiếu; NFR-U1–U8, actual reviewer/customer status. Checklist chưa ký không được ghi đã chấp thuận | Phúc performance/platform; Huy UX; Khôi acceptance — SCRUM-33/98/32 |
| P10 | Release / deployment cuối | d741c5d đã triển khai, 7 workflow đạt. SCRUM-104 ở Testing trong lần rà ngày 28/12. | Kiểm tra quyền truy cập của giảng viên, bản dự phòng và bằng chứng đúng SHA trước khi chốt. | Phúc; Linh review, Khôi chốt — SCRUM-34/99 |

## 3. Thuyết trình và vấn đáp cá nhân

| ID | Cần chuẩn bị | Hiện trạng đã xác minh | Việc còn làm | Owner |
| --- | --- | --- | --- | --- |
| O01 | Slides | [18 slide chính + 2 slide phụ](presentation/PhysiX_PA5_Presentation.pdf) và [bài nói](presentation/talk-scripts/README.md) đã đồng bộ v0.12. | Hoàn thiện nội dung, hình ảnh đúng bản chạy và số liệu đã kiểm chứng. | Khôi tổng hợp; mỗi người viết phần mình — SCRUM-36 |
| O02 | Phân vai và thời lượng | Đã đề xuất phân vai cho 5 người trong 15 phút | Xác nhận lịch, đo thời lượng thật và bảo đảm mỗi người nói ít nhất 2 phút. | Khôi và cả nhóm |
| O03 | Demo script | [Kịch bản](presentation/presentation-runbook.md) gồm cả Pendulum và Ohm. | Chạy thử đúng build, kiểm tra tương tác, đồng hồ và dữ liệu xác nhận. | Khôi điều phối; Huy/Phúc/Linh/Bảo chuẩn bị phần mình |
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
| 28/12/2026 | 1.6 | Đối chiếu hai workbook, evidence SCRUM-32 v0.12, slide 15 và bản Help trên main. |
