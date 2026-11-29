# UI Design

> Historical PA3 design alternatives. The current PA4 final selection and usability evaluation are in [PhysiX_UI_Design.docx](<Project Assignments/PA4/PA4-Group04/PhysiX_UI_Design.docx>), indexed in the [PA4 document register](<Project Assignments/PA4/README.md>).

**PhysiX - Group 04 - PA3, phần e: Design User Interface**

**Phạm vi:** ba màn chính, mỗi màn hai phương án: Thư viện → Guided Con lắc → Kết quả. Ngôn ngữ hiển thị tiếng Việt theo yêu cầu chủ phần việc. Bản này ghi nhận các đề xuất thiết kế; không tuyên bố đã được giáo viên hoặc nhóm phê duyệt.

| Màn hình | Use case | Phương án A | Phương án B |
| --- | --- | --- | --- |
| Thư viện | UC02 | Chủ đề nằm ngang, lưới thẻ trên trang cuộn dài. | Chủ đề bên trái, danh sách cuộn trong một khung bên phải. |
| Guided Con lắc | UC03.1.2 | Hướng dẫn và công cụ nổi ở hai bên cảnh 3D. | Cảnh phía trên, bàn thao tác ngang phía dưới. |
| Kết quả Con lắc | UC03.1.4 | Một trang cuộn: số liệu → so sánh → bốn nhóm kết luận. | Tab theo nội dung khảo sát, cột tiến độ trả lời cố định bên phải. |

## 1. Thư viện thí nghiệm

### Phương án A - Lưới thẻ trên trang cuộn

![Thư viện phương án A](<UI Design - Option A/01 - Thu vien.png>)

**Mục đích:** giúp người học khám phá và chọn thí nghiệm.

**Hiển thị:** tìm kiếm; các tag chủ đề nằm ngang; tùy chọn chỉ hiện thí nghiệm có thể thực hiện; 17 thẻ với hình dụng cụ, tên, mô tả và trạng thái. Ảnh chụp toàn trang nên dài hơn một khung nhìn.

**Cách sử dụng:** nhập từ khóa hoặc chọn chủ đề; cuộn trang để xem thêm; mở giới thiệu thí nghiệm rồi bắt đầu Guided. Thí nghiệm chưa có mô phỏng được ghi rõ là sắp ra mắt.

**Điểm mạnh và cân nhắc:** xem được nhiều nội dung liên tục, cách dùng quen thuộc; thanh lọc có thể rời khỏi khung nhìn khi cuộn sâu.

### Phương án B - Chủ đề bên trái, bộ sưu tập trong khung

![Thư viện phương án B](<UI Design - Option B/01 - Thu vien.png>)

**Mục đích:** giúp lọc và duyệt bộ sưu tập mà không mất vị trí của bộ lọc.

**Hiển thị:** sidebar chủ đề có số lượng; một khung bên phải chứa ô tìm kiếm, bộ lọc khả dụng và lưới thẻ. Thanh đầu khung và sidebar giữ nguyên, chỉ phần danh sách thẻ cuộn. Có đủ 17 thí nghiệm trong dữ liệu, ảnh thể hiện phần đầu danh sách.

**Cách sử dụng:** chọn chủ đề bên trái; gõ tên có dấu/không dấu; cuộn trong khung để xem các thẻ tiếp theo. Thẻ con lắc dẫn sang màn thực hành trong prototype để review; luồng sản phẩm vẫn cần màn Introduction trước Guided.

**Điểm mạnh và cân nhắc:** chuyển chủ đề nhanh và giữ công cụ tìm kiếm trong tầm nhìn; sidebar chiếm một phần chiều rộng và vùng cuộn cần được nhận biết rõ.

## 2. Thực hành Guided Con lắc đơn

### Phương án A - Hai bảng nổi bên cảnh 3D

![Guided Con lắc phương án A](<UI Design - Option A/02 - Guided Con lac.png>)

**Mục đích:** hướng dẫn thao tác từng bước trong không gian thực hành 3D.

