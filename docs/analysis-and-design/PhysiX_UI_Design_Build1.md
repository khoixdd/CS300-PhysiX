# PhysiX UI Design — Build 1, direction A

> **Historical snapshot (15 Nov 2026).** Statements below describe Build 1 only. Build 2 added a working Ohm's Law workspace (see the [Build 2 integration report](../management/PhysiX_Build2_Integration_Report.md)). The current release is Build 3 / mvp-1.0 (see the [PA5 register](<../../Project Assignments/PA5/README.md>)). The PA3 direction B prototype is in [PA3/05_UI_Design](<../../Project Assignments/PA3/05_UI_Design/PhysiX_UI_Design_PA3.md>).

## Status and revision evidence

| Revision | Date | Change | Review status |
| --- | --- | --- | --- |
| A.1 | 2026-11-15 | One English-first implementation of Library → Introduction → Guided Pendulum → Results, plus bounded Pendulum Open Lab and PDF preview/export. Four conclusion groups share one evidence table. | Draft for Huy's review; physics/units: Bao; traceability: Linh; UX direction: Khoi. No approval is claimed. |
| A.2 | 2026-11-15 | Owner requested a laboratory-room scene based on the supplied image, Vietnamese as default, and a Vietnamese/English selector. Added a procedural classroom, compact tool panels, an expandable stopwatch, remembered language preference, translated UI and 3D labels, and bilingual search. | Implements the owner's explicit language decision, superseding A.1's English-first visible default. Team review remains pending. |
| A.3 | 2026-11-15 | Added phase-specific manual stopwatch instructions in Vietnamese and English: start at a left-to-right equilibrium crossing with count 0, count subsequent same-direction returns, and stop at return 10. Displayed a static 0 → 1…9 → 10 guide and the half-cycle warning. Locked parameter inputs collapse to a value summary during motion so the timing guidance stays visible. | Owner requested clearer start/stop guidance; physical timing remains user-operated. |
| A.4 | 2026-11-15 | Completed library cards for the 17 UC experiment groups, with 14 additional apparatus illustrations, topic filters, bilingual search and explicit availability. Clarified which evaluation logic originates from Bao and which conclusion checks remain a draft. Results uses the returned assessment measurements after submission. | Based on the owner's review feedback; no new experiment solver or approval is claimed. |
| B.1 reference | 2026-11-15 | Owner resumed the second design option. Added a separate HTML prototype for the three requested screens and a combined UI Design document; A's Guided evidence was recaptured with expanded guidance and an active stopwatch. | Direction B is a draft for review; it is not a second integrated simulation. |

### A.4 — Danh mục đủ 17 thí nghiệm và nguồn kết quả đánh giá

Màn Library hiện hiển thị đủ 17 nhóm UC03.1–UC03.17 trong [Use-Case Specification v2.3](../../Project%20Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md), theo thứ tự mã UC. Mỗi thẻ có tên Việt/Anh, chủ đề, mô tả và hình dụng cụ. Có bộ lọc Phép đo / Cơ học / Sóng / Điện học / Nhiệt học / Từ học, tìm kiếm không dấu và tùy chọn chỉ xem thí nghiệm có thể thực hiện. [Ảnh đầy đủ 17 thẻ](ui-build1/catalogue-17-vi.png).

Chỉ Con lắc đơn đang có workspace chạy được. Giới thiệu Ohm và Tần số âm đã có từ bản trước; 14 mục bổ sung chỉ xuất hiện ngoài thư viện với trạng thái “Mô phỏng sắp ra mắt”, không tạo màn thí nghiệm/giới thiệu dùng nhầm mô hình. Không thêm thời lượng, lớp, chương hay số bài cho những mục chưa có metadata được xác minh. Các phân loại chủ đề phục vụ lọc UI, không phải xác nhận ánh xạ SGK. Mâu thuẫn trong UC giữa phạm vi lớp 6–12 và mô tả toàn bộ 17 nhóm là lớp 11 vẫn cần Linh/Bao rà soát.

