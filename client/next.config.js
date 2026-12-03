/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: process.env.DOCKER_BUILD === 'true' ? 'standalone' : undefined,
  async rewrites() {
    const rawUrl =
      process.env.INTERNAL_SERVER_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      process.env.NEXT_PUBLIC_SERVER_URL ||
      (process.env.NODE_ENV !== 'production' ? 'http://localhost:5000' : '');
    const serverUrl = rawUrl.replace(/\/+$/, '');
    if (!serverUrl) return [];
    return [
      {
        source: '/api/v1/:path*',
        destination: `${serverUrl}/api/v1/:path*`,
      },
      {
        source: '/health/:path*',
        destination: `${serverUrl}/health/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
