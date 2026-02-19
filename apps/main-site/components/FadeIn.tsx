"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Direction the element slides in from */
  from?: "bottom" | "left" | "right" | "none";
  /** Distance in pixels */
  distance?: number;
  /** Re-trigger every time element enters viewport */
  once?: boolean;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  from = "bottom",
  distance = 20,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-60px 0px" });

  const initial =
    from === "none"
      ? { opacity: 0 }
      : from === "left"
        ? { opacity: 0, x: -distance }
        : from === "right"
          ? { opacity: 0, x: distance }
          : { opacity: 0, y: distance };

  const animate =
    from === "none"
      ? { opacity: inView ? 1 : 0 }
      : from === "left" || from === "right"
        ? { opacity: inView ? 1 : 0, x: inView ? 0 : from === "left" ? -distance : distance }
        : { opacity: inView ? 1 : 0, y: inView ? 0 : distance };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/** Stagger wrapper — children each receive a mounting delay */
export function FadeInStagger({
  children,
  className,
  staggerDelay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Use inside FadeInStagger */
export function FadeInItem({
  children,
  className,
  distance = 20,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

