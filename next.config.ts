import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // อนุญาตรูปจากเว็บเดิมของคลินิก
        protocol: "https",
        hostname: "debeauclinic.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        // www → โดเมนหลัก ให้ Google เห็นเว็บแค่ชุดเดียว
        source: "/:path*",
        has: [{ type: "host", value: "www.debeauclinic.com" }],
        destination: "https://debeauclinic.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

// ให้ `next dev` เข้าถึง Cloudflare bindings ได้
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
