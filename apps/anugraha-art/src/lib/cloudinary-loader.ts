import type { ImageLoaderProps } from "next/image";

/**
 * Cloudinary image loader for next/image.
 *
 * All image transforms are applied on Cloudinary's CDN — zero Vercel
 * function invocations for image optimisation.
 *
 * Resolution tiers:
 *  • Grid / hero thumbnails  → capped at MAX_DISPLAY_WIDTH (1 200 px), NO watermark
 *  • Lightbox                → capped at MAX_LIGHTBOX_WIDTH (1 600 px), NO watermark
 *  • "Full-res" download     → capped at MAX_FULLRES_WIDTH  (2 400 px), 2×3 edge watermark
 *
 * The watermark is only applied when explicitly using cloudinaryFullResLoader or
 * getFullResWatermarkedUrl — never on grid thumbnails or lightbox previews.
 *
 * For non-Cloudinary URLs the src is returned unchanged.
 */

/** Maximum width for grid/hero images — no watermark. */
const MAX_DISPLAY_WIDTH = 1200;

/** Maximum width for lightbox previews — no watermark. */
const MAX_LIGHTBOX_WIDTH = 1600;

/** Maximum width for the "full-res" tier — tiled watermark applied. */
const MAX_FULLRES_WIDTH = 2400;

/**
 * Build a 2×3 edge watermark (6 positions, no center column).
 *
 * At Courier_120, "anugraha.art" is ~864 px wide. Three columns at 2 400 px
 * output width causes ~156 px of overlap per column. Dropping the center
 * column (north, center, south) eliminates all overlap while keeping large,
 * highly-visible watermarks on every edge corner and midpoint.
 *
 * Layout (2 columns × 3 rows):
 *   north_west · north_east
 *   west       · east
 *   south_west · south_east
 */
function buildGridWatermark(): string {
  const text = "anugraha.art";
  const style = `co_rgb:ffffff,o_55`;
  const font  = `Courier_120`;
  const layer = `l_text:${font}:${text},${style}`;
  const pad   = 60; // px padding from edges

  // 6 edge positions — center column dropped to prevent horizontal overlap
  const positions: Array<{ g: string; x?: number; y?: number }> = [
    { g: "north_west", x: pad, y: pad },
    { g: "north_east", x: pad, y: pad },
    { g: "west",       x: pad          },
    { g: "east",       x: pad          },
    { g: "south_west", x: pad, y: pad },
    { g: "south_east", x: pad, y: pad },
  ];

  return positions
    .map(({ g, x, y }) => {
      let apply = `fl_layer_apply,g_${g}`;
      if (x !== undefined) apply += `,x_${x}`;
      if (y !== undefined) apply += `,y_${y}`;
      return `${layer}/${apply}`;
    })
    .join("/");
}

const GRID_WATERMARK = buildGridWatermark();

/**
 * Default loader — grid / hero images.
 * Low resolution, NO watermark.
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }

  const q = quality ?? 75;
  const qLabel = q >= 90 ? "best" : q >= 70 ? "good" : "eco";
  const deliveredWidth = Math.min(width, MAX_DISPLAY_WIDTH);
  const transforms = `f_auto,q_auto:${qLabel},w_${deliveredWidth}`;

  return src.replace("/upload/", `/upload/${transforms}/`);
}

/**
 * Lightbox loader — medium resolution, NO watermark.
 * Pass as the `loader` prop on the lightbox <Image> component.
 */
export function cloudinaryLightboxLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }

  const q = quality ?? 80;
  const qLabel = q >= 90 ? "best" : q >= 70 ? "good" : "eco";
  const deliveredWidth = Math.min(width, MAX_LIGHTBOX_WIDTH);
  const transforms = `f_auto,q_auto:${qLabel},w_${deliveredWidth}`;

  return src.replace("/upload/", `/upload/${transforms}/`);
}

/**
 * Full-resolution loader — high-res with a tiled watermark spanning the full image.
 * Use this for any "download" or "view original" link you expose in the future.
 */
export function cloudinaryFullResLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }

  const q = quality ?? 90;
  const qLabel = q >= 90 ? "best" : q >= 70 ? "good" : "eco";
  const deliveredWidth = Math.min(width, MAX_FULLRES_WIDTH);
  const transforms = `f_auto,q_auto:${qLabel},w_${deliveredWidth}/${GRID_WATERMARK}`;

  return src.replace("/upload/", `/upload/${transforms}/`);
}

/**
 * Helper: build a full-res watermarked URL directly from a Cloudinary src string.
 * Useful for server-rendered download links without a next/image component.
 */
export function getFullResWatermarkedUrl(src: string): string {
  if (!src.includes("res.cloudinary.com")) return src;
  const transforms = `f_auto,q_auto:best,w_${MAX_FULLRES_WIDTH}/${GRID_WATERMARK}`;
  return src.replace("/upload/", `/upload/${transforms}/`);
}
