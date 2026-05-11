"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  children: React.ReactNode;
  as?: "button" | "a";
  href?: string;
  className?: string;
  strength?: number;
  onClick?: (e: React.MouseEvent) => void;
};

export default function MagneticButton({
  children,
  as = "button",
  href,
  className = "",
  strength = 0.35,
  onClick,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const setX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const setY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      setX(x * strength);
      setY(y * strength);
    };

    const onLeave = () => {
      setX(0);
      setY(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, strength]);

  const baseClass = `inline-flex items-center justify-center gap-3 rounded-full border border-cream/20 px-7 py-4 font-display text-sm uppercase tracking-[0.18em] transition-colors duration-200 hover:border-accent hover:text-accent ${className}`;

  if (as === "a" && href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} className={baseClass} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} className={baseClass} onClick={onClick}>
      {children}
    </button>
  );
}
