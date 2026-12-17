# PhysiX PA5 Individual Interview Preparation

| Thông tin | Nội dung |
| --- | --- |
| Version / ngày | 1.1 — 15/12/2026 |
| Mục đích | Từng người giải thích độc lập việc mình thực sự làm và cách phần đó nối với công việc của cả nhóm |
| Người điều phối | Khôi; mỗi thành viên chịu trách nhiệm chuẩn bị và sửa phần còn yếu của mình |
| Nguồn | [Đề PA5](PA5.pdf), lời nhắc của thầy được Khôi chuyển lại, [Rà soát Jira ngày 15/12](PA5_Jira_Review_2026-12-15.md), [mốc cũ 10/12](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), [roles trong Week 10](Week10_Report.md), Git main tại `f50d5ea` và nhánh Huy `87f44f6` và các file/report được dẫn dưới đây |
| Hiện trạng | Kế hoạch chuẩn bị, **chưa thực hiện mock interview**; không có điểm đánh giá hay xác nhận sẵn sàng được bịa ra |

Thầy có thể hỏi requirements, design decisions, source code và test results, kể cả phần do teammate làm. Mỗi người cần nêu rõ: **tôi được giao gì → tôi thực sự làm gì → vì sao làm như vậy → bằng chứng/test nào → còn thiếu gì → phần tôi nối với teammate ở đâu**. Không chỉ đọc chức danh hoặc kể lại ticket title.

Đây là tài liệu luyện tập nội bộ bằng tiếng Việt, không phải bài trả lời mẫu đã được chứng nhận. Khi báo cáo đóng góp, phân biệt người thiết kế, người viết code, người review và người chạy test. AI hỗ trợ hoặc teammate sửa module phải được mô tả đúng; không nhận toàn bộ module chỉ vì mình là assignee.

## Đầu ra nhóm cần phân biệt khi trình bày ngày 29/12

| Thành viên | Bằng chứng và giới hạn tại 15/12 |
| --- | --- |
| Khôi | `a293860` chốt phạm vi, `ff6fa00` cập nhật README. [Phân vai](PA5_Presentation_Plan.md) mới là đề xuất. |
| Phúc | [Đợt đo ngày 13/12](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md), `e5e1b4c` và `f50d5ea`. Có 401 ca unit đạt, coverage statement unit 89,38% và system frontend 81,17%. Chưa đo trên bản tích hợp nhánh Huy. |
| Huy | [SCRUM-95](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6) có N tùy chọn, hướng dẫn nối mạch, video VI/EN và bộ đếm minh họa. Huy báo 417 Vitest đạt, Playwright 16 đạt và 1 bỏ qua trên 1171734. Jira Done, chưa merge, chưa xác nhận bản 87f44f6. |
| Bảo | [SCRUM-97](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) có 33 kiểm tra sau sửa độ chính xác. Cần phân biệt kiểm thử số với quan sát kéo vật trên Edge. |
| Linh | Chịu trách nhiệm AI và tổng hợp QA. Báo cáo nháp, adapter và phản hồi có sẵn chưa xác nhận tích hợp live hoặc review cuối. |

## 1. Hồ sơ mỗi người phải tự hoàn thiện

Mỗi thành viên chuẩn bị một trang với các mục sau, điền bằng việc thật và đường dẫn mở được:

| Mục | Nội dung cần điền |
| --- | --- |
| Role và phạm vi | Role trong nhóm; 2–4 trách nhiệm cụ thể; Jira liên quan |
| Đầu ra thực tế | File/module/report/design/quyết định mình làm; link commit/PR hoặc version history/review record |
| Một thay đổi tiêu biểu | Trigger/vấn đề, trước–sau, lý do lựa chọn, phần mình làm và người phối hợp |
| Một walkthrough | Từ thao tác người dùng qua state/service/solver/rendering hoặc qua quy trình quản lý đến đầu ra; chỉ đúng file/function hoặc mục tài liệu |
| Bằng chứng xác minh | Command/test-case IDs, expected versus actual, SHA/environment, kết quả do mình chạy hoặc do report/CI ghi nhận |
| Giới hạn và việc còn thiếu | Điều chưa làm, chưa kiểm tra hoặc chưa được reviewer chấp thuận; ai đang xử lý |
| Teammate | Mỗi người còn lại làm gì, đầu ra ở đâu, dùng đầu ra của ai và ảnh hưởng ngược lại thế nào |

