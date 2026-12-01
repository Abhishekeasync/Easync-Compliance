import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@easync/shared"],
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
