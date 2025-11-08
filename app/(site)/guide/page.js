import Link from "next/link";
import ContestList from "../../../components/ContestList";
import styles from "./page.module.css";

export default function GuidePage() {
  return (
    <div className="style.container-fluid">
    <section className={styles.guideSection}>
      {/* Main Windows */}
      <div className={styles.mainWindow}>
        {/* NOSTALGIA_VIBES Window */}
        <div className={`${styles.nostalgiaWindow}`}>
          {/* Title Bar */}
          <div className="bg-pink-400 px-4 py-2 flex items-center justify-between border-b-4 border-pink-500">
            <span className="font-bold text-white text-lg tracking-wider">
              Claire 's '
            </span>
            <div className="flex gap-2">
              <button className="w-8 h-8 bg-white border-2 border-pink-500 rounded hover:bg-pink-200">
                _
              </button>
              <button className="w-8 h-8 bg-white border-2 border-pink-500 rounded hover:bg-pink-200">
                □
              </button>
              <button className="w-8 h-8 bg-white border-2 border-pink-500 rounded hover:bg-pink-200">
                ✕
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <div className="bg-pink-200 p-3 border-b-4 border-pink-300">
            <div className="grid grid-cols-5 gap-2 max-w-sm">
              {["⭐", "🖼️", "T", "⭐", "✏️", "▶️", "👁️", "🖌️", "🎨", "🔍"].map(
                (icon, i) => (
                  <button
                    key={i}
                    className="bg-pink-300 hover:bg-pink-400 border-3 border-pink-500 rounded p-3 text-xl transition-colors shadow"
                  >
                    {icon}
                  </button>
                )
              )}
            </div>
            <div className="flex gap-2 mt-3">
              <div className="w-12 h-12 bg-yellow-400 border-3 border-yellow-600 rounded shadow"></div>
              <div className="w-12 h-12 bg-blue-400 border-3 border-blue-600 rounded shadow"></div>
            </div>
            <div className="mt-2">
              <div className="h-8 bg-gradient-to-r from-blue-400 to-blue-300 border-3 border-blue-500 rounded shadow"></div>
            </div>
          </div>

          {/* Canvas */}
          <div className={styles.canvasWrap}>
            <div className="relative">
              <div className={styles.descriptionArea}>
                <h1 className="text-3xl font-bold mb-4">Hướng dẫn sử dụng</h1>
                <p className="mb-4">
                  Vui lòng đọc hướng dẫn sử dụng trước khi đăng ký tham gia các
                  bạn nhé!. Đây là các bước thực hiện để tạo yêu cầu hỗ trợ thi
                  trên Quiz Match UEH:
                </p>
                <div className="space-y-2">
                  <p>
                    <strong>Bước 1:</strong> Nhấn{" "}
                    <span className="font-semibold text-blue-600">
                      "Tạo yêu cầu"
                    </span>{" "}
                    để mở form. Nếu chưa rõ quy trình, vui lòng đọc kỹ hướng dẫn
                    này trước.
                  </p>

                  <p>
                    <strong>Bước 2:</strong> Điền đầy đủ và chính xác các{" "}
                    <span className="font-semibold">thông tin cá nhân</span> và{" "}
                    <span className="font-semibold">yêu cầu hỗ trợ thi</span>.
                  </p>

                  <p>
                    <strong>Bước 3:</strong> Kiểm tra kỹ thông tin trước khi gửi
                    để tránh sai sót.
                  </p>

                  <p>
                    <strong>Bước 4:</strong> Nhấn nút{" "}
                    <span className="font-semibold text-blue-600">
                      "Lưu thông tin cá nhân"
                    </span>{" "}
                    để thuận tiện cho các lần sau, không cần nhập lại.
                  </p>

                  <p>
                    <strong>Bước 5:</strong> Sau khi gửi, bạn sẽ nhận{" "}
                    <span className="font-semibold text-green-600">
                      xác nhận và hướng dẫn tiếp theo
                    </span>{" "}
                    qua email hoặc số điện thoại đã cung cấp.
                  </p>

                  <p>
                    <strong>Bước 6:</strong> Upload minh chứng và chọn người
                    nhận để nhận{" "}
                    <span className="font-semibold text-pink-600">
                      QR VNPay
                    </span>
                    .
                  </p>
                  
                </div>

                <div className="mt-6 flex gap-4">
                  <Link href="/tasks/new" className="btn btn-primary">
                    Về trang tạo yêu cầu
                  </Link>
                  <Link href="/" className="btn btn-outline">
                    Quay về Home
                  </Link>
                   <Link href="/tasks/contest" className="btn btn-primary">
                Danh sách cuộc thi
                  </Link>
                </div>
              </div>
              <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2">
                <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
                <div
                  className="absolute top-1/2 right-1/4 w-2 h-2 bg-blue-200 rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-yellow-300 rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-200/30 to-yellow-200/30"></div>

              {/* Selection handles */}
              <div className="absolute -top-2 -left-2 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm"></div>
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm"></div>
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm"></div>
              <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm"></div>
            </div>
          </div>

          {/* Bottom Scrollbar */}
          <div className="px-4 pb-4">
            <div className="h-6 bg-gray-200 border-3 border-gray-400 rounded flex items-center">
              <button className="px-2 bg-blue-300 border-r-2 border-gray-400">
                ◀
              </button>
              <div className="flex-1 relative">
                <div className="absolute left-1/3 top-0 bottom-0 w-1/4 bg-yellow-400 border-2 border-yellow-600"></div>
              </div>
              <button className="px-2 bg-blue-300 border-l-2 border-gray-400">
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* ✅ Đóng col-span-7 */}
      {/* ✅ thêm khu vực mô tả dưới đây */}
      {/* ✅ đóng grid */}
    </section>
    </div>
  );
}
