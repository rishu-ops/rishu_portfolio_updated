"use client";

import SectionHeader from "@/components/SectionHeader";
import CountUp from "@/components/CountUp";
import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32">
        <SectionHeader number="01" eyebrow="About" title="Frontend-leaning full-stack craftsman." />

        <div className="mt-10 grid gap-8 sm:mt-14 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="hidden md:col-span-2 md:block" />
          <div className="md:col-span-7">
            <p className="text-base leading-relaxed text-cream/85 sm:text-lg md:text-xl">
              {profile.about}
            </p>
            <p className="mt-6 max-w-prose text-sm leading-relaxed text-cream/60 sm:text-base">
              Based in {profile.location}. Currently shipping production work on CRM, content,
              and commerce platforms — usually in React, Next.js, and Node.
            </p>
          </div>
          <div className="md:col-span-3">
            <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6 sm:gap-6 md:grid-cols-1 md:gap-8 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-muted">{s.label}</dt>
                  <dd className="mt-1.5 font-display text-3xl font-bold leading-none text-cream sm:mt-2 sm:text-4xl md:text-5xl">
                    <CountUp
                      to={s.value}
                      decimals={s.value % 1 === 0 ? 0 : 1}
                      suffix={s.suffix ?? ""}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
