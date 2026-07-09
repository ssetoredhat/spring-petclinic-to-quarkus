import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for embedding in Spring Boot WAR
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  // Disable development indicators
  devIndicators: false,
};

export default nextConfig;
