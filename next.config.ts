import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones/tablets on the same Wi-Fi use the dev server (e.g. http://192.168.0.134:3000).
  // Development only — has no effect on the live site.
  // *.trycloudflare.com: temporary Cloudflare tunnel for previewing on a phone over any network.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.trycloudflare.com"],
  images: {
    // Project images are uploaded to Cloudinary from the admin panel.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
