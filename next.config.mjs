/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep development and production artifacts separate during local verification.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // Fonts are loaded by the stylesheet; builds must not depend on Google access.
  optimizeFonts: false,
};

export default nextConfig;
