"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

export default function PageTransition() {
  const curtainRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = curtainRef.current;
    if (!el) return;

    // Intro wipe on first mount
    gsap.fromTo(
      el,
      { y: "0%" },
      { y: "-100%", duration: 1.1, ease: "expo.inOut", delay: 0.1 }
    );
  }, []);

  return <div ref={curtainRef} className="curtain" style={{ transform: "translateY(0%)" }} aria-hidden="true" />;
}
