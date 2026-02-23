"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { TAGS, type Tag } from "@/data/tags";
import { ProjectCard } from "@/components/ProjectCard";
import { TagFilter } from "@/components/TagFilter";
import { FadeIn } from "@/components/FadeIn";
import { ease } from "@/lib/motion";

export default function WorkPage() {
  const [activeTags, setActiveTags] = useState<Tag[]>([]);

  const filtered =
    activeTags.length === 0
      ? projects
      : projects.filter((p) => activeTags.some((t) => p.tags.includes(t)));

  // Parallax on the title
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 300], [0, -40]);
  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0.4]);

  return (
    <>
      {/* ── Header with scroll parallax ── */}
      <section className="container-pad pt-20 pb-16 overflow-hidden">
        <motion.div style={{ y: titleY, opacity: titleOpacity }}>
          <FadeIn delay={0.05} from="none">
            <span className="block text-[10px] font-mono text-accent tracking-[0.5em] uppercase mb-4">
              Photography
            </span>
          </FadeIn>

          {/* Per-line wrappers for clean animation */}
          <div className="overflow-hidden">
            <motion.h1
              className="font-display font-black leading-none tracking-tight text-foreground"
              style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)" }}
              initial={{ y: "100%", opacity: 0, filter: "blur(20px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.1, duration: 0.9, ease: ease.out }}
            >
              All Work
            </motion.h1>
          </div>

          <FadeIn delay={0.32} distance={16}>
            <p className="mt-5 text-sm text-muted max-w-sm leading-relaxed font-mono">
              Every series, every collection. Filter by subject.
            </p>
          </FadeIn>
        </motion.div>
      </section>

      {/* Animated divider */}
      <div className="container-pad">
        <motion.div
          className="h-px origin-left"
          style={{ background: "linear-gradient(to right, rgba(5,217,232,0.4), rgba(5,217,232,0.06), transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      {/* Filters */}
      <section className="container-pad pt-10 pb-12">
        <FadeIn distance={12}>
          <TagFilter tags={TAGS} active={activeTags} onChange={setActiveTags} />
        </FadeIn>
      </section>

      {/* Grid */}
      <section className="container-pad pb-28">
        {projects.length === 0 ? (
          <FadeIn>
            <div className="py-32 text-center border border-white/[0.05] rounded-sm">
              <p className="text-[10px] font-mono text-accent/40 tracking-[0.45em] uppercase mb-3">No work yet</p>
              <p className="text-sm font-mono text-muted/50 max-w-xs mx-auto leading-relaxed">
                Upload photos to Cloudinary and run <span className="text-accent/60">npm run sync</span> to populate this page.
              </p>
            </div>
          </FadeIn>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.07, ease: ease.smooth }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>

            {filtered.length === 0 && (
              <FadeIn>
                <div className="py-24 text-center">
                  <p className="text-sm font-mono text-muted/60">No series match that filter.</p>
                  <button
                    onClick={() => setActiveTags([])}
                    className="mt-4 text-xs font-mono text-accent hover:text-accent/70 transition-colors duration-200"
                  >
                    Clear filters →
                  </button>
                </div>
              </FadeIn>
            )}
          </>
        )}
      </section>
    </>
  );
}
