import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static Export 모드 활성화
  output: 'export',

  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'investment.advenoh.pe.kr',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    optimizePackageImports: [
      '@radix-ui/react-icons',
      'lucide-react',
      'react-icons',
      '@radix-ui/react-slot',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-select',
      '@radix-ui/react-tabs',
      '@radix-ui/react-toast',
    ],
  },
  // Turbopack 설정 (Next.js 16 기본)
  turbopack: {},
  typescript: {
    ignoreBuildErrors: true,
  },
  // 성능 최적화
  compress: true,
  poweredByHeader: false,
  generateEtags: false,

  // NOTE: headers는 static export (output: 'export')에서 적용되지 않음
  // 헤더는 Cloudflare Workers 정적 자산이 읽는 cloudflare/_headers 에서 설정한다 (배포 때 out/ 으로 복사)
};

export default nextConfig;
