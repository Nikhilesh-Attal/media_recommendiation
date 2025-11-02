/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true, // ✅ make sure app directory is enabled
  },
};

module.exports = nextConfig;
