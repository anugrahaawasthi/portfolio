import type { Metadata } from "next";
import { PageWrapper } from "@/components/PageWrapper";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anugraha Awasthi.",
};

const channels = [
  {
    label: "Email",
    value: "hello@anugraha.dev",
    href: "mailto:hello@anugraha.dev",
    description: "Best for project inquiries or general conversation.",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/anugraha",
    href: "https://linkedin.com/in/anugraha",
    description: "Professional background and experience.",
  },
  {
    label: "GitHub",
    value: "github.com/anugraha",
    href: "https://github.com/anugraha",
    description: "Open-source work and side projects.",
  },
  {
    label: "Instagram",
    value: "@anugraha",
    href: "https://instagram.com/anugraha",
    description: "Photography and visual work.",
  },
];

export default function ContactPage() {
  return (
    <PageWrapper>
      {/* Header */}
      <section className="container-pad pt-20 pb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4 font-medium">Contact</p>
        <h1 className="font-serif font-black text-5xl md:text-7xl leading-[0.9] tracking-tight">
          Let&apos;s
          <br />
          <span className="italic font-medium text-accent">talk</span>
        </h1>
        <p className="mt-6 text-base text-muted max-w-sm leading-relaxed">
          Whether it&apos;s a project, a question, or just a hello — I read everything and reply to most things.
        </p>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Content */}
      <section className="container-pad py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact form */}
          <div>
            <p className="text-xs uppercase tracking-wider text-muted mb-8">Send a message</p>
            <ContactForm />
          </div>

          {/* Channels */}
          <div>
            <p className="text-xs uppercase tracking-wider text-muted mb-8">Or reach me at</p>
            <div className="space-y-6">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={c.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group flex items-start gap-5 py-5 border-b border-border last:border-b-0 transition-colors duration-200"
                >
                  <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-muted group-hover:bg-accent mt-2 transition-colors duration-200" />
                  <div>
                    <p className="text-sm font-medium group-hover:text-accent transition-colors duration-200">
                      {c.label}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{c.value}</p>
                    <p className="text-xs text-muted mt-1">{c.description}</p>
                  </div>
                  <span className="ml-auto text-muted group-hover:text-foreground transition-colors duration-200 text-sm pt-0.5 opacity-0 group-hover:opacity-100">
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

