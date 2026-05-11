"use client";

import { useEffect, useState } from "react";
import { scrollToTop } from "@/lib/lenis";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      data-cursor="hover"
      className={`group fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 bg-ink/70 text-cream backdrop-blur-md transition-all duration-500 hover:border-accent hover:text-accent sm:bottom-8 sm:right-8 sm:h-14 sm:w-14 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-accent/0 transition-colors duration-500 group-hover:bg-accent/10" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-[18px] sm:w-[18px]"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
