"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

interface ProjectCardProps {
  project: Project;
  aspect?: string;
  className?: string;
  hero?: boolean;
}

export function ProjectCard({
  project,
  aspect,
  className,
  hero = false,
}: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse-position 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 220, damping: 28 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 220, damping: 28 });

  function onMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const aspectClass = aspect ?? (hero ? "aspect-[16/10]" : "aspect-[3/4]");

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: ease.smooth }}
      className={cn("group", className)}
    >
      <Link href={`/work/${project.slug}`} aria-label={`View ${project.title}`} className="block">

        {/* ── Image container ── */}
        <div
          className={cn(
            "relative overflow-hidden rounded-sm border border-white/[0.07] transition-all duration-500",
            "group-hover:border-accent/28 group-hover:shadow-[0_0_36px_rgba(5,217,232,0.08)]",
            aspectClass
          )}
        >
          {/* Camera-focus reveal: starts zoomed+blurry, resolves to sharp */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12, filter: "blur(14px)", opacity: 0 }}
            whileInView={{ scale: 1, filter: "blur(0px)", opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes={hero ? "(max-width:768px) 100vw, 66vw" : "(max-width:768px) 50vw, 33vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </motion.div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-400" />

          {/* Caption hover reveal */}
          <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 ease-out">
            {project.tags[0] && (
              <p className="text-[9px] font-mono text-accent/80 tracking-[0.45em] uppercase mb-1.5">
                {project.tags[0]}
              </p>
            )}
            <p className="text-white font-display font-bold text-lg leading-tight">
              {project.title}
            </p>
          </div>

          {/* Year badge */}
          {project.year && (
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
              <span className="text-[9px] font-mono text-white/50 bg-black/45 px-2 py-0.5 backdrop-blur-sm">
                {project.year}
              </span>
            </div>
          )}
        </div>

        {/* ── Metadata below ── */}
        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div>
            <h3
              className={cn(
                "font-display font-bold leading-tight text-foreground transition-colors duration-250 group-hover:text-accent",
                hero ? "text-xl" : "text-base"
              )}
            >
              {project.title}
            </h3>
            {project.location && <p className="text-[11px] font-mono text-muted mt-0.5">{project.location}</p>}
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0 pt-0.5">
            {project.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-mono uppercase tracking-wider text-accent/55 border border-accent/14 px-1.5 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
