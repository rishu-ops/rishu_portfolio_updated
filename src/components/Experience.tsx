import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import DateBadge from "@/components/DateBadge";
import { ArrowUpRight } from "@/components/Icons";
import { experience } from "@/lib/data";

/** Short and simple: one row per role (details live in the case studies). */
export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y !pt-0">
      <div className="container-x">
        <SectionHeading id="experience-title" title="Where I have shipped." />

        <ol data-reveal className="card mt-10 divide-y divide-[var(--color-line)] !py-2 lg:mt-14 lg:!px-6">
          {experience.map((role) => {
            const Row = role.companyUrl ? "a" : "div";
            return (
              <li key={role.id} id={`exp-${role.id}`}>
                <Row
                  {...(role.companyUrl
                    ? { href: role.companyUrl, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group -mx-2 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[16px] px-2 py-5 transition-colors duration-200 hover:bg-white sm:flex-nowrap lg:-mx-4 lg:px-4"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white transition-transform duration-200 ease-soft group-hover:scale-[1.05]">
                    {role.logo ? (
                      <Image src={role.logo} alt="" width={48} height={48} className="h-11 w-11 object-contain" />
                    ) : null}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 font-display text-[clamp(20px,1vw+15px,26px)] font-semibold leading-tight text-brand">
                      {role.company}
                      {role.companyUrl ? (
                        <>
                          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-70" />
                          <span className="sr-only">(opens LinkedIn in a new tab)</span>
                        </>
                      ) : null}
                    </span>
                    <span className="mt-1 block text-[15px] text-body">
                      <span className="font-semibold text-ink">{role.role}</span> · {role.location} · {role.mode}
                    </span>
                  </span>

                  <DateBadge dates={role.dates} className="max-sm:ml-[76px]" />
                </Row>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