| UC | Tên trên thư viện |
| --- | --- |
| UC03.1 | Con lắc đơn |
| UC03.2 | Định luật Ohm |
| UC03.3 | Sai số phép đo |
| UC03.4 | Tốc độ trung bình và tức thời |
| UC03.5 | Gia tốc rơi tự do |
| UC03.6 | Tổng hợp lực |
| UC03.7 | Động lượng trong va chạm |
| UC03.8 | Tần số âm |
| UC03.9 | Tốc độ truyền âm bằng cộng hưởng |
| UC03.10 | Suất điện động và điện trở trong của pin |
| UC03.11 | Nhiệt dung riêng của nước |
| UC03.12 | Nhiệt nóng chảy riêng của nước đá |
| UC03.13 | Nhiệt hóa hơi riêng của nước |
| UC03.14 | Định luật Boyle |
| UC03.15 | Định luật Charles |
| UC03.16 | Đo cảm ứng từ bằng lực từ |
| UC03.17 | Cảm ứng điện từ |

**Kết quả đánh giá đã được nối ở mức hàm nội bộ, không phải API backend:**

| Lớp xử lý | Nguồn và trách nhiệm |
| --- | --- |
| Đánh giá số liệu của Bao | [pendulumAnalysis.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumAnalysis.ts), có trong commit `199bd39` của `LeBao-06`: tính chu kì đo/tham chiếu, sai lệch từng lượt, tỉ số và sai lệch từng cặp; trả về `GuidedMeasurementAssessment`. |
| Ghép đánh giá của lần thực hành | [pendulumGuidedSteps.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumGuidedSteps.ts): kiểm tra kế hoạch sáu lượt, gọi `assessGuidedMeasurements` của Bao, chấm bốn nhóm kết luận theo đáp án nháp và tạo `FinalAssessment`. **Đáp án và quy tắc chấm kết luận là phần bổ sung cho prototype, chưa có xác nhận review của Bao.** |
| Lưu kết quả và điều phối | [useWorksheetStore.ts](../../physix-platform/src/store/useWorksheetStore.ts): nhận `FinalAssessment`, giữ kết quả và điều kiện mở Open Lab. |
| Hiển thị | [PendulumResults.tsx](../../physix-platform/src/features/worksheet/PendulumResults.tsx): hiển thị kết quả đã trả về, số mục đạt và thông báo hoàn thành/thất bại. Sau khi nộp dùng trực tiếp `assessment.measurements`; trước khi nộp lấy dữ liệu so sánh từ cùng module của Bao. Không có công thức vật lí riêng trong component. |

Kiểm tra danh mục đọc trực tiếp 17 mã `.1 View ... introduction` từ file UC rồi so với từng `data-use-case` trên các thẻ. Vì vậy thiếu/thừa nhóm UC hoặc đổi thứ tự ngoài dự kiến sẽ bị phát hiện. Xem [catalog.spec.ts](../../physix-platform/tests/e2e/catalog.spec.ts).

Kiểm tra A.4: build và lint đạt; 36 kiểm tra scientific/workflow đạt, bộ Ohm TODO vẫn bỏ qua; cả 6 bài kiểm tra trình duyệt đạt (danh mục, ngôn ngữ và luồng con lắc). Đã xem ảnh toàn bộ danh mục; kiểm tra khung laptop 1366 px không có tràn ngang. Đây là kiểm tra kỹ thuật của prototype, không thay thế review của Bao/Linh/Khoi.

### A.3 — Khi nào bấm T?

Sau khi thả, người học chờ quả nặng qua mốc cân bằng (đường thẳng đứng) **từ trái sang phải**, nhấn **T** đúng lúc qua mốc và đếm **0**. Mỗi lần trở lại mốc theo **cùng chiều trái → phải** mới đếm thêm một dao động toàn phần. Nhấn **T** khi trở lại lần thứ **10**. Lần qua mốc từ phải sang trái chỉ cách mốc trước nửa chu kì, không được đếm thành một dao động toàn phần.

