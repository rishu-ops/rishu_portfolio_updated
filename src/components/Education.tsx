"use client";

import SectionHeader from "@/components/SectionHeader";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32">
        <SectionHeader number="05" eyebrow="Credentials" title="Education." />

        <div className="mt-10 grid gap-8 sm:mt-14 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="hidden md:col-span-2 md:block" />
          <ul className="border-t border-line md:col-span-10">
            {education.map((e, i) => (
              <li key={e.id} className="border-b border-line py-5 sm:py-8">
                <div className="grid grid-cols-12 items-baseline gap-3 sm:gap-6">
                  <div className="col-span-2 font-display text-xl font-bold leading-none text-accent sm:col-span-1 sm:text-2xl">
                    0{i + 1}
                  </div>
                  <div className="col-span-10 sm:col-span-5">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tightest text-cream sm:text-2xl">
                      {e.qualification}
                    </h3>
                    <p className="mt-1 text-xs text-cream/70 sm:text-sm">{e.institution}</p>
                  </div>
                  <div className="col-span-7 text-xs text-cream/70 sm:col-span-3 sm:text-sm">
                    {e.dates}
                  </div>
                  <div className="col-span-5 text-right text-xs text-accent sm:col-span-3 sm:text-sm">
                    {e.grade}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
