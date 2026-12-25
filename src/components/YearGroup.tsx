"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One year on the "Recent work" timeline.
 * - The year rolls up digit by digit the first time it scrolls into view.
 * - Its dot lights up (and the year turns green) while you're reading that year.
 * - The rail fills with green as you scroll through the year's projects.
 * Digits stay visible without JS / with reduced motion (CSS in globals.css).
 */
export default function YearGroup({ year, children }: { year: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const isYear = /^\d{4}$/.test(year);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;
      const p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
      setProgress(p);
      const inView = r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4;
      setActive(inView);
      if (r.top < window.innerHeight * 0.8) setSeen(true);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="relative grid gap-6 lg:grid-cols-[200px_1fr] lg:gap-8">
      {/* Year rail */}
      <div className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-10 hidden w-px bg-[var(--color-line)] lg:block" />
        <span
          aria-hidden="true"
          className="absolute left-[13px] top-10 hidden w-px origin-top bg-brand transition-[height] duration-150 ease-linear lg:block"
          style={{ height: `calc((100% - 2.5rem) * ${progress})` }}
        />

        <div className="flex items-center gap-3 lg:sticky lg:top-32">
          <span
            aria-hidden="true"
            className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 bg-white transition-all duration-500 ease-soft ${
              active ? "border-brand/40 shadow-[0_0_0_6px_rgba(2,89,78,0.08)]" : "border-[var(--color-line)]"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ease-soft ${
                active ? "scale-125 bg-brand" : "bg-[var(--color-year)]"
              }`}
            />
          </span>

          {isYear ? (
            <span
              aria-label={year}
              className={`flex overflow-hidden font-display text-[38px] font-semibold leading-none tracking-[-0.03em] transition-colors duration-500 lg:text-[52px] ${
                active ? "text-brand" : "text-[var(--color-year)]"
              }`}
            >
              {year.split("").map((d, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`year-digit inline-block ${seen ? "on" : ""}`}
                  style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                >
                  {d}
                </span>
              ))}
            </span>
          ) : (
            <span className="rounded-full border border-dashed border-brand/40 bg-white px-3 py-1 text-[15px] font-semibold text-brand">
              {year}
            </span>
          )}
        </div>
      </div>

      {/* Projects in that year */}
      <div className="space-y-8 lg:space-y-10">{children}</div>
    </div>
  );
}
