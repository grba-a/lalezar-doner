import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: the AVIF encoder hung on a photo in the Dubrovnik Eats build (2026-10-20).
  // deviceSizes cover CSS width x DPR for 360/390/430 phones and desktop.
  images: { formats: ["image/webp"], deviceSizes: [360, 390, 430, 640, 780, 860, 1080, 1280, 1600, 1920] },
  devIndicators: false,
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
