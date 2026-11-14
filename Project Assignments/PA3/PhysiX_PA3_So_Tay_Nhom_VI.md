# **PhysiX PA3 – Sổ tay thực hiện và nghiệm thu**

**Bản tiếng Việt theo LN06 Software Architecture và LN07 UML/C4**

Hướng dẫn nội bộ Group 04 — **PHẢI PHÊ DUYỆT PRODUCT BASELINE TRƯỚC KHI THỰC HIỆN**

13/11/2026

**CÁCH ĐỌC:** Khôi đọc bảng K1–K9 trước; mỗi thành viên tìm tên mình ở phần phân công; Phúc xem phần sơ đồ minh họa và Description SCRUM-17. Các ví dụ kỹ thuật chưa phải thiết kế chính thức.

**ĐÂY LÀ BẢN HƯỚNG DẪN NỘI BỘ, KHÔNG PHẢI TÀI LIỆU NỘP CHÍNH THỨC.** Nội dung đang là phương án đề xuất cho nhóm; các quyết định K1–K9 chỉ có hiệu lực khi Khôi ghi nhận phê duyệt trên Jira.

## **PhysiX / PA3 — PHIẾU CHỐT CHO KHÔI (ĐỌC 5 PHÚT)**

**Trạng thái:** BẢN ĐỀ XUẤT, **CHƯA CÓ HIỆU LỰC** cho đến khi Khôi phê duyệt trong Jira.

**Mục đích:** Chốt hành vi sản phẩm **một lần**. Sau đó 4 thành viên tự thiết kế/triển khai/kiểm thử theo đúng phần việc; chỉ báo Khôi nếu muốn **thay đổi yêu cầu người dùng hoặc phạm vi**.

**Nguồn:** Vision v2.1; Use-Case Specs v2.3; Project Plan v2.0; góp ý TA; LN06 pp. 8, 18; LN07 pp. 17, 41–51; RUP SAD template.

### **Chỉ có 9 lựa chọn cần duyệt**

| ID     | Câu hỏi                                 | Phương án đề xuất                                                                                                                                                                                                                  | Nếu chọn phương án khác                                                              | Người phụ trách                                                          |
| ------ | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| **K1** | **PA3 code bao nhiêu?**                 | Build 1 làm **Library → Giới thiệu → Guided Con lắc đơn → Ghi lần đo → Bảng/đồ thị → Kết quả**. Ohm, Open Lab đầy đủ và live AI chuyển sang Build sau. **PA3 vẫn nộp SAD, class design, data design, UC, code v1, weekly report.** | Thêm Ohm/AI ngay: tăng công, thêm lỗi, cần đổi mốc/kỳ vọng.                          | Phúc phụ trách tích hợp; các owner thực hiện phần mình.                  |
| **K2** | **Con lắc đo như thế nào?**             | Theo UC v2.3: **6 lần đo = 3 cặp**, mỗi lần người dùng **tự Start/Stop đồng hồ** trong 10 dao động; không tự dừng hộ.                                                                                                              | Đổi sang tự động/3 lần: sửa UC, UI, solver đo, test.                                 | Bảo chốt quy tắc khoa học; Huy triển khai thao tác; Phúc trạng thái.     |
| **K3** | **Khi nào tính “hoàn thành”?**          | Theo UC v2.3: xác nhận đủ 6 lần đo, mỗi sai số cá nhân ≤ 5%, ba sai số cặp ≤ 5%, bốn nhóm kết luận đúng; **không đạt thì Restart hoặc Exit**.                                                                                      | Cho sửa sau khi trượt: dễ dùng hơn nhưng phải đổi UC, điểm, màn hình lỗi, tests.     | Bảo viết công thức và answer key; Phúc logic; Huy UI; Linh test.         |
| **K4** | **Không làm login thì dữ liệu ra sao?** | Build 1 cho dùng **khách**, giữ kết quả trong phiên làm việc; khôi phục khi reload cùng tab nếu khả thi, **không hứa đồng bộ giữa thiết bị**.                                                                                      | Tài khoản + cloud: thêm backend, bảo mật, database, rất nhiều test.                  | Linh quyết định công nghệ lưu phù hợp với hành vi đã duyệt; Phúc review. |
| **K5** | **Open Lab khi nào hoạt động?**         | Guided là mặc định. Trong Build 1 có thể để biểu tượng Open Lab **khóa/Coming soon**; Build sau mới mở cho đúng thí nghiệm sau khi Guided đạt, chỉ với cấu hình được hỗ trợ.                                                       | Mở chế độ lắp ráp tự do từ đầu: kéo theo physics engine, 3D apparatus và lỗi tổ hợp. | Huy UX; Phúc/Bảo giới hạn kỹ thuật; Linh trạng thái mở khóa.             |
| **K6** | **Thư viện thí nghiệm rộng đến đâu?**   | Vẫn **Vật lí 11 – Kết nối tri thức** là phạm vi triển khai; chỉ hai demo cam kết. Các bài chưa code ghi **Coming soon**, không bấm Start được.                                                                                     | Hiện tất cả 6–12 như đã hoạt động: hứa sai, phải tạo hàng loạt UC, asset, test.      | Linh nội dung SGK; Huy giao diện; Phúc route.                            |
| **K7** | **AI Level 2 làm thời điểm nào?**       | Bắt buộc cho demo cuối. Build 1 **thiết kế contract/context/fallback**, có thể hiển thị help tĩnh; chưa phụ thuộc nhà cung cấp AI để chạy Con lắc.                                                                                 | Live AI ngay: cần server adapter, khóa API, gọi mạng, lỗi/timeout và test.           | Linh contract, Phúc review trust boundary, Huy UI.                       |
| **K8** | **Ngôn ngữ ưu tiên?**                   | **English-first** khi code, chuỗi UI tập trung để thêm tiếng Việt; nếu chưa hoàn thiện tiếng Việt, ghi là chưa triển khai.                                                                                                         | Song ngữ hoàn chỉnh ngay: tăng nội dung cần dịch/review.                             | Huy UI, Linh nội dung/l10n.                                              |
| **K9** | **Ohm có cần sửa ngay?**                | **Không code Ohm dựa trên hai phiên bản đang mâu thuẫn.** Bảo viết **một quy trình điện được duyệt** trước khi làm Build 2.                                                                                                        | Làm ngay khi chưa chốt: sai mạch/đo/dữ liệu rồi phải viết lại.                       | Bảo physics, Huy interaction, Phúc integration.                          |

**Chỉ cần thay các ID khác ý.** Nếu Khôi duyệt cả 9 mặc định, copy comment dưới đây, rồi người phụ trách tự triển khai; **không quay lại hỏi Khôi về class/thuật toán hay vẽ hình**.

#### **[PA3 PRODUCT BASELINE — ]**

