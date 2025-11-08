"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header(){
  const pathname = usePathname() || '/'

  const baseLinkClass = 'text-sm hover:text-gray-900'
  const inactiveClass = 'text-gray-600'
  const activeClass = 'text-pink-600 font-semibold'

  return (
    <header className="bg-white shadow-sm">
      <div className="container py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold">Quiz Match UEH</div>
          <div className="text-sm text-gray-500">Kết nối hỗ trợ thi</div>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/" className={`${baseLinkClass} ${pathname === '/' ? activeClass : inactiveClass}`}>Home</Link>
          <Link href="/tasks/new" className={`${baseLinkClass} ${pathname.startsWith('/tasks') ? activeClass : inactiveClass}`}>Tạo yêu cầu</Link>
        </nav>
      </div>
    </header>
  )
}
