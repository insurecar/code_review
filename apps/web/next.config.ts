import type { NextConfig } from "next";

const apiBaseUrl = (
  process.env.API_INTERNAL_URL ?? "http://127.0.0.1:4001"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiBaseUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
