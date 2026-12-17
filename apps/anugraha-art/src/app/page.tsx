"use client";

import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import { HERO, BIO, SITE } from "@/config/site";

const featured = projects.filter((p) => p.featured);
const heroProject = projects.find((p) => p.hero) ?? featured[0];

// ─── Magnetic button ─────────────────────────────────────────────────────────
function MagneticLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 });
  const sy = useSpring(y, { stiffness: 180, damping: 14 });

  function onMove(e: React.PointerEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.38);
    y.set((e.clientY - r.top - r.height / 2) * 0.38);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}

// ─── Featured grid cell with 3D tilt ─────────────────────────────────────────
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
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 22 });
  const rY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 22 });

  function onMove(e: React.PointerEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() { mx.set(0); my.set(0); }

  if (!project) return <div className={cn(colSpan, height)} />;

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay }}
      className={cn(colSpan, height, "relative overflow-hidden rounded-sm border border-white/[0.06] group")}
    >
      <Link href={`/work/${project.slug}`} className="block w-full h-full">
        {/* Clip-path wipe reveal */}
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.2, delay: delay + 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes={colSpan.includes("col-span-2") ? "66vw" : "33vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        </motion.div>

        {/* Text overlay */}
        <motion.div
          className={cn("absolute bottom-0 left-0 z-10 w-full", large ? "p-6" : "p-4")}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.85, duration: 0.5 }}
        >
          {large && project.tags[0] && (
            <p className="text-[9px] font-mono text-accent/70 tracking-[0.45em] uppercase mb-1.5">
              {project.tags[0]}
            </p>
          )}
          <h3 className={cn("font-display font-bold text-white leading-tight", large ? "text-2xl" : "text-lg")}>
            {project.title}
          </h3>
          {project.location && <p className="text-[10px] font-mono text-white/40 mt-0.5">{project.location}</p>}
        </motion.div>

        {/* Edge glow on hover */}
        <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/22 transition-colors duration-500 pointer-events-none" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: "inset 0 0 40px rgba(5,217,232,0.06)" }} />
      </Link>
    </motion.div>
  );
}

