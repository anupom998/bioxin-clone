// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bioxin.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
