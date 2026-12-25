"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Auto-playing crossfade for project screenshots.
 * Pauses on hover, stays on the first slide for prefers-reduced-motion.
 * Decorative (the surrounding link is aria-hidden), so the dots are indicators, not buttons.
 */
export default function ImageCarousel({
  images,
  sizes,
  interval = 3500,
}: {
  images: string[];
  sizes: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reduced || images.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [paused, reduced, images.length, interval]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-700 ease-soft ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt=""
            fill
            loading="lazy"
            sizes={sizes}
            className="object-cover object-top transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
          />
        </div>
      ))}

      {/* Position dots */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1.5 backdrop-blur-sm">
        {images.map((src, i) => (
          <span
            key={src}
            className={`h-1.5 rounded-full bg-white transition-all duration-300 ${
              i === index ? "w-4 opacity-100" : "w-1.5 opacity-60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
