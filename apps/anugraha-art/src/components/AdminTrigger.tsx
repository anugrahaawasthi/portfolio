"use client";

import { useEffect, useRef, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

const HOLD_MS = 800;

/**
 * Invisible component — always mounted in the root layout.
 *
 * Listens for an 800ms long-press on any element with [data-admin-trigger]
 * via document event delegation. Shows a minimal sign-in modal on trigger.
 * No visible DOM, no keyboard shortcut, no hints in the HTML.
 */
export function AdminTrigger() {
  const { data: session, status } = useSession();
  const [modalOpen, setModalOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function isOnTrigger(target: EventTarget | null): boolean {
      let el = target as HTMLElement | null;
      while (el) {
        if (el.dataset?.adminTrigger !== undefined) return true;
        el = el.parentElement;
      }
      return false;
    }

    function onDown(e: PointerEvent) {
      if (!isOnTrigger(e.target)) return;
      timerRef.current = setTimeout(() => setModalOpen(true), HOLD_MS);
    }

    function onUp() {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }

    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!modalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={() => setModalOpen(false)}
    >
      <div
        className="relative bg-background border border-white/[0.08] rounded-sm p-8 w-80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[9px] font-mono text-accent/50 tracking-[0.5em] uppercase mb-5">
          Admin
        </p>

        {status === "loading" ? (
          <p className="text-xs font-mono text-muted/50">Loading…</p>
        ) : session ? (
          <>
            <p className="text-sm text-foreground/70 mb-1">{session.user?.name}</p>
            <p className="text-[10px] font-mono text-muted/40 mb-6">{session.user?.email}</p>
            <div className="flex gap-3">
              <a
                href="/admin"
                className="flex-1 text-center text-[11px] font-mono uppercase tracking-[0.25em] border border-accent/30 hover:border-accent/70 px-4 py-2.5 text-accent/70 hover:text-accent transition-all duration-200"
              >
                Open Admin
              </a>
              <button
                onClick={() => signOut()}
                className="text-[11px] font-mono text-muted/40 hover:text-muted/70 px-3 transition-colors duration-200"
              >
                Sign out
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-foreground/60 mb-6 leading-relaxed">
              Sign in to access the admin uploader.
            </p>
            <button
              onClick={() => signIn("google", { callbackUrl: "/admin" })}
              className="w-full text-[11px] font-mono uppercase tracking-[0.25em] border border-accent/30 hover:border-accent/70 px-4 py-2.5 text-accent/70 hover:text-accent transition-all duration-200"
            >
              Sign in with Google
            </button>
          </>
        )}

        <button
          onClick={() => setModalOpen(false)}
          className="absolute top-3 right-3 text-muted/30 hover:text-muted/60 text-lg leading-none transition-colors"
          aria-label="Close"
        >
          ×
        </button>
      </div>
    </div>
  );
}