Chưa có PR không đồng nghĩa không đóng góp; tài liệu, quyết định, thiết kế và review cũng là evidence. Ngược lại, việc được giao chưa phải thành tích đã thực hiện. Không suy đóng góp hay mức hiểu biết từ số commit.

## 2. Role, evidence hiện có và câu hỏi cho từng người

### Khôi — Project Manager / Product Owner / Business Analyst

**Phạm vi đang chịu trách nhiệm:** SCRUM-36/99; scope, backlog/AC, phối hợp/review, tracking/weekly, presentation và submission.

**Evidence hiện có:** các commit `cb08094` (sync PA4), `dcf259a` (report drafts), `aaaf9af` (sync PA5); [Scope Matrix](PhysiX_PA5_Scope_and_Acceptance_Matrix.md), [Tracking](Project_Execution_and_Tracking.md), [Week 9](Week09_Report.md), [Week 10](Week10_Report.md) và Jira updates 10/12. Các draft/scope mới có AI hỗ trợ; Khôi cần giải thích quyết định và rà soát nội dung, không trình bày chúng như customer approval.

**Phải giải thích được:**

1. Người dùng, vấn đề sản phẩm và vì sao final demos chỉ gồm Pendulum/Ohm; vì sao user/cloud History đang hoãn.
2. UC, feature, acceptance criteria và test khác nhau thế nào; ai sở hữu và ai review từng phần.
3. Vì sao 95/99 được trả về In Progress ngày 10/12 và 95 hiện Done dù còn việc nghiệm thu; dependencies 100/101/102 → 103 → 32 → 99 và phần có thể làm song song.
4. Kế hoạch từ checkpoint 11/13 December đến presentation 29/12 và submission 31/12; cách xử lý thiếu estimate/overdue.
5. Final acceptance dựa vào bằng chứng nào; defect còn mở và unverified evidence được báo cáo ra sao.

**Chưa được nhận là hoàn tất:** slides/tổng duyệt, bản nộp cuối, customer/scientific approval và actual effort còn chưa xác minh. Khôi cần chuẩn bị một ví dụ quyết định có trade-off và ảnh hưởng tới code/tests/docs.

### Phúc — Software Architect / Developer

**Phạm vi đang chịu trách nhiệm:** SCRUM-33/34/96/100/102; hỗ trợ backend/deployment và shared UI/camera. Vai trò này bao gồm nhiều implementation trong main, không chỉ vẽ SAD.

**Evidence hiện có:** [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md), [backend](../../physix-server/README.md), [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md), [agents report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md), [coverage](../../docs/test/PhysiX_Code_Coverage_Scope.md). Commit examples: `5e373e9`, `c5aa54a`, `d479490`, `71c5980`; PR #17 đã merge.

**Phải mở và giải thích được:**

1. Browser → `aiAssistantService` → Worker/API handler → provider và fallback; key ở đâu; frontend/backend cùng deploy nhưng trách nhiệm khác nhau.
2. Vì sao simulation-core tách khỏi rendering/store; tại sao fixed timestep không phụ thuộc FPS.
3. [circuitDiagnosis.ts](../../physix-platform/src/simulation-core/solvers/electrical/circuitDiagnosis.ts) làm gì và vì sao UI/solver dùng cùng authority; một wiring fault cụ thể và cách hồi phục.
4. Một testing agent lấy oracle ở đâu, generate/run/report ra sao; cách biết một failure thực sự làm command fail.
5. Unit/system/functional coverage khác nhau; denominator/exclusions; vì sao metric cũ không đại diện source mới, system scope hiện chưa chứng minh backend system coverage.
6. CI → build → deploy → smoke; cách xác định code được deploy và known limitations.

**Còn phải hoàn thiện:** accepted-baseline runs/review, kiểm tra hướng dẫn README trên bản sạch và final deployment evidence. Không nói toàn bộ AI end-to-end đã xong chỉ vì backend đã có.

### Huy — UI/UX Designer / Frontend Developer

