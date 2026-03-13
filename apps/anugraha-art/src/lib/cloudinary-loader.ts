import type { ImageLoaderProps } from "next/image";

/**
 * Cloudinary image loader for next/image.
 *
 * Routes all image optimisation through Cloudinary's CDN instead of
 * Vercel's Image Optimisation API. This means:
 *   - Zero Vercel function invocations for images
 *   - Images are transformed and cached on Cloudinary's CDN
 *   - Automatic format selection (WebP/AVIF) via f_auto
 *   - Automatic quality via q_auto
 *
 * Only applies to Cloudinary-hosted images (res.cloudinary.com).
 * For other hosts (e.g. Unsplash placeholders) it falls back to the
 * original URL unchanged.
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }

  // Insert Cloudinary transformations before the /upload/ segment.
  // e.g. https://res.cloudinary.com/mycloud/image/upload/v123/photo.jpg
  //   → https://res.cloudinary.com/mycloud/image/upload/f_auto,q_auto:good,w_800/v123/photo.jpg
  const q = quality ?? 80;
  const transforms = `f_auto,q_auto:${q >= 90 ? "best" : q >= 70 ? "good" : "eco"},w_${width}`;

  return src.replace("/upload/", `/upload/${transforms}/`);
}
