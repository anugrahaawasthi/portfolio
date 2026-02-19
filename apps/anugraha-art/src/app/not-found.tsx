import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-pad min-h-[85vh] flex flex-col justify-end pb-24 pt-28">
      <span className="block text-[10px] font-mono text-accent/50 tracking-[0.5em] uppercase mb-6">
        404
      </span>
      <h1
        className="font-display font-black tracking-tight leading-[0.92]"
        style={{ fontSize: "clamp(2.5rem, 8.5vw, 8rem)" }}
      >
        <span className="block">Frame</span>
        <span className="block text-accent/80">not found</span>
      </h1>

      <div className="mt-10 w-8 h-px bg-accent/15 mb-6" />

      <p className="text-sm font-mono text-muted/70 max-w-sm leading-relaxed">
        This page doesn&apos;t exist, or the exposure was too long and it burned away.
      </p>

      <div className="mt-10 flex items-center gap-6">
        <Link
          href="/"
          className="group flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] border border-accent/20 hover:border-accent/50 hover:bg-accent/5 px-5 py-2.5 text-accent/60 hover:text-accent transition-all duration-200"
        >
          <ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-1" />
          Back to home
        </Link>
        <Link
          href="/work"
          className="text-xs font-mono text-muted/50 hover:text-accent transition-colors duration-200"
        >
          View work →
        </Link>
      </div>
    </div>
  );
}

