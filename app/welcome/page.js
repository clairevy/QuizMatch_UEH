import Link from "next/link";

export default function WelcomePage() {
  return (
    <section className="py-20">
      <div className="container">
        <h1 className="text-3xl font-bold mb-4">
          Chào mừng đến Quiz Match UEH
        </h1>
        <p className="mb-4">
          Chào mừng bạn đến với Quiz Match UEH, nơi kết nối thí sinh và người hỗ
          trợ một cách dễ dàng và hiệu quả.
        </p>
        <div className="flex gap-4">
          <Link href="/tasks/new" className="btn btn-primary">
            Tạo yêu cầu
          </Link>
          <Link href="/" className="btn btn-ghost">
            Về trang chủ
          </Link>
        </div>
      </div>
    </section>
  );
}
