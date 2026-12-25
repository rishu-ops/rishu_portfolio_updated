import SectionHeading from "@/components/SectionHeading";
import TechTag from "@/components/TechTag";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y !pt-0">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          title="Tech I reach for daily."
          intro="A working set, not a wish list — every tool here ships in production today."
        />

        <div data-reveal className="card mt-12 lg:mt-16 lg:!py-4">
          <h3 className="sr-only">Tools I trust</h3>
          <dl className="divide-y divide-[var(--color-line)]">
            {skillGroups.map((g) => (
              <div
                key={g.group}
                className="grid gap-3 py-5 first:pt-0 last:pb-0 md:grid-cols-[240px_1fr] md:items-center md:gap-6 lg:py-6 lg:first:pt-6 lg:last:pb-6"
              >
                <dt className="font-display text-[20px] font-semibold text-ink">{g.group}</dt>
                <dd className="flex flex-wrap gap-2.5">
                  {g.items.map((item) => (
                    <TechTag key={item} name={item} size="lg" />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
