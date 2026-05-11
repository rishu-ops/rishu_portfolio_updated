"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import BracketLabel from "@/components/BracketLabel";

type Props = {
  number: string;
  eyebrow?: string;
  title: string;
  className?: string;
};

export default function SectionHeader({ number, eyebrow, title, className = "" }: Props) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (reduced || !titleRef.current || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current!, {
        type: "words,lines",
        linesClass: "mask-line",
      });

      gsap.set(split.words, { yPercent: 110 });
      gsap.to(split.words, {
        yPercent: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.04,
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%",
        },
      });

      if (numberRef.current) {
        const finalValue = number;
        const numberEl = numberRef.current;
        const obj = { count: 0 };
        const target = parseInt(finalValue, 10) || 0;
        gsap.to(obj, {
          count: target,
          duration: 1,
          ease: "power3.out",
          snap: { count: 1 },
          scrollTrigger: { trigger: wrapperRef.current, start: "top 85%" },
          onUpdate() {
            numberEl.textContent = String(obj.count).padStart(2, "0");
          },
        });
      }

      return () => split.revert();
    }, wrapperRef);

    return () => ctx.revert();
  }, [reduced, number]);

  return (
    <div ref={wrapperRef} className={className}>
      {eyebrow ? (
        <div className="mb-6 sm:mb-8 md:mb-10">
          <BracketLabel>{eyebrow}</BracketLabel>
        </div>
      ) : null}

      <div className="grid gap-3 sm:gap-4 md:grid-cols-12 md:items-end md:gap-6">
        <div className="md:col-span-2">
          <span
            ref={numberRef}
            className="section-number font-display text-4xl font-bold leading-none text-accent sm:text-5xl md:text-7xl"
          >
            {number}
          </span>
        </div>
        <div className="md:col-span-10">
          <h2
            ref={titleRef}
            className="font-display text-display-md font-bold uppercase tracking-tightest text-cream"
          >
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
}