Approved: K1–K9 theo 00_KHOI_CHI_CAN_CHOT_9_DONG.md, phiên bản 1.0. Exceptions / changes: Không có. (Nếu có: ghi đúng K#, lựa chọn thay thế và ảnh hưởng.)

Technical design owners: Phúc (architecture, integration), Bảo (physics), Huy (UI/UX), Linh (data/services/tests).

Changes must be reflected in the affected UC, SAD, UI and tests. Only changes to scope/user-visible behavior need Product Owner approval.

Approved by: Khôi.

### **Khôi không cần tự quyết định những gì?**

- **Không chọn class, kiểu thuộc tính, method, class relationships, pattern, sơ đồ công nghệ.** Phúc phải đề xuất theo LN06–LN07 và lý giải ưu/nhược.
- **Không chọn bộ tích phân, công thức số, dung sai khoa học, đáp án kết luận.** Bảo tự lập và kiểm chứng theo miền đã duyệt.
- **Không chọn React component tree, vị trí mọi nút, validation message từng dòng.** Huy triển khai đúng hành vi người dùng đã chốt, phối hợp Bảo.
- **Không chọn JSON schema, sessionStorage hay IndexedDB từ tên công nghệ.** Linh đề xuất kèm tradeoff, bảo đảm chính sách K4.
- **Không viết hộ SAD/ERD/test/PR.** Chỉ review kết quả và báo lỗi kèm vị trí, người sửa.

### **Nếu thành viên gặp vấn đề thì làm gì?**

**Tình huống A — Kỹ thuật:** Ví dụ “nên dùng Zustand hay React Context?” → Phúc/Linh tự đưa lựa chọn, quyết định và lý do. Không hỏi Khôi.

**Tình huống B — Vật lý:** Ví dụ “mô hình góc lớn hay góc nhỏ?” → Bảo đưa công thức, giả định, test tham chiếu; review với Phúc/Huy. Khôi chỉ duyệt nếu làm thay đổi trải nghiệm đã chốt.

**Tình huống C — Đụng scope:** Ví dụ “có thêm đăng nhập không?” → Người đề xuất tạo comment Problem / Option A recommended / Option B / Impact / Decision needed. **Chỉ trường hợp này Khôi duyệt.**

**Tình huống D — Không làm đúng hạn:** Người làm báo rõ có gì thực tế, lỗi nào còn mở, chứng cứ; Phúc điều phối thay đổi cách tích hợp, Khôi quyết định cắt phạm vi chứ không code hộ.

**Quan trọng:** K2/K3 là quy tắc **đang ghi trong Use-Case v2.3**, còn K4/K5/K6/K8 là **đề xuất xử lý mâu thuẫn giữa các tài liệu**. Không được ghi là “Khôi đã duyệt” trước khi có comment approval.

# **PHYSIX PA3 — HƯỚNG DẪN CHO CẢ NHÓM (KHÔNG CẦN BIẾT KIẾN TRÚC TRƯỚC)**

**Phiên bản:** 1.0 – tài liệu giao việc, **không phải SAD đã duyệt**.

**Ai phải đọc?** Khôi: mục 1, 2, 8. Phúc: toàn bộ. Huy: mục 1–5 và mục 7. Bảo: mục 1, 3–5, 7. Linh: mục 1–5, 7.

**Dùng kèm:** 00_KHOI_CHI_CAN_CHOT_9_DONG.md (Khôi chốt), 02_VI_DU_SO_DO_THEO_LN06_LN07.md (sơ đồ minh họa), 03_JIRA_GIAO_VIEC_PA3.md (copy vào Jira).

**Câu dễ nhớ:** *Use Case nói NGƯỜI DÙNG MUỐN LÀM GÌ. Architecture nói HỆ THỐNG CHIA THÀNH BỘ PHẬN NÀO VÀ PHỐI HỢP RA SAO. Class Diagram nói CÁC CLASS/INTERFACE CỤ THỂ CÓ GÌ. Code hiện thực thiết kế đó. Test chứng minh kết quả đúng.*

### **1. PA3 phải nộp gì? Mỗi file ai chịu trách nhiệm?**

Theo **CS300 Syllabus, PA3**, nhóm phải có: **Use-Case Document, Architecture, Class Design, DB, Working Software v1, Weekly Report**. Không được bỏ code v1 chỉ vì đang sửa SAD.

| Đầu ra                                   | Hiểu đơn giản                                                                           | Ai làm chính                                                              | Bằng chứng phải đưa                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Use-Case Document**                    | Khi học sinh bấm gì, hệ thống phản hồi gì, trường hợp sai thì sao                       | **Phúc tích hợp**; Huy viết thao tác; Bảo duyệt số đo; Linh duyệt dữ liệu | DOCX v mới, Flow/Exceptions cho Build 1, Revision History, ánh xạ sang UI       |
| **SAD (Software Architecture Document)** | Website chia thành các phần nào, kết nối và truyền dữ liệu ra sao, vì sao chọn kiểu này | **Phúc**                                                                  | rup_sad.docx đã điền Section 1–4, sơ đồ C4/UML rõ, giải thích từng phần, review |
| **Class Design**                         | Trong từng phần có các class/interface nào, thuộc tính/phương thức/quan hệ              | **Phúc tích hợp**, từng người cung cấp phần chuyên môn                    | Class Diagrams đặt trong SAD §4 và giải thích key classes                       |
| **DB/Data Design**                       | Dữ liệu thí nghiệm lưu thành những trường nào, ở đâu, sống bao lâu; có DB hay không     | **Linh**                                                                  | ERD hoặc JSON/schema/data dictionary + quyết định lưu trữ có lý do              |
| **Working Software v1**                  | Có luồng chạy được từ chọn bài đến làm Guided Pendulum và xem kết quả                   | **Phúc tích hợp**, Huy+Bảo+Linh code phần mình                            | Repo/PR, hướng dẫn run, video/demo, test logs; ghi rõ phần nào chưa xong        |
| **Weekly Report**                        | Tuần làm gì, ai làm, lỗi nào, giờ công và mục tiêu tiếp                                 | **Khôi**                                                                  | File báo cáo, link task/PR/tài liệu, giờ thực tế do từng người xác nhận         |

**Giới hạn:** PA3 đang có tất cả task Jira ở trạng thái In Progress theo Khôi. Bản hướng dẫn này **không** có quyền xác nhận code mới nhất chạy được, vì chưa kiểm tra GitHub main tại thời điểm viết.

#### **Phân biệt 3 mức trạng thái trong tài liệu**

- **Implemented:** có code ở commit cụ thể, tự chạy kiểm tra được.
- **Designed for Build 1:** có thiết kế và kế hoạch, chưa có code hoàn chỉnh.
- **Future/Deferred:** mô tả để mở rộng sau, không nói là đang chạy.

Không được nhìn UI prototype đẹp rồi ghi thành Implemented.

### **2. Hai slide của thầy thực sự hướng dẫn gì? (Không học thuộc để vẽ cho đủ)**

#### **LN06 – Software Architecture**

- **Trang 3–6:** Kiến trúc = *component* (các bộ phận) + *connector* (đường giao tiếp) + *structure/topology* (cách tổ chức). Một hình có hộp mà **không ghi mũi tên truyền gì** là thiếu kiến trúc.
- **Trang 8–10:** Làm theo thứ tự: **Decompose → Identify → Decide → Document** (chia hệ thống → tìm thành phần/giao tiếp → chọn cách thiết kế có lý do → ghi thành tài liệu).
- **Trang 15–16:** Tốc độ, bảo trì, bảo mật có thể xung đột. Vì vậy phải nêu *trade-off*, không chỉ ghi tên công nghệ.
- **Trang 18–22:** Mỗi quyết định kiến trúc phải có **vấn đề, giả định, phương án chọn, lý do, phương án khác, hậu quả**.
- **Trang 24–35:** Có Repository, Client–Server, Layered, MVC… **Đây là các phong cách**, không có quy định mỗi dự án phải dùng hết. PhysiX Build 1 có thể dùng **web app phân lớp/module trong một trình duyệt** để giảm độ phức tạp. Phúc cần giải thích lựa chọn của mình.
- **Trang 59:** Khi trình bày kiến trúc cần nêu *style, components, chúng chạy ở đâu, languages/frameworks và connections*.

#### **LN07 – UML and C4**

- **Trang 16–18:** *Use Case* mô tả **WHAT (người dùng nhìn thấy)**, không mô tả HOW (class, thuật toán, database).
- **Trang 25–34:** UML Class Diagram có **class, attribute với kiểu, operation với tham số/kiểu trả về**, quan hệ association/dependency/generalization, multiplicity, composition. Không phải chỉ vẽ tên class.
- **Trang 38–39:** Tìm class từ trách nhiệm, không tạo hàng trăm class vô nghĩa.
- **Trang 41–48:** C4 có 4 mức phóng to từ ngoài vào trong: **Context → Container → Component → Code/Class**.
- **Trang 49:** Mỗi sơ đồ phải có **title, name/type/technology, mũi tên có chiều và ghi rõ trao đổi gì, legend**.
- **Trang 50–51:** Sequence/State Diagram bổ sung phần chạy thực tế; **C4 + UML kết hợp**, không thay thế nhau.

#### **Dịch thuật ngữ sang lời dễ hiểu**

| Thuật ngữ           | Hiểu đơn giản                                                                      | Ví dụ trong PhysiX                                                       |
| ------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **System**          | Toàn bộ phần mềm PhysiX                                                            | Website thí nghiệm ảo                                                    |
| **Actor**           | Vai trò từ bên ngoài hệ thống                                                      | Student, Physics Teacher                                                 |
| **Context diagram** | Ai dùng PhysiX? PhysiX liên hệ hệ thống bên ngoài nào?                             | Học sinh, giáo viên; AI provider nếu được tích hợp (đánh dấu future)     |
| **C4 Container**    | Một chương trình chạy độc lập hoặc nơi giữ dữ liệu, **không nhất thiết là Docker** | Browser SPA; (tương lai) AI gateway; browser session storage             |
| **Component**       | Module có trách nhiệm và interface rõ                                              | Guided Coordinator, Physics Solver, Results Store, 3D Scene              |
| **Class/interface** | Thiết kế code cụ thể cho một component                                             | GuidedSession, PendulumSolver, TrialRecord                               |
| **Connector**       | Cách hai phần giao tiếp                                                            | TypeScript function call, state subscription, HTTPS/JSON (nếu ra server) |
| **Sequence**        | Ai gọi ai theo thứ tự của một thao tác                                             | UI → Coordinator → Validator → State → Solver → 3D                       |
| **State diagram**   | Những trạng thái được phép và điều kiện chuyển trạng thái                          | READY → ARMED → RELEASED → TIMING → PROVISIONAL → CONFIRMED              |
| **DB/JSON model**   | Dữ liệu nào phải lưu và liên hệ với nhau                                           | Session có nhiều TrialRecord, mỗi Trial có l/m/angle/t/T                 |

**Sai thường gặp:** *Ghi “React ↔ Three.js ↔ TypeScript” là chưa đủ*, vì ba cái đó là tên công nghệ. Phải nêu component **làm gì**, gọi nhau **bằng dữ liệu nào**, **trạng thái thuộc ai**, và **lỗi xử lý đâu**.

### **3. Một ví dụ duy nhất để cả nhóm cùng hiểu: học sinh đổi chiều dài dây**

**Giả sử** học sinh ở Guided Simple Pendulum, đang chuẩn bị **Trial 1** với yêu cầu l = 0.50 m.

#### **3.1. Thứ học sinh nhìn thấy (Use Case — WHAT)**

1. Màn hình có chiều dài đang chọn và yêu cầu 0.50 m.
2. Học sinh nhập 0.50 vào ô chiều dài hoặc kéo dụng cụ 3D tới cùng giá trị.
3. Website báo giá trị hợp lệ; dây 3D thay đổi đúng chiều dài.
4. Nếu nhập -1 hoặc ngoài miền 0.20–1.50 m, website **không nhận giá trị**, giữ lần thiết lập hợp lệ cuối và chỉ rõ phạm vi.
5. Nút Run chỉ bật khi các thông số **đạt yêu cầu trial**.

**Huy** mô tả nút và thông báo; **Bảo** định nghĩa miền/đơn vị; **Khôi** chỉ duyệt *người dùng nhìn thấy hành vi nào*.

#### **3.2. Những gì xảy ra bên trong (Architecture — HOW)**

```
Học sinh
   |
   v
[ParameterInput UI]
   --SetLength(0.50 m)-->
[Guided Coordinator]
   --validate step & range-->
[Physics Model / Validator]
   | hợp lệ: trả accepted value (SI)
   v
[Simulation State]
   --state snapshot-->
[3D Pendulum Scene]
   |
   +--state snapshot--> [Measurement Panel]
   |
   +--trial settings--> [Trial Recorder khi xác nhận]
```

Nếu sai, đường đi **không cập nhật Simulation State**, UI chỉ nhận lỗi và hiện hướng dẫn. Không tồn tại công thức chiều dài được tính lại riêng trong UI và 3D.

#### **3.3. Mọi người phải cung cấp cho Phúc gì từ ví dụ này?**

| Người phụ trách | Cần cung cấp                                                                            | Bàn giao                                                       |
| --------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **Bảo**         | Miền l, đơn vị SI, logic xác thực, các công thức/đầu ra solver, giá trị tham chiếu      | pendulum-model.md, signatures, 3–5 reference tests             |
| **Huy**         | Ô số/slider/drag, trạng thái disabled, lỗi, hành động UI; command, state dùng để render | Bảng UI action / Command / Response / Error; component diagram |
| **Linh**        | TrialRecord, ExperimentSession schema, quy tắc dữ liệu tạm/xác nhận, cách lưu/khôi phục | Data Dictionary + JSON sample + relation                       |
| **Phúc**        | Điều phối, command routing, class/controller/state ownership, liên kết cả 3 phần        | C4 L3, class/interface diagram, sequence, decision rationale   |
| **Khôi**        | Duyệt rằng hệ thống **không được tự thay giá trị sai, không bỏ qua bước**               | Comment baseline + checklist nghiệm thu thao tác               |

#### **3.4. Nếu gặp lỗi thì sao? (Hãy tự xử lý theo bảng, đừng hỏi Khôi)**

| Tình huống                     | Hành vi yêu cầu                                                           | Owner xử lý / Owner test |
| ------------------------------ | ------------------------------------------------------------------------- | ------------------------ |
| Nhập 0.5 và 0.50               | Coi như **cùng giá trị số** sau khi chuẩn hóa đơn vị                      | Bảo + Huy / Linh         |
| Nhập chữ, NaN, số âm           | Từ chối, giữ giá trị hợp lệ cuối; chỉ rõ input/range                      | Huy + Bảo / Linh         |
| Thay chiều dài khi đang đo giờ | Khóa thao tác, hướng dẫn dừng/Retry thay vì thay vật lý giữa chừng        | Phúc + Huy / Linh        |
| 3D và ô số không khớp          | Dừng nghiệm thu; kiểm tra dữ liệu chung, không chữa bằng con số hard-code | Phúc + Huy / Bảo         |
| Solver báo lỗi                 | Không tạo trial giả; giữ bản ghi đã xác nhận, cho Retry                   | Bảo + Phúc / Linh        |

**Vấn đề kỹ thuật** do Phúc/Bảo/Huy/Linh quyết định. Chỉ phải xin Khôi nếu muốn **đổi hành vi đã chốt**, ví dụ cho phép tự động điều chỉnh giá trị hoặc bỏ qua bước.

### **4. Quy trình Guided Con lắc — đọc là biết phải hiện thực cái gì**

**Đây là nội dung từ Use-Case Specs v2.3; chưa phải xác nhận code đã làm xong.** Lựa chọn giữ nguyên phải được Khôi phê duyệt ở K2/K3.

**Bảng 6 lần đo theo UC v2.3**

| Lần | Chiều dài (m) | Khối lượng (g) | Góc thả (°) | So sánh                    |
| --- | ------------- | -------------- | ----------- | -------------------------- |
| 1   | 0.50          | 100            | 10          | Lần 1 ↔ 2: thay chiều dài  |
| 2   | 1.00          | 100            | 10          | Lần 1 ↔ 2: thay chiều dài  |
| 3   | 0.80          | 50             | 10          | Lần 3 ↔ 4: thay khối lượng |
| 4   | 0.80          | 200            | 10          | Lần 3 ↔ 4: thay khối lượng |
| 5   | 0.80          | 100            | 10          | Lần 5 ↔ 6: thay góc        |
| 6   | 0.80          | 100            | 5           | Lần 5 ↔ 6: thay góc        |

Thông số giới hạn từ Vision v2.1: l 0.20–1.50 m; m 50–200 g; góc thả 1°–10°; g=9.8 m/s². **Không tự sửa mốc nào trong bảng trên khi code.**

#### **Chính xác một lần đo cần chạy thế nào?**

| Bước | Người dùng làm gì                              | Hệ thống phải phản hồi                                                                         | Owner                                   |
| ---- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1    | Mở Con lắc đơn từ Library                      | Hiển thị giới thiệu, nút Start Guided, trạng thái Open Lab                                     | Linh catalogue; Huy UI                  |
| 2    | Chọn Start Guided                              | Dựng dụng cụ đã chuẩn bị, hiển thị Trial 1/6 và yêu cầu thông số                               | Phúc flow; Huy UI                       |
| 3    | Nhập/chỉnh l, m                                | Kiểm tra **đúng trị số trial sau quy đổi**, cho phép Run khi hợp lệ                            | Bảo validate; Phúc state; Huy controls  |
| 4    | Chọn Run                                       | **Chuẩn bị thả**, chưa chuyển động, đồng hồ vẫn 0                                              | Phúc state; Huy UI                      |
| 5    | Kéo vật nặng tới góc yêu cầu, thả              | Bắt đầu chuyển động, **không tự bật đồng hồ**; khóa các thao tác khác trừ đồng hồ              | Phúc 3D/state; Bảo mô hình              |
| 6    | Nhấn Start Timer hoặc T                        | Bắt đầu đo **từ lúc nhấn**, không lùi giờ về lúc thả                                           | Huy UI; Phúc time                       |
| 7    | Tự đếm **10 dao động**, nhấn Stop Timer hoặc T | Dừng đồng hồ/con lắc; hiện bản ghi **tạm**, t, T=t/10                                          | Phúc; Bảo check; Huy hiển thị           |
| 8    | Chọn Retry hoặc Next Trial                     | Retry xóa **chỉ bản tạm**; Next xác nhận bản ghi và sang trial tiếp                            | Phúc state; Linh store; Huy UI          |
| 9    | Sau Trial 6 chọn Confirm measurements          | Đưa tới UC03.1.4 với bảng, đồ thị và phần kết luận/đánh giá                                    | Huy result; Bảo check; Phúc route       |
| 10   | Nộp kết luận                                   | Nếu vượt tất cả tiêu chí đã duyệt mới đánh dấu hoàn thành; không tự mở khóa vì “đã ghi 6 dòng” | Bảo formula/key; Phúc logic; Huy result |

#### **Tình huống cần test (ít nhất)**

1. Run khi l,m chưa đúng → không chạy, hiện đúng thông số cần có.
2. T trước khi thả → không làm đồng hồ chạy.
3. Khi đang đo nhấn slider/camera/AI → không thay đổi state; hiện lý do.
4. Nhấn giữ T → không nhảy Start/Stop liên tục do key repeat.
5. Sau khi dừng chọn Retry → xóa bản tạm, **không mất các trial đã xác nhận**.
6. Sau Trial 5 bấm Finish → không cho nộp phần kết luận sớm.
7. Bấm Submit hai lần → chỉ ghi nhận một kết quả.
8. Bỏ tab giữa lúc đang bấm giờ → người phụ trách xử lý an toàn: **đề xuất** invalid unconfirmed measurement và Retry; không tự bịa số đo.
9. Thử sửa dữ liệu đã Confirm:
   - Không cho sửa trực tiếp; cần Restart theo quy định.
10. Thử chuỗi “6 lần đo nhưng sai số >5%” → màn hình thất bại, **không mở khóa**.

**Lưu ý khoa học:** Mô hình dao động có thể dùng phương trình phi tuyến để chạy; công thức T≈2π√(l/g) là mốc tham chiếu góc nhỏ trong UC. **Không đồng nhất thời gian mô phỏng, thời gian bấm giờ thủ công và chu kỳ lý thuyết**. Bảo phải tự cung cấp định nghĩa/kiểm thử cho ba đại lượng này.

### **5. Phúc cần biến yêu cầu thành SAD theo template như thế nào?**

Thầy không chấm theo “có thật nhiều hình” mà quan trọng là **mỗi hình giải thích được điều gì**. Template rup_sad.docx được điền như sau:

| Phần SAD                                   | Nội dung cần viết                                                                                                                                                                                   | Bằng chứng/kết quả                                                           |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **§1 Introduction**                        | Nêu mục đích, phạm vi **Build 1 vs future**, thuật ngữ, nguồn phiên bản Vision/UC/SDP/code                                                                                                          | Người chưa biết PhysiX đọc xong biết đây là gì và tài liệu thiết kế phần nào |
| **§2 Architectural Goals and Constraints** | Chọn NFR có ảnh hưởng kiến trúc: web/WebGL, độ chính xác SI, 3D responsiveness, học sinh không login, AI không quyết định số đo. Nêu **yêu cầu → quyết định kiến trúc → cách kiểm → chứng cứ**      | Ma trận Requirement / Design decision / Rationale / Test (LN06 trang 15–18)  |
| **§3 Use-Case Model**                      | Dùng diagram thật từ UC v2.3; tập trung UC02, UC03.1.1, UC03.1.2, UC03.1.4; để UC03.1.3/UC03.2.x/UC05 là phần chưa implement nếu cần                                                                | **Không còn UC03.1 xem như UC thực thi được và shared UC04 cũ**              |
| **§4 Logical View – Overall**              | C4 **Context (ai + external systems)**, **Container (browser app/AI adapter tương lai/data store có thật)**, **Component (UI/Coordinator/Solver/Renderer/Store/Content)**; mũi tên có label, legend | Độc giả vẽ lại được các đường kết nối mà không đoán                          |
| **§4.x mỗi Component**                     | Responsibilities; owned state; input/output; class/interface; xử lý lỗi; UC liên quan; status thực tế; reviewer                                                                                     | Class Diagram đúng UML, giải thích class quan trọng (LN07 trang 25–34, 48)   |
| **§4 phụ trợ**                             | **Sequence** cho sửa thông số và ghi 1 trial; **State** cho workflow Guided; schema từ Linh                                                                                                         | Theo dõi được khi nào state đổi, bản ghi nào bất biến                        |
| **§5 Deployment / §6 Implementation View** | **Để trống theo template dành cho PA3** (trừ khi giảng viên có yêu cầu khác)                                                                                                                        | Không nhét nội dung PA4 vào PA3 để lấy số trang                              |

#### **Cách viết mỗi component — CỨ THEO 8 CÂU HỎI NÀY**

1. Tên module và **nhiệm vụ duy nhất** là gì?
2. Nó chịu trách nhiệm **dữ liệu/trạng thái** nào? Ai có quyền sửa?
3. Nó nhận đầu vào từ ai? **Dữ liệu nào, kiểu gì, đơn vị gì?**
4. Nó xuất đầu ra cho ai? **Khi lỗi thì xuất gì?**
5. Các hàm/interface public phải có **tham số và kiểu trả về** nào?
6. Nó tương tác với các component khác qua **function call, store subscription, event hay HTTPS?**
7. Nó phục vụ Use Case bước nào, và tác động NFR nào?
8. Bằng chứng **đã code / đang code / mới thiết kế** là gì, ai review?

**Người viết SAD không được viết “component quản lý thí nghiệm” rồi bỏ đó.** Phải trả lời được cả tám câu. Mẫu sơ đồ từng loại nằm trong 02_VI_DU_SO_DO_THEO_LN06_LN07.md.

### **6. Các quyết định kỹ thuật mẫu Phúc phải tự đưa ra (Khôi không chọn hộ)**

| Issue (vấn đề)          | Phương án nên phân tích                                                       | Phương án khác                           | Tiêu chí quyết định + bằng chứng                                                      |
| ----------------------- | ----------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| **Phân chia app**       | Client-side modular/layered (UI–workflow–solver–data)                         | Full 3-tier có API/DB; MVC server-side   | Có cần server ở Build 1 không? App có chạy nội bộ/browser không? Tài liệu LN06 p24–35 |
| **Nguồn state**         | Một simulation state có thẩm quyền, renderer và UI chỉ đọc                    | UI và 3D tự giữ state riêng              | Không lệch 3D–số đo; test cập nhật tham số và reset                                   |
| **Tính toán thời gian** | Thời gian mô phỏng và đồng hồ thực hiện đo được lưu tách biệt                 | Đồng hồ tự lấy T_theory hoặc frame count | UC yêu cầu thao tác bấm giờ thật; Bảo chứng minh logic và boundary                    |
| **Lưu dữ liệu**         | In-memory + browser session persistence cho Build 1; ERD tương lai vẫn có     | PostgreSQL + account ngay                | K4 (hành vi) đã duyệt chưa? Dữ liệu có phải lưu xuyên máy hay không?                  |
| **Tích hợp AI**         | Phân ranh browser client với future server adapter (không đưa API key vào JS) | Browser gọi thẳng AI provider            | Phạm vi Build 1 & NFR security; review khi bắt đầu AI                                 |

**Một lưu ý về AI từ LN06 trang 49–56:** AI Level 2 của PhysiX hiện được mô tả là **trợ lý giải thích theo ngữ cảnh, có xác nhận trước khi thay đổi**. Đừng tự quảng cáo đây là hệ thống **multi-agent autonomous** hay tự vẽ nhiều “agent” để SAD trông phức tạp. Khi live AI được triển khai, Phúc và Linh phải kiểm soát đường dữ liệu, ranh giới tin cậy, timeout và hành vi fallback; mọi sửa đổi mô phỏng vẫn phải qua validation như thao tác người dùng.

**Phúc được thay giải pháp ví dụ nếu có lý do tốt và chứng cứ.** Nếu thay đổi hành vi sản phẩm thì phải trình Khôi theo mẫu escalation; còn nếu chỉ chọn một implementation khác mà vẫn đáp ứng contract thì tự quyết định với reviewer.

### **7. Làm đúng phần mình: 5 bảng bàn giao ngắn**

#### **Phúc — SCRUM-17 + SCRUM-18**

**Đọc trước:** LN06 p8,18,59; LN07 p41–51; RUP SAD template và UC03.1.2 v2.3.

1. Lấy **code GitHub mới nhất** và ghi commit. Gạch implemented / designed / future cho từng module.
2. Xin Bảo 1 trang solver contract; Huy 1 trang UI command/states; Linh 1 trang JSON/state schema. **Tự chủ động yêu cầu**, không bảo Khôi đi nhắc.
3. Vẽ lần lượt C4 L1 Context → L2 Container → L3 Component. Có title, label mỗi mũi tên, legend, status implemented/future.
4. Vẽ các Class Diagrams **theo component**, không gộp tất cả class vào một sơ đồ rối. Mỗi class có attributes/methods kiểu dữ liệu, quan hệ, giải thích.
5. Vẽ Sequence “đổi chiều dài” và “thực hiện 1 lần đo”; State diagram “Prepared–Armed–Released–Timing–Provisional–Confirmed”.
6. Chỉ ra đường đi thật trong code và chỗ chưa làm, không tự nhận đã có chức năng.
7. Chuyển tất cả Mermaid/UML thành **hình rõ nét** trong Word SAD Section 4; sửa TOC/Revision History; để trống §5–6.
8. SCRUM-18: cảnh 3D sử dụng solver state đã thống nhất; có demo thay đổi l/m/góc, Run/Pause/Reset theo state chung, PR và video.

**Nghiệm thu:** Một người mới nhìn vào hình biết ai chạy ở đâu, mỗi mũi tên truyền gì; nhìn vào class biết chức năng và ai giữ state; từ UC bước 3 đến code/test đi được; Huy/Bảo/Linh đã review phần mình.

#### **Bảo — SCRUM-19 + SCRUM-20**

**Đọc trước:** UC03.1.2, UC03.1.4 v2.3 và Vision Feature 3 v2.1.

1. Viết Physics Model Note: tham số, đơn vị SI, phạm vi, giả định (dây không giãn/không khối lượng, không lực cản…), phương trình cần solver giải.
2. Viết **một interface rõ**: input → output, loại NaN/Infinity, cách cập nhật theo thời gian, sai số tham chiếu.
3. Tách **solver predicted state** và **stopwatch measurement**. Không dùng T_theory để giả làm thời gian học sinh bấm.
4. Viết **bảng 6 trial** đúng UC, công thức tính Tmeasured, 6 sai số đơn, 3 sai số cặp và đáp án 4 nhóm kết luận.
5. Cung cấp reference values cho l=0.5, 1.0, 0.8 (với g=9.8), giải thích mốc nào là xấp xỉ góc nhỏ.
6. Viết unit tests: thông số bình thường, biên, sai, đơn vị, xác nhận không phụ thuộc frame rate và tính lặp lại. Đối chiếu số đo trong UI.
7. Nộp contract cho Phúc để đưa vào SAD §4, nhận review về interface.

**Nghiệm thu:** PR solver độc lập Three.js, test log; bảng giá trị tham chiếu có công thức; không sai SI; Bảo đã xác nhận số liệu UI.

#### **Huy — SCRUM-21**

**Đọc trước:** UI Prototype 32 trang, UC03.1.1/2/4 v2.3, danh sách trạng thái ở mục 4.

1. Lập bảng từng màn hình/cụm UI: Library, Intro, Guided Workspace, Trial, Results.
2. Với mỗi nút/control ghi **điều kiện bật/tắt, action gửi gì, UI phản hồi gì, khi lỗi hiện gì**.
3. Hiện thực 6 trial **đúng thứ tự, đúng thông số**, nhấn Run → kéo thả → tự Start/Stop timer → provisional → Confirm/Retry.
4. Tách input số và kéo 3D thành **hai cách cập nhật cùng một state**; không tự tính period trong UI.
5. Ghi số đo có đơn vị, bảng và đồ thị đúng cột/trục; không tự tạo số “cho đẹp”.
6. Xử lý ít nhất 10 tình huống mục 4; chụp video kèm trạng thái disabled/error.
7. Cung cấp bảng UI→Command→State→Response cho Phúc và class/component của frontend.

**Nghiệm thu:** Khôi hoặc người không viết UI tự thao tác được đầu-cuối; Bảo ký review số liệu; Phúc ký interface; không có nút Ohm ghi nhầm “Thả con lắc”.

#### **Linh — SCRUM-22 + SCRUM-23**

**Đọc trước:** UC03.1.2/4 v2.3; K4 storage policy; LN07 C4 p43,46–47.

1. Viết **Data Dictionary** cho ExperimentDefinition, GuidedSession, TrialRecord (id, experimentId, trialNo, l_m, mass_kg, angle_rad, elapsed_s, period_s, status, createdAt…; tên là gợi ý, chính thức cần khớp code).
2. Vẽ ERD/logical schema (nếu có DB tương lai) và/hoặc JSON schema cho Build 1. **Giải thích vì sao không dùng production DB ngay** nếu chọn.
3. Phân biệt record **provisional** (chưa Confirm) với **confirmed** (bất biến); Reset Trial giữ record confirmed; Restart có xác nhận rồi xóa attempt hiện tại.
4. Nếu K4 duyệt lưu theo phiên, viết save/load/validate/migrate hoặc hợp đồng tương đương và xử lý storage error; không tự khẳng định xuyên tab/thiết bị.
5. AI Level 2: viết interface request(current experiment, step, bounded state, question) → suggestion/error, không gửi thông tin cá nhân; AI không trực tiếp sửa solver. Đánh dấu planned nếu chưa có server.
6. SCRUM-23: test từng UC step, nộp checklist các case mục 4, ghi expected/actual/pass/fail, bug Jira và retest.
7. Nộp ERD/schema/class của data cho Phúc đưa vào SAD, nhận Bảo review units và Huy review fields UI cần.

**Nghiệm thu:** Data model có trường/kiểu/quan hệ/mẫu record; test chứng minh Retry không mất bản ghi đã Confirm; phân biệt Designed vs Implemented; test report có bằng chứng.

#### **Khôi — SCRUM-24 + SCRUM-25**

1. Chọn K1–K9 **một lần**, ghi đúng ID và ngày duyệt lên Jira. Nếu không đồng ý, chỉ sửa ID khác.
2. Đừng review từng dòng code. Với Phúc, kiểm tra **C4 đủ cấp, mũi tên có nhãn, class rõ, thuyết minh**, nhờ chuyên môn review interface.
3. Với Bảo, xem bảng reference test/pass/fail; không tự tính công thức hộ.
4. Với Huy, tự thao tác một lần từ Library đến Result, chụp màn hình lỗi nếu có.
5. Với Linh, kiểm tra thử 3 tình huống: Confirm 1 trial → Retry trial 2 → Trial 1 còn; Restart có hỏi; refresh trong phiên xử lý đúng chính sách.
6. Nếu task thiếu chứng cứ, trả về **chính owner** với comment ngắn: Issue / evidence / expected / owner / deadline; không tự viết lại.
7. Weekly Report lấy PR/commit/document/version/test và **actual hours do chủ task xác nhận**, không tự ghi “đã làm x giờ” từ Fibonacci.

**Nghiệm thu:** Có Build 1 demo theo scope; đủ 6 đầu ra PA3; không còn lỗi P0; các task có reviewer và bằng chứng. Khôi **không viết SAD/solver/ERD thay người khác**.

### **8. Từ giờ đến hạn: thứ tự ưu tiên nếu đang trễ**

SDP trước đây đặt mốc nội bộ **15/11/2026**. Cần tự đối chiếu với LMS để biết có phải hạn nộp chính thức không. Nếu thời gian thực đã trễ so với mốc ghi trong Sprint, ưu tiên theo chất lượng đầu ra có bằng chứng, không tuyên bố xong cho đủ số.

| Ưu tiên  | Nhóm làm gì ngay                                                                                 | Không làm gì                                                 |
| -------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| **P0-1** | Khôi chốt K1–K9; Phúc công bố interface chung; Bảo/Huy/Linh cung cấp contract 1 trang            | Không thêm login, sandbox 3D mới hoặc vẽ diagram sai phạm vi |
| **P0-2** | Tập trung 1 vertical slice: tham số → solver → 3D → bấm giờ → record → results                   | Không chia người làm nhiều feature không kết nối             |
| **P0-3** | Phúc sửa SAD §1–4 với C4/UML thật, Linh hoàn thiện model, Bảo test; Huy map UI ↔ UC              | Không lấp SAD bằng mô tả chung hoặc copy Mermaid thô         |
| **P1**   | Mỗi owner peer-review 1 người, ghi những giới hạn chưa implement, Khôi kiểm tra toàn bộ evidence | Không ghi Done chỉ vì có tệp Word                            |

**Mẫu comment chuẩn của mọi người trên Jira**

```
[PROGRESS – YYYY-MM-DD]

Task / Owner:
DONE: <đã thực sự viết/file/code phần nào>
EVIDENCE: <link doc version / commit / PR / screenshot / test log>
NOT YET DONE: <thiếu gì, ngày dự kiến>
INTERFACE REVIEW: <ai xác nhận điều gì>
ISSUES: <mã lỗi và người xử lý>
ACTUAL HOURS: <thành viên tự ghi>
```

#### **Mẫu hỏi Khôi hợp lệ (chỉ khi thay đổi yêu cầu)**

```
[PRODUCT DECISION REQUIRED – K#]

1. Hành vi hiện tại đã duyệt là gì?
2. Tình huống khiến cần đổi là gì? (bằng chứng)
3. Đề xuất A và lý do chọn?
4. Phương án B và đánh đổi?
5. Ảnh hưởng tới UC, SAD, code, test, deadline?
6. Ai sẽ sửa sau khi Khôi duyệt?
```

**Nếu chưa điền đủ sáu mục, thành viên phải tự nghiên cứu trước.** Yêu cầu “Khôi viết requirement chi tiết từng dòng để mình thiết kế” là đang đẩy phần trách nhiệm kiến trúc từ người làm sang người nghiệm thu.

### **9. Thẻ tự nghiệm thu cho từng deliverable**

| Deliverable | Điều kiện cần đạt                                                       | Người kiểm tra                                                                    |
| ----------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **UC**      | Có bản v mới, steps/alternatives đầy đủ, đúng ID                        | Huy/Bảo/Linh đối chiếu phần mình, Khôi chấp nhận hành vi                          |
| **SAD**     | C4 L1/L2/L3, UML class, sequence/state, matrix, hình rõ và link version | Phúc trình bày được đường đi 1 trial và vì sao chọn kiến trúc; reviewers sign off |
| **Class**   | Có trường/method/kiểu/quan hệ và giải thích class                       | Phù hợp code hiện tại hoặc đánh dấu Designed; owners xác nhận                     |
| **Data**    | Có ERD hoặc JSON schema cùng lý do; trường/loại/đời sống dữ liệu        | Không mất record confirmed khi Retry; không hứa lưu qua tài khoản chưa có         |
| **Build 1** | Có PR + cách chạy, demo một luồng thực                                  | Một thành viên khác tự chạy, test P0 pass, không có số liệu giả                   |
| **Weekly**  | Có tiến độ/issue/next steps và đóng góp cá nhân có bằng chứng           | Từng người xác nhận contribution, giờ thực tế phân biệt với estimate              |

### **Nguồn thầy / nhóm**

- **LN06 — Software Architecture:** p3–6 (components/connectors), p8–10 (design process), p15–18 (NFR/tradeoffs/decisions), p24–35 (styles), p59 (architecture exercise).
- **LN07 — UML and C4 Introduction:** p16–18 (Use Case WHAT), p25–39 (Class diagram), p41–51 (C4 levels, labels, Dynamic, UML integration).
- **RUP SAD template:** rup_sad.docx, sections 1–4 cho PA3, sections 5–6 để trống.
- **PhysiX:** Vision v2.1 (08/11), UC v2.3 (08/11), SDP v2.0, SAD v1.0, TA Notes. Các nội dung về no-login/English-first/Build 1 chỉ có hiệu lực khi Khôi duyệt K1–K9.

## **SƠ ĐỒ TRỰC QUAN — MẪU PHYSIX (KHÔNG PHẢI KIẾN TRÚC ĐÃ DUYỆT)**

Các sơ đồ dưới đây là **ví dụ minh họa** các mức khác nhau thầy dạy ở LN06–LN07. Phúc phải dùng tên module và code thực tế để hoàn thiện SAD. Các đường nét đứt ghi **FUTURE** không được báo là phần mềm đã triển khai.

### **1. C4 System Context — Nhìn toàn cảnh**

```mermaid
flowchart TD
    Student["Học sinh (Student)\n[Person]"] -->|"Chọn bài, thao tác, xem kết quả"| PhysiX["PhysiX Web Lab 3D\n[Software System]"]
    Teacher["Giáo viên (Physics Teacher)\n[Person]"] -->|"Trình chiếu thí nghiệm trên lớp"| PhysiX
    PhysiX -.->|"Yêu cầu gợi ý (Future)"| AI["External AI Service\n[External System]"]
```

*C4 L1 Context Diagram (Minh họa tổng quan)*

### **2. C4 Container — Ứng dụng chạy ở đâu?**

```mermaid
flowchart TD
    User["Người dùng (Student / Teacher)"] -->|"HTTPS / Web Browser"| SPA["Browser SPA\n(React + Three.js + Zustand)"]
    SPA -->|"Lưu phiên làm việc"| Storage["Session Storage\n(In-memory / SessionStorage)"]
    SPA -.->|"HTTPS / JSON (Future)"| AI_Adapter["Server-side AI Adapter / Gateway"]
```

*C4 L2 Container Diagram (Minh họa môi trường thực thi)*

### **3. C4 Component — Module nào gọi module nào?**

```mermaid
flowchart LR
    UI["Lab Workspace UI\n(React)"] -->|"SetLength / Run / Timer Command"| Coord["Guided Coordinator\n(Workflow Engine)"]
    Coord -->|"Validate step & range"| Validator["Physics Validator"]
    Validator -->|"Accepted values (SI)"| State["Simulation State Store"]
    State -->|"Snapshot"| Solver["Authoritative Physics Solver"]
    State -->|"Snapshot"| Scene["3D Visualization Scene (Three.js)"]
    State -->|"Snapshot"| Meas["Measurement Panel & Charts"]
```

*C4 L3 Component Diagram (Minh họa luồng command & trạng thái)*

### **4. UML State — Bấm nút nào ở trạng thái nào?**

```mermaid
stateDiagram-v2
    [*] --> PREPARED: Mở bài thí nghiệm
    PREPARED --> ARMED: Bấm Run (khi tham số hợp lệ)
    ARMED --> RELEASED: Kéo & thả vật nặng
    RELEASED --> TIMING: Nhấn Start Timer (bấm giờ)
    TIMING --> PROVISIONAL: Nhấn Stop Timer (đủ 10 dao động)
    PROVISIONAL --> PREPARED: Retry (xóa bản tạm, giữ bản đã confirm)
    PROVISIONAL --> CONFIRMED: Confirm Trial (lưu kết quả)
    CONFIRMED --> PREPARED: Sang trial tiếp theo
    CONFIRMED --> [*]: Đủ 6 lần đo & nộp kết luận
```

*UML Class Diagram (Minh họa cấu trúc class và typed interfaces)*

**Cách đọc sơ đồ:** Context trả lời *ai dùng?*, Container trả lời *chạy ở đâu?*, Component trả lời *module nào làm gì?*, Class trả lời *thuộc tính/phương thức/quan hệ?*, State trả lời *khi nào chuyển bước?*. Hình nào không giúp trả lời câu hỏi tương ứng thì phải sửa.

# **PhysiX / PA3 — 9 JIRA TASKS CẦN SỬA DESCRIPTION (COPY ĐƯỢC NGAY)**

**Trạng thái hiện tại:** Tất cả task PA3 vẫn In Progress theo Khôi. **Không tạo task khác, không tự chuyển Done**. Dưới đây là bản đề xuất **cập nhật Description**, không phải thao tác đã thực hiện trên Jira.

**Đọc chung:** 00_KHOI_CHI_CAN_CHOT_9_DONG.md; 01_BAT_DAU_O_DAY_PA3_CHO_CA_NHOM.md; 02_VI_DU_SO_DO_THEO_LN06_LN07.md.

**Nguyên tắc:** Mỗi task có **bằng chứng cụ thể**. Người phụ trách phải tự đề xuất kỹ thuật trong phạm vi mình, chỉ hỏi Khôi khi yêu cầu thay đổi sản phẩm. Khi góp ý, reviewer ghi đúng **file/section/step và lỗi**, trả cho chính owner sửa.

### **SCRUM-17 — PHÚC — Sửa SAD theo LN06 + LN07 (P0)**

**Mục tiêu:** Một người chưa biết PhysiX có thể dựa vào SAD để hiểu ai dùng hệ thống, các module chạy ở đâu, module nào gọi module nào, truyền dữ liệu gì, ai quản lý state và các trường hợp lỗi. Không chỉ liệt kê tên React/Three.js.

**Đầu vào phải đọc:** RUP SAD template; LN06 p3–8,18,24–35,59; LN07 p25–39,41–51; UC v2.3 UC02/UC03.1.1/2/4; Vision v2.1; code main commit mới nhất.

#### **Làm lần lượt**

1. Ghi commit/hash, danh sách module hiện có và chia Implemented / Designed / Future.
2. Viết SAD §1: chức năng Build 1 vs tính năng sau, thuật ngữ, source versions; §2: NFR → architectural decision → trade-off verification.
3. §3: sửa Use-Case Diagram theo ID v2.3 (không dùng UC03.1 là UC thực thi, không dùng shared UC04 cũ); gắn mã lên luồng Build 1.
4. §4: làm **ba hình C4 riêng**: Context, Container, Component. Hộp phải có type/tech/description; mũi tên có nhãn data/protocol; đánh dấu future.
5. **Nhận thiết kế từ người khác:** Huy – UI action/state contracts; Bảo – solver contract/ranges; Linh – schema/session/AI contract. Phúc không đợi Khôi thu hộ.
6. Dựa vào các contracts, vẽ **Class Diagram cho từng component**, ghi attributes/methods/type/return/relationships/multiplicity + bảng giải thích class chủ chốt.
7. Vẽ **Sequence** cho (a) đổi chiều dài, (b) đo 1 lần + Confirm/Retry, và **State Diagram** Guided; chú thích ít nhất 1 lỗi đầu vào và 1 lỗi solver/storage.
8. Viết interface matrix From/To/Trigger/Payload+units/Channel/Response+error/Implemented?. Mỗi module trỏ đến file code hoặc ghi Designed/Future.
9. Render hình Mermaid/UML, chèn **ảnh sắc nét** vào Word. Có caption, legend, Revision History đúng section. §5–6 để trống theo template PA3.
10. Gửi bản nháp cho Huy, Bảo, Linh review **đúng phần của họ**; tự sửa, sau đó mới trình Khôi nghiệm thu phạm vi/tính dễ hiểu.

**Bàn giao:** PhysiX_SAD_vNext.docx, file nguồn Mermaid/PlantUML, ảnh diagram, interface matrix, repo commit link, bảng Reviewer / section / pass or fixes.

#### **Definition of Done**

- Người khác giải thích được Context/Container/Component mà không phải đoán “hộp đó làm gì”.
- Class diagrams có fields/methods/types/relationships thật, không phải hộp tên.
- Một thao tác SetLength và một ConfirmTrial lần theo được từ UI → component → state/data → test.
- Sai UC ID cũ được sửa; không tự phát minh UC05/07/08/09 chưa có specs hoàn chỉnh.
- Sơ đồ và code-status trung thực; các reviewer chuyên môn xác nhận phần mình.
- File Word đúng RUP, không còn Mermaid text thô, không ghi §5–6 như đã làm PA4.

**Nếu tắc:** Kỹ thuật/diagram → Phúc tự phân tích theo LN06 và gửi Huy/Bảo/Linh kiểm tra. **Chỉ đưa Khôi một decision khi đó là thay đổi hành vi sản phẩm**, bằng mẫu 6 trường ở file số 01.

### **SCRUM-18 — PHÚC — 3D Pendulum scene kết nối solver (P0)**

**Mục tiêu:** Scene 3D không chỉ chuyển động đẹp; phải nhận **trạng thái đúng từ solver** và phản ánh mọi tham số đã được chấp nhận.

#### **Làm lần lượt**

1. Chốt với Bảo SimulationSnapshot, đơn vị rad/m/s và cách tiến thời gian (không phụ thuộc render FPS).
2. Dựng giá, dây, vật nặng, pivot, thước/góc; chiều dài dây đúng từ pivot đến tâm vật.
3. Dùng l/m/angle/state từ nguồn chung; camera/drag không tự cập nhật physics ngoài Guided validation.
4. Giao tiếp với Huy bằng command và accepted state; hỗ trợ nhãn/điều khiển tương ứng.
5. Demonstrate invalid input không làm 3D đổi sai; Run/Release/Reset tuân theo workflow.
6. Cung cấp class/component của R3F cho SAD §4; nếu library dùng component/function thay class thì ghi đúng.

**Bàn giao:** PR/commit, run instructions, demo capture, danh sách interface, review của Huy/Bảo.

**Done khi:** Bảo xác nhận chuyển động theo mô hình; Huy xác nhận inputs và scene đồng bộ; có thể tự chạy trên máy khác.

### **SCRUM-19 — BẢO — Pendulum physics model/solver (P0)**

**Mục tiêu:** Một solver TypeScript thuần tính trạng thái vật lý cho Guided Pendulum, không lệ thuộc UI hay Three.js.

#### **Làm lần lượt**

1. Đọc Vision Feature 3 và UC03.1.2/4; ghi assumptions và phạm vi l=0.2..1.5m, m=50..200g, angle=1..10°, g=9.8 m/s².
2. Viết rõ input SI, output SI, validation, dữ liệu SimulationSnapshot, khi lỗi trả error code nào.
3. Triển khai solver cho mô hình theo UC v2.3; **không dùng T≈2π√(l/g) làm công thức chuyển động đầy đủ nếu UC đã nói full equation**. Có thể dùng công thức gần đúng để so sánh tham chiếu trong miền góc nhỏ.
4. Phân biệt solver time với stopwatch measured elapsed; không tự ghi “đã đo 10 chu kỳ” chỉ vì timer có 14s.
5. Viết hàm tính/validate sai số cá nhân, cặp và conclusion key theo K3 (nếu được duyệt). Phối hợp Linh bảo đảm không lưu kết quả invalid.
6. Gửi cho Phúc signatures + giải thích class/pure functions và ranh giới khoa học.

**Bàn giao:** solver PR, pendulum_model.md, typed contract, 3–5 reference cases, short explanation of numerical method.

**Done khi:** solver độc lập render; không NaN/Infinity ở input hợp lệ; trả lỗi có kiểu ở invalid input; Phúc/Huy sử dụng được contract.

### **SCRUM-20 — BẢO — Physics tests và kiểm tra số liệu UI (P0)**

1. Tạo Vitest cho các độ dài 0.50, 0.80, 1.00 m với g=9.8; ghi cả formula/reference và tolerance.
2. Test lower/upper bounds, invalid numbers, unit conversion, góc 1°/10°, same input → same expected output.
3. Test 6-trial plan và 3 cặp so sánh, trường hợp một sai số >5%, bấm giờ thiếu/âm và bản ghi không hợp lệ.
4. Đối chiếu số đo/trục biểu đồ của Huy (không dùng số trang demo cũ làm chân lý).
5. Gửi expected/actual/pass/fail + screen/video/log; lỗi nào sai do UI thì chỉ rõ ticket Huy; sai solver thì tự sửa.

**Bàn giao:** automated tests, test matrix, run log và physics sign-off cho Phúc/Huy.

**Done khi:** mọi case P0 pass, mọi sai số được giải thích, màn hình không hiển thị số đo không liên quan.

### **SCRUM-21 — HUY — Guided Pendulum UI từ prototype thành workflow thật (P0)**

**Mục tiêu:** Người không biết code vẫn tự thao tác được từ Library đến kết quả, đúng UC v2.3 và baseline K1–K9.

#### **Làm lần lượt**

1. Phác bảng màn hình: Library / Intro / Guided Setup / Armed / Released / Timing / Provisional / Results.
2. Tạo bảng từng nút: Visible in state? / Enabled when? / Command? / Expected response? / Error message?.
3. Thực hiện đúng **6 trial theo l/m/góc chỉ định**; không tự rút về 3 trial vì prototype cũ.
4. Run chỉ chuẩn bị thả; người dùng kéo/thả để con lắc bắt đầu dao động; **Stopwatch tự bấm Start/Stop**, không auto-alignment/auto-stop.
5. Khi đo: khóa thao tác khác theo UC; nhấn T trước release và giữ phím không gây chuyển state sai.
6. Retry xóa provisional; Next Trial / Confirm lưu confirmed rồi mới cập nhật table/chart.
7. Results dùng cùng dữ liệu confirmed và đơn vị, cho hiện lỗi đánh giá theo K3; không tự kết luận pass khi thiếu trial.
8. Kết nối 3D với Phúc và solver với Bảo; không hard-code vật lý/timing hiển thị để lấp việc chưa tích hợp.
9. Cung cấp cho Phúc UI interface map + phần class/component UI thuộc SAD; quay video luồng đúng và ít nhất 3 lỗi.

**Bàn giao:** PR, 2–4 phút video demo, bảng UI→Command→Response, screenshots, review của Bảo/Phúc.

**Done khi:** người khác thao tác từ đầu-cuối; không có nút đặt sai tên thí nghiệm; lỗi input/khóa bước rõ; số đo khớp solver.

### **SCRUM-22 — LINH — Data Design/ERD hoặc JSON, session storage, AI boundary (P0)**

**Mục tiêu:** Có bản thiết kế dữ liệu **đủ chi tiết để người khác code**, kể cả khi Build 1 không cần database production.

#### **Làm lần lượt**

1. Liệt kê entity/value object: ExperimentDefinition, TrialPlan, GuidedSession, TrialRecord, Measurement, CompletionState, và fields/units/types.
2. Phân loại configuration data, temporary runtime state, provisional reading, confirmed record, future account.
3. Thiết kế ERD **nếu tương lai có DB** và schema JSON/storage **cho Build 1**. Viết rõ vì sao dùng hay không dùng DB, không “vẽ ERD xong là có DB chạy”.
4. Nếu K4 được duyệt: làm adapter lưu phiên, xử lý refresh/tab close, schema version, corrupted data, quota denied; bảo đảm Retry không xóa confirmed.
5. Dựng dataset có **2 TrialRecord khác nhau** để Huy kiểm tra bảng/đồ thị; test values phải được Bảo xác nhận nếu là số vật lý.
6. Viết contract AI tương lai: fields experimentId/currentStep/selected validated measurements/question → answer/suggestion/error; không chứa PII, không ghi thẳng solver.
7. Cung cấp data class/schema diagram và interface cho Phúc chèn SAD §4, Huy/Bảo duyệt các trường liên quan.

**Bàn giao:** PhysiX_Data_Design.md/docx, ERD+legend, JSON schema/data dictionary, PR/mock adapter, test dữ liệu.

**Done khi:** người khác đọc và tạo được record đúng kiểu; dữ liệu bị lỗi được xử lý; có decision rationale về DB; Phúc tích hợp vào architecture.

### **SCRUM-23 — LINH — Kiểm thử toàn luồng Build 1 (P0)**

**Mục tiêu:** Kiểm chứng phần mềm **đã chạy**, không chỉ lấy checklist của Use Case rồi tự đánh Pass.

#### **Làm lần lượt**

1. Tạo bảng UC step | Input/action | Expected result | Actual result | Pass/Fail/Blocked | Evidence | Jira bug.
2. Test happy path: chọn bài → sửa l/m → Run → Release → StartTimer → StopTimer → Confirm → đủ 6 trials → Results.
3. Test lỗi: sai l/m, góc ngoài miền, Timer trước release, đổi tham số khi timing, Retry, Restart có xác nhận, thiếu trial, double Submit, refresh/storage fault.
4. Test logic data không mất confirmed record, UI số đo/đồ thị dùng đúng đơn vị, Graph lỗi không làm mất Table.
5. Test một browser/môi trường hỗ trợ; ghi version thật. Không tự tuyên bố pass hết danh sách browser trong Vision nếu chưa kiểm tra.
6. Ghi bug đầy đủ reproduce/expected/actual/severity/owner/evidence, người code sửa rồi Linh retest.

**Bàn giao:** test cases, log/screenshot, bug links, test summary; các test P0 đã retest.

**Done khi:** Test Report có chứng cứ, không lỗi P0 chưa xử lý, Khôi có thể dựa vào đó để nghiệm thu.

### **SCRUM-24 — KHÔI — Chốt phạm vi một lần, nghiệm thu bằng chứng (P0)**

1. Đọc 00_KHOI_CHI_CAN_CHOT_9_DONG.md, chọn K1–K9 trong comment **một lần**; nếu khác chỉ ghi ID và quyết định thay thế.
2. Không vẽ diagram hay chọn interface. **Phúc phải tổ chức review kỹ thuật với Huy/Bảo/Linh**.
3. Dùng Definition of Done của SCRUM-17 và test của SCRUM-23 để phản hồi theo section/step + lỗi + expected + owner.
4. Tự làm một demo: Library → Pendulum → 6 trial → Results hoặc ghi đúng phần nào Blocked.
5. Lập bảng PA3 outputs: UC / SAD / Class / DB / Code v1 / Weekly; mỗi dòng có version, reviewer, evidence.
6. Khi không đạt, trả về owner thay vì tự sửa tài liệu.

**Bàn giao:** comment baseline, acceptance checklist, danh sách lỗi/owner, đánh giá Build 1, PA3 submission inventory.

**Done khi:** các hạng mục có bằng chứng và reviewer, không có tuyên bố chức năng chưa có code là hoàn thành.

### **SCRUM-25 — KHÔI — Weekly Reports, ghi đóng góp thật (P1)**

1. Tổng hợp việc của tuần từ Jira, PR, docs, tests; tách Estimated và Actual hours.
2. Mỗi người ghi file/commit cụ thể và tự xác nhận công sức, không dùng Fibonacci points làm giờ thực tế.
3. Viết Achievements, Issues and impacts, Next week’s goals đúng mẫu.
4. Trong phần contributions, nêu rõ **Phúc viết SAD**, **Bảo solver/test**, **Huy UI**, **Linh schema/test**, **Khôi review/coordination** – kèm link chứng cứ từng người.

**Bàn giao:** Weekly Reports v mới, lịch sử sửa, contribution evidence.

**Done khi:** không còn dòng “all members contributed equally”; báo cáo phản ánh cả các vấn đề và rework thực tế.

### **Ba checkpoint để chạy song song (không chờ Khôi nhắc)**

| Mốc                                    | Mỗi người tự nộp                                                                   | Phúc/Khôi làm gì                                                                   |
| -------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Checkpoint 1 — Contracts**           | Bảo: solver input/output; Huy: UI commands; Linh: data schema.                     | Phúc tổng hợp interface matrix và gửi lại mọi người comment; Khôi chỉ duyệt K1–K9. |
| **Checkpoint 2 — SAD + Running Slice** | Phúc: C4/UML + tích hợp 3D; Bảo: solver/tests; Huy: Guided UI; Linh: storage/test. | Review chéo Huy ↔ Phúc, Bảo ↔ Phúc, Linh ↔ Huy; sửa lỗi đúng owner.                |
| **Checkpoint 3 — Acceptance**          | Mỗi owner: file/PR/video/test log + known limitations + actual time.               | Khôi tự chạy demo và kiểm tra 6 đầu ra PA3; chỉ Done nếu đủ chứng cứ.              |

**Đối với hạn PA3 nội bộ 15/11:** Nếu không đủ thời gian, cắt **chức năng ngoài Build 1**, không cắt tài liệu/sơ đồ/độ chính xác một cách âm thầm; ghi rõ tính năng nào Designed/Future thay vì giả Done.

### **Mẫu comment phản hồi chất lượng, để Khôi không phải viết lại**

```
[REVIEW REQUIRED]

File / issue / section: <SAD v1.1 §4.3, Fig. 4.5>

Observed: <hình không có mũi tên data/đơn vị, chưa biết ai cập nhật state>

Expected: <vẽ rõ From/To/Payload/Protocol/Response, giải thích state owner>

Owner to fix: <Phúc>

Supporting reviewer: <Bảo for physics, Linh for data>

Evidence expected: <new diagram + interface matrix + link commit>
```