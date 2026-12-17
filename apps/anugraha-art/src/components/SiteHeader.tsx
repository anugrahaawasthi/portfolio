"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { SITE, NAV_LINKS, PERSON } from "@/config/site";
import { ease, dur } from "@/lib/motion";

const navLinks = NAV_LINKS;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => { el.style.overflow = prev; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/85 backdrop-blur-lg border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        {/* Thin cyan top-border when scrolled */}
        <div
          className={cn(
            "absolute top-0 left-0 right-0 h-px transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0"
          )}
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(5,217,232,0.4), transparent)",
          }}
        />

        <div className="container-pad h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-baseline gap-0 select-none"
            aria-label={`${SITE.name} — Home`}
          >
            <span className="font-display font-bold text-sm tracking-[0.18em] uppercase text-foreground transition-opacity duration-200 group-hover:opacity-80">
              {PERSON.handle}
            </span>
            <span className="font-mono text-sm tracking-tight text-accent transition-opacity duration-200 group-hover:opacity-80">
              .ART
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active =
                pathname === link.href || pathname?.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm pb-px transition-colors duration-200",
                    active ? "text-foreground" : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Upload link — only shown when authenticated */}
            {session && (
              <Link
                href="/admin"
                className={cn(
                  "text-xs font-mono px-3 py-1.5 border transition-all duration-200",
                  pathname === "/admin"
                    ? "text-accent border-accent/40"
                    : "text-muted hover:text-accent border-white/10 hover:border-accent/30"
                )}
              >
                Upload
              </Link>
            )}

            {/* Logout — only shown when authenticated */}
            {session && (
              <button
                onClick={() => signOut()}
                className="text-xs font-mono text-muted/50 hover:text-red-400/70 transition-colors duration-200"
              >
                Sign out
              </button>
            )}

            {/* Engineering link */}
            <a
              href={SITE.mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-muted hover:text-accent border border-white/10 hover:border-accent/30 px-3 py-1.5 transition-all duration-200"
            >
              Engineering ↗
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={cn(
                "w-5 h-px bg-foreground origin-center transition-all duration-300",
                menuOpen && "translate-y-[5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "w-5 h-px bg-foreground transition-all duration-200",
                menuOpen && "opacity-0 scale-x-0"
              )}
            />
            <span
              className={cn(
                "w-5 h-px bg-foreground origin-center transition-all duration-300",
                menuOpen && "-translate-y-[5px] -rotate-45"
              )}
            />
          </button>
        </div>
      </header>

      {/* ── Mobile full-screen drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl flex flex-col justify-end pb-16"
          >
            {/* Subtle grid in menu bg */}
            <div className="absolute inset-0 bg-grid opacity-40" />

            <div className="relative container-pad">
              <nav className="flex flex-col gap-1 mb-12">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.08, duration: dur.slow, ease: ease.out }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center gap-4 py-2"
                    >
                      <span className="text-[10px] font-mono text-accent/60 w-4">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display font-bold text-4xl text-foreground group-hover:text-accent transition-colors duration-200">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                {session && (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.06 + 0.08, duration: dur.slow, ease: ease.out }}
                  >
                    <Link
                      href="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center gap-4 py-2"
                    >
                      <span className="text-[10px] font-mono text-accent/60 w-4">
                        {String(navLinks.length + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display font-bold text-4xl text-foreground group-hover:text-accent transition-colors duration-200">
                        Upload
                      </span>
                    </Link>
                  </motion.div>
                )}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.4 }}
                className="flex items-center gap-6"
              >
                <a
                  href={SITE.mainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-muted hover:text-accent transition-colors duration-200"
                >
                  Engineering Portfolio ↗
                </a>
                {session && (
                  <button
                    onClick={() => signOut()}
                    className="text-xs font-mono text-muted/50 hover:text-red-400/70 transition-colors duration-200"
                  >
                    Sign out
                  </button>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

