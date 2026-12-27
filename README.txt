WEBSITE THIỆP MỜI TỐT NGHIỆP — THIÊN TOÀN

CÁCH XEM
- Giải nén ZIP.
- Mở index.html bằng Chrome hoặc Safari.
- Website gồm 7 trang. Không thể cuộn để tự sang trang; dùng các nút điều hướng.
- Riêng trang 1 phải nhấn vào phong thư để mở màn và sang trang 2.

CÁCH ĐỔI TÊN KHÁCH MỜI RIÊNG CHO TỪNG BẢN
1. Mở file script.js bằng VS Code hoặc TextEdit (nếu dùng TextEdit, chọn Format > Make Plain Text).
2. Tìm dòng:
   const guestName = "[Tên khách mời]";
3. Đổi thành tên muốn mời, ví dụ:
   const guestName = "Minh Anh";
4. Lưu file. Đường link website đó sẽ hiển thị tên Minh Anh.
5. Muốn tạo bản cho người khác, đổi tên trong dòng trên rồi đăng tải lại website.

CÁCH DÙNG MỘT LINK CHUNG VỚI TÊN KHÁCH TRÊN LINK
Có thể giữ guestName mặc định và gửi link dạng:
https://ten-website.netlify.app/?to=Minh%20Anh
Tên sau ?to= sẽ hiện trên thư mời. Dấu cách trong tên dùng %20.

CÁC TRANG
1. Bìa: Lễ tốt nghiệp, Thiên Toàn, ngày 10.01.2027; nhấn phong thư để mở.
2. Thư mời: cá nhân hóa tên khách mời.
3. Thông tin buổi lễ: địa điểm trường, gửi xe cổng 17, Nhà Hiệu bộ/Hội trường; có nút Open Map.
4. Album 2 ảnh trống: thay ảnh tùy ý.
5. Album 3 ảnh: đã có sẵn 3 ảnh tốt nghiệp.
6. Album 6 ảnh trống: thay ảnh tùy ý.
7. Liên hệ: Thiên Toàn và Hữu Thắng; số điện thoại có thể nhấn để gọi.

CÁCH THÊM ẢNH VÀO Ô TRỐNG
- Chép ảnh vào thư mục assets.
- Mở index.html, tìm PHOTO 01 / ADD PHOTO 01.
- Thay khối <div class="empty-photo">...</div> bằng:
  <img src="assets/ten-anh.jpg" alt="Mô tả ảnh">
- Lưu lại. Có thể chỉnh tên file theo ảnh thật.

ĐĂNG NETLIFY
- Đăng nhập https://app.netlify.com/drop
- Kéo nguyên thư mục đã giải nén (có index.html, styles.css, script.js và assets) vào trang.
- Netlify tạo link website công khai.
