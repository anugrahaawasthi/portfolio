"use client";

/** Atmospheric effects: grain noise + barely-visible CRT scan line */
export function BackgroundFX() {
  return (
    <>
      {/* Grain */}
      <div
        aria-hidden
        className="noise-overlay pointer-events-none fixed inset-0 z-[998]"
      />
      {/* Scan line */}
      <div aria-hidden className="scanline" />
    </>
  );
}

