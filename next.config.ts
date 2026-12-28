import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'beyliana-website.vercel.app' }],
        destination: 'https://beyliana.com/:path*',
        permanent: true,
      },
      { source: '/services', destination: '/sourcing', permanent: true },
    ];
  },
};

export default nextConfig;