Lời nhắc thay đổi giữa trước khi đo, đang đo và đã dừng; cả hướng dẫn và nút đồng hồ luôn mô tả cùng một thao tác. Sơ đồ đếm chỉ là hướng dẫn tĩnh: không tự đếm, không tự bấm giờ hay tự dừng. Thông số l và m được thu thành một dòng trong khi dao động; các ô chỉnh vẫn bị khóa. Xem ảnh [bắt đầu đo](ui-build1/timing-start-vi.png) và [dừng khi đủ mười dao động](ui-build1/timing-stop-vi.png).

## A.2 — Phòng thực hành và lựa chọn Việt/Anh

Theo yêu cầu mới của chủ phần việc, UI mặc định dùng **tiếng Việt**, có bộ chọn **Tiếng Việt / English** trên thanh đầu trang, kể cả trong phòng thí nghiệm. Lựa chọn ngôn ngữ được lưu cục bộ bằng khóa `physix.locale`. Đổi ngôn ngữ không tải lại thí nghiệm, không xóa số liệu hay đáp án. Trong lúc chuẩn bị thả và đang đo, bộ chọn bị khóa cùng các thao tác khác để giữ quy tắc chỉ thao tác với quả nặng hoặc đồng hồ.

Không cần thay engine để có không gian theo ảnh tham chiếu. Bản A.2 tiếp tục dùng Three.js / React Three Fiber / Drei, nhưng thay sân khấu trống bằng cảnh phòng thực hành 3D: bàn gỗ có độ dày, giá và con lắc đặt trên bàn, thước, tủ kính, bình thí nghiệm, cửa sổ, bối cảnh ngoài trời, ánh sáng và bóng đổ. Cảnh dựng bằng mã và texture sinh xác định; không dùng ảnh nền để giả chuyển động 3D. Đây là **cảnh dựng theo phong cách minh họa**, chưa đạt chất lượng ảnh chụp trong ảnh tham chiếu.

Các bảng hướng dẫn và thông số được thu gọn để nhường chỗ cho cảnh. Người học mở hướng dẫn chi tiết hoặc đồng hồ khi cần. Sau khi thả, đồng hồ tự mở giao diện nhưng **không tự chạy**; vẫn phải bấm T hoặc nút để bắt đầu/dừng. Quy trình sáu lượt đo, kiểm tra sai lệch và bốn nhóm kết luận vẫn theo đặc tả đã có.

| Ảnh A.2 | Chú thích |
| --- | --- |
| [Phòng thực hành tiếng Việt](ui-build1/room-vi.png) | Cảnh là trọng tâm, bảng hướng dẫn gọn bên trái, thông số và dụng cụ bên phải. |
| [Thư viện tiếng Việt](ui-build1/library-vi.png) | Mặc định Việt; tìm cả có dấu, không dấu và tên tiếng Anh. |
| [Giới thiệu tiếng Việt](ui-build1/intro-vi.png) | Các mục tiêu, giả định mô hình và trạng thái khóa được dịch. |
| [Trợ lý tiếng Việt](ui-build1/assistant-vi.png) | Giữ thông báo rõ ràng rằng AI trực tuyến chưa kết nối. |
| [Kết quả tiếng Việt](ui-build1/results-vi.png) | Cùng dữ liệu và đáp án đã ghi, chuyển ngôn ngữ ngay trên trang. |

