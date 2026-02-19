"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const words = title.split(" ");
  const isCenter = align === "center";

  return (
    <div ref={ref} className={cn(isCenter && "text-center")}>
      {/* Eyebrow — slides in from left */}
      {eyebrow && (
        <motion.span
          className={cn(
            "block text-[10px] font-mono text-accent tracking-[0.5em] uppercase mb-3",
            isCenter && "text-center"
          )}
          initial={{ opacity: 0, x: isCenter ? 0 : -18, filter: "blur(5px)" }}
          animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5, ease: ease.smooth }}
        >
          {eyebrow}
        </motion.span>
      )}

      {/* Title — word-by-word blur reveal */}
      <h2
        className={cn(
          "font-display font-bold text-4xl md:text-5xl text-foreground leading-tight tracking-tight",
          isCenter && "text-center"
        )}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className={cn(
              "inline-block overflow-hidden align-bottom",
              i < words.length - 1 && "mr-[0.18em]"
            )}
          >
            <motion.span
              className="inline-block"
              initial={{ y: "110%", opacity: 0, filter: "blur(10px)" }}
              animate={
                inView ? { y: 0, opacity: 1, filter: "blur(0px)" } : {}
              }
              transition={{
                duration: 0.7,
                delay: i * 0.11 + 0.05,
                ease: ease.out,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>

      {/* Description */}
      {description && (
        <motion.p
          className={cn(
            "mt-4 text-sm text-muted leading-relaxed max-w-lg",
            isCenter && "mx-auto text-center"
          )}
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.55, delay: words.length * 0.11 + 0.18 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
