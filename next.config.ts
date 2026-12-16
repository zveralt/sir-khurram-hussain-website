import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second build run without touching the dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  async redirects() {
    return [
      { source: "/teaching-philosophy", destination: "/philosophy", permanent: true },
      { source: "/courses", destination: "/courses/o-level-islamiyat-2058", permanent: false },
      { source: "/store", destination: "/courses/o-level-islamiyat-2058", permanent: false },
      { source: "/resources", destination: "/library", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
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
