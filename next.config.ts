
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Existing config */
  reactStrictMode: false,
  cacheComponents: true,
  partialPrefetching: true,

  /* Deployment config */
  basePath: "/v1/docs",
  output: "standalone",

  /* Existing Turbopack config */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
