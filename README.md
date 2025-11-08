# UEH_Quiz_Match

UEH_Quiz_Match là một web app mục tiêu hỗ trợ sinh viên UEH luyện tập qua các cuộc thi/trắc nghiệm, lưu lại kết quả đã tham gia và giúp sinh viên rèn luyện đều đặn hơn.

Mục tiêu
- Hỗ trợ sinh viên tham gia các hoạt động ôn luyện và thi thử.
- Lưu lại kết quả của các cuộc thi/sự kiện đã tham gia để theo dõi tiến độ.
- Cung cấp giao diện thân thiện, dễ thao tác cho học sinh/sinh viên.

Tính năng chính
- Trang chủ/giới thiệu, hướng dẫn sử dụng.
- Tạo bài/đăng ký tham gia (tasks/quizzes).
- Tải lên chứng minh/ảnh (upload proof).
- Gửi email/ thông báo (mailer).
- Thanh toán/VNPAY QR tĩnh (nếu cần cấu hình receiver).
- Lấy danh sách cuộc thi từ nguồn ngoài (proxy API) và lưu vào DB.

Tech stack
- Frontend/Server: Next.js 13 (App Router)
- Styles: Tailwind CSS (+ DaisyUI)
- Database: MongoDB (Mongoose)
- Backend: Node.js (API routes trong Next)
- Others: fetch API, optional VNPay integration, mailer utility (SMTP)

Yêu cầu trước khi chạy
- Node.js v16+ (hoặc phiên bản tương thích với Next.js đang dùng)
- Một cluster MongoDB hoặc Atlas URI
