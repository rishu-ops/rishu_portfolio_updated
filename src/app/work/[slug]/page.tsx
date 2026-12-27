import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseToc from "@/components/CaseToc";
import DateBadge from "@/components/DateBadge";
import Placeholder from "@/components/Placeholder";
import { CreditTag, InternalBadge, ProjectPreview, hasUrl } from "@/components/ProjectCard";
import TechTag from "@/components/TechTag";
import { ArrowRight, ArrowUpRight, GitHubIcon, MailIcon } from "@/components/Icons";
import { profile, projects, type Project } from "@/lib/data";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = projects.find((p) => p.id === params.slug);
  if (!project) return {};
  return {
    title: `${project.title} case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: {
      title: `${project.title} · Rishu Rana`,
      description: project.summary,
      url: `/work/${project.id}`,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

const TILE = ["bg-[#f6d9b8]", "bg-[#ddd5f5]", "bg-[#cfe6da]"];
const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as React.CSSProperties;

export default function CaseStudyPage({ params }: Params) {
  const index = projects.findIndex((p) => p.id === params.slug);
  if (index < 0) notFound();
  const project = projects[index];
  const shots = project.images?.length ? project.images : project.image ? [project.image] : [];
  const more = [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, 2);
  const liveLabel =
    project.urlLabel ?? (project.url?.includes("play.google.com") ? "Google Play" : "Visit live site");

  const sections = [
    { id: "problem", label: "The problem" },
    { id: "built", label: project.builtAt ? "What I worked on" : "What I built" },
    { id: "approach", label: project.builtAt ? "How the team approached it" : "How I approached it" },
    ...(shots.length ? [{ id: "screens", label: "Screens" }] : []),
    { id: "results", label: "Results" },
  ];
  const num = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

  const facts: { label: string; value?: string; icon: React.ReactNode }[] = [
    { label: "Role", value: project.role, icon: <UserIcon /> },
    { label: "Team", value: project.team, icon: <TeamIcon /> },
    { label: "Timeline", value: project.year || undefined, icon: <CalIcon /> },
    { label: project.builtAt ? "Built at" : "Company", value: project.builtAt ?? project.client, icon: <BuildingIcon /> },
  ].filter((f) => f.value || f.label === "Role"); // hide unknown Team/Timeline instead of showing a placeholder

  return (
    <article aria-labelledby="case-title">
      {/* ── Header ── */}
      <header className="pb-10 pt-28 md:pt-36">
        <div className="container-x">
          <Link href="/projects" className="link-arrow text-[15px]">
            <ArrowRight className="arrow h-4 w-4 rotate-180" />
            All projects
          </Link>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-2">
            <CreditTag project={project} size="md" />
            {project.year ? <DateBadge dates={project.year} showDuration={false} /> : null}
            {project.internal ? <InternalBadge size="md" /> : null}
          </div>

          <h1 id="case-title" className="hero-in mt-5 max-w-4xl text-h1" style={delay(60)}>
            {project.title}
          </h1>
          <p className="hero-in mt-6 max-w-3xl text-lead text-body" style={delay(120)}>
            {project.summary}
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={delay(180)}>
            {hasUrl(project) ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                {liveLabel}
                <span className="sr-only">(opens in a new tab)</span>
                <ArrowUpRight />
              </a>
            ) : null}
            {project.secondaryUrl ? (
              <a href={project.secondaryUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
                {project.secondaryLabel === "GitHub" ? <GitHubIcon /> : null}
                {project.secondaryLabel ?? "More"}
                <span className="sr-only">(opens in a new tab)</span>
                <ArrowUpRight />
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* ── Confidentiality note for company work ── */}
      {project.builtAt ? (
        <div className="container-x -mt-2 mb-6">
          <p className="flex max-w-3xl items-start gap-2.5 text-[14px] leading-relaxed text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-brand">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>
            <span>
              Built as part of the team at {project.builtAt}. Details are kept general to respect confidentiality
              {project.internal ? ", and only public pages are shown here." : "."}
            </span>
          </p>
        </div>
      ) : null}

      {/* ── Big preview ── */}
      <div className="container-x">
        <div className="hero-in card !p-2 sm:!p-3" style={delay(240)}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
            <ProjectPreview project={project} index={index} sizes="(max-width: 1440px) 100vw, 1320px" />
          </div>
        </div>
      </div>

      {/* ── At a glance ── */}
      <section aria-label="At a glance" className="pt-8 lg:pt-12">
        <div className="container-x grid gap-5 lg:grid-cols-12 lg:gap-6">
          <ul data-reveal className="card grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            {facts.map((f) => (
              <li key={f.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand" aria-hidden="true">
                  {f.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold uppercase tracking-wide text-muted">{f.label}</span>
                  <span className="mt-1 block text-[17px] font-semibold leading-snug text-ink">
                    {f.value ?? <Missing />}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties} className="card lg:col-span-5">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-muted">Built with</p>
            {project.stack.length ? (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((s) => (
                  <TechTag key={s} name={s} as="li" />
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <Missing text="Placeholder · add tech stack" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── By the numbers ── */}
      {project.outcomes?.length ? (
        <section aria-labelledby="numbers-title" className="pt-8 lg:pt-12">
          <div className="container-x">
            <h2 id="numbers-title" className="sr-only">
              By the numbers
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
              {project.outcomes.map((o, i) => (
                <li key={o.label} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="group">
                  <div
                    className={`flex h-full items-center gap-4 rounded-[18px] px-5 py-4 shadow-soft transition-transform duration-300 ease-soft group-hover:-translate-y-1.5 group-hover:rotate-0 sm:block sm:rounded-[22px] sm:p-6 lg:p-7 ${TILE[i % 3]} ${i % 2 ? "rotate-[0.5deg] sm:rotate-[1deg]" : "-rotate-[0.5deg] sm:-rotate-[1deg]"}`}
                  >
                    <p className="min-w-[92px] shrink-0 font-display text-[30px] font-semibold leading-none tracking-[-0.03em] text-ink sm:min-w-0 sm:text-[44px] lg:text-[52px]">
                      {o.value}
                    </p>
                    <p className="text-[14px] font-semibold leading-snug text-body sm:mt-3 sm:text-[15px]">{o.label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ── Story ── */}
      <div className="section-y !pb-0">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="hidden lg:col-span-3 lg:block">
            <CaseToc items={sections} />
          </div>

          <div className="min-w-0 space-y-16 lg:col-span-9 lg:space-y-20">
            {/* 01 Problem */}
            <Story id="problem" n={num("problem")} title="The problem">
              {project.problem?.length ? (
                <div className="relative overflow-hidden rounded-[20px] bg-white p-6 shadow-[0_1px_2px_rgba(30,41,59,0.05)] sm:p-8">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
                  <div className="space-y-4 text-lead leading-[1.55] text-ink">
                    {project.problem.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </div>
              ) : (
                <Placeholder field="problem">What was broken, slow or missing before this project, and who it affected.</Placeholder>
              )}
            </Story>

            {/* 02 What I built */}
            <Story id="built" n={num("built")} title={project.builtAt ? "What I worked on" : "What I built"}>
              {project.bullets.length ? (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {project.bullets.map((b) => (
                    <li key={b} className="lift flex gap-3 rounded-[18px] bg-white p-5 shadow-[0_1px_2px_rgba(30,41,59,0.05)]">
                      <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <CheckIcon />
                      </span>
                      <span className="text-[16px] leading-relaxed text-ink">{b}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <Placeholder field="bullets">2–4 points on what you personally built: features, modules, integrations.</Placeholder>
              )}
            </Story>

            {/* 03 Approach */}
            <Story id="approach" n={num("approach")} title={project.builtAt ? "How the team approached it" : "How I approached it"}>
              {project.approach?.length ? (
                <ol className="relative space-y-6">
                  <span aria-hidden="true" className="absolute bottom-4 left-[19px] top-4 w-px bg-[var(--color-line)]" />
                  {project.approach.map((t, i) => (
                    <li key={t} className="relative flex gap-5">
                      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand font-display text-[15px] font-semibold text-white shadow-sm">
                        {i + 1}
                      </span>
                      <p className="pt-1.5 text-[17px] leading-relaxed text-ink">{t}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <Placeholder field="approach">Key decisions and trade-offs: why this stack, how you structured it, what you optimised.</Placeholder>
              )}
            </Story>

            {/* 04 Screens */}
            {shots.length && project.internal ? (
              <Story id="screens" n={num("screens")} title="Screens">
                <div className="flex flex-col items-start gap-5 rounded-[22px] border-2 border-dashed border-brand/30 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
                  <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
                      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[22px] font-semibold leading-tight text-ink">App screens are confidential</p>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-body">
                      {project.title} is an internal product, so its app screens aren&apos;t shown publicly. I&apos;m happy to walk
                      you through the work in an interview.
                    </p>
                  </div>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.title}`)}`}
                    className="btn btn-primary btn-lg shrink-0"
                  >
                    <MailIcon />
                    Request a walkthrough
                  </a>
                </div>
              </Story>
            ) : shots.length ? (
              <Story id="screens" n={num("screens")} title="Screens">
                <div className="grid gap-5 sm:grid-cols-2">
                  {shots.map((src, i) => (
                    <figure
                      key={src}
                      data-reveal
                      className={`card overflow-hidden !p-2 ${shots.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-white">
                        <Image
                          src={src}
                          alt={`${project.title}: screen ${i + 1} of ${shots.length}`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                          className="object-cover object-top transition-transform duration-500 ease-soft hover:scale-[1.02]"
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </Story>
            ) : null}

            {/* 05 Results */}
            <Story id="results" n={num("results")} title="Results">
              {project.results?.length ? (
                <div className="rounded-[22px] bg-brand-soft p-6 sm:p-8">
                  <ul className="space-y-4">
                    {project.results.map((t) => (
                      <li key={t} className="flex gap-3 text-lead leading-[1.5] text-ink">
                        <span aria-hidden="true" className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                          <CheckIcon />
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Placeholder field="results">What happened after launch: adoption, feedback, what you would do differently.</Placeholder>
              )}
            </Story>
          </div>
        </div>
      </div>

      {/* ── More case studies (compact) ── */}
      <section aria-labelledby="more-title" className="section-y">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-title" className="heading-sub text-[clamp(28px,1.8vw+18px,40px)] leading-none tracking-[-0.02em]">
              More case studies
            </h2>
            <Link href="/projects" className="link-arrow text-[15px]">
              All projects
              <ArrowRight />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {more.map((p) => (
              <li key={p.id}>
                <MiniCard project={p} index={projects.indexOf(p)} />
              </li>
            ))}
          </ul>

          <div data-reveal className="card mt-14 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-card-title">Have something like this in mind?</h2>
              <p className="mt-2 text-body">I&apos;m available for new work.</p>
            </div>
            <a href={`mailto:${profile.email}`} className="btn btn-primary btn-lg">
              <MailIcon />
              Say hello
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}

/** Compact horizontal card for "More case studies". */
function MiniCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/work/${project.id}`} data-reveal className="card lift group flex items-center gap-4 !p-3 sm:gap-5">
      <span className="relative aspect-[4/3] w-[38%] shrink-0 overflow-hidden rounded-[12px] sm:w-[40%]">
        <ProjectPreview project={{ ...project, images: undefined }} index={index} sizes="240px" />
      </span>
      <span className="min-w-0 flex-1 py-1 pr-2">
        <span className="block text-[13px] font-semibold text-muted">
          {project.builtAt ? `Built at ${project.builtAt}` : project.client}
          {project.internal ? " · Internal product" : ""}
        </span>
        <span className="mt-1 block font-display text-[clamp(18px,0.8vw+14px,22px)] font-semibold leading-tight text-brand">
          {project.title}
        </span>
        <span className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-body">{project.summary}</span>
        <span className="link-arrow mt-2 text-[14px]">
          Read case study
          <ArrowRight className="arrow h-3.5 w-3.5" />
        </span>
      </span>
    </Link>
  );
}

function Story({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-reveal>
      <p className="font-display text-[14px] font-semibold text-brand">{n}</p>
      <h2 id={`${id}-title`} className="heading-sub mt-1 text-[clamp(26px,1.4vw+18px,36px)] leading-[1.1] tracking-[-0.02em]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Missing({ text = "Placeholder" }: { text?: string }) {
  return (
    <span className="inline-block rounded-full border border-dashed border-brand/40 bg-white px-2.5 py-0.5 text-[12px] font-semibold text-brand">
      {text}
    </span>
  );
}

const icon = "h-5 w-5";
function UserIcon() {
  return (
    <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}
function TeamIcon() {
  return (
    <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" />
    </svg>
  );
}
function CalIcon() {
  return (
    <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </svg>
  );
}
function BuildingIcon() {
  return (
    <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}
