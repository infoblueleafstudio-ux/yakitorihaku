/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // 開発サーバー用に一時的にコメントアウト
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { formats: ['image/avif', 'image/webp'] },
};

module.exports = nextConfig;