Nguồn: [bản dịch](../../physix-platform/src/content/vi.ts), [xử lý ngôn ngữ](../../physix-platform/src/content/localize.tsx), [bộ chọn](../../physix-platform/src/components/lab/LanguageSwitcher.tsx), [cảnh phòng](../../physix-platform/src/rendering/scenes/LaboratoryRoom.tsx), [quy ước cảnh/camera](../../physix-platform/src/rendering/scenes/labSceneConfig.ts). Tiếng Anh được giữ làm khóa nội dung trong nguồn; chỉ chuỗi hiển thị và mô tả truy cập được dịch. Không dịch ID, dữ liệu nhập, giá trị vật lí, tên điều khiển nội bộ hoặc đáp án lưu trữ. Có thể rà soát danh sách nhãn bằng `node scripts/collect-ui-copy.mjs`.

Chất lượng **Tiêu chuẩn / Cao** điều chỉnh DPR tối đa 1,25 / 1,75, shadow map 1024 / 2048 và môi trường phản xạ 128 / 256. Đây là cấu hình chất lượng có cơ chế cụ thể, chưa phải cam kết FPS. Cảnh dùng seed 42; có thể xem lưới vỏ phòng qua `/?sceneDebug=wireframe#/lab/pendulum/guided`. Camera có giới hạn xoay/thu phóng và nút về góc nhìn mặc định. Không thêm hậu xử lý bloom hay phụ thuộc tài nguyên từ mạng.

**Giới hạn còn lại:** PDF tải xuống hiện vẫn dùng tiếng Anh và đã có nhãn báo rõ ở màn xuất; phần xem trước báo cáo đổi theo ngôn ngữ UI. Thí nghiệm Ohm, AI trực tuyến và lưu kết quả theo tài khoản vẫn là các phần chưa triển khai. Nội dung A.1 và ảnh bên dưới được giữ làm lịch sử thiết kế; các quyết định A.2 phía trên được ưu tiên khi có khác biệt.

This file describes **direction A**. The owner subsequently requested direction B for Library, Guided Pendulum and Results. Its [standalone source prototype](<../../Project Assignments/PA3/05_UI_Design/Option B/source/index.html>) and [three-screen evidence](<../../Project Assignments/PA3/05_UI_Design/Option B/README.md>) are now available. [PhysiX UI Design (PA3)](<../../Project Assignments/PA3/05_UI_Design/PhysiX_UI_Design_PA3.md>) collects both alternatives and their purpose, contents and usage descriptions. B uses an image of the existing room and fixed demonstration measurements; it does not introduce another solver or claim team/teacher approval.

Sources: [PA3 assignment](../../Project%20Assignments/PA3/reff/PA3.pdf), [current use cases v2.3](../../Project%20Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md), [SAD](../../Project%20Assignments/PA3/04_Rup_Sad/PhysiX_rup_sad.md), [project plan](../../Project%20Assignments/PA3/01_Project_Plan/PhysiX_Project_Plan.md), and [previous visual prototype](UI_test_02.pdf). The old visual prototype supplies layout direction only; its obsolete parameters and timing flow are superseded by the current UC and owner decisions.

The running source is [App.tsx](../../physix-platform/src/App.tsx). Development: run `npm.cmd run dev` in `physix-platform` on PowerShell, then open the printed local URL. URLs below use hash routing. The implementation reuses the existing pure Pendulum simulation and numerical analysis; it does not introduce another physics authority.

## Screens: purpose, contents and use

