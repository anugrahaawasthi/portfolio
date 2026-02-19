"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: "large" | "small";
  index?: number;
}

export function ProjectCard({
  project,
  variant = "small",
  index = 0,
}: ProjectCardProps) {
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
        href={`/work/${project.slug}`}
        className="group block"
        aria-label={`View ${project.title} project`}
      >
        {/* Image */}
        <div
          className={cn(
            "relative overflow-hidden bg-surface rounded-sm",
            variant === "large" ? "aspect-[4/3]" : "aspect-[4/3]"
          )}
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes={
              variant === "large"
                ? "(max-width: 768px) 100vw, 65vw"
                : "(max-width: 768px) 100vw, 35vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        </div>

        {/* Meta */}
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3
              className={cn(
                "font-serif font-bold leading-tight transition-colors duration-200 group-hover:text-accent",
                variant === "large" ? "text-2xl" : "text-xl"
              )}
            >
              {project.title}
            </h3>
            <p className="text-sm text-muted mt-1 line-clamp-2">
              {project.description}
            </p>
          </div>
          <span className="shrink-0 text-xs text-muted tabular-nums pt-1">
            {project.year}
          </span>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-wider text-muted border border-border px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}

