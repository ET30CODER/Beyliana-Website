import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { inlineCss: true },
  async redirects() {
    return [{ source: '/services', destination: '/sourcing', permanent: true }];
  },
};

export default nextConfig;
