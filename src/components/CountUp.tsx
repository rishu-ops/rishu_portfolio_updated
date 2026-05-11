"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  to: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  className?: string;
};

export default function CountUp({ to, duration = 1.4, decimals = 0, suffix = "", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      el.textContent = `${to.toFixed(decimals)}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter() {
        gsap.to(obj, {
          val: to,
          duration,
          ease: "power3.out",
          onUpdate() {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      },
    });

    el.textContent = `0${suffix}`;
    return () => {
      trigger.kill();
    };
  }, [to, duration, decimals, suffix, reduced]);

  return <span ref={ref} className={className}>{`0${suffix}`}</span>;
}
