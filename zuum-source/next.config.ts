import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 'standalone' is useful for Docker/VPS. Comment out for Vercel/Netlify.
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
