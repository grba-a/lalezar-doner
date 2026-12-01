import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: the AVIF encoder hung on a photo in the Dubrovnik Eats build (2026-10-20).
  // deviceSizes cover CSS width x DPR for 360/390/430 phones and desktop.
  images: { formats: ["image/webp"], deviceSizes: [360, 390, 430, 640, 780, 860, 1080, 1280, 1600, 1920] },
  devIndicators: false,
  allowedDevOrigins: ["192.168.*.*"],
  // Izlog was chosen on 2026-12-01 and now lives at the root; old /izlog links keep working.
  // Ražanj was dropped, so /razanj is a plain 404.
  async redirects() {
    return [
      { source: "/izlog", destination: "/", permanent: false },
      { source: "/izlog/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
