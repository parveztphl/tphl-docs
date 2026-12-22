import type { NextConfig } from "next";

const basePath = "/v1/docs";

const nextConfig: NextConfig = {
  /* Existing config */
  reactStrictMode: false,
  cacheComponents: true,
  partialPrefetching: true,

  /* Deployment config */
  basePath,
  output: "standalone",

  async redirects() {
    return [
      {
        source: "/",
        destination: basePath,
        basePath: false,
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/openapi.yaml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/mobile/openapi.yaml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/tphl-team/openapi.yaml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },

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
