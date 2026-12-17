import Link from "next/link";
import { PERSON, SOCIALS, FOOTER } from "@/config/site";

const footerSocials = SOCIALS.filter((s) => s.label !== "Email");

export function Footer() {
  const year = new Date().getFullYear();
  const tagline = FOOTER.tagline.replace("{year}", String(year));

  return (
    <footer className="border-t border-border mt-32">
      <div className="container-pad py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <Link href="/" className="text-xs tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-200">
            {PERSON.name}
          </Link>
          <p className="text-xs text-muted mt-1">
            {tagline}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social links">
          {footerSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted hover:text-foreground transition-colors duration-200"
            >
              {s.label} ↗
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
