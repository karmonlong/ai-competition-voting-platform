import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '@/components/providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI竞赛投票平台',
  description: '现代化AI竞赛投票网站 - 支持多媒体作品展示、实时投票、炫酷交互效果',
  keywords: 'AI竞赛,投票平台,多媒体展示,实时投票,人工智能',
  authors: [{ name: 'AI竞赛平台团队' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  openGraph: {
    title: 'AI竞赛投票平台',
    description: '现代化AI竞赛投票网站 - 支持多媒体作品展示、实时投票、炫酷交互效果',
    type: 'website',
    locale: 'zh_CN',
    siteName: 'AI竞赛投票平台',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI竞赛投票平台',
    description: '现代化AI竞赛投票网站 - 支持多媒体作品展示、实时投票、炫酷交互效果',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#4ade80',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}