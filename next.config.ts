import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Required in Next.js 16 — unrestricted quality access is disallowed
    qualities: [25, 50, 75, 100],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days
  },
};

export default nextConfig;
