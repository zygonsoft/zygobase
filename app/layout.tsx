import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ZYGOBASE Services',
  description: '24x7 remote DBA for Oracle, SQL Server, PostgreSQL, and MongoDB. Monitoring, HA/DR, tuning, and cloud migrations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="body-bg min-h-screen">{children}</body>
    </html>
  )
}
