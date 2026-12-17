import type { Metadata } from "next";
import { PageWrapper } from "@/components/PageWrapper";
import { ContactForm } from "@/components/ContactForm";
import { PERSON, CONTACT } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${PERSON.name}.`,
};

export default function ContactPage() {
  return (
    <PageWrapper>
      {/* Header */}
      <section className="container-pad pt-16 pb-12">
        <p className="label">Contact</p>
        <h1 className="mt-4 leading-[0.95]" style={{ fontSize: "clamp(40px, 7vw, 88px)" }}>
          Let&apos;s <span className="acc">talk</span>
        </h1>
        <p className="mt-6 max-w-md text-muted">{CONTACT.subheading}</p>
      </section>

      {/* Content */}
      <section className="container-pad pb-12">
        <div className="grid grid-cols-1 gap-16 border-t border-border pt-10 md:grid-cols-2">
          {/* Contact form */}
          <div>
            <p className="label mb-8">Send a message</p>
            <ContactForm />
          </div>

          {/* Channels */}
          <div>
            <p className="label mb-4">Or reach me at</p>
            <div>
              {CONTACT.channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={c.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group flex items-start gap-5 border-b border-border py-5 last:border-b-0"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted transition-colors duration-200 group-hover:bg-accent"
                    aria-hidden
                  />
                  <div>
                    <p className="font-medium transition-colors duration-200 group-hover:text-accent">
                      {c.label}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{c.value}</p>
                    <p className="mt-1 text-sm text-muted">{c.description}</p>
                  </div>
                  <span
                    className="ml-auto pt-0.5 text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
