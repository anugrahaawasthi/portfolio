import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    // Use the Cloudinary loader so image transforms happen on Cloudinary's
    // CDN rather than Vercel's Image Optimisation API. This avoids spending
    // function invocations and bandwidth routing images through Vercel.
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
    // Still allow remote patterns for the fallback path (Unsplash, etc.)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
