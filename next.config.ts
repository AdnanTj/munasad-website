import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones/tablets on the same Wi-Fi use the dev server (e.g. http://192.168.0.134:3000).
  // Development only — has no effect on the live site.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: {
    // Project images are uploaded to Cloudinary from the admin panel.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
