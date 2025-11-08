"use client"
import { useEffect } from 'react'

function rand(min, max) {
  return Math.random() * (max - min) + min
}

export default function Hearts({ count = 14 }) {
  useEffect(() => {
    const wrap = document.querySelector('.hearts-wrap')
    if (!wrap) return

    function onMove(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * -10
      wrap.style.transform = `translateZ(0) rotateX(${y}deg) rotateY(${x}deg)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const hearts = Array.from({ length: count }).map((_, i) => {
    const x = Math.round(rand(5, 95))
    const y = Math.round(rand(5, 85))
    const s = (rand(0.6, 1.4)).toFixed(2)
    const d = (rand(6, 18)).toFixed(2)
    const rot = Math.round(rand(-25, 25))
    const delay = (rand(0, 6)).toFixed(2)
    return { x, y, s, d, rot, delay }
  })

  return (
    <div className="hearts-wrap" aria-hidden="true">
      {hearts.map((h, idx) => (
        <svg
          key={idx}
          className="heart"
          style={{
            left: `${h.x}%`,
            top: `${h.y}%`,
            transform: `translate3d(-50%,-50%,0) scale(${h.s}) rotate(${h.rot}deg)`,
            animationDuration: `${h.d}s`,
            animationDelay: `${h.delay}s`,
            opacity: 0.9 - (idx % 5) * 0.08,
          }}
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 21s-7.5-4.35-9.19-6.03C1.34 12.85 2.12 8.5 5.5 6.5 7.2 5.5 9.44 6 10.5 7.5c1.06-1.5 3.3-2 5-1 3.38 2 4.16 6.35 2.69 8.47C19.5 16.65 12 21 12 21z" fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}
