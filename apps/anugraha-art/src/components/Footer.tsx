import Link from "next/link";
import { SITE, PERSON, SOCIALS, CONTACT } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const footerSocials = SOCIALS.filter((s) => s.show.includes("footer"));

  return (
    <footer className="relative z-10 border-t border-white/[0.06] mt-32">
      <div className="container-pad py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-baseline gap-0">
            <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-foreground/50">
              {PERSON.handle}
            </span>
            <span className="font-mono text-xs text-accent/50">.ART</span>
          </div>
          {/* Long-press opens the admin sign-in (see AdminTrigger). */}
          <p data-admin-trigger className="text-[10px] font-mono text-muted mt-1 select-none">
            © {year} · {PERSON.location} · All rights reserved
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer links">
          {footerSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200"
            >
              {s.label} ↗
            </a>
          ))}
          <span className="text-white/[0.06] hidden sm:inline">|</span>
          <a
            href={SITE.mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200"
          >
            Engineering →
          </a>
          <Link
            href="/contact"
            className="text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
