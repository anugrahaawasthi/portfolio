import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { aboutPhoto } from "@/data/photos";

export const metadata: Metadata = {
  title: "About",
  description: "About Anugraha Awasthi — Software Engineer & Visual Storyteller.",
};

const tools = [
  "TypeScript", "React", "Next.js", "Node.js",
  "PostgreSQL", "Redis", "WebGL", "Figma",
  "Nikon Z6 II", "Lightroom", "Capture One",
];

const socials = [
  { label: "GitHub", href: "https://github.com/anugraha" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anugraha" },
  { label: "Instagram", href: "https://instagram.com/anugraha" },
  { label: "anugraha.art", href: "https://anugraha.art" },
  { label: "Email", href: "mailto:hello@anugraha.dev" },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-20 pb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4 font-medium">About</p>
        <h1 className="font-serif font-black text-5xl md:text-7xl leading-[0.9] tracking-tight">
          Hello,
          <br />
          <span className="italic font-medium text-accent">I&apos;m Anugraha</span>
        </h1>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Main content */}
      <section className="container-pad py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16">
          {/* Photo */}
          <div>
            <div className="relative aspect-[3/4] overflow-hidden bg-surface rounded-sm">
              {aboutPhoto ? (
                <Image
                  src={aboutPhoto}
                  alt="Anugraha Awasthi"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-surface" />
              )}
            </div>
            <p className="text-xs text-muted mt-3 text-center">
              Philadelphia · 2024
            </p>
          </div>

          {/* Bio */}
          <div className="space-y-6 pt-2">
            <p className="text-xl leading-relaxed text-foreground font-medium">
              I&apos;m a Software Engineer with a deep love for the craft of building — whether that&apos;s a clean API, a thoughtful interface, or a well-composed photograph.
            </p>
            <p className="text-base text-muted leading-relaxed">
              I currently work on large-scale web systems, focusing on developer tooling, performance, and design systems. My engineering philosophy is simple: software should feel effortless to use, even when the underlying complexity is enormous.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Outside of code, I&apos;m a photographer. I shoot street, portraiture, and architecture — mostly around Philadelphia and the Northeast, with occasional excursions elsewhere. Photography taught me that constraints make better work, and I carry that into everything I build.
            </p>
            <p className="text-base text-muted leading-relaxed">
              I&apos;m based in Philadelphia, open to remote collaboration globally, and occasionally take on freelance engineering or photography work.
            </p>

            {/* Currently */}
            <div className="pt-4 border-t border-border">
              <p className="text-[10px] uppercase tracking-wider text-muted mb-4">Currently</p>
              <ul className="space-y-2">
                {[
                  "Engineering at [Company] · Full-time",
                  "Building open-source tools for photographers",
                  "Exploring the Deccan Plateau with a Nikon",
                ].map((item) => (
                  <li key={item} className="text-sm text-muted flex items-start gap-2">
                    <span className="text-accent mt-1.5 shrink-0 w-1 h-1 rounded-full bg-accent block" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="pt-4 border-t border-border">
              <p className="text-[10px] uppercase tracking-wider text-muted mb-4">Tools & Stack</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] uppercase tracking-wider text-muted border border-border px-2.5 py-1 rounded-full"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="pt-4 border-t border-border">
              <p className="text-[10px] uppercase tracking-wider text-muted mb-4">Find me at</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-sm text-muted hover:text-foreground transition-colors duration-200"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6 flex items-center gap-6">
              <Link
                href="/contact"
                className="group flex items-center gap-2 text-sm font-medium border border-foreground/20 hover:border-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-foreground hover:text-background"
              >
                Get in touch
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/work"
                className="text-sm text-muted hover:text-foreground transition-colors duration-200"
              >
                View my work →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

