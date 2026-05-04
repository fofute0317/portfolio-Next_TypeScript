import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/lib/LanguageContext'

export const metadata: Metadata = {
  title: '窪田徹也 | フルスタックエンジニア',
  description: 'フロント〜バックエンドまでまとめて対応できるフルスタックエンジニア。React / Next.js を中心に、WordPress・API 連携など幅広く対応。',
  keywords: ['フルスタックエンジニア', 'React', 'Next.js', 'TypeScript', 'WordPress', 'Web開発', '日本'],
  authors: [{ name: '窪田徹也' }],
  creator: '窪田徹也',
  publisher: '窪田徹也',
  robots: 'index, follow',
  metadataBase: new URL('https://kubota-tetsuya.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://kubota-tetsuya.vercel.app',
    title: '窪田徹也 | フルスタックエンジニア',
    description: 'フロント〜バックエンドまでまとめて対応できるフルスタックエンジニア。',
    siteName: '窪田徹也 ポートフォリオ',
  },
  twitter: {
    card: 'summary_large_image',
    title: '窪田徹也 | フルスタックエンジニア',
    description: 'フロント〜バックエンドまでまとめて対応できるフルスタックエンジニア。',
    creator: '@tetsuya_kubota',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="dark scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch (e) {
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
