import type { NextConfig } from "next";

const isPreview = process.env.VERCEL_ENV === "preview";
const isDev = process.env.NODE_ENV === "development";
// The Vercel comment toolbar only runs on preview deployments.
const toolbar = isPreview ? " https://vercel.live" : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob:${isPreview ? " https://vercel.live https://vercel.com" : ""}`,
  `font-src 'self'${isPreview ? " https://vercel.live https://assets.vercel.com" : ""}`,
  `connect-src 'self'${isDev ? " ws:" : ""}${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
  `frame-src${isPreview ? toolbar : " 'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const COURSE = "/courses/o-level-islamiyat-2058";
const STUDENT_LOGIN = "https://aark-academy.learn360lms.com/";

const nextConfig: NextConfig = {
  // Lets a second build run without touching the dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  async redirects() {
    return [
      { source: "/teaching-philosophy", destination: "/how-he-teaches", permanent: true },
      { source: "/philosophy", destination: "/how-he-teaches", permanent: true },
      { source: "/expertise", destination: "/about", permanent: true },
      { source: "/contact", destination: "/book", permanent: true },
      { source: "/syllabus-map", destination: "/library#map", permanent: true },
      { source: "/courses", destination: COURSE, permanent: false },
      { source: "/store", destination: COURSE, permanent: false },
      { source: "/store/:slug", destination: COURSE, permanent: false },
      { source: "/resources", destination: "/library", permanent: false },
      // Students sign in on Aark Academy. The demo portal in src/app/portal is not public.
      { source: "/portal/:path*", destination: STUDENT_LOGIN, permanent: false },
    ];
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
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
