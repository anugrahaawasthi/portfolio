import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Anugraha Awasthi",
    template: "%s — Anugraha Awasthi",
  },
  description:
    "Software Engineer & Visual Storyteller. Building at the intersection of code and light.",
  openGraph: {
    title: "Anugraha Awasthi",
    description:
      "Software Engineer & Visual Storyteller. Building at the intersection of code and light.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable}`}
    >
      <body className="antialiased bg-background text-foreground font-sans">
        <SiteHeader />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
