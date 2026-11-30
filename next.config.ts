import type { NextConfig } from "next";

const noIndexHeader = {
  key: "X-Robots-Tag",
  value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
};

const nextConfig: NextConfig = {
  // The dev server is opened at the LAN address, not localhost.
  allowedDevOrigins: ["192.168.1.99"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [noIndexHeader],
      },
    ];
  },
};

export default nextConfig;