// ─── Drag reel card ───────────────────────────────────────────────────────────
function ReelCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="relative w-[340px] h-[220px] shrink-0 overflow-hidden rounded-sm border border-white/[0.07] group block select-none"
      draggable={false}
    >
        <Image
        src={project.coverImage}
        alt={project.title}
        fill
        sizes="340px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.06] pointer-events-none"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/20 transition-colors duration-400" />
      <div className="absolute bottom-4 left-4 pr-4">
        {project.tags[0] && (
          <p className="text-[8px] font-mono text-accent/65 tracking-[0.4em] uppercase mb-1">{project.tags[0]}</p>
        )}
        <p className="font-display font-bold text-white text-base leading-tight">{project.title}</p>
      </div>
    </Link>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  // ── Scroll-linked values ──────────────────────────────────────────
  const { scrollY } = useScroll();
  const imgY          = useTransform(scrollY, [0, 800], ["0%", "28%"]);
  const imgScale      = useTransform(scrollY, [0, 800], [1, 1.14]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const contentY       = useTransform(scrollY, [0, 500], [0, -80]);
  const contentFilter  = useTransform(scrollY, [0, 500], ["blur(0px)", "blur(18px)"]);
  const scrollIndicatorOpacity = useSpring(
    useTransform(scrollY, [0, 100], [1, 0]),
    { stiffness: 80, damping: 20 }
  );

  // ── Cursor glow ───────────────────────────────────────────────────
  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);
  const cursorGlow = useMotionTemplate`radial-gradient(520px circle at ${cursorX}px ${cursorY}px, rgba(5,217,232,0.055), transparent 42%)`;

  useEffect(() => {
    const move = (e: PointerEvent) => { cursorX.set(e.clientX); cursorY.set(e.clientY); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [cursorX, cursorY]);

  // ── Drag reel ─────────────────────────────────────────────────────
  const reelRef       = useRef<HTMLDivElement>(null);
  const reelWrapRef   = useRef<HTMLDivElement>(null);
  const [leftConstraint, setLeftConstraint] = useState(-1800);
  useEffect(() => {
    const calc = () => {
      if (reelRef.current && reelWrapRef.current) {
        setLeftConstraint(
          reelWrapRef.current.offsetWidth - reelRef.current.scrollWidth
        );
      }
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  return (
    <>
      {/* ── Cursor glow overlay ─────────────────────────────────────────────── */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[50]"
        style={{ background: cursorGlow }}
      />

      {/* ═════════════════════════════════════════════════════ HERO ═══════════ */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden">

        {/* Parallax background */}
        <motion.div className="absolute inset-0 z-0" style={{ y: imgY, scale: imgScale }}>
          {heroProject && (
            <Image src={heroProject.coverImage} alt="" fill priority sizes="100vw" className="object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
          <div className="absolute inset-0 bg-background/30" />
        </motion.div>

        {/* Grid overlay */}
        <div className="absolute inset-0 z-[1] bg-grid opacity-22 pointer-events-none" />

        {/* One-shot data streaks */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            aria-hidden
            className="absolute left-0 right-0 z-[2] pointer-events-none"
            style={{
              top: `${15 + i * 27}%`,
              height: "1px",
              background: "linear-gradient(to right, transparent, rgba(5,217,232,0.2) 25%, rgba(5,217,232,0.2) 75%, transparent)",
            }}
            initial={{ scaleX: 0, opacity: 0, originX: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.8, 0] }}
            transition={{ delay: 0.6 + i * 0.28, duration: 1.6, ease: ease.out }}
          />
        ))}

        {/* ── Hero content — blurs out on scroll ───────────────────────────── */}
        <motion.div
          className="relative z-10 container-pad flex flex-col h-full pt-36 pb-16 flex-1 justify-between"
          style={{ opacity: contentOpacity, y: contentY, filter: contentFilter }}
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 1.0 }}
            className="text-[10px] font-mono text-accent/55 tracking-[0.5em] uppercase"
          >
            {HERO.eyebrow}
          </motion.p>

          {/* Title — per-letter stagger, safe size that never clips */}
          <div>
            <h1
              className="font-display font-black"
              style={{
                fontSize: "clamp(2.2rem, 8.5vw, 8.5rem)",
                letterSpacing: "-0.025em",
                lineHeight: 1,
              }}
            >
              {/* Line 1 — white, letter-by-letter */}
              <div className="overflow-hidden pb-1">
                <span className="block">
                  {HERO.titleLine1.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      className="inline-block text-foreground"
                      initial={{ y: "105%", opacity: 0, filter: "blur(20px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      transition={{ delay: 0.25 + i * 0.055, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </div>

              {/* Line 2 — shimmer, letter-by-letter */}
              {/* Note: filter: blur() cannot be animated on elements using background-clip: text
                  in Safari (text disappears entirely). Animate y + opacity only. */}
              <div className="overflow-hidden pb-1">
                <span className="block text-shimmer">
                  {HERO.titleLine2.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.42 + i * 0.055, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </div>
            </h1>

            {/* Descriptor + magnetic CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.0, duration: 0.7 }}
              className="mt-10 flex flex-col sm:flex-row sm:items-end gap-6 md:gap-10 justify-between"
            >
              <div>
                <motion.div
                  className="w-12 h-px bg-accent/30 mb-5"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.3, duration: 0.6, ease: ease.out }}
                />
                <p className="text-sm text-muted/70 leading-relaxed max-w-xs font-mono">
                  {HERO.descriptor.map((line, i) => (
                    <span key={i}>{line}{i < HERO.descriptor.length - 1 && <br />}</span>
                  ))}
                </p>
        </div>
              <MagneticLink
                href="/work"
                className="self-start sm:self-auto group flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.28em] border border-accent/25 hover:border-accent/65 hover:bg-accent/6 px-6 py-3.5 text-accent/70 hover:text-accent transition-all duration-250"
              >
                View Work
                <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1.5" />
              </MagneticLink>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity: scrollIndicatorOpacity }}
            className="flex flex-col items-center gap-2.5 self-center"
          >
            <span className="text-[8px] font-mono text-muted/38 tracking-[0.45em] uppercase">scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", repeatDelay: 0.3 }}
            >
              <ChevronDown size={13} className="text-muted/22" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════ MARQUEE TICKER ═════════════ */}
      {featured.length > 0 && (
        <div className="border-y border-white/[0.05] py-3.5 overflow-hidden">
          <div className="marquee-inner">
            {[...featured, ...featured, ...featured, ...featured].map((p, i) => (
              <Link
                key={i}
                href={`/work/${p.slug}`}
                className="inline-flex items-center gap-4 px-6 group shrink-0"
              >
                <span className="text-[9px] font-mono text-muted/35 tracking-[0.35em] uppercase whitespace-nowrap group-hover:text-accent/60 transition-colors duration-200">
                  {p.title}
                </span>
                <span className="text-accent/15 group-hover:text-accent/35 transition-colors duration-200 text-xs">·</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════ SELECTED WORK ═════════════════ */}
      <section className="container-pad py-28">

        {/* Animated divider + heading row */}
        <div className="mb-14">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
            className="h-px mb-10 origin-left"
            style={{ background: "linear-gradient(to right, rgba(5,217,232,0.6), rgba(5,217,232,0.06), transparent)" }}
          />
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected Work" title="Visual Stories" />
            <FadeIn delay={0.35} from="right" distance={20}>
              <Link href="/work" className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200 flex items-center gap-2 group shrink-0 mb-1">
                All projects
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </FadeIn>
          </div>
        </div>

        {featured.length === 0 ? (
          <FadeIn>
            <div className="py-24 text-center border border-white/[0.05] rounded-sm">
              <p className="text-[10px] font-mono text-accent/40 tracking-[0.45em] uppercase mb-3">No work yet</p>
              <p className="text-sm font-mono text-muted/50 max-w-xs mx-auto leading-relaxed">
                Upload photos to Cloudinary, mark them <span className="text-accent/60">featured&nbsp;=&nbsp;true</span>, then run&nbsp;<span className="text-accent/60">npm&nbsp;run&nbsp;sync</span>.
              </p>
            </div>
          </FadeIn>
        ) : (
          <>
            {/* ── Desktop editorial grid (3D-tilting cells) ── */}
            <div className="hidden md:flex md:flex-col gap-3">
              {/* Row 1 */}
              <div className="grid grid-cols-3 gap-3">
                <GridCell project={featured[0]} colSpan="col-span-2" height="h-[420px]" delay={0}    large />
                <GridCell project={featured[1]} colSpan="col-span-1" height="h-[420px]" delay={0.14} />
              </div>
              {/* Row 2 */}
              <div className="grid grid-cols-3 gap-3">
                <GridCell project={featured[2]} colSpan="col-span-1" height="h-[420px]" delay={0}    />
                <GridCell project={featured[3]} colSpan="col-span-2" height="h-[420px]" delay={0.14} large />
              </div>
              {/* Row 3 */}
              <div className="grid grid-cols-3 gap-3">
                {featured.slice(4, 7).map((p, i) => (
                  <GridCell key={p.slug} project={p} colSpan="col-span-1" height="h-[260px]" delay={i * 0.1} />
                ))}
              </div>
            </div>

            {/* ── Mobile 2-col stagger ── */}
            <FadeInStagger className="md:hidden grid grid-cols-2 gap-3">
              {featured.slice(0, 6).map((p) => (
                <FadeInItem key={p.slug}>
                  <ProjectCard project={p} aspect="aspect-square" />
                </FadeInItem>
              ))}
            </FadeInStagger>
          </>
        )}
      </section>

      {/* ═══════════════════════════════════ DRAG REEL ══════════════════════ */}
      {projects.length > 0 && <section className="relative py-16">
        <div className="container-pad mb-5 flex items-center justify-between">
          <FadeIn from="none">
            <span className="text-[9px] font-mono text-muted/45 tracking-[0.5em] uppercase">
              Drag to explore
            </span>
          </FadeIn>
          <FadeIn from="right" distance={16}>
            <span className="text-[9px] font-mono text-muted/30 tracking-widest">
              ← →
            </span>
          </FadeIn>
        </div>

        {/* Constrain ref wraps the visible window */}
        <div ref={reelWrapRef} className="overflow-hidden px-6">
          <motion.div
            ref={reelRef}
            drag="x"
            dragConstraints={{ left: leftConstraint, right: 0 }}
            dragElastic={0.08}
            dragTransition={{ bounceStiffness: 120, bounceDamping: 20 }}
            className="flex gap-4 cursor-grab active:cursor-grabbing"
            whileTap={{ cursor: "grabbing" }}
            style={{ touchAction: "none" }}
          >
            {projects.map((p) => (
              <ReelCard key={p.slug} project={p} />
            ))}
          </motion.div>
        </div>

        {/* Faded edges to hint at scrollable content */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </section>}

      {/* About-the-work statement is still placeholder copy: hidden on production. */}
      {SHOW_PLACEHOLDERS && <>
      {/* ═══════════════════════════════════════════════ DIVIDER ════════════ */}
      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* ═══════════════════════════════════════ STATEMENT ══════════════════ */}
      <section className="container-pad py-28">
        <div className="max-w-3xl">
          <FadeInStagger stagger={0.13}>
            <FadeInItem>
              <span className="text-[10px] font-mono text-accent/42 tracking-[0.45em] uppercase">
                About the work
              </span>
            </FadeInItem>
            <FadeInItem>
              <blockquote
                className="mt-5 font-display font-bold leading-snug tracking-tight text-foreground/85"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)" }}
              >
                {BIO.statement}
              </blockquote>
            </FadeInItem>
            <FadeInItem>
              <motion.div
                className="h-px my-8 origin-left"
                style={{ background: "linear-gradient(to right, rgba(255,255,255,0.07), transparent)" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </FadeInItem>
            <FadeInItem>
              <div className="flex flex-wrap items-center gap-7">
                <Link href="/about"  className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">Read more →</Link>
                <Link href="/prints" className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">Prints →</Link>
                <Link href="/work"   className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200">All work →</Link>
              </div>
            </FadeInItem>
          </FadeInStagger>
    </div>
      </section>
      </>}
    </>
  );
}
