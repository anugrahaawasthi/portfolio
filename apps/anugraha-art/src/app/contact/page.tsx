import type { Metadata } from "next";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anugraha Awasthi — photography inquiries, prints, and commissions.",
};

const channels = [
  {
    label:       "Email",
    value:       "hello@anugraha.art",
    href:        "mailto:hello@anugraha.art",
    description: "Commissions, print inquiries, or just a hello.",
  },
  {
    label:       "Instagram",
    value:       "@anugraha",
    href:        "https://instagram.com/anugraha",
    description: "Latest work and behind-the-scenes.",
  },
  {
    label:       "VSCO",
    value:       "vsco.co/anugraha",
    href:        "https://vsco.co/anugraha",
    description: "Curated photo journal.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="container-pad pt-20 pb-16">
        <FadeIn delay={0.05} from="none">
          <span className="block text-[10px] font-mono text-accent tracking-[0.5em] uppercase mb-4">
            Contact
          </span>
        </FadeIn>
        <FadeIn delay={0.12} distance={28}>
          <h1
            className="font-display font-black tracking-tight leading-[0.92]"
            style={{ fontSize: "clamp(2.2rem, 8vw, 7.5rem)" }}
          >
            <span className="block">Let&apos;s</span>
            <span className="block text-accent/85">Connect</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.22} distance={16}>
          <p className="mt-6 text-sm text-muted/80 max-w-sm leading-relaxed font-mono">
            Open to commissions, collaborations, and exhibition inquiries. I reply to everything.
          </p>
        </FadeIn>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Channels */}
      <section className="container-pad py-20">
        <FadeInStagger stagger={0.1} className="space-y-0">
          {channels.map((c) => (
            <FadeInItem key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel={c.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="group flex items-start gap-6 py-7 border-b border-white/[0.06] hover:bg-white/[0.015] transition-all duration-200 -mx-4 px-4"
              >
                <div className="shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-muted/30 group-hover:bg-accent transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display font-bold text-xl text-foreground/80 group-hover:text-accent transition-colors duration-200">
                      {c.label}
                    </p>
                    <span className="text-muted/30 group-hover:text-accent/50 transition-colors duration-200 text-sm font-mono">
                      ↗
                    </span>
                  </div>
                  <p className="text-xs font-mono text-muted/50 mt-0.5">{c.value}</p>
                  <p className="text-sm text-muted/60 mt-2 leading-relaxed">{c.description}</p>
                </div>
              </a>
            </FadeInItem>
          ))}
        </FadeInStagger>

        {/* Mailto CTA */}
        <FadeIn delay={0.4} distance={12} className="mt-16">
          <a
            href="mailto:hello@anugraha.art"
            className="group flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] border border-accent/20 hover:border-accent/50 hover:bg-accent/5 px-6 py-3 text-accent/60 hover:text-accent transition-all duration-200 w-fit"
          >
            Open email client
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </FadeIn>
      </section>
    </>
  );
}

