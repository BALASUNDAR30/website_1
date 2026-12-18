import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Pin the project root so a stray lockfile in a parent folder is not mistaken for it.
  turbopack: { root: path.resolve(__dirname) },
  async redirects() {
    return [
      { source: "/founder", destination: "/about", permanent: true },
      { source: "/team", destination: "/about#how-i-work", permanent: true },
    ];
  },
  // Dev only: let the dev server work when opened by 127.0.0.1 or a local network IP
  // (otherwise Next blocks its scripts and the page loads without any interactivity).
  allowedDevOrigins: ["127.0.0.1", "10.*.*.*", "192.168.*.*", "172.*.*.*"],
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75] },
};

export default nextConfig;
