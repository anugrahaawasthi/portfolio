import type { ImageLoaderProps } from "next/image";

export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("res.cloudinary.com")) {
    return src;
  }
  const q = quality ?? 80;
  const transforms = `f_auto,q_auto:${q >= 90 ? "best" : q >= 70 ? "good" : "eco"},w_${width}`;
  return src.replace("/upload/", `/upload/${transforms}/`);
}
