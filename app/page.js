"use client";
import { useRouter } from "next/navigation";

export default function IntroPage() {
     const router = useRouter();
  return (
    <>
    <div className="intro-background">
      <section className="title-section">
        {/* Ký hiệu nền */}
        {/* <span className="absolute text-[10rem] text-purple-300/20 -z-10 select-none">
          ★
        </span> */}

        {/* Dòng trên */}
        <h1 className="text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600 drop-shadow-lg">
          CLAIRE
        </h1>

        {/* Dòng dưới */}
        <h2 className="text-2xl mt-2 tracking-widest text-gray-600 font-semibold">
          QUIZ MATCH UEH
        </h2>
      </section>

      <section className="intro-section">
        <div className="container intro-container">
            <h1 className="intro-title ">WELCOME TO QUIZ MATCH UEH</h1>
        
       
            <p className="intro-subtitle">
            Welcome các bạn đến với Quiz Match UEH, nơi kết nối thí sinh và người hỗ trợ một cách dễ dàng và hiệu quả.
          </p>
          <div className="love-card">
            <div className="love-card-header">
              <span className="love-card-title">Bạn muốn làm gì?</span>
              <div className="love-card-controls">
                <button>_</button>
                <button>□</button>
                <button>✕</button>
              </div>
            </div>
            <div className="love-card-body">
              <button className="love-btn"
              onClick ={() => router.push('/guide')}
              > Xem hướng dẫn

              </button>
              <button className="love-btn"
              onClick ={() => router.push('/tasks/new')}
              >Tham gia liền</button>
            </div>
          </div>
         
        </div>
      </section>
      </div>
    </>
  );
}