| Screen / route | Purpose and contents | User interaction and states | Traceability |
| --- | --- | --- | --- |
| Library `#/` | Search field, category filters, Grade 11 collection, experiment cards, availability badges. | Search/filter then open an introduction. No-match state can clear filters. Only Pendulum is interactive; Ohm and Sound Frequency are clearly marked Coming soon. These three cards are a Build 1 sample, not the complete experiment inventory. | UC02 |
| Introduction `#/experiments/simple-pendulum` | Goals, apparatus illustration and list, model, assumptions, duration, primary Start Guided. Open Lab is secondary at the bottom-right with a lock reason. | Back returns to Library. Start resumes unassessed confirmed records or asks before replacing an assessed attempt. Open Lab remains visible and disabled until successful Guided completion. Other sample introductions are readable with disabled start controls. | UC03.1.1 |
| Guided `#/lab/pendulum/guided` | Trial progress across six records; left procedural guidance and required settings; central interactive 3D apparatus; right precision controls, manual stopwatch and confirmed trial snapshots; bottom action bar and secondary Open Lab option. | Configure → Run → hold/drag/release bob → start stopwatch → count ten cycles → stop → Retry or confirm and advance. Run only arms release. T controls the stopwatch after release. Stopping freezes both bob and stopwatch. | UC03.1.2 |
| Recorded measurements dialog | Immutable confirmed table and measured T–l plot. | Open between runs; return to collection. No theoretical period or correctness feedback is shown while collecting. | UC03.1.2 / UC03.1.4 |
| Results `#/results/guided` | A single scrolling page: full table and T–l graph → three controlled pair comparisons → one table with four conclusion groups → submit and assessment. | Checkboxes highlight plotted records only. True/False responses start empty. Formula has one radio choice. Submit requires all six records and every response. Assessment freezes responses. A failed attempt offers whole-experiment restart or exit; it does not offer selective trial repair. | UC03.1.4 |
| Assistant drawer | Experiment/mode/trial context, procedural and conceptual prompts, explicit review-and-confirm setting proposal. | Only available outside the measurement lock. Confirm applies a validated target length/mass suggestion. The drawer states Live AI is not connected; text comes from deterministic built-in guidance, not a remote model. | UC05 UI and fallback concept; live Level 2 AI remains future integration |
| Pendulum Open Lab `#/lab/pendulum/open` | Same apparatus and supported parameter bounds; free selection of length/mass/release angle; no required trial plan or Guided conclusion assessment. | Locked routes redirect to Introduction. Manual stopwatch and record confirmation remain. Open records are separate from Guided records. Resetting one mode preserves the other mode. This is bounded exploration, not arbitrary apparatus assembly. | UC03.1.3 |
| PDF export `#/export/guided` or `#/export/open` | Trial selection, report preview, file name and Download PDF. | Export uses confirmed snapshots; disabled for an empty selection. Guided export requires successful assessment. Report includes selected data, a labeled plot, assumptions, and the complete recorded Guided assessment when applicable. No CSV or DOCX option. | UC08, owner decision: PDF |
| Restart / leave dialogs | Explain the data consequence before navigation or clearing. | Retry only discards the unconfirmed run. Next/Confirm commits the frozen reading. Restart asks before clearing the current mode's records. Leaving keeps confirmed records in current memory and discards the active unconfirmed run. | Data preservation invariant and alternative flows |

## Four conclusion groups in one table

Three columns: **Investigation | Your evidence | Statements & your conclusion**.

| Group | Evidence alongside the answer | Response |
| --- | --- | --- |
| String length | Trial 1 and Trial 2, with actual l, m, release angle and measured T. | True/False for square-root dependence; True/False for the distractor that doubling length doubles period. |
| Bob mass | Trial 3 and Trial 4; constant l and requested angle remain visible. | True/False for near independence from mass; True/False for the heavier-bob distractor. |
| Initial angle | Trial 5 and Trial 6; constant l and m remain visible. | True/False for approximate equality within the stated small-angle domain; True/False for the claim about all possible angles. |
| Period formula | **All six trials**, with a link back to the complete table. There is no invented fourth pair. | Choose the small-angle pendulum formula from three radio choices. |

The question wording is a **review draft** based on the declared model, not a textbook quotation or teacher-approved assessment bank. Bao should cross-check physical wording and units. Each group is correct only if all its responses are correct.

## Guided plan and validation

| Trial | l (m) | m (g) | Requested release angle | Investigation |
| --- | --- | --- | --- | --- |
| 1 | 0.50 | 100 | 10° | Length |
| 2 | 1.00 | 100 | 10° | Length |
| 3 | 0.80 | 50 | 10° | Mass |
| 4 | 0.80 | 200 | 10° | Mass |
| 5 | 0.80 | 100 | 10° | Angle |
| 6 | 0.80 | 100 | **5°** | Angle |

