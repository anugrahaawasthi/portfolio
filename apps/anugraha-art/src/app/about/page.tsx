import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";
import Image from "next/image";
import Link from "next/link";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { PERSON, BIO, GEAR, SOCIALS } from "@/config/site";
import { aboutPhoto } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description: `About ${PERSON.name} — ${PERSON.role.toLowerCase()} based in ${PERSON.location}.`,
};

const aboutSocials = SOCIALS.filter((s) => s.show.includes("about"));

export default function AboutPage() {
  // Still placeholder copy: hidden on production until it's written.
  if (!SHOW_PLACEHOLDERS) notFound();

  return (
    <>
      {/* Header */}
      <section className="container-pad pt-20 pb-16">
        <FadeIn delay={0.05} from="none">
          <span className="block text-[10px] font-mono text-accent tracking-[0.5em] uppercase mb-4">
            About
          </span>
        </FadeIn>
        <FadeIn delay={0.12} distance={28}>
          <h1
            data-admin-trigger
            className="font-display font-black tracking-tight leading-[0.92]"
            style={{ fontSize: "clamp(2.2rem, 7vw, 6.5rem)" }}
          >
            <span className="block">The</span>
            <span className="block text-accent/85">Photographer</span>
          </h1>
        </FadeIn>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Main content */}
      <section className="container-pad py-20">
        <div className="grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-16">

          {/* Photo + gear */}
          <div className="space-y-10">
            <FadeIn distance={16}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/[0.07]">
                {aboutPhoto ? (
                  <Image
                    src={aboutPhoto}
                    alt={PERSON.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-dashed border-white/[0.08]">
                    <p className="text-[9px] font-mono text-muted/30 tracking-[0.4em] uppercase">No portrait yet</p>
                    <p className="text-[9px] font-mono text-muted/20 text-center px-4 leading-relaxed">
                      Upload to <span className="text-accent/30">Portfolio/_about/</span>
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-[9px] font-mono text-white/40 tracking-wider">
                    {PERSON.location.toUpperCase()} · 2024
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn distance={12} delay={0.1}>
              <div>
                <p className="text-[9px] font-mono text-muted/60 tracking-[0.45em] uppercase mb-5">
                  Current Gear
                </p>
                <div className="space-y-2">
                  {GEAR.map((g) => (
                    <div
                      key={g.item}
                      className="flex items-center justify-between py-2 border-b border-white/[0.05] last:border-b-0"
                    >
                      <span className="text-xs font-mono text-foreground/70">{g.item}</span>
                      <span className="text-[10px] font-mono text-muted/50">{g.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Bio */}
          <FadeInStagger stagger={0.1} delayChildren={0.1}>
            <FadeInItem>
              <p className="text-xl text-foreground/85 leading-relaxed font-sans font-medium">
                I&apos;m an {PERSON.role.toLowerCase()} based in {PERSON.location}.{" "}
                {BIO.short.split(". ").slice(1).join(". ")}
              </p>
            </FadeInItem>

            {BIO.paragraphs.map((para, i) => (
              <FadeInItem key={i}>
                <p className="text-sm text-muted/80 leading-relaxed mt-4">{para}</p>
              </FadeInItem>
            ))}

            {/* Socials */}
            <FadeInItem>
              <div className="mt-8 pt-8 border-t border-white/[0.06]">
                <p className="text-[9px] font-mono text-muted/60 tracking-[0.45em] uppercase mb-5">
                  Find me
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {aboutSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="text-xs font-mono text-muted/70 hover:text-accent transition-colors duration-200"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </FadeInItem>

            {/* CTA */}
            <FadeInItem>
              <div className="mt-10 flex items-center gap-5">
                <Link
                  href="/contact"
                  className="group flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] border border-accent/25 hover:border-accent/60 hover:bg-accent/5 px-5 py-2.5 text-accent/70 hover:text-accent transition-all duration-200"
                >
                  Get in touch
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="/work"
                  className="text-xs font-mono text-muted/60 hover:text-accent transition-colors duration-200"
                >
                  View work →
                </Link>
              </div>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>
    </>
  );
}
