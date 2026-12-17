import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { PERSON, PRINTS, CONTACT } from "@/config/site";

export const metadata: Metadata = {
  title: "Prints",
  description: `Fine art prints by ${PERSON.name} — archival-quality, limited editions. Coming soon.`,
};

export default function PrintsPage() {
  // Still placeholder copy: hidden on production until it's written.
  if (!SHOW_PLACEHOLDERS) notFound();

  return (
    <section className="container-pad min-h-[85vh] flex flex-col justify-end pb-24 pt-28">
      <FadeInStagger stagger={0.1}>
        <FadeInItem>
          <span className="block text-[10px] font-mono text-accent/60 tracking-[0.5em] uppercase mb-4">
            Fine Art Prints
          </span>
        </FadeInItem>

        <FadeInItem>
          <h1
            className="font-display font-black tracking-tight text-foreground leading-[0.92]"
            style={{ fontSize: "clamp(2.5rem, 8.5vw, 8.5rem)" }}
          >
            <span className="block">Coming</span>
            <span className="block text-accent/85">Soon.</span>
          </h1>
        </FadeInItem>

        <FadeInItem>
          <div className="mt-10 w-8 h-px bg-accent/20 mb-6" />
          <p className="text-sm text-muted/80 leading-relaxed max-w-sm font-mono">
            {PRINTS.bodyCopy}
          </p>
        </FadeInItem>

        <FadeInItem>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <a
              href={CONTACT.printInquiryHref}
              className="group flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] border border-accent/25 hover:border-accent/60 hover:bg-accent/5 px-5 py-2.5 text-accent/70 hover:text-accent transition-all duration-200"
            >
              {PRINTS.ctaLabel}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <p className="text-[10px] font-mono text-muted/40">{PRINTS.footerNote}</p>
          </div>
        </FadeInItem>

        {/* Decorative shimmer placeholder grid */}
        <FadeInItem>
          <div className="mt-20 grid grid-cols-3 md:grid-cols-6 gap-2 opacity-15">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-surface-2 rounded-sm shimmer" />
            ))}
          </div>
        </FadeInItem>
      </FadeInStagger>
    </section>
  );
}
