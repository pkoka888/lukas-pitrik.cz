import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    css: {
      lightningcss: false,
    },
  },
};

export default nextConfig;
