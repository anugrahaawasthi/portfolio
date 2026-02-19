"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { fadeUpVariants, staggerContainer } from "@/lib/motion";

// ─── Single element fade in ───────────────────────────────────────────────────

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  once?: boolean;
  from?: "bottom" | "left" | "right" | "none";
}

export function FadeIn({
  children,
  className,
  delay = 0,
  distance = 20,
  once = true,
  from = "bottom",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-60px 0px" });

  const initial =
    from === "none"   ? { opacity: 0 } :
    from === "left"   ? { opacity: 0, x: -distance, filter: "blur(8px)" } :
    from === "right"  ? { opacity: 0, x:  distance, filter: "blur(8px)" } :
                        { opacity: 0, y:  distance, filter: "blur(10px)" };

  const active =
    from === "none"   ? { opacity: 1 } :
    from === "left" || from === "right"
                      ? { opacity: 1, x: 0, filter: "blur(0px)" } :
                        { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? active : initial}
      transition={{ duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger container ────────────────────────────────────────────────────────

export function FadeInStagger({
  children,
  className,
  stagger = 0.07,
  delayChildren = 0.05,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px 0px" }}
      variants={staggerContainer(stagger, delayChildren)}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger item ─────────────────────────────────────────────────────────────

export function FadeInItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={cn(className)} variants={fadeUpVariants}>
      {children}
    </motion.div>
  );
}

