import { IBM_Plex_Sans_Condensed, IBM_Plex_Sans_KR } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HashHistory } from '@/components/hash-history'
import React from 'react'
import { Metadata } from 'next'
import { generateWebSiteSchema } from '@/lib/json-ld-schema'
import { themeScript } from '@/lib/theme'
import { GoogleAdsense } from '@/components/GoogleAdsense'

// 한글 글꼴은 굵기마다 파일이 따로라 쓰는 굵기만 받는다. 줄이거나 늘리면 tailwind.config.ts 의 fontWeight 도 맞춘다
const plexKr = IBM_Plex_Sans_KR({
  // 켜 두면 한글 조각 188개를 모든 화면에서 미리 받는다. 끄면 화면에 나온 글자의 조각만 받는다
  preload: false,
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-plex-kr',
})

// 목록과 그래프의 큰 숫자
const plexCondensed = IBM_Plex_Sans_Condensed({
  subsets: ['latin'],
  weight: ['600'],
  display: 'swap',
  variable: '--font-plex-condensed',
})

// 메타데이터 설정
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'https://investment.advenoh.pe.kr';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Frank's Investment Blog",
    template: "%s | Frank's Investment Blog"
  },
  description: '투자에 대한 깊이 있는 인사이트와 실전 경험을 공유하는 전문 금융 블로그입니다.',
  keywords: ['투자', '주식', 'ETF', '채권', '펀드', '금융', '재테크'],
  // 화면마다 자기 주소로 풀린다
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: baseUrl,
    siteName: "Frank's Investment Blog",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' }
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' }
  },
  robots: {
    index: true,
    follow: true,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // themeScript 가 하이드레이션 전에 dark 클래스를 붙이므로 서버 HTML 과 다를 수 있다
    <html lang="ko" className={`${plexKr.variable} ${plexCondensed.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="naver-site-verification" content="531df30d4cd2fb3d7c5735bf081e668dca05794c" />
        <meta name="msvalidate.01" content="6B5D48FAB4AC7D1E78A51352B904624B" />
        <link rel="icon" href="/favicon.ico" />

        {/* Google AdSense */}
        <GoogleAdsense />

        {/* JSON-LD Schema - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebSiteSchema())
          }}
        />

        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-DWDKCB9644"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-DWDKCB9644');
            `
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <HashHistory />
      </body>
    </html>
  )
}
