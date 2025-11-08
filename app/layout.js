import './globals.css'

export const metadata = {
  title: 'Quiz Match UEH',
  description: 'Quiz Match UEH',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
