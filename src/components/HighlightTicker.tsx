"use client";

import { useEffect, useState } from "react";

type Item = { value: string; label: string };

/**
 * Cycles through real outcome lines. All items share one grid cell, so the
 * width never changes (no layout shift). Pauses while hovered and stays still
 * for prefers-reduced-motion.
 */
export default function HighlightTicker({ items }: { items: Item[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (hovered || reduced) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 3200);
    return () => clearInterval(t);
  }, [hovered, reduced, items.length]);

  return (
    <span
      className="inline-flex items-center align-baseline"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Screen readers get the full list once, not a changing string */}
      <span className="sr-only select-none">
        {items.map((it) => `${it.value} ${it.label}`).join("; ")}.
      </span>

      <span aria-hidden="true" className="inline-grid">
        {items.map((it, i) => (
          <span
            key={it.label}
            className={`col-start-1 row-start-1 whitespace-normal transition-all duration-500 ease-soft ${
              i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 select-none opacity-0"
            }`}
          >
            <strong className="font-semibold text-brand">{it.value}</strong> {it.label}.
          </span>
        ))}
      </span>
    </span>
  );
}
