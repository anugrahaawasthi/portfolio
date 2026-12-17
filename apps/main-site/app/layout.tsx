import type { Metadata, Viewport } from "next";
import { Oxanium } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { AsciiField } from "@/components/AsciiField";
import { Providers } from "@/components/Providers";
import { PERSON, SITE } from "@/config/site";
import "./globals.css";

// Titles and all other text. SIL OFL 1.1, see app/fonts/Oxanium-OFL.txt
const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  display: "swap",
});

// The name only. SIL OFL 1.1, see app/fonts/Beon-OFL.txt
const beon = localFont({
  src: "./fonts/Beon-Regular.woff2",
  variable: "--font-beon",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: PERSON.name,
    template: `%s — ${PERSON.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: PERSON.name,
    description: SITE.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a07",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oxanium.variable} ${beon.variable}`}>
      <body className="antialiased bg-background text-foreground font-sans">
        <Providers>
          <AsciiField />
          <SiteHeader />
          <div className="relative z-[1]">
            <main className="pt-16">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
