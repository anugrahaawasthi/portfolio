"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { cloudinaryLightboxLoader, getFullResWatermarkedUrl } from "@/lib/cloudinary-loader";

export interface LightboxImage {
  src: string;
  caption?: string;
  alt?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [idx, setIdx] = useState(initialIndex);
  const [dir, setDir] = useState<1 | -1>(1);

  const prev = useCallback(() => {
    setDir(-1);
    setIdx((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setDir(1);
    setIdx((i) => (i + 1) % images.length);
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape")      onClose();
      if (e.key === "ArrowLeft")   prev();
      if (e.key === "ArrowRight")  next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const current = images[idx];

  // Full-resolution watermarked URL for the "View full resolution" link
  const fullResUrl = getFullResWatermarkedUrl(current.src);

  return (
    // z-[300] ensures this always renders above the site header (z-50)
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center"
      onClick={onClose}
    >
      {/* Image — stop click propagation so clicks on the image don't close */}
      <div
        className="relative flex-1 w-full flex items-center justify-center px-16 py-8"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={idx}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: dir * -40, filter: "blur(6px)" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative max-h-[80vh] max-w-full"
          >
            <Image
              src={current.src}
              alt={current.alt ?? current.caption ?? ""}
              loader={cloudinaryLightboxLoader}
              width={1400}
              height={900}
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-contain max-h-[80vh] w-auto rounded-sm"
              style={{ maxHeight: "80vh" }}
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom bar — counter · caption · full-res link · close
          Kept away from the top so it never overlaps the fixed site header */}
      <div
        className="w-full flex items-center justify-between gap-4 px-5 pb-6 pt-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: counter + caption */}
        <div className="flex items-center gap-4 min-w-0">
          <span className="shrink-0 text-[10px] font-mono text-white/30 tracking-[0.3em]">
            {String(idx + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(images.length).padStart(2, "0")}
          </span>
          <AnimatePresence mode="wait">
            {current.caption && (
              <motion.span
                key={`caption-${idx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: 0.08 }}
                className="text-[11px] font-mono text-white/30 tracking-wider truncate"
              >
                {current.caption}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Right: full-res link + close button */}
        <div className="shrink-0 flex items-center gap-1">
          <a
            href={fullResUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-white/40 hover:text-accent border border-white/[0.08] hover:border-accent/30 transition-colors duration-200 rounded-sm"
            aria-label="View full resolution image (opens in new tab)"
          >
            <ExternalLink size={11} />
            Full res
          </a>
          <button
            className="w-9 h-9 flex items-center justify-center text-white/40 hover:text-accent transition-colors duration-200 ml-1"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/25 hover:text-accent transition-colors duration-200"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/25 hover:text-accent transition-colors duration-200"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </motion.div>
  );
}
