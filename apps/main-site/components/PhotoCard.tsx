import Link from "next/link";
import Image from "next/image";
import type { PhotoProject } from "@/data/photos";

interface PhotoCardProps {
  photo: PhotoProject;
  aspectRatio?: "portrait" | "landscape" | "square";
}

export function PhotoCard({ photo, aspectRatio = "portrait" }: PhotoCardProps) {
  const aspectClass =
    aspectRatio === "portrait"
      ? "aspect-[3/4]"
      : aspectRatio === "landscape"
        ? "aspect-[4/3]"
        : "aspect-square";

  return (
    <Link
      href={`/photo/${photo.slug}`}
      className="group block"
      aria-label={`View ${photo.title} photo series`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50 ${aspectClass}`}
      >
        <Image
          src={photo.coverImage}
          alt={photo.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="photo-dim object-cover group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <p className="label acc">view series →</p>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold leading-tight transition-colors duration-200 group-hover:text-accent">
            {photo.title}
          </h3>
          {photo.location && <p className="mt-0.5 text-sm text-muted">{photo.location}</p>}
        </div>
        {photo.year && <span className="label shrink-0 pt-1 tabular-nums">{photo.year}</span>}
      </div>
    </Link>
  );
}
