# UI Design - Option B

Ba ảnh chính nằm ngay trong thư mục này:

1. `01 - Thu vien.png`: chủ đề bên trái; tìm kiếm và bộ sưu tập bên phải; danh sách 17 thí nghiệm cuộn bên trong một khung.
2. `02 - Guided Con lac.png`: cảnh phòng thực hành phía trên; bàn ngang gồm hướng dẫn, điều kiện thí nghiệm và đồng hồ phía dưới.
3. `03 - Ket qua.png`: các tab Tổng quan / Chiều dài / Khối lượng / Góc ban đầu / Công thức; hai lượt đo bên nhau và tiến độ trả lời bên phải.

Mở [source/index.html](source/index.html) trực tiếp bằng Chrome hoặc Edge để thử prototype. Không cần cài thêm thư viện hay chạy server cho bản B. Thanh đầu trang cho phép chuyển giữa ba màn để review thiết kế. Các nút chuyển màn này phục vụ prototype, không thay thế bước Introduction hoặc quy tắc khóa trong ứng dụng thực tế.

Tìm kiếm có dấu/không dấu, bộ lọc chủ đề, lọc thí nghiệm sẵn sàng, khay Thước/Đồng hồ, chuyển tab và tiến độ trả lời có thể thao tác. Nộp chỉ mở khi đủ câu trả lời; không tự chấm trong prototype.

## Giới hạn của bản thiết kế

- Đây là prototype bố cục riêng, không phải chế độ B đã tích hợp vào ứng dụng React.
- Cảnh phòng là ảnh chụp từ renderer 3D hiện có của option A, không phải engine 3D mới. Đồng hồ 1,20 s và trạng thái đang đo là dữ liệu minh họa cố định; nút T/nút đồng hồ chỉ minh họa chuyển trạng thái giao diện.
- Sáu hàng kết quả dùng bộ số liệu demo giống ảnh option A. Số liệu không phải bằng chứng thực hành của học sinh. `1,800 s` được hiển thị làm tròn từ t/N, bao gồm t = 17,999 s ở lượt 3.
- Không bổ sung solver, công thức chấm, API, live AI, cơ chế mở khóa hay xuất PDF. Khi triển khai, UI cần nhận dữ liệu và kết quả đánh giá từ các module hiện có, gồm phần của Bao.
- Chưa có xác nhận duyệt UX/physics/traceability. Ngôn ngữ hiển thị là tiếng Việt theo quyết định của chủ phần việc; việc dịch toàn bộ option B sang tiếng Anh chưa được triển khai.

## Nguồn và kiểm tra

- Danh mục lấy từ 17 thẻ hiện có, đối chiếu [UC v2.3](../Project%20Assignments/PA3/03_UseCase_Specs/PhysiX_UseCase_Specs.md).
- Bộ sáu lượt theo UC: l = 0,50/1,00 m; m = 50/200 g; góc = 10°/5°; giữ các yếu tố còn lại theo từng cặp.
- Kiểm tra browser Chrome: 17 thẻ, bộ lọc nhiệt học 5 thẻ, tìm kiếm không dấu, cuộn trong khung, chuyển màn, chọn dụng cụ, năm tab kết quả, tiến độ nhóm câu trả lời và không tràn trang ở 1600×1000 / 1366×900. Ảnh chính chụp ở 1600×1000.
- Script tái tạo: chạy ứng dụng ở `http://127.0.0.1:5173`, rồi chạy `node scripts/capture-ui-option-b.mjs` từ `physix-platform`. Script tạo lại danh mục/ảnh phòng/ba ảnh màn hình; source HTML/CSS/JS giữ nguyên.

Nội dung mô tả và ảnh của cả hai phương án được gom tại [UI Design](<../UI Design.md>).

## Lịch sử sửa đổi

| Ngày | Phiên bản | Nội dung | Trạng thái |
| --- | --- | --- | --- |
| 2026-11-15 | B.1 | Dựng ba màn option B theo bố cục đã thống nhất với chủ phần việc; chụp ảnh và kiểm tra tương tác prototype. | Bản nháp để Huy review; Bao kiểm tra physics/units, Linh kiểm tra truy vết, Khoi duyệt UX. |
