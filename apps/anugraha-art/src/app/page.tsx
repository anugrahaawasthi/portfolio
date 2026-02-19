"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

const featured = projects.filter((p) => p.featured);

// ─── Grid Cell ────────────────────────────────────────────────────────────────
function GridCell({
  project,
  colSpan,
  height,
  delay = 0,
  large = false,
}: {
  project?: Project;
  colSpan: string;
  height: string;
  delay?: number;
  large?: boolean;
}) {
  if (!project) return <div className={cn(colSpan, height)} />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay }}
      className={cn(
        colSpan,
        height,
        "relative overflow-hidden rounded-sm border border-white/[0.06] group"
      )}
    >
      <Link href={`/work/${project.slug}`} className="block w-full h-full">
        {/* Image — clip-path wipe from bottom */}
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.15, delay: delay + 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes={colSpan.includes("col-span-2") ? "(max-width:768px) 100vw, 66vw" : "(max-width:768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        </motion.div>

        {/* Text — fades in after image wipes */}
        <motion.div
          className={cn("absolute bottom-0 left-0 z-10", large ? "p-6" : "p-4")}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.8, duration: 0.5, ease: ease.smooth }}
        >
          {large && (
            <p className="text-[9px] font-mono text-accent/70 tracking-[0.4em] uppercase mb-1.5">
              {project.tags[0]}
            </p>
          )}
          <h3 className={cn("font-display font-bold text-white leading-tight", large ? "text-2xl" : "text-lg")}>
            {project.title}
          </h3>
          <p className="text-[10px] font-mono text-white/40 mt-0.5">{project.location}</p>
        </motion.div>

        {/* Hover border glow */}
        <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/20 transition-colors duration-500 pointer-events-none" />
      </Link>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { scrollY } = useScroll();

  // Parallax: hero image rises at 35% of scroll speed
  const imgY     = useTransform(scrollY, [0, 800], ["0%", "28%"]);
  const imgScale = useTransform(scrollY, [0, 800], [1, 1.12]);

  // Content fades + blurs out as user scrolls past the hero
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0]);
  const contentY       = useTransform(scrollY, [0, 520], [0, -72]);
  const contentFilter  = useTransform(scrollY, [0, 520], ["blur(0px)", "blur(18px)"]);

  // Smooth spring on scroll indicator opacity
  const scrollIndicatorOpacity = useSpring(
    useTransform(scrollY, [0, 120], [1, 0]),
    { stiffness: 80, damping: 20 }
  );

  return (
    <>
      {/* ════════════════════════════════════════════════════════════ HERO ══ */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden">

        {/* Parallax background image */}
        <motion.div className="absolute inset-0 z-0" style={{ y: imgY, scale: imgScale }}>
          {featured[0] && (
            <Image
              src={featured[0].coverImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
          <div className="absolute inset-0 bg-background/30" />
        </motion.div>

        {/* Subtle grid */}
        <div className="absolute inset-0 z-[1] bg-grid opacity-25 pointer-events-none" />

        {/* Data streaks — one-shot on load, cyberpunk HUD feel */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            aria-hidden
            className="absolute left-0 right-0 z-[2] pointer-events-none"
            style={{
              top: `${16 + i * 26}%`,
              height: "1px",
              background:
                "linear-gradient(to right, transparent 0%, rgba(5,217,232,0.22) 25%, rgba(5,217,232,0.22) 75%, transparent 100%)",
            }}
            initial={{ scaleX: 0, opacity: 0, originX: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.7, 0] }}
            transition={{ delay: 0.7 + i * 0.3, duration: 1.5, ease: ease.out }}
          />
        ))}

        {/* ── Hero content — blurs + fades out on scroll ── */}
        <motion.div
          className="relative z-10 container-pad flex flex-col h-full pt-36 pb-16 flex-1 justify-between"
          style={{ opacity: contentOpacity, y: contentY, filter: contentFilter }}
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="text-[10px] font-mono text-accent/55 tracking-[0.5em] uppercase"
          >
            ANUGRAHA · AWASTHI · PHOTOGRAPHER · PHILADELPHIA
          </motion.p>

          {/* Giant title — per-line overflow wrappers (fixes clipping) */}
          <div>
            <h1
              className="font-display font-black tracking-tight"
              style={{ fontSize: "clamp(3.5rem, 15vw, 13.5rem)" }}
            >
              {/* Each line wrapped in its own overflow-hidden container */}
              <div className="overflow-hidden leading-none pb-1">
                <motion.span
                  className="block text-foreground"
                  initial={{ y: "105%", opacity: 0, filter: "blur(28px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: 0.3, duration: 1.0, ease: ease.out }}
                >
                  VISUAL
                </motion.span>
              </div>
              <div className="overflow-hidden leading-none pb-1">
                <motion.span
                  className="block text-accent"
                  style={{ WebkitTextStroke: "1px rgba(5,217,232,0.1)" }}
                  initial={{ y: "105%", opacity: 0, filter: "blur(28px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: 0.48, duration: 1.0, ease: ease.out }}
                >
                  STORIES
                </motion.span>
              </div>
            </h1>

            {/* Descriptor row */}
            <motion.div
              initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.88, duration: 0.7, ease: ease.smooth }}
              className="mt-10 flex flex-col sm:flex-row sm:items-end gap-6 md:gap-10 justify-between"
            >
              <div>
                <motion.div
                  className="w-12 h-px bg-accent/30 mb-5"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.1, duration: 0.6, ease: ease.out }}
                />
                <p className="text-sm text-muted/75 leading-relaxed max-w-xs font-mono">
                  Amateur photographer.<br />
                  Documenting Philadelphia and beyond.<br />
                  Light, shadow, and the spaces between.
                </p>
              </div>
              <Link
                href="/work"
                className="group self-start sm:self-auto flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.28em] border border-accent/25 hover:border-accent/60 hover:bg-accent/5 px-6 py-3 text-accent/70 hover:text-accent transition-all duration-250"
              >
                View Work
                <span className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
              </Link>
            </motion.div>
          </div>

          {/* Scroll indicator — fades out as soon as user scrolls */}
          <motion.div
            style={{ opacity: scrollIndicatorOpacity }}
            className="flex flex-col items-center gap-2.5 self-center"
          >
            <span className="text-[8px] font-mono text-muted/40 tracking-[0.45em] uppercase">
              scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", repeatDelay: 0.3 }}
            >
              <ChevronDown size={13} className="text-muted/25" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════ SELECTED WORK ══════ */}
      <section className="container-pad py-28">

        {/* Animated divider line + section header */}
        <div className="mb-14">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            className="h-px mb-10 origin-left"
            style={{ background: "linear-gradient(to right, rgba(5,217,232,0.55), rgba(5,217,232,0.06), transparent)" }}
          />
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected Work" title="Visual Stories" />
            <FadeIn delay={0.35} from="right" distance={20}>
              <Link
                href="/work"
                className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200 flex items-center gap-2 group shrink-0 mb-1"
              >
                All projects
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </FadeIn>
          </div>
        </div>

        {/* ── Desktop editorial grid ── */}
        {/* Row 1 */}
        <div className="hidden md:grid md:grid-cols-3 gap-3 mb-3">
          <GridCell project={featured[0]} colSpan="col-span-2" height="h-[420px]" delay={0}    large />
          <GridCell project={featured[1]} colSpan="col-span-1" height="h-[420px]" delay={0.14} />
        </div>
        {/* Row 2 */}
        <div className="hidden md:grid md:grid-cols-3 gap-3 mb-3">
          <GridCell project={featured[2]} colSpan="col-span-1" height="h-[420px]" delay={0}    />
          <GridCell project={featured[3]} colSpan="col-span-2" height="h-[420px]" delay={0.14} large />
        </div>
        {/* Row 3 */}
        <div className="hidden md:grid md:grid-cols-3 gap-3">
          {featured.slice(4, 7).map((p, i) => (
            <GridCell key={p.slug} project={p} colSpan="col-span-1" height="h-[280px]" delay={i * 0.1} />
          ))}
        </div>

        {/* ── Mobile 2-col stagger ── */}
        <FadeInStagger className="md:hidden grid grid-cols-2 gap-3">
          {featured.slice(0, 6).map((p) => (
            <FadeInItem key={p.slug}>
              <ProjectCard project={p} aspect="aspect-square" />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>

      {/* ═══════════════════════════════════════════════════ DIVIDER ════════ */}
      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* ═══════════════════════════════════════════════ STATEMENT ══════════ */}
      <section className="container-pad py-28">
        <div className="max-w-3xl">
          <FadeInStagger stagger={0.14}>
            <FadeInItem>
              <span className="text-[10px] font-mono text-accent/45 tracking-[0.45em] uppercase">
                About the work
              </span>
            </FadeInItem>
            <FadeInItem>
              <blockquote className="mt-5 font-display font-bold leading-snug tracking-tight text-foreground/85"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}>
                &ldquo;I am interested in the interval before the subject settles into performing.
                The city in the hour before it wakes up.
                Light that exists for thirty seconds and then is gone.&rdquo;
              </blockquote>
            </FadeInItem>
            <FadeInItem>
              {/* Animated divider */}
              <motion.div
                className="h-px my-8 origin-left"
                style={{ background: "linear-gradient(to right, rgba(255,255,255,0.08), transparent)" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              />
            </FadeInItem>
            <FadeInItem>
              <div className="flex items-center gap-7">
                <Link href="/about"  className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">
                  Read more →
                </Link>
                <Link href="/prints" className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">
                  Prints →
                </Link>
                <Link href="/work"   className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">
                  All work →
                </Link>
              </div>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>
    </>
  );
}