The 5° sixth trial follows Bao's v2.3 UC revision, which supersedes the earlier 15° discussion. Length is suspension point to bob centre. g = 9.8 m/s². Supported bounds: l 0.20–1.50 m; m 50–200 g; absolute release angle 1–10°. Display units convert to SI for the existing simulation.

- Invalid/non-finite text does not enter the solver. An inline message preserves the last valid value; Run stays disabled until the draft matches the accepted settings and the required Guided length/mass.
- Run arms release without starting time. Dragging the actual 3D bob changes release angle. A focusable bob control additionally supports arrows and Enter for keyboard access; it is available only while armed.
- From Run to release, only bob manipulation is enabled. From release to Stop, only Start/Stop timer or T is enabled. Camera, settings, navigation, restart and assistant controls are disabled.
- Each record uses the actual manually timed interval divided by the requested count N = 10. There is no automatic oscillation counter or automatic stop. The apparatus and stopwatch freeze together on Stop.
- The provisional result remains unconfirmed until Next trial / Confirm measurements. Retry does not remove prior confirmed records.
- Final success requires each of six individual period deviations ≤5%, each of three pair-ratio deviations ≤5%, and all four conclusion groups correct. The simulation's separate scientific accuracy requirement is not the manual measurement tolerance.
- Moving the tab into the background during a run discards that interrupted, unconfirmed run with an explanation. Confirmed measurements remain. This prevents a throttled background interval from becoming a misleading recorded observation.

**[NEEDS-VERIFICATION] Release-angle targeting:** the UI displays the requested angle and actual angle, and enforces the existing 1–10° physical bounds. The approved length/mass rule is exact, but no separate tolerance for matching the requested drag angle has been specified. No extra numerical angle-matching tolerance has been invented. Agree that rule with Bao before using this prototype as an assessment implementation baseline.

## Scope and integration limits

Implemented for review: English UI, routes, real existing Pendulum renderer/solver integration, six-trial collection, four-group assessment, bounded Pendulum Open Lab, browser-generated PDF, and deterministic assistant fallback. Ohm workspace, remote AI, accounts, database persistence, cross-device unlock and saved experiment history are not implemented here.

Records and unlock live in **browser memory for this session only**; reloading clears them. The account-based unlock discussed in the use cases is an integration requirement, not a claim about this Build 1 prototype. An unlock already earned in this session survives starting another Guided attempt, even if that later attempt fails. All UI-facing scope labels reflect these limits.

CSS ownership: [index.css](../../physix-platform/src/index.css) supplies reset, typography and accessibility defaults; [App.css](../../physix-platform/src/App.css) supplies shared controls and Library/Intro/Results/Assistant/Export layouts; [pendulum-workspace.css](../../physix-platform/src/features/pendulum-workspace/pendulum-workspace.css) supplies the experiment stage and floating panels. No additional styling library was introduced.

Localization preparation: common labels are centralized under stable keys in [labContent.ts](../../physix-platform/src/content/labContent.ts), and conclusion statements have stable IDs in [pendulumGuidedSteps.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumGuidedSteps.ts). Remaining screen-specific English strings should be extracted before introducing a second locale; a complete localization system is not claimed.

## Reproducible review and evidence

### Captured screens and annotations

The following images were captured from the running Chrome UI at 1600×1000. The populated Results screen comes from automated manual-timer interactions, not injected worksheet records. It is test evidence, not a claim of student measurement or classroom validation.

**Library:** search, topic filters and honest workspace availability. [Full image](ui-build1/library.png).

**Introduction:** the primary Guided button is on the right; the secondary Open Lab card remains at the bottom-right with its lock reason. [Full image](ui-build1/introduction.png).