**Hiển thị:** tiến trình sáu lượt đo ở trên; bảng hướng dẫn đã mở ở trái; cảnh con lắc ở giữa; điều kiện và đồng hồ đã mở bên phải; Open Lab bị khóa ở góc dưới phải. Ảnh ghi lại trạng thái đang đo với đồng hồ 1,20 s.

**Cách sử dụng:** đặt đúng chiều dài và khối lượng; chuẩn bị, kéo rồi thả quả nặng. Bắt đầu đồng hồ bằng T khi quả nặng qua mốc cân bằng từ trái sang phải và đếm 0. Đếm các lần trở lại cùng chiều, nhấn T tại lần thứ 10 để dừng; xem lại rồi xác nhận hoặc đo lại. Trong khi đo, các thao tác thí nghiệm khác bị khóa.

**Điểm mạnh và cân nhắc:** cảnh 3D là trọng tâm, hướng dẫn gần dụng cụ; các bảng mở rộng che một phần cảnh và cần kiểm soát chiều cao.

### Phương án B - Cảnh phía trên, bàn thao tác phía dưới

![Guided Con lắc phương án B](<UI Design - Option B/02 - Guided Con lac.png>)

**Mục đích:** gom hướng dẫn, điều kiện và đồng hồ thành một vùng thao tác dễ quan sát.

**Hiển thị:** tiến trình sáu lượt đo; cảnh phòng và bộ con lắc phía trên; khay Thước/Đồng hồ ở mép cảnh. Bàn dưới chia ba vùng: hướng dẫn bước hiện tại, chiều dài/khối lượng/góc thả và đồng hồ lớn với phím T. Các ô chỉnh bị khóa trong trạng thái đang đo. Open Lab vẫn là lựa chọn phụ ở góc dưới phải, kèm điều kiện mở khóa.

**Cách sử dụng:** điều chỉnh bằng các ô chính xác trước khi đo, thao tác trực tiếp với quả nặng trong bản triển khai, rồi dùng đồng hồ và hướng dẫn trên bàn. Chọn Thước để xem cách xác định chiều dài, chọn Đồng hồ để quay lại dụng cụ thời gian. Quy tắc bắt đầu/dừng, sáu lượt và ghi nhận giống phương án A.

**Điểm mạnh và cân nhắc:** hướng dẫn và dụng cụ nằm cùng một hàng, ít che cảnh; bàn dưới làm giảm chiều cao vùng 3D nên cần kiểm tra trên màn laptop.

**Giới hạn prototype B:** cảnh là ảnh từ renderer hiện có, đồng hồ 1,20 s là số minh họa cố định. T/nút đồng hồ chỉ minh họa chuyển trạng thái. Đây là thiết kế bố cục, không phải mô phỏng 3D thứ hai.

## 3. Kết quả thí nghiệm Con lắc

### Phương án A - Một trang cuộn, bốn nhóm chung bảng

![Kết quả phương án A](<UI Design - Option A/03 - Ket qua.png>)

**Mục đích:** giúp người học xem toàn bộ bằng chứng và tổng hợp kết luận trên một trang.

**Hiển thị:** bảng sáu lượt đo và đồ thị T theo l; ba cặp so sánh; bảng bốn nhóm kết luận: chiều dài, khối lượng, góc ban đầu và công thức. Hai lượt liên quan nằm bên cạnh nhận định; nhóm công thức dùng cả sáu lượt. Ảnh là trạng thái sau khi nộp thành công.

**Cách sử dụng:** xem số liệu/đồ thị; đối chiếu từng cặp; chọn Đúng/Sai và công thức rồi nộp. UI hiện kết quả đánh giá, sai lệch và trạng thái hoàn thành. Chỉ mở Open Lab khi đạt yêu cầu. Lượt thất bại có lựa chọn làm lại toàn bộ hoặc rời thí nghiệm; xuất báo cáo theo điều kiện của UC08.

**Điểm mạnh và cân nhắc:** dễ đối chiếu toàn bộ kết quả và xem lại; trang dài, người học cần cuộn để tới các nhóm kết luận và nút hành động.

### Phương án B - Tab theo câu hỏi khảo sát

