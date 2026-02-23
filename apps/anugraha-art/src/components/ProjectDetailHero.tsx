"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/data/projects";
import { ease } from "@/lib/motion";

interface ProjectDetailHeroProps {
  project: Project;
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const { scrollY } = useScroll();
  // Title rises slightly faster than the scroll — creates depth
  const y      = useTransform(scrollY, [0, 400], [0, -50]);
  const opacity = useTransform(scrollY, [0, 350], [1, 0.4]);

  const words = project.title.split(" ");

  return (
    <section className="container-pad pt-10 pb-14 overflow-hidden">
      <motion.div style={{ y, opacity }}>
        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-5"
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.05, duration: 0.5, ease: ease.smooth }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono uppercase tracking-wider text-accent/55 border border-accent/15 px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Title — word-by-word reveal */}
        <h1
          className="font-display font-black tracking-tight leading-none"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.12em]">
              <motion.span
                className="inline-block"
                initial={{ y: "105%", opacity: 0, filter: "blur(18px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.85, ease: ease.out }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Metadata row */}
        <motion.div
          className="flex flex-wrap items-center gap-4 mt-5 text-[11px] font-mono text-muted"
          initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.35, duration: 0.55, ease: ease.smooth }}
        >
          {project.location && <span>{project.location}</span>}
          {project.location && project.year && <span className="text-white/[0.1]">·</span>}
          {project.year && <span>{project.year}</span>}
          {project.gear && (
            <>
              {(project.location || project.year) && <span className="text-white/[0.1]">·</span>}
              <span className="text-muted/60">{project.gear}</span>
            </>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

