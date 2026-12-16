import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/designers',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/designers/:path*',
        destination: '/about',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