**Phạm vi đang chịu trách nhiệm:** SCRUM-35/95/98/101; UI/flows, localization, guides, selected N và automated system mapping. Phúc có đóng góp shared shell/camera mới; cần phân biệt với phần Huy thực hiện.

**Evidence hiện có:** commit `b5d1a2f` (bilingual Pendulum UI), `13acdcd` (catalog), `bb94cfb` (Ohm Guided/results), `0509e6f` (locked controls/no-pause); [UI v1.5 working update](PhysiX_UI_Design_v1.5.md), [PendulumWorkspace](../../physix-platform/src/features/pendulum-workspace/PendulumWorkspace.tsx), [OhmsLawWorkspace](../../physix-platform/src/features/ohms-law-workspace/OhmsLawWorkspace.tsx).

**Phải walkthrough được:**

1. Library → Introduction → Guided → Results → Open Lab, kể cả direct-URL guard và incomplete/fail cases.
2. Run khác release, Start timer khác release, provisional khác confirmed; Retry/Measure Again/Restart giữ/xóa dữ liệu gì.
3. UI lấy giá trị vật lý từ đâu và vì sao không tự tính một mô hình cạnh tranh trong component.
4. Timing hướng dẫn count 0, cùng vị trí/cùng chiều mới tăng một, nửa chu kỳ và manual stop; tính dễ thấy của instruction panel và phản hồi Bảo.
5. VI/EN/state preservation, keyboard/focus, error condition/correction; một scenario tự động cụ thể và mapping vào UC/feature.

**Còn phải hoàn thiện:** kiểm tra lại N và bộ đếm sau merge, original-Edge regression, guides/current screenshots, scenario mapping và các usability decisions. Không coi copy/visual tồn tại là bằng chứng người mới hiểu hoặc mọi workflow đã pass.

### Bảo — Physics Developer / Tester

**Phạm vi đang chịu trách nhiệm:** SCRUM-97; scientific models/reference/validation, review ảnh hưởng vật lý và hướng dẫn chu kỳ; hỗ trợ review/tests theo phân công.

**Evidence hiện có:** solver commit `199bd39`; scientific changes `faa13fe`, PR #16; [validation report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), [33-check suite](../../physix-platform/tests/integration/finalScientificValidation.test.tsx), [Pendulum fixture](../../physix-platform/tests/fixtures/SCRUM-97-pendulum-reference.json) và [Ohm fixture](../../physix-platform/tests/fixtures/SCRUM-97-ohms-reference.json).

**Phải giải thích được:**

1. Pendulum model, assumptions/units, nonlinear equation, small-angle reference và miền hợp lệ; numerical accuracy khác sai số do người bấm giờ.
2. Một chu kỳ theo biên hoặc equilibrium/cùng chiều; vì sao đếm hai chiều qua giữa làm sai; T=t/N, N=10 Guided và selected N Open Lab.
3. Sáu trial/ba cặp và vì sao individual checks pass chưa chắc pair checks pass.
4. Ohm X/Y, nguồn/meter/wire assumptions, ideal versus realistic, U/I và graph fit, zero-current/invalid readings.
5. Independent reference khác việc lấy expected từ production code; premature rounding lỗi gì, sửa ra sao và before/after evidence.
6. OBS-97-01 chứng minh điều gì và chưa chứng minh điều gì; solver validation không thay thế 3D/browser verification.

**Còn phải hoàn thiện:** scientific review/approval record trên build phù hợp, retest/disposition observation và review counting aid. “UI trải nghiệm 80%” là nhận xét nội bộ, không phải measured pass rate hay chữ ký nghiệm thu.

### Linh — Backend / AI Developer / Tester

**Phạm vi đang chịu trách nhiệm:** SCRUM-94/32/103 và reviewer 97/100/101/102. Role Backend/AI không có nghĩa toàn bộ custom backend hiện tại do Linh viết; backend/deploy có evidence của Phúc.

**Evidence cá nhân có trong merged history:** commit `7458285` (UC05/UC06 và Vision), `00a5455` (Vision), `eebe868` (Vision/Use-Case/SDP revision). Các report PA5 là draft chuẩn bị có AI hỗ trợ; live AI và consolidation vẫn mở. Linh cần bổ sung branch/PR/document/review evidence của công việc mình đã thực hiện, nếu chưa xuất hiện trong main/register.

