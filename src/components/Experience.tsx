"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { experience } from "@/lib/data";

export default function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-experience-card]");
      cards.forEach((card) => {
        gsap.from(card.querySelectorAll("[data-anim='in']"), {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const stack = document.querySelector<HTMLElement>("[data-experience-stack]");
        if (!stack) return;
        ScrollTrigger.create({
          trigger: stack,
          start: "top top+=100",
          end: "bottom bottom",
          pin: ".experience-rail",
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="experience" className="relative border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32">
        <SectionHeader number="03" eyebrow="Experience" title="Where I have shipped." />

        <div
          data-experience-stack
          className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 md:mt-20 lg:grid-cols-12 lg:gap-16"
        >
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="experience-rail">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">Timeline</p>
              <ul className="mt-6 space-y-3 text-sm">
                {experience.map((role, i) => (
                  <li key={role.id} className="flex items-baseline gap-3 text-cream/70">
                    <span className="text-accent">0{i + 1}</span>
                    <a href={`#exp-${role.id}`} className="hover:text-cream">
                      {role.company}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-8 lg:col-span-9 lg:space-y-12">
            {experience.map((role, i) => (
              <article
                key={role.id}
                id={`exp-${role.id}`}
                data-experience-card
                className="grid gap-4 border-t border-line pt-6 sm:gap-6 sm:pt-8 md:grid-cols-12 md:pt-10"
              >
                <div className="md:col-span-2" data-anim="in">
                  <span className="font-display text-4xl font-bold leading-none text-accent sm:text-5xl">
                    0{i + 1}
                  </span>
                </div>
                <div className="space-y-4 sm:space-y-6 md:col-span-10">
                  <header
                    className="flex flex-wrap items-start justify-between gap-2 sm:gap-4"
                    data-anim="in"
                  >
                    <div>
                      {/* Company name + logo */}
                      <div className="flex flex-wrap items-center gap-3">
                        {role.companyUrl ? (
                          <a
                            href={role.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="hover"
                            className="group/comp flex flex-wrap items-center gap-3 transition-opacity hover:opacity-90"
                            aria-label={`Visit ${role.company} on LinkedIn`}
                          >
                            <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-tightest text-cream transition-colors group-hover/comp:text-accent sm:text-3xl md:text-4xl">
                              {role.company}
                            </h3>
                            {role.logo && (
                              <div className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-[0_0_16px_rgba(136,206,2,0.15)] transition-transform duration-300 group-hover/comp:scale-105">
                                <Image
                                  src={role.logo}
                                  alt={`${role.company} logo`}
                                  width={72}
                                  height={28}
                                  className="h-7 w-auto object-contain"
                                />
                              </div>
                            )}
                            <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 text-[10px] text-accent transition-all duration-300 group-hover/comp:border-accent group-hover/comp:bg-accent group-hover/comp:text-ink">
                              ↗
                            </span>
                          </a>
                        ) : (
                          <>
                            <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-tightest text-cream sm:text-3xl md:text-4xl">
                              {role.company}
                            </h3>
                            {role.logo && (
                              <div className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-[0_0_16px_rgba(136,206,2,0.15)]">
                                <Image
                                  src={role.logo}
                                  alt={`${role.company} logo`}
                                  width={72}
                                  height={28}
                                  className="h-7 w-auto object-contain"
                                />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-cream/70 sm:text-sm">
                        {role.role} · {role.location} ({role.mode})
                      </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">
                      {role.dates}
                    </p>
                  </header>

                  <ul className="space-y-2.5 text-sm text-cream/80 sm:space-y-3 sm:text-base" data-anim="in">
                    {role.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3">
                        <span
                          className="mt-2 inline-block h-1 w-2 shrink-0 bg-accent"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1 sm:gap-2 sm:pt-2" data-anim="in">
                    {role.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line px-2.5 py-0.5 text-[10px] text-cream/70 sm:px-3 sm:py-1 sm:text-xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