![Kết quả phương án B](<UI Design - Option B/03 - Ket qua.png>)

**Mục đích:** giúp người học tập trung giải quyết từng nội dung thay vì xử lý toàn bộ trang dài.

**Hiển thị:** năm tab Tổng quan / Chiều dài / Khối lượng / Góc ban đầu / Công thức. Tab từng yếu tố đặt hai lượt cạnh nhau, kèm đồ thị so sánh, điều kiện giữ nguyên, tỉ số tham chiếu và nhận định. Cột phải luôn hiện tiến độ trả lời bốn nhóm, nút nộp và trạng thái Open Lab. Ảnh đang chọn tab Chiều dài, đã trả lời một trong bốn nhóm; dấu tick chỉ biểu thị đã trả lời, không phải kết luận đúng.

**Cách sử dụng:** xem bảng tổng quan hoặc chuyển từng tab; chọn câu trả lời, dùng nút Tiếp để sang nhóm kế. Câu trả lời được giữ khi đổi tab. Nút nộp chỉ bật khi trả lời đủ bốn nhóm. Khi tích hợp, giao diện nhận kết quả đánh giá từ logic thí nghiệm để hiện trạng thái đạt/thất bại; prototype không tự chấm hoặc mở khóa.

**Điểm mạnh và cân nhắc:** giảm lượng thông tin trên mỗi khung hình, tiến độ luôn rõ; cần đổi tab để xem lại toàn bộ bằng chứng. Không đổi tiêu chí đánh giá so với phương án A.

## Nguồn, giới hạn và bằng chứng

- Danh mục và quy trình: [Use-Case Specifications PA3 v2.3](<Project Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md>), đặc biệt UC02 và UC03.1.1–UC03.1.4. UC hiện dùng góc 10°/5° ở cặp cuối, thay quyết định 15° trước đó.
- Phương án A: [source và ghi chú thiết kế](docs/analysis-and-design/PhysiX_UI_Design_Build1.md). Đánh giá số liệu dùng module của Bao; phần chấm kết luận là bổ sung prototype, chưa được Bao duyệt.
- Phương án B: [mở prototype HTML](<UI Design - Option B/source/index.html>), [hướng dẫn và giới hạn](<UI Design - Option B/README.md>). Tìm kiếm, lọc, cuộn trong khung, đổi dụng cụ, tab và tiến độ trả lời có thể thử trực tiếp. Không có backend, solver hoặc live AI mới.
- Sáu lượt kết quả là dữ liệu demo của prototype, không phải bằng chứng thực hành/đánh giá học sinh. Ảnh option A có đủ dữ liệu do thao tác kiểm tra đồng hồ; B dùng lại các snapshot làm nội dung thiết kế.
- Ba ảnh B chụp ở 1600×1000; đã xem trực quan. Kiểm tra không tràn trang ở 1600×1000 và 1366×900. Khung danh sách và nội dung kết quả có vùng cuộn riêng.
- Các ảnh dài của A được giữ nguyên để thể hiện đầy đủ nội dung; khi đưa lên Word/Drive có thể chia ảnh thành các phần liên tiếp cùng một thiết kế để giữ chữ dễ đọc.

## Revision history

| Ngày | Phiên bản | Thay đổi | Review |
| --- | --- | --- | --- |
| 2026-11-15 | A.1–A.4 | Dựng phương án A và danh mục 17 thí nghiệm; có ghi chú riêng trong tài liệu UI Build 1. | Chưa có xác nhận duyệt. |
| 2026-11-15 | A.5 | Chụp lại Guided khi mở hai bảng và đồng hồ đang đo 1,20 s theo yêu cầu Huy. | Chủ phần việc yêu cầu ảnh này. |
| 2026-11-15 | B.1 | Dựng ba màn B theo bố cục đã thống nhất; thêm nguồn HTML/CSS/JS và gom cả hai phương án vào tài liệu UI Design. | Huy review; Bao kiểm tra physics/units; Linh kiểm tra traceability; Khoi duyệt UX. Chưa ghi nhận approval. |
