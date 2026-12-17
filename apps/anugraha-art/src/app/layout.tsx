import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { AdminTrigger } from "@/components/AdminTrigger";
import { SITE, PERSON } from "@/config/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PERSON.name} — Photography`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${PERSON.name} — Photography`,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased overflow-x-hidden">
        <SessionProvider>
        {/* ── Persistent atmospheric layers ── */}
        <ScrollProgressBar />
        <BackgroundFX />

        {/* Subtle gradient orbs — fixed background */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          aria-hidden
        >
          <div
            className="absolute -top-32 -left-64 w-[900px] h-[900px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(5,217,232,0.028) 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute bottom-0 -right-64 w-[700px] h-[700px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(120,0,200,0.032) 0%, transparent 65%)",
            }}
          />
        </div>

        <SiteHeader />
        <main className="relative z-10 pt-16">{children}</main>
        <Footer />
        <AdminTrigger />
        </SessionProvider>
      </body>
    </html>
  );
}
