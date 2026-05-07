import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JiwaPath — Perjalanan Menuju Jiwa yang Utuh',
  description: 'Platform konten self-development spiritual & emosional. Video, audio, meditasi, dan program terstruktur untuk transformasi diri.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