![Pendulum introduction with locked Open Lab option](ui-build1/introduction.png)

**Guided setup:** procedural guidance is on the left, the 3D apparatus is central, and precision inputs and stopwatch occupy the right panel. Run remains disabled until the required l and m match. [Full image](ui-build1/guided-setup.png).

![Guided Pendulum setup](ui-build1/guided-setup.png)

**Frozen reading:** the user-operated stopwatch has stopped; the reading remains provisional until Next trial. Retry retains earlier confirmed rows. [Full image](ui-build1/guided-frozen.png).

**Results:** table and graph appear first, followed by three comparisons and the four-row conclusion table. No response is preselected. Coincident plotted measurements share one trial-label list while retaining their original coordinates. [Full image](ui-build1/results.png).

![One scrolling Results page with four conclusion groups](ui-build1/results.png)

**Export:** choose confirmed rows and download PDF; the preview identifies assumptions and the scope of the recorded assessment. [Full image](ui-build1/export.png).

**Assistant:** experiment context, an explicit offline notice and a confirmation step before applying settings. [Full image](ui-build1/assistant.png).

**Open Lab:** a successful Guided attempt unlocks supported free conditions with separately recorded observations. [Full image](ui-build1/open-lab.png).

**Laptop viewport:** the stage keeps its three regions at 1366×900; the side panels scroll internally when their content exceeds the available height. [Full image](ui-build1/laptop-1366.png).

From `physix-platform`:

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd run test:scientific
npx.cmd playwright test
```

The browser suite uses installed Google Chrome and a 1600×1000 viewport. A.2 verification used Windows ANGLE/D3D11 on the local NVIDIA GeForce RTX 3050 Ti Laptop GPU; earlier A.1 captures used software WebGL. It drives the real UI and manual timing controls; it does not inject worksheet records. The automated six-trial case schedules rendering frames at 10 Hz for repeatable virtual-clock intervals while the authoritative fixed-timestep solver still advances each interval. This is functional evidence, not a hardware performance benchmark.

The test runner saves screenshots, downloaded report and failure traces under the operating system temporary directory `physix-ui-evidence` (see [Playwright configuration](../../physix-platform/playwright.config.ts)). These temporary files are not submission evidence links. After visual review, copy the chosen screen captures into the team's shared PA3 evidence folder and record its canonical URL here: **[NEEDS-VERIFICATION] Shared review evidence URL**.

Current automated cases: [Guided workflow and worksheet](../../physix-platform/tests/scientific/pendulumGuidedFlow.test.ts), [browser interaction](../../physix-platform/tests/e2e/pendulum-guided.spec.ts), [Ohm solver](../../physix-platform/tests/scientific/ohmsLawSolver.test.ts) (11 tests) and [cross-experiment integration](../../physix-platform/tests/integration/guidedModeFlow.test.tsx) (3 tests). Existing solver references remain in the scientific suite. The Ohm `describe.todo` placeholder mentioned in earlier revisions was replaced by real tests on 22/Nov/2026; `npm test` now runs 59 passing tests.

Verification on 2026-11-15: production build passed; ESLint passed; scientific/workflow suite **36 tests passed** (two test files; the Ohm TODO file skipped). A.2 has **five Chrome browser cases**, adding Vietnamese default, accent-insensitive search, remembered English preference, bilingual assistant UI, and language switching without losing parameters or confirmed measurements to the previous six-trial/result/PDF/Open Lab and real 3D drag coverage. The two-page downloaded PDF was parsed and rendered with PyMuPDF during A.1 verification; the report writer is unchanged in A.2. Vite still warns about the large 3D chunk and the pre-existing `__dirname` configuration; no performance benchmark or cross-browser acceptance is claimed.

Owner review sequence: Bao checks physics and units; Linh checks Vision/UC traceability and flags old account/export/UC04 references; Khoi approves the UX direction. This document records a reviewable draft and source paths, not completed team sign-off.
