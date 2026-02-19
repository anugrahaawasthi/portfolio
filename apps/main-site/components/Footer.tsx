import Link from "next/link";

const socials = [
  { label: "GitHub", href: "https://github.com/anugraha" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anugraha" },
  { label: "Instagram", href: "https://instagram.com/anugraha" },
  { label: "anugraha.art", href: "https://anugraha.art" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-32">
      <div className="container-pad py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <Link href="/" className="text-xs tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-200">
            Anugraha Awasthi
          </Link>
          <p className="text-xs text-muted mt-1">
            © {year} · Built with Next.js
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social links">
          {socials.map((s) => (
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

