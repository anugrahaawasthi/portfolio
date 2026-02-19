import type { Variants, Transition } from "framer-motion";

// ─── Easing ──────────────────────────────────────────────────────────────────
export const ease = {
  /** Default smooth ease-in-out */
  smooth: [0.4, 0, 0.2, 1] as const,
  /** Sharp ease-out for entrance */
  out: [0, 0, 0.2, 1] as const,
  /** Ease-in for exits */
  in: [0.4, 0, 1, 1] as const,
} as const;

// ─── Duration tokens (seconds) ───────────────────────────────────────────────
export const dur = {
  fast:   0.18,
  normal: 0.38,
  slow:   0.55,
  xslow:  0.9,
} as const;

// ─── Transitions ─────────────────────────────────────────────────────────────
export const t = {
  fast:   { duration: dur.fast,   ease: ease.smooth } satisfies Transition,
  normal: { duration: dur.normal, ease: ease.smooth } satisfies Transition,
  slow:   { duration: dur.slow,   ease: ease.smooth } satisfies Transition,
  xslow:  { duration: dur.xslow,  ease: ease.smooth } satisfies Transition,
} as const;

// ─── Page transition ─────────────────────────────────────────────────────────
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12, filter: "blur(6px)" },
  enter:   { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: dur.slow, ease: ease.smooth } },
  exit:    { opacity: 0, y: -8, filter: "blur(4px)",  transition: { duration: dur.normal, ease: ease.in } },
};

// ─── Fade in up (for scroll reveals) ─────────────────────────────────────────
export const fadeUpVariants: Variants = {
  hidden:  { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: dur.slow, ease: ease.smooth },
  },
};

// ─── Hero blur reveal (letter / word level) ──────────────────────────────────
export const heroWordVariants: Variants = {
  hidden:  { opacity: 0, y: 32, filter: "blur(18px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.85, ease: ease.out, delay: i * 0.14 },
  }),
};

// ─── Stagger container ───────────────────────────────────────────────────────
export const staggerContainer = (stagger = 0.07, delayChildren = 0.1): Variants => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

// ─── Card hover ──────────────────────────────────────────────────────────────
export const cardVariants: Variants = {
  rest:  { y: 0,  transition: t.normal },
  hover: { y: -4, transition: t.fast   },
};

// ─── Lightbox image slide ─────────────────────────────────────────────────────
export const lightboxSlide = (dir: 1 | -1): Variants => ({
  initial: { opacity: 0, x: dir * 40 },
  animate: { opacity: 1, x: 0, transition: t.normal },
  exit:    { opacity: 0, x: dir * -40, transition: t.fast },
});

