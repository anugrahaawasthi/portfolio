"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cloudinaryLightboxLoader } from "@/lib/cloudinary-loader";

export interface ExifData {
  camera?:      string;
  lens?:        string;
  focalLength?: string;
  aperture?:    string;
  shutter?:     string;
  iso?:         string;
  datetime?:    string;
}

export interface LightboxImage {
  src:      string;
  caption?: string;
  alt?:     string;
  width?:   number;
  height?:  number;
  exif?:    ExifData;
}

interface LightboxProps {
  images:       LightboxImage[];
  initialIndex: number;
  onClose:      () => void;
  isProtected?: boolean;
}

export function Lightbox({ images, initialIndex, onClose, isProtected = false }: LightboxProps) {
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


  const current = images[idx];

  return (
    // z-[300] ensures this always renders above the site header (z-50)
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-sm flex flex-col"
      onClick={onClose}
    >
      {/* ── Top bar: counter (left) + X close (right) ── */}
      <div
        className="w-full flex items-center justify-between px-5 pt-5 pb-3 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[10px] font-mono text-white/30 tracking-[0.3em]">
          {String(idx + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(images.length).padStart(2, "0")}
        </span>
        <button
          className="w-9 h-9 flex items-center justify-center text-white/40 hover:text-accent transition-colors duration-200"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={18} />
        </button>
      </div>

      {/* ── Image ── */}
      <div
        className="relative flex-1 w-full flex items-center justify-center px-16 py-4 min-h-0"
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
            className="relative max-h-full max-w-full"
          >
            <Image
              src={current.src}
              alt={current.alt ?? current.caption ?? ""}
              loader={cloudinaryLightboxLoader}
              width={1400}
              height={900}
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-contain max-h-[75vh] w-auto rounded-sm"
              style={{ maxHeight: "75vh" }}
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Bottom bar: caption · EXIF · full-res link ── */}
      <div
        className="w-full flex items-end justify-between gap-4 px-5 pt-3 pb-6 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-1 min-w-0">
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

          <AnimatePresence mode="wait">
            {current.exif && (() => {
              const parts = [
                current.exif.camera,
                current.exif.lens,
                current.exif.focalLength,
                current.exif.aperture,
                current.exif.shutter,
                current.exif.iso && `ISO ${current.exif.iso}`,
              ].filter(Boolean);
              return parts.length ? (
                <motion.p
                  key={`exif-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: 0.12 }}
                  className="text-[9px] font-mono text-white/20 tracking-wider truncate"
                >
                  {parts.join(" · ")}
                </motion.p>
              ) : null;
            })()}
          </AnimatePresence>
        </div>

        {/* Full-res link — only for non-protected series */}
        {!isProtected && (
          <a
            href={current.src}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[10px] font-mono text-white/25 hover:text-accent transition-colors duration-200 tracking-wider"
            onClick={(e) => e.stopPropagation()}
          >
            Full res ↗
          </a>
        )}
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
