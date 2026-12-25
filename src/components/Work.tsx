import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import YearGroup from "@/components/YearGroup";
import { ProjectLinks, ProjectMeta, ProjectPreview } from "@/components/ProjectCard";
import { projects, type Project } from "@/lib/data";

// Group featured projects by their most recent year ("2024 — 2025" → 2025).
function groupByYear(list: Project[]) {
  const groups = new Map<string, Project[]>();
  for (const p of list) {
    const years = p.year.match(/\d{4}/g);
    const key = /present/i.test(p.year)
      ? String(new Date().getFullYear())
      : years
        ? years[years.length - 1]
        : "Year TBC";
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  return [...groups.entries()].sort(([a], [b]) => b.localeCompare(a));
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const groups = groupByYear(featured);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <div className="card lg:!px-14 lg:!py-16">
          <div data-reveal>
            <h2 id="work-title" className="text-h2">
              Recent work
            </h2>
            <p className="mt-3 text-lead text-body">
              (a few highlights; the rest live on the{" "}
              <Link href="/projects" className="font-semibold text-brand underline underline-offset-4 hover:no-underline">
                projects page
              </Link>
              )
            </p>
          </div>

          <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
            {groups.map(([year, items]) => (
              <YearGroup key={year} year={year}>
                {items.map((p) => (
                  <TimelineEntry key={p.id} project={p} index={projects.indexOf(p)} />
                ))}
              </YearGroup>
            ))}
          </div>

          <div className="mt-14 flex justify-end lg:mt-16">
            <Link href="/projects" className="btn btn-primary btn-lg">
              See all {projects.length} projects
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineEntry({ project, index }: { project: Project; index: number }) {
  return (
    <article
      id={`work-${project.id}`}
      data-reveal
      aria-labelledby={`work-${project.id}-title`}
      className="group -mx-3 rounded-[20px] p-3 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-soft lg:-mx-6 lg:p-6"
    >
      <h3
        id={`work-${project.id}-title`}
        className="break-words text-[clamp(28px,2vw+17px,46px)] leading-[1.02] tracking-[-0.02em]"
      >
        {project.title}
      </h3>
      <div className="mt-4">
        <ProjectMeta project={project} />
      </div>
      <p className="mt-4 max-w-2xl text-body">{project.summary}</p>

      <Link
        href={`/work/${project.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative mt-6 block aspect-[16/9] overflow-hidden rounded-[16px] border border-line shadow-soft"
      >
        <ProjectPreview project={project} index={index} sizes="(max-width: 1024px) 100vw, 860px" />
      </Link>

      <div className="mt-6">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
