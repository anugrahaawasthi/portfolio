import { SOCIALS, FOOTER } from "@/config/site";

const footerSocials = SOCIALS.filter((s) => s.label !== "Email");

export function Footer() {
  const year = new Date().getFullYear();
  const tagline = FOOTER.tagline.replace("{year}", String(year));

  return (
    <footer className="container-pad mt-14 pb-10">
      <div className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-3.5 normal-case tracking-[0.04em]">
        <p className="flex items-center">
          <span
            className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_10px_rgba(61,245,122,.6)]"
            aria-hidden
          />
          {tagline}
        </p>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social links">
          {footerSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              {s.label} ↗
            </a>
          ))}
        </nav>
      </div>
      {/* Font credits; license texts are in app/fonts/ */}
      <p className="label mt-3 normal-case tracking-[0.04em] opacity-70">
        Set in{" "}
        <a href="https://github.com/noirblancrouge/Beon" target="_blank" rel="noopener noreferrer" className="link underline underline-offset-2">
          Beon
        </a>{" "}
        &amp;{" "}
        <a href="https://github.com/sevmeyer/oxanium" target="_blank" rel="noopener noreferrer" className="link underline underline-offset-2">
          Oxanium
        </a>
        , both under the{" "}
        <a href="https://openfontlicense.org/" target="_blank" rel="noopener noreferrer" className="link underline underline-offset-2">
          SIL Open Font License 1.1
        </a>
      </p>
    </footer>
  );
}
