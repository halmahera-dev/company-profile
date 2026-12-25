import "./src/env";
import type { NextConfig } from "next";

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  experimental: {
    agentUpgrade: "security",
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/team", destination: "/#about", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/:path((?!en/|en$|id/|id$|_next/).*)", destination: "/en/:path" }];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