**Phải mở và giải thích được:**

1. Actual implementation status: backend/adapter đã có, panel chưa gọi provider; đường nối còn thiếu và acceptance tests cần có.
2. [AssistantContext/askAssistant](../../physix-platform/src/services/aiAssistantService.ts), [AssistantPanel](../../physix-platform/src/features/ai-assistant/AssistantPanel.tsx) và [backend handler](../../physix-server/src/app.js); chọn experiment/mode/step, provisional/confirmed/unmeasured, loading/timeout/fallback và suggestion safety.
3. Test plan → case → actual result → defect → retest → report; cách chọn tập PA5 từ workbook có future scope.
4. Functional coverage, unit/system code coverage và test pass rate; tại sao snapshot/CI/raw exports không tự điền workbook hoặc cấp reviewer approval.
5. Cách review oracle/reproducibility, coverage scope và scientific report; một vấn đề đã review thực tế, quyết định và bằng chứng của nó.
6. Final report gồm gì, các số tổng hợp tính từ đâu và cách phân biệt command results với manual case execution.

**Còn phải hoàn thiện:** live AI, case execution allocation/results, reviewer decisions và consolidated report. Khi nói “tôi đã làm”, dẫn evidence thực tế; việc còn được giao phải trình bày là kế hoạch/đang làm.

## 3. Mỗi người phải biết cả bốn teammate làm gì

Mỗi ô dưới đây là câu hỏi luyện tập, **không phải kết quả đã đạt**:

| Người trả lời | Về Khôi | Về Phúc | Về Huy | Về Bảo | Về Linh |
| --- | --- | --- | --- | --- | --- |
| Khôi | — | Architecture/backend/deploy và coverage hoạt động ra sao? | User flow, data retention và selected-N/timing gap nằm đâu? | Tolerance/model và independent validation chứng minh gì? | AI integration, QA/reporting và review gates còn gì? |
| Phúc | Scope/AC và release acceptance do ai quyết định? | — | State transition nào UI phải giữ khi sửa camera/layout? | Oracle/meter assumptions nào solver phải tuân theo? | API/context/safety contract và final evidence Linh cần là gì? |
| Huy | Phạm vi Guest và quyết định NFR ảnh hưởng UI thế nào? | Shared shell/camera/diagnosis và backend adapter dùng thế nào? | — | Đếm chu kỳ/units/assessment khác display như thế nào? | Async AI và provisional/lock state nối với UI ra sao? |
| Bảo | Scientific criteria/known defects đi vào acceptance thế nào? | Circuit diagnosis và fixed timestep ảnh hưởng phép đo ra sao? | Vì sao bob có thể không drag ở một phase; hướng dẫn nằm đâu? | — | Scientific results được mapping vào test/report và AI grounding thế nào? |
| Linh | UC/feature denominator và submission scope chốt ở đâu? | Pipeline/coverage/deployment dùng command và evidence nào? | Provisional/confirmed/reset/locale states cần test ra sao? | Independent expected values và các precision fixes là gì? | — |

Không cần thuộc từng dòng code của teammate. Cần biết mục đích, input/output, rule quan trọng, chỗ nối, một quyết định và một cách kiểm chứng; khi được hỏi thì chỉ được artifact liên quan.

## 4. Câu hỏi chung ai cũng phải trả lời được

1. PhysiX giải quyết vấn đề gì, ai dùng, và scope final demo gồm gì? Tại sao user/account không thuộc đợt này?
2. Hãy đi từ một thao tác UI đến controller/store, simulation-core và rendering; nguồn số liệu authoritative là đâu?
3. Vì sao physics không chạy theo React/FPS và API AI không quyết định phép đo?
4. Hai lab khác nhau ở apparatus, model, Guided steps, parameters, error cases và assessment như thế nào?
5. Confirmed/provisional khác nhau gì? Retry, Restart/Cancel và F5 có ảnh hưởng gì?
6. Frontend ↔ backend ↔ third-party API đang hoạt động đến đâu? Chứng minh bằng request/code nào, không chỉ health flag?
7. Một defect thật đã được tìm, sửa và retest ra sao? Một defect/observation còn mở là gì?
8. ≥3 case/UC, ≥5 automated scenarios/UC, ≥80% functional coverage và ≥80% unit/system statements khác nhau thế nào?
9. Kết quả test đang nói tới commit nào và do ai/tool nào chạy? Con số cũ có thể dùng để kết luận bản mới không?
10. Nếu teacher yêu cầu thay đổi một tính năng, ai quyết định scope, ai implement, ai review, phải cập nhật tài liệu/tests nào?

