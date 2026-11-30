/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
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
