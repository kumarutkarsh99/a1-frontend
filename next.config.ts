import type { NextConfig } from "next";

const redirects = require('./redirects.json'); 

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
      },
    ],
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
  
  async redirects() {
    return redirects;
  },
};

export default nextConfig;