"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/lib/data";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const shapeRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      // Kinetic name reveal
      const split = new SplitText(nameRef.current!, { type: "chars,words" });
      gsap.set(split.chars, { yPercent: 130, rotate: 6 });
      gsap.to(split.chars, {
        yPercent: 0,
        rotate: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.025,
        delay: 0.6,
      });

      // Continuous slow rotation on decorative shape
      gsap.to(shapeRef.current, {
        rotate: 360,
        duration: 60,
        ease: "none",
        repeat: -1,
      });

      const mm = gsap.matchMedia();

      // Desktop: pin the hero + fade its content as you scroll past.
      // Uses default pinSpacing (true) so About scrolls in cleanly *after*
      // the pinned region — no more overlap with the hero text.
      mm.add("(min-width: 768px)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=80%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          })
          .to(shapeRef.current, { yPercent: 25, scale: 1.1 }, 0)
          .to(
            contentRef.current,
            { yPercent: -8, opacity: 0, scale: 0.96, ease: "none" },
            0,
          );
      });

      // Mobile: no pinning. Just a light fade as the hero leaves the viewport.
      mm.add("(max-width: 767px)", () => {
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      return () => {
        split.revert();
        mm.revert();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex md:min-h-[100svh] w-full items-end overflow-hidden border-b border-line"
    >
      <div
        ref={shapeRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-15%] top-[-20%] h-[80vmin] w-[80vmin] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(136,206,2,0.16), rgba(136,206,2,0) 35%, rgba(238,229,214,0.06) 70%, rgba(136,206,2,0.16))",
          filter: "blur(40px)",
        }}
      />

      <div className="absolute left-4 top-1/3 hidden -rotate-90 origin-top-left text-[10px] uppercase tracking-[0.4em] text-muted lg:block">
        Portfolio / {new Date().getFullYear()}
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-12 pt-28 sm:px-8 sm:pb-20 sm:pt-32 md:px-10 md:pt-40"
      >
        {/* Two-column layout: text left, portrait right */}
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          {/* ── Left: text content ── */}
          <div className="flex-1">
            <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-muted sm:mb-7 sm:text-xs">
              <span className="text-accent">↳</span> {profile.role} ·{" "}
              {profile.location}
            </p>

            <h1
              ref={nameRef}
              className="font-display font-bold uppercase tracking-tightest text-cream text-display-xl"
            >
              <span className="block">Rishu</span>
              <span className="block text-accent">Rana.</span>
            </h1>

            <div className="mt-8 grid gap-5 border-t border-line pt-5 sm:mt-10 sm:gap-6 sm:pt-6 md:mt-12 md:pt-8">
              <p className="max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
                {profile.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="/Rishu_Rana_CV.pdf"
                  download="Rishu_Rana_CV.pdf"
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent/5 px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink sm:text-xs"
                  aria-label="Download resume PDF"
                >
                  <svg className="h-3.5 w-3.5 fill-current transition-transform group-hover:translate-y-0.5" viewBox="0 0 24 24">
                    <path d="M12 16l4-5h-3V4h-2v7H8l4 5zm-7 2h14v2H5v-2z" />
                  </svg>
                  <span>Download CV</span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-ink/40 px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-cream transition-all duration-300 hover:border-accent hover:text-accent sm:text-xs"
                  aria-label="Connect via email"
                >
                  <svg className="h-3.5 w-3.5 fill-current text-accent" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>Connect</span>
                </a>

                <a
                  href="#about"
                  className="group inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-cream/70 transition-colors hover:text-cream sm:text-xs"
                  aria-label="Scroll to learn more"
                >
                  <span className="block h-px w-6 bg-cream/30 transition-all group-hover:w-10 group-hover:bg-accent" />
                  Scroll
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: profile portrait ── */}
          <div className="hero-portrait-wrap mx-auto md:mx-0 md:flex-shrink-0">
            {/* Simple clean portrait container */}
            <div className="hero-portrait relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-line bg-ink/60 shadow-2xl">
              <Image
                src="/rishu-profile.jpg"
                alt="Rishu Rana — profile photo"
                fill
                priority
                sizes="(max-width: 768px) 280px, 340px"
                className="hero-portrait-img object-cover object-[center_10%]"
              />

              {/* Minimal gradient overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 80%, rgba(10,10,10,0.5) 100%)",
                }}
              />

              {/* Status badge */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-line bg-ink/80 px-3 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-cream/80">
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
