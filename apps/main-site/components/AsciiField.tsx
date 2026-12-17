"use client";

import { useEffect, useRef } from "react";

/** Glyph ramp, darkest to brightest */
const CH = " .·:-=+*#%@".split("");
/** Font size and cell height in CSS pixels */
const FS = 14;
/** Radius of the pointer's glow, in CSS pixels */
const R = 150;

/**
 * Full-screen ASCII field behind the page. Glyphs drift slowly and brighten
 * around the pointer. Colours and alpha come from the --glyph, --base and
 * --peak CSS variables. With prefers-reduced-motion it draws a still frame
 * and only redraws when the pointer moves.
 */
export function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const x = cv?.getContext("2d");
    if (!cv || !x) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    let cells = new Float32Array(0);
    let seed = new Float32Array(0);
    let mx = -1e4;
    let my = -1e4;
    let rgb = "61, 245, 122";
    let base = 0.07;
    let peak = 0.3;
    let family = "monospace";
    let run = true;
    let raf = 0;
    let disposed = false;

    const vars = () => {
      const s = getComputedStyle(document.body);
      rgb = s.getPropertyValue("--glyph").trim() || rgb;
      base = parseFloat(s.getPropertyValue("--base")) || base;
      peak = parseFloat(s.getPropertyValue("--peak")) || peak;
      family = s.fontFamily || family;
    };

    const draw = () => {
      x.clearRect(0, 0, W, H);
      const t = performance.now() / 1000;
      const cw = FS * 0.75;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const px = c * cw;
          const py = r * FS;
          const d = Math.hypot(px - mx, py - my);
          const target = d < R ? 1 - d / R : 0;
          cells[i] += (target - cells[i]) * (reduce ? 1 : 0.12);
          const e = cells[i];
          const n = 0.5 + 0.5 * Math.sin(c * 0.35 + r * 0.22 + t * 0.4 + seed[i] * 3);
          const lvl = Math.min(CH.length - 1, Math.floor((n * 0.35 + e * 0.9) * CH.length));
          const a = base * (0.5 + n * 0.5) + e * peak;
          if (lvl <= 0 || a < 0.01) continue;
          x.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
          x.fillText(CH[lvl], px, py);
        }
      }
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.font = `${FS}px ${family}`;
      x.textBaseline = "top";
      cols = Math.ceil(W / (FS * 0.75));
      rows = Math.ceil(H / FS);
      cells = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows).map(() => Math.random());
      draw();
    };

    const loop = () => {
      if (disposed) return;
      if (run) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (reduce) draw();
    };
    const onLeave = () => {
      mx = -1e4;
      my = -1e4;
      if (reduce) draw();
    };
    const onVisibility = () => {
      run = !document.hidden;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVisibility);

    vars();
    size();
    // Redo once the web fonts are in, so glyphs use Oxanium rather than the fallback
    document.fonts?.ready.then(() => {
      if (disposed) return;
      vars();
      size();
    });
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
