import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/overwinter", destination: "/overwinter/index.html" }];
  },
};

export default nextConfig;
