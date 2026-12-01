import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  allowedDevOrigins: ['purse-conjuror-cold.ngrok-free.dev'],
  images: {
    remotePatterns: [new URL('https://img.clerk.com')],
  },
}

export default nextConfig
