import type { Metadata, Viewport } from 'next'
import { Noto_Sans_SC, Playfair_Display } from 'next/font/google'

import './globals.css'

const _notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
})

const _playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: '耀光科技 - 专业红光理疗设备',
  description: '耀光科技致力于为您提供专业级红光理疗产品，以科学为基础，助力您的健康与美丽。',
}

export const viewport: Viewport = {
  themeColor: '#141414',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${_notoSansSC.variable} ${_playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
