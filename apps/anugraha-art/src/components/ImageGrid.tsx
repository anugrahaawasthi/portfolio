"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { Lightbox, type LightboxImage } from "./Lightbox";
import { cn } from "@/lib/utils";

interface ImageGridProps {
  images:       LightboxImage[];
  /** Hero: first image shown full-bleed; rest in a grid */
  showHero?:    boolean;
  isProtected?: boolean;
}

export function ImageGrid({ images, showHero = true, isProtected = false }: ImageGridProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Scroll lock — owned here (where open/close state lives) so it fires on
  // state change, not on Lightbox mount/unmount + AnimatePresence exit timing.
  useEffect(() => {
    if (lightboxIdx === null) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [lightboxIdx === null]); // eslint-disable-line react-hooks/exhaustive-deps

  if (images.length === 0) return null;

  const heroImage = showHero ? images[0] : null;
  const gridImages = showHero ? images.slice(1) : images;

  return (
    <div className="space-y-3">
      {/* Hero image — full bleed */}
      {heroImage && (
        <button
          className="group relative w-full overflow-hidden rounded-sm aspect-[16/9] cursor-zoom-in block"
          onClick={() => setLightboxIdx(0)}
          aria-label={`View image: ${heroImage.caption ?? heroImage.alt ?? ""}`}
        >
          <Image
            src={heroImage.src}
            alt={heroImage.alt ?? heroImage.caption ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            priority
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="w-8 h-8 flex items-center justify-center bg-black/50 backdrop-blur-sm text-white/70 rounded-sm">
              <Expand size={14} />
            </span>
          </div>
          {heroImage.caption && (
            <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-10 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-[11px] font-mono text-white/60">{heroImage.caption}</p>
            </div>
          )}
        </button>
      )}

      {/* Grid of remaining images — masonry-style columns */}
      {gridImages.length > 0 && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          {gridImages.map((img, i) => {
            const globalIdx = showHero ? i + 1 : i;
            return (
              <button
                key={i}
                className="group relative w-full overflow-hidden rounded-sm cursor-zoom-in break-inside-avoid block"
                onClick={() => setLightboxIdx(globalIdx)}
                aria-label={`View image: ${img.caption ?? img.alt ?? ""}`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt ?? img.caption ?? ""}
                    width={img.width ?? 800}
                    height={img.height ?? 600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={cn(
                      "w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                      "rounded-sm"
                    )}
                  />
                  {/* Caption reveal */}
                  {img.caption && (
                    <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-[10px] font-mono text-white/55">{img.caption}</p>
                    </div>
                  )}
                  {/* Expand icon */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="w-7 h-7 flex items-center justify-center bg-black/50 backdrop-blur-sm text-white/60 rounded-sm">
                      <Expand size={12} />
                    </span>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox — portalled into document.body so Framer Motion transforms on
          ancestor elements (FadeIn, etc.) don't create a new containing block
          that breaks position:fixed children. */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {lightboxIdx !== null && (
            <Lightbox
              images={images}
              initialIndex={lightboxIdx}
              onClose={() => setLightboxIdx(null)}
              isProtected={isProtected}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

