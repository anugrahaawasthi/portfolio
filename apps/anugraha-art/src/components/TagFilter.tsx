"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Tag } from "@/data/tags";

interface TagFilterProps {
  tags: readonly Tag[];
  active: Tag[];
  onChange: (tags: Tag[]) => void;
}

export function TagFilter({ tags, active, onChange }: TagFilterProps) {
  function toggle(tag: Tag) {
    if (active.includes(tag)) {
      onChange(active.filter((t) => t !== tag));
    } else {
      onChange([...active, tag]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
      {/* "All" reset */}
      <button
        onClick={() => onChange([])}
        className={cn(
          "relative text-[10px] font-mono uppercase tracking-[0.35em] px-3 py-1.5 transition-all duration-200",
          "border",
          active.length === 0
            ? "border-accent/40 text-accent"
            : "border-white/[0.08] text-muted hover:text-foreground hover:border-white/20"
        )}
      >
        {active.length === 0 && (
          <motion.span
            layoutId="tag-active-bg"
            className="absolute inset-0 bg-accent/8"
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
          />
        )}
        <span className="relative">All</span>
      </button>

      {tags.map((tag) => {
        const isActive = active.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            className={cn(
              "relative text-[10px] font-mono uppercase tracking-[0.35em] px-3 py-1.5 transition-all duration-200",
              "border",
              isActive
                ? "border-accent/40 text-accent"
                : "border-white/[0.08] text-muted hover:text-foreground hover:border-white/20"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`tag-active-bg-${tag}`}
                className="absolute inset-0 bg-accent/8"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative">{tag}</span>
          </button>
        );
      })}
    </div>
  );
}

