/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // Bundle the PDF.js worker as a static asset and serve same-origin
    config.module.rules.push({
      test: /pdf\.worker\.(min\.)?mjs$/,
      type: 'asset/resource'
    });
    return config;
  }
};
export default nextConfig;