## 5. Cách tổ chức luyện tập và ghi kết quả

Đề yêu cầu nói ≥2 phút/người và trả lời độc lập; cách luyện dưới đây là đề xuất của nhóm, không phải lịch đã diễn ra hoặc tiêu chí mới của thầy.

1. Mỗi người hoàn thiện hồ sơ một trang và mở sẵn evidence của mình; kể một thay đổi thực tế, không đọc Jira description.
2. Mỗi người walkthrough phần mình, rồi mô tả toàn bộ luồng sản phẩm/architecture ngắn gọn. Teammate hỏi sâu một quyết định, một test và một limitation.
3. Hỏi chéo theo bảng trên để ai cũng được hỏi về **cả bốn người còn lại**. Không để người thực hiện module trả lời thay.
4. Ghi câu trả lời đúng/chưa rõ/sai, file đã dẫn, chỗ còn thiếu và người hướng dẫn bổ sung. Cho thử lại sau khi sửa.
5. Tổng duyệt presentation đủ cả nhóm với đồng hồ thật; ghi tổng thời lượng, từng người ≥2 phút, demo outcome và follow-up. Những người chưa được đánh giá vẫn ghi Chưa đánh giá.

| Người | Hồ sơ đóng góp có evidence | Walkthrough phần mình | Hiểu cả bốn teammate | Mock interview | Việc tiếp theo |
| --- | --- | --- | --- | --- | --- |
| Khôi | Chưa xác nhận hoàn thiện | Chưa đánh giá | Chưa đánh giá | Chưa thực hiện | Hoàn thiện scope/plan/acceptance story, slides allocation và luyện cross-team |
| Phúc | Có artifact, chưa có hồ sơ cá nhân hoàn chỉnh được kiểm tra | Chưa đánh giá | Chưa đánh giá | Chưa thực hiện | Chuẩn bị architecture/pipeline walkthrough và explain metric boundaries |
| Huy | Có artifact, chưa có hồ sơ cá nhân hoàn chỉnh được kiểm tra | Chưa đánh giá | Chưa đánh giá | Chưa thực hiện | Chuẩn bị workflow/state/UX và một automated scenario có traceability |
| Bảo | Có artifact, chưa có hồ sơ cá nhân hoàn chỉnh được kiểm tra | Chưa đánh giá | Chưa đánh giá | Chưa thực hiện | Chuẩn bị equation/oracle/defect walkthrough và review timing explanation |
| Linh | Có historical docs/task ownership; cần bổ sung actual AI/QA/review outputs | Chưa đánh giá | Chưa đánh giá | Chưa thực hiện | Dẫn evidence cá nhân hiện có; chuẩn bị integration và QA/report walkthrough |

Một câu trả lời thuyết phục cần dẫn việc thật: **“Tôi chịu trách nhiệm X. Tôi đã thay đổi/viết/review Y trong file/PR Z vì vấn đề A. Tôi kiểm chứng bằng B tại commit C, kết quả D. Phần này nhận đầu vào từ teammate E và cung cấp đầu ra cho F. Giới hạn còn lại là G.”** Đây là khung trình bày, không được điền kết quả chưa có.

## Revision history

| Ngày | Version | Thay đổi |
| --- | --- | --- |
| 10/12/2026 | 1.0 | Chuẩn bị role/evidence/question matrix cho cả năm người; thêm hiểu biết cross-team, contribution template và mock-interview record chưa đánh giá. |

| 15/12/2026 | 1.1 | Đối chiếu đóng góp và giới hạn của từng mốc kiểm thử với Git và phản hồi Jira ngày 15/12. |
