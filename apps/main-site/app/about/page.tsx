import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageWrapper } from "@/components/PageWrapper";
import { aboutPhoto } from "@/data/photos";
import { PERSON, ABOUT, SOCIALS } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${PERSON.name}: ${PERSON.role.toLowerCase()} building LLM systems for production and at home.`,
};

export default function AboutPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-16 pb-12">
        <p className="label">About</p>
        <h1 className="mt-4 leading-[0.95]" style={{ fontSize: "clamp(40px, 7vw, 88px)" }}>
          Hello, I&apos;m
          <span className="font-name acc block">{PERSON.firstName}</span>
        </h1>
      </section>

      {/* Main content */}
      <section className="container-pad pb-12">
        <div className="grid grid-cols-1 gap-12 border-t border-border pt-10 md:grid-cols-[1fr_2fr] md:gap-16">
          {/* Photo */}
          <div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-surface">
              {aboutPhoto ? (
                <Image
                  src={aboutPhoto}
                  alt={PERSON.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-surface" />
              )}
            </div>
            <p className="label mt-3 text-center normal-case tracking-[0.04em]">{ABOUT.photoCaption}</p>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            {ABOUT.bio.map((para, i) => (
              <p key={i} className={i === 0 ? "text-xl font-medium leading-relaxed" : "text-muted"}>
                {para}
              </p>
            ))}

            {/* Currently */}
            <div className="border-t border-border pt-5">
              <p className="label">Lately</p>
              <ul className="mt-4 space-y-2">
                {ABOUT.currently.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted">
                    <span className="acc shrink-0" aria-hidden>›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="border-t border-border pt-5">
              <p className="label">Tools &amp; stack</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {ABOUT.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border px-2.5 py-1 text-[12px] text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="border-t border-border pt-5">
              <p className="label">Find me at</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="link text-sm"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <Link href="/contact" className="btn btn-acc">
                get in touch <span aria-hidden>→</span>
              </Link>
              <Link href="/work" className="btn">
                view my work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
