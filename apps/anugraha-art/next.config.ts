import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Placeholder sections are hidden on Vercel production builds only
  // (see src/lib/placeholders.ts).
  env: {
    NEXT_PUBLIC_SHOW_PLACEHOLDERS: process.env.VERCEL_ENV === "production" ? "0" : "1",
  },
  images: {
    // Use the Cloudinary loader so image transforms happen on Cloudinary's
    // CDN rather than Vercel's Image Optimisation API. This avoids spending
    // function invocations and bandwidth routing images through Vercel.
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
    // Cap the widths next/image will request. Our Cloudinary loader also
    // hard-caps delivery at 1200 px (grid) / 1600 px (lightbox), so there
    // is no benefit in requesting larger sizes and wasting bandwidth.
    deviceSizes: [320, 480, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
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
    resolveAlias: {
      // exifr tries to load Node built-ins for performance; stub them out in
      // the browser bundle so the pure-JS fallback is used instead.
      fs:   { browser: "./src/lib/empty.ts" },
      zlib: { browser: "./src/lib/empty.ts" },
    },
  },
  webpack(config, { isServer }) {
    if (!isServer) {
      config.resolve.fallback = { ...config.resolve.fallback, fs: false, zlib: false };
    }
    return config;
  },
};

export default nextConfig;
