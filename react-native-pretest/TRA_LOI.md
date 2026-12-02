# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18A12
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào:

Nội dung văn bản người dùng nhập vào TextInput.

Sự kiện nhấn nút Lưu và nút Xóa.

Kết quả giao diện:

Tiêu đề: Ghi nhớ nhanh.

Ô nhập nội dung.

Nút Lưu và nút Xóa.

Hiển thị nội dung đã lưu.

Nếu chưa có nội dung thì hiển thị "Chưa lưu nội dung"

### 1.2. Các state và vai trò

inputText: Lưu nội dung người dùng đang nhập trong ô TextInput. State này thay đổi khi người dùng nhập hoặc xóa chữ.

savedText: Lưu nội dung đã được xác nhận bằng nút Lưu. State này dùng để hiển thị kết quả trên giao diện.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Người dùng nhập nội dung vào TextInput, ứng dụng cập nhật inputText thông qua onChangeText.

Khi nhấn Lưu:

Lấy nội dung từ inputText.

Sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối.

Kiểm tra nội dung sau khi xử lý.

Nếu nội dung rỗng thì giữ nguyên savedText.

Nếu nội dung hợp lệ thì cập nhật savedText bằng nội dung đã xử lý.

Khi nhấn Xóa:

Đặt inputText thành chuỗi rỗng.

Đặt savedText thành trạng thái ban đầu.

Giao diện hiển thị “Chưa lưu nội dung”.

### 1.4. Đầu vào không hợp lệ và cách xử lý

ình huống: Người dùng nhập toàn dấu cách, ví dụ "     " rồi nhấn Lưu.

Cách xử lý:

Sử dụng trim() để loại bỏ khoảng trắng.

Sau khi xử lý, chuỗi trở thành chuỗi rỗng.

Kiểm tra bằng điều kiện if (!text.trim()).

Không cập nhật savedText, giữ nguyên kết quả đã lưu trước đó.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@hoanghai0501/baikiemtra

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

increase() gọi hàm ngay khi component render.

Hàm increase làm cho count tăng lên.

Việc cập nhật state khiến component render lại.

Hàm tiếp tục được gọi khi render lại, có thể gây lỗi lặp render vô hạn (Too many re-renders).

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập rỗng, kết quả hiển thị "Chưa lưu nội dung".

**Hành động:**

Nhập Xin chào, nhấn nút Lưu

**Kết quả mong đợi:**

Hiển thị "Nội dung đã lưu: Xin chào"

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung "Xin chào"

**Hành động:**

Xóa nội dung trong ô nhập, để trống rồi nhấn Lưu

**Kết quả mong đợi:**

Kết quả cũ "Nội dung đã lưu: Xin chào" vẫn được giữ nguyên

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung "Xin chào"

**Hành động:**

Nhập 5 dấu cách vào ô nhập rồi nhấn Lưu

**Kết quả mong đợi:**

Kết quả cũ "Nội dung đã lưu: "Xin chào" vẫn được giữ nguyên

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung " Xin chào", kết quả đã lưu là "Nội dung đã lưu:  Xin chào".

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Ô nhập trở về rỗng và kết quả hiển thị "Chưa lưu nội dung"

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/hoanghai-bot206/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
