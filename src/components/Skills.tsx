"use client";

import SectionHeader from "@/components/SectionHeader";
import Marquee from "@/components/Marquee";
import BracketLabel from "@/components/BracketLabel";
import { skillGroups, skillsMarqueeA, skillsMarqueeB } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24 md:px-10 md:pt-32">
        <SectionHeader number="02" eyebrow="My Stack" title="Tech I reach for daily." />
      </div>

      <div className="mt-10 flex flex-col gap-2 sm:mt-14 md:mt-20">
        <Marquee items={skillsMarqueeA} />
        <Marquee items={skillsMarqueeB} reverse />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 md:px-10 md:pb-32 md:pt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12 sm:gap-6">
          <BracketLabel>Tools I trust</BracketLabel>
          <p className="max-w-md text-xs leading-relaxed text-cream/60 sm:text-sm">
            A working set, not a wish list — every tool here ships in production today.
          </p>
        </div>

        <ul className="border-t border-line">
          {skillGroups.map((g, idx) => (
            <li
              key={g.group}
              className="group grid grid-cols-12 items-baseline gap-3 border-b border-line py-5 transition-colors duration-300 hover:bg-cream/[0.02] sm:gap-6 sm:py-8 md:py-10"
            >
              <div className="col-span-12 flex items-baseline gap-3 sm:gap-4 md:col-span-3">
                <span className="font-display text-2xl font-bold leading-none text-accent sm:text-3xl">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted transition-colors group-hover:text-cream/80 sm:text-xs">
                  {g.group}
                </span>
              </div>

              <div className="col-span-12 md:col-span-9">
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-xl font-bold leading-tight tracking-tightest text-cream sm:text-2xl md:text-3xl">
                  {g.items.map((item, i) => (
                    <span key={item} className="inline-flex items-baseline gap-2">
                      <span
                        className="transition-colors duration-300 hover:text-accent"
                        data-cursor="hover"
                      >
                        {item}
                      </span>
                      {i < g.items.length - 1 ? (
                        <span className="text-muted/60">·</span>
                      ) : null}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
