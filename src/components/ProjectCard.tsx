import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import TechTag from "@/components/TechTag";
import DateBadge from "@/components/DateBadge";
import ImageCarousel from "@/components/ImageCarousel";
import type { Project } from "@/lib/data";

const TINTS = ["bg-brand-soft", "bg-tag", "bg-[#e7ecf3]", "bg-[#f3e4da]", "bg-[#ece6f8]"];

export const hasUrl = (p: Project) => !!p.url && !p.url.startsWith("{{");

const dashed = "tag !border !border-dashed !border-brand/40 !bg-white !text-brand";

/** Preview area: real image if set, otherwise a clearly-marked placeholder. */
export function ProjectPreview({
  project,
  index,
  sizes,
}: {
  project: Project;
  index: number;
  sizes: string;
}) {
  if (project.images && project.images.length > 1) {
    return <ImageCarousel images={project.images} sizes={sizes} />;
  }
  return project.image ? (
    <Image
      src={project.image}
      alt=""
      fill
      loading="lazy"
      sizes={sizes}
      className="object-cover object-top transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
    />
  ) : (
    <PreviewPlaceholder project={project} tint={TINTS[index % TINTS.length]} />
  );
}

/** "Built at <company>" credit for company work; plain client tag otherwise. */
export function CreditTag({ project, size = "sm" }: { project: Project; size?: "sm" | "md" }) {
  const md = size === "md";
  if (!project.builtAt) {
    return (
      <span className={`tag !bg-brand-soft !text-brand ${md ? "!px-3 !py-1 !text-[13px]" : ""}`}>{project.client}</span>
    );
  }
  return (
    <span
      className={`tag !gap-1.5 !bg-brand-soft !text-brand ${md ? "!px-3 !py-1 !text-[13px]" : ""}`}
      title={`Built as part of the team at ${project.builtAt}`}
    >
      <svg width={md ? 14 : 12} height={md ? 14 : 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4" />
      </svg>
      Built at {project.builtAt}
    </span>
  );
}

/** Marks an internal / logged-in product whose app screens are not shown publicly. */
export function InternalBadge({ size = "sm" }: { size?: "sm" | "md" }) {
  const md = size === "md";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(30,41,59,0.12)] bg-white font-semibold text-ink ${
        md ? "h-8 px-3 text-[13px]" : "h-7 px-2.5 text-[12px]"
      }`}
      title="Internal product: app screens are confidential and available on request"
    >
      <svg width={md ? 14 : 12} height={md ? 14 : 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-brand">
        <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
        <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      </svg>
      Internal product · screens on request
    </span>
  );
}

/** Tags row: credit/client, year, internal badge. Shows marked placeholders for missing data. */
export function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CreditTag project={project} />
      {project.year ? <DateBadge dates={project.year} showDuration={false} className="!h-7 !text-[12px]" /> : <span className={dashed}>Placeholder · year</span>}
      {project.internal ? <InternalBadge /> : null}
    </div>
  );
}

export function ProjectStack({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {project.stack.length ? (
        project.stack.map((s) => (
          <TechTag key={s} name={s} as="li" />
        ))
      ) : (
        <li className={dashed}>Placeholder · add tech stack</li>
      )}
    </ul>
  );
}

/** "Read case study" + live/secondary links. */
export function ProjectLinks({ project }: { project: Project }) {
  const liveLabel =
    project.urlLabel ?? (project.url?.includes("play.google.com") ? "Google Play" : "Live site");
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={`/work/${project.id}`} className="btn btn-primary">
        Read case study
        <span className="sr-only">: {project.title}</span>
        <ArrowRight />
      </Link>
      {hasUrl(project) ? (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-arrow text-btn">
          {liveLabel}
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
          <ArrowUpRight />
        </a>
      ) : null}
      {project.secondaryUrl ? (
        <a href={project.secondaryUrl} target="_blank" rel="noopener noreferrer" className="link-arrow text-btn">
          {project.secondaryLabel ?? "More"}
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
          <ArrowUpRight />
        </a>
      ) : null}
    </div>
  );
}

/** Grid card used on /projects. */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      id={`project-${project.id}`}
      data-reveal
      aria-labelledby={`project-${project.id}-title`}
      className="card lift group flex w-full flex-col !p-3 sm:!p-4"
    >
      <Link
        href={`/work/${project.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden rounded-[14px]"
      >
        <ProjectPreview project={project} index={index} sizes="(max-width: 768px) 100vw, 560px" />
      </Link>

      <div className="flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-4 sm:pb-4">
        <ProjectMeta project={project} />
        <h2 id={`project-${project.id}-title`} className="mt-4 break-words text-card-title">
          {project.title}
        </h2>
        <p className="mt-3 text-body">{project.summary}</p>
        <div className="mt-5">
          <ProjectStack project={project} />
        </div>
        <div className="mt-auto pt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function PreviewPlaceholder({ project, tint }: { project: Project; tint: string }) {
  let host = "";
  try {
    host = project.url ? new URL(project.url).hostname.replace(/^www\./, "") : "";
  } catch {
    host = "";
  }
  return (
    <div className={`absolute inset-0 ${tint} transition-transform duration-500 ease-soft group-hover:scale-[1.03]`}>
      <div className="flex h-8 items-center gap-1.5 border-b border-black/5 bg-white/70 px-3 sm:h-9">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e8a598]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e9c46a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#9cc5a1]" />
        {host ? (
          <span className="ml-3 truncate rounded-full bg-white px-3 py-0.5 text-[11px] font-semibold text-muted">
            {host}
          </span>
        ) : null}
      </div>
      <div className="absolute inset-x-[8%] bottom-0 top-[22%] flex gap-[4%]">
        <div className="hidden w-[22%] flex-col gap-2 rounded-t-xl bg-white/55 p-3 sm:flex">
          <span className="h-2 w-3/4 rounded bg-black/10" />
          <span className="h-2 w-1/2 rounded bg-black/10" />
          <span className="h-2 w-2/3 rounded bg-black/10" />
        </div>
        <div className="flex flex-1 flex-col justify-center rounded-t-xl bg-white/55 p-[6%]">
          <span className="break-words font-display text-[clamp(26px,4.4vw,52px)] font-semibold leading-none text-brand opacity-40">
            {project.title}
          </span>
          <span className="mt-4 h-2 w-1/2 rounded bg-black/10" />
          <span className="mt-2 h-2 w-1/3 rounded bg-black/10" />
        </div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full border border-dashed border-brand/40 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand">
        Placeholder · add preview image
      </span>
    </div>
  );
}
