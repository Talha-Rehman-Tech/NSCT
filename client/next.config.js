/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const rawUrl = process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const serverUrl = rawUrl.replace(/\/+$/, '');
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
