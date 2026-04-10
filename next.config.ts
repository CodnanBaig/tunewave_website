import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/career", destination: "/about/career", permanent: true }];
  },
};

export default nextConfig;
