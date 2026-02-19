"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PhotoProject } from "@/data/photos";

interface PhotoCardProps {
  photo: PhotoProject;
  index?: number;
  aspectRatio?: "portrait" | "landscape" | "square";
}

export function PhotoCard({
  photo,
  index = 0,
  aspectRatio = "portrait",
}: PhotoCardProps) {
  const aspectClass =
    aspectRatio === "portrait"
      ? "aspect-[3/4]"
      : aspectRatio === "landscape"
        ? "aspect-[4/3]"
        : "aspect-square";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <Link
        href={`/photo/${photo.slug}`}
        className="group block"
        aria-label={`View ${photo.title} photo series`}
      >
        {/* Image */}
        <div className={`relative overflow-hidden bg-surface rounded-sm ${aspectClass}`}>
          <Image
            src={photo.coverImage}
            alt={photo.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-all duration-500 ease-out group-hover:scale-[1.04]"
          />
          {/* Gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {/* Hover label */}
          <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
            <p className="text-white text-xs uppercase tracking-widest font-medium">
              View series →
            </p>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif font-bold text-lg leading-tight group-hover:text-accent transition-colors duration-200">
              {photo.title}
            </h3>
            <p className="text-xs text-muted mt-0.5">{photo.location}</p>
          </div>
          <span className="shrink-0 text-xs text-muted tabular-nums pt-1">
            {photo.year}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

