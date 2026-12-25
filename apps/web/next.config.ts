import "./src/env";
import type { NextConfig } from "next";

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [{ source: "/team", destination: "/#about", permanent: true }];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
