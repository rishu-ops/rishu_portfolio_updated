"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

type Props = {
  text: string;
  className?: string;
  trigger?: "hover" | "view";
};

export default function ShuffleText({ text, className = "", trigger = "hover" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (reduced) {
        el.textContent = text;
        return;
      }
      let frame = 0;
      const totalFrames = 28;
      const original = text;
      const cancel = () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
      cancel();

      const tick = () => {
        frame++;
        const progress = frame / totalFrames;
        const unlocked = Math.floor(progress * original.length);
        let out = "";
        for (let i = 0; i < original.length; i++) {
          const ch = original[i];
          if (ch === " ") out += " ";
          else if (i < unlocked) out += ch;
          else out += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        el.textContent = out;
        if (frame < totalFrames) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          el.textContent = original;
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    if (trigger === "hover") {
      el.addEventListener("mouseenter", run);
      return () => el.removeEventListener("mouseenter", run);
    }

    // trigger === "view"
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text, trigger, reduced]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
