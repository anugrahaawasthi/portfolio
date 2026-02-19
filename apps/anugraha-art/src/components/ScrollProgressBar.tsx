"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin cyan→magenta gradient line that tracks scroll progress */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[600] h-[1.5px] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(to right, var(--accent), var(--accent-2))",
      }}
    />
  );
}

