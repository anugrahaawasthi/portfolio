import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Anugraha Awasthi — amateur photographer based in Philadelphia, PA.",
};

const gear = [
  { item: "Nikon Z6 II",     role: "Primary body"     },
  { item: "35mm f/1.8 S",    role: "Street & daily"   },
  { item: "50mm f/1.2 S",    role: "Portraits"        },
  { item: "85mm f/1.8 S",    role: "Candid & low-key" },
  { item: "24-70mm f/2.8 S", role: "Travel & event"   },
  { item: "14-30mm f/4 S",   role: "Architecture"     },
];

const influences = [
  "Daido Moriyama",
  "Fan Ho",
  "Vivian Maier",
  "Sohrab Hura",
  "Raghu Rai",
  "Antoine d'Agata",
];

const socials = [
  { label: "Instagram",  href: "https://instagram.com/anugraha"       },
  { label: "Vsco",       href: "https://vsco.co/anugraha"             },
  { label: "Email",      href: "mailto:hello@anugraha.art"            },
];

export default function AboutPage() {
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
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85&auto=format&fit=crop&crop=face"
                  alt="Anugraha Awasthi"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-[9px] font-mono text-white/40 tracking-wider">
                    PHILADELPHIA · 2024
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Gear */}
            <FadeIn distance={12} delay={0.1}>
              <div>
                <p className="text-[9px] font-mono text-muted/60 tracking-[0.45em] uppercase mb-5">
                  Current Gear
                </p>
                <div className="space-y-2">
                  {gear.map((g) => (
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
              I&apos;m an amateur photographer based in Philadelphia, PA. I shoot what moves me — mostly at night, in the cold, or in the in-between hours when a city hasn&apos;t decided yet what it wants to be.
            </p>
          </FadeInItem>

          <FadeInItem>
            <p className="text-sm text-muted/80 leading-relaxed mt-5">
              I started seriously photographing in 2019, mostly on the streets of Philly. The city has been my primary subject ever since — its grit, its contradictions, the way it holds its history and its decay in the same frame without apology.
            </p>
          </FadeInItem>

          <FadeInItem>
            <p className="text-sm text-muted/80 leading-relaxed mt-4">
              By day I work as a Software Engineer. Photography is the counterweight — where engineering asks for precision and repeatability, photography rewards the unrepeatable moment. I&apos;m interested in the image that couldn&apos;t have been planned.
            </p>
          </FadeInItem>

          <FadeInItem>
            <p className="text-sm text-muted/80 leading-relaxed mt-4">
              I shoot on Nikon Z-system mirrorless. Most work is done in low light, often at high ISO, without flash. I print occasionally and am developing a fine art prints collection.
            </p>
            </FadeInItem>

            {/* Influences */}
            <FadeInItem>
              <div className="mt-10 pt-8 border-t border-white/[0.06]">
                <p className="text-[9px] font-mono text-muted/60 tracking-[0.45em] uppercase mb-5">
                  Influences
                </p>
                <div className="flex flex-wrap gap-2">
                  {influences.map((name) => (
                    <span
                      key={name}
                      className="text-[10px] font-mono text-muted/70 border border-white/[0.08] px-2.5 py-1"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInItem>

            {/* Socials */}
            <FadeInItem>
              <div className="mt-8 pt-8 border-t border-white/[0.06]">
                <p className="text-[9px] font-mono text-muted/60 tracking-[0.45em] uppercase mb-5">
                  Find me
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {socials.map((s) => (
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

