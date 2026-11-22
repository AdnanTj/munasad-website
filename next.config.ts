import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Project images are uploaded to Cloudinary from the admin panel.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
