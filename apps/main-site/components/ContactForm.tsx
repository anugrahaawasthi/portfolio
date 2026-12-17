"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/config/site";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Opens mail client as a graceful fallback — swap for an API route or Resend/Formspree later
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("sent"), 500);
  };

  const inputClass = cn(
    "w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-muted/70",
    "focus:outline-none focus:border-accent transition-colors duration-200"
  );

  if (status === "sent") {
    return (
      <div className="py-8">
        <p className="text-2xl font-bold">Thanks for reaching out.</p>
        <p className="mt-2 text-muted">I&apos;ll get back to you soon.</p>
        <button
          onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
          className="link mt-6 text-sm"
        >
          send another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className="label mb-2 block">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="label mb-2 block">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="label mb-2 block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="What's on your mind?"
          className={cn(inputClass, "resize-none")}
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-acc">
        {status === "sending" ? "sending…" : "send message"} <span aria-hidden>→</span>
      </button>
    </form>
  );
}
