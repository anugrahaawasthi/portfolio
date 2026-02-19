import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-pad min-h-[80vh] flex flex-col items-start justify-end pb-24 pt-28">
      <p className="text-xs uppercase tracking-[0.3em] text-muted mb-6 font-medium">404</p>
      <h1
        className="font-serif font-black leading-[0.88] tracking-tight"
        style={{ fontSize: "clamp(4rem, 12vw, 9rem)" }}
      >
        Page
        <br />
        <em className="not-italic font-medium text-accent">not found</em>
      </h1>

      <div className="mt-10 w-8 h-px bg-border" />

      <p className="mt-6 text-base text-muted max-w-sm leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back.
      </p>

      <div className="mt-10 flex items-center gap-6">
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-medium border border-foreground/20 hover:border-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-foreground hover:text-background"
        >
          <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-1" />
          Back to home
        </Link>
        <Link
          href="/work"
          className="text-sm text-muted hover:text-foreground transition-colors duration-200"
        >
          View work →
        </Link>
      </div>
    </div>
  );
}

