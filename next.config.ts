import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: the AVIF encoder hung on a photo in the Dubrovnik Eats build (2026-10-20).
  // deviceSizes cover CSS width x DPR for 360/390/430 phones and desktop.
  images: { formats: ["image/webp"], deviceSizes: [360, 390, 430, 640, 780, 860, 1080, 1280, 1600, 1920] },
  devIndicators: false,
  allowedDevOrigins: ["192.168.*.*"],
  // The Instagram-brand design (first built at /new) replaced the first design on 2026-12-02: one page with
  // /menu and /contact, so every old address lands on the right page. Ražanj was dropped: /razanj is a plain 404.
  async redirects() {
    return [
      { source: "/new", destination: "/", permanent: false },
      { source: "/new/:path*", destination: "/", permanent: false },
      { source: "/izlog", destination: "/", permanent: false },
      { source: "/izlog/menu", destination: "/menu", permanent: false },
      { source: "/izlog/contact", destination: "/contact", permanent: false },
      { source: "/izlog/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
