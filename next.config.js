/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  outputFileTracingRoot: __dirname,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
