import withPWAInit from "next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  // Next does not serve this file: a 404 in the precache list stops the whole service worker.
  buildExcludes: [/app-build-manifest\.json$/],
  disable: process.env.NODE_ENV === "development"
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a production check build run next to `next dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default withPWA(nextConfig);
