"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { projects, type Project } from "@/lib/data";

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<Project | null>(null);
  const reduced = useReducedMotion();

  // Scroll-triggered card entrance for xl+ grid
  useEffect(() => {
    registerGsap();
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1280px)", () => {
        gsap.from(".proj-card", {
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.13,
          scrollTrigger: {
            trigger: ".proj-grid",
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="relative border-b border-line"
      >
        <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24 md:px-10 md:pt-32">
          <SectionHeader number="04" eyebrow="Selected Work" title="Projects in production." />
        </div>

        {/* ≥1280px — 2-column grid */}
        <div className="hidden xl:block mx-auto max-w-[1400px] px-10 pt-16 pb-28">
          <div className="proj-grid grid grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <div key={p.id} className="proj-card">
                <ProjectCard project={p} index={i} onOpen={() => setActive(p)} />
              </div>
            ))}
          </div>
        </div>

        {/* 1024–1279px — editorial strip layout */}
        <div className="hidden lg:block xl:hidden mx-auto max-w-[1400px] px-10 pt-16 pb-24">
          {projects.map((p, i) => (
            <ProjectStrip
              key={p.id}
              project={p}
              index={i}
              onOpen={() => setActive(p)}
              reverse={i % 2 !== 0}
            />
          ))}
        </div>

        {/* <1024px — stacked grid */}
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 pb-16 pt-10 sm:gap-6 sm:px-8 sm:pb-24 sm:pt-14 md:px-10 md:pb-32 md:pt-20 lg:hidden">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => setActive(p)} />
          ))}
        </div>
      </section>

      {/* Outside <section> — avoids GSAP transform / overflow-hidden clipping */}
      {active ? (
        <ProjectOverlay project={active} onClose={() => setActive(null)} />
      ) : null}
    </>
  );
}

// ─── Deterministic glow per card ───────────────────────────────────────────
const GLOW_POSITIONS = ["22% 78%", "78% 22%", "78% 78%", "22% 22%"];
function getGlowPosition(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return GLOW_POSITIONS[Math.abs(hash) % GLOW_POSITIONS.length];
}

// ─── Shared art panel ───────────────────────────────────────────────────────
function ProjectArt({ project }: { project: Project }) {
  if (project.image) {
    return (
      <>
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 1280px) 100vw, 660px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
        />
      </>
    );
  }

  const glow = getGlowPosition(project.id);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${glow}, rgba(136,206,2,0.22), transparent 55%), linear-gradient(135deg, #0a0a0a 0%, #14140f 60%, #0a0a0a 100%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(238,229,214,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(238,229,214,0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,1), rgba(0,0,0,0.4))",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1), rgba(0,0,0,0.4))",
        }}
      />
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="text-[10px] uppercase tracking-[0.22em] text-cream/60">
          {project.client}
        </span>
      </div>
      <div className="absolute inset-0 flex items-end justify-end overflow-hidden">
        <span className="select-none pr-5 pb-3 text-right font-display text-[12vw] font-bold uppercase leading-[0.85] tracking-tightest text-cream/[0.06] transition-colors duration-500 group-hover:text-accent/20 sm:text-[9vw] lg:text-[6vw] xl:text-[4.5vw]">
          {project.title}
        </span>
      </div>
    </div>
  );
}

// ─── Project card (mobile grid + xl 2-col grid) ─────────────────────────────
function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const hasLiveUrl = !!project.url && !project.url.startsWith("{{");

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      data-cursor="hover"
      aria-label={`Open ${project.title} case study`}
      className="group relative flex cursor-pointer flex-col border border-line bg-ink text-left transition-all duration-500 hover:-translate-y-1 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
    >
      {/* Art area */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden border-b border-line sm:h-60 md:h-64 xl:h-72">
        <ProjectArt project={project} />
        {hasLiveUrl ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label={`Visit ${project.title} live site`}
            data-cursor="hover"
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-accent/60 bg-ink/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-accent backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink sm:right-4 sm:top-4 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs"
          >
            <span>Live</span>
            <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-accent/50 text-[8px] transition-all duration-300 group-hover:border-ink/30">↗</span>
          </a>
        ) : null}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-8 xl:p-10">
        <div className="flex items-start justify-between">
          <span className="font-display text-xl font-bold leading-none text-accent sm:text-2xl">
            0{index + 1}
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">
            {project.year}
          </span>
        </div>

        <div className="mt-auto pt-6">
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">
            {project.client}
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tightest text-cream sm:mt-3 sm:text-4xl xl:text-5xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-cream/70 sm:mt-4 sm:text-sm">
            {project.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
            {project.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                className="rounded-full border border-line px-2.5 py-0.5 text-[10px] text-cream/70 sm:px-3 sm:py-1 sm:text-xs"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6 sm:gap-6">
            <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-cream/70 transition-colors group-hover:text-accent sm:text-xs">
              <span className="block h-px w-8 bg-cream/30 transition-all group-hover:w-14 group-hover:bg-accent sm:w-10 sm:group-hover:w-16" />
              View case study
            </span>
            {hasLiveUrl ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                data-cursor="hover"
                className="group/live inline-flex items-center gap-2 rounded-full border border-accent/40 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink sm:px-4 sm:py-2 sm:text-xs"
              >
                <span>Live preview</span>
                <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-accent/50 text-[8px] transition-all duration-300 group-hover/live:border-ink/30">↗</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Editorial strip (1024–1279px) ──────────────────────────────────────────
function ProjectStrip({
  project,
  index,
  onOpen,
  reverse = false,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  reverse?: boolean;
}) {
  const artRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const hasLiveUrl = !!project.url && !project.url.startsWith("{{");

  useEffect(() => {
    registerGsap();
    if (reduced || !artRef.current || !contentRef.current || !triggerRef.current) return;

    const art = artRef.current;
    const content = contentRef.current;
    const trigger = triggerRef.current;
    const xArt = reverse ? 50 : -50;
    const xContent = reverse ? -50 : 50;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (max-width: 1279px)", () => {
      gsap.set(art, { opacity: 0, x: xArt });
      gsap.set(content, { opacity: 0, x: xContent });

      const tl = gsap.timeline({
        scrollTrigger: { trigger, start: "top 84%", once: true },
      });

      tl.to(art, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }).to(
        content,
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
        "-=0.5"
      );

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [reduced, reverse]);

  return (
    <div
      ref={triggerRef}
      className={`group flex items-center gap-8 border-b border-line py-12 first:border-t ${
        reverse ? "flex-row-reverse" : ""
      }`}
    >
      {/* Art */}
      <div
        ref={artRef}
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        data-cursor="hover"
        aria-label={`Open ${project.title} case study`}
        className="relative h-[260px] w-[340px] shrink-0 cursor-pointer overflow-hidden border border-line transition-all duration-500 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
      >
        <ProjectArt project={project} />
        {hasLiveUrl && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label={`Visit ${project.title} live site`}
            data-cursor="hover"
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-cream/25 bg-ink/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-md transition-all hover:border-accent hover:bg-accent hover:text-ink"
          >
            <span>Visit</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex flex-1 flex-col justify-between gap-6">
        <div>
          <div className="flex items-start justify-between">
            <span className="font-display text-[4.5rem] font-bold leading-none text-accent/20 transition-colors duration-500 group-hover:text-accent/50">
              0{index + 1}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
              {project.year}
            </span>
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted">
            {project.client}
          </p>
          <h3 className="mt-1.5 font-display text-[2.6rem] font-bold uppercase leading-[0.95] tracking-tightest text-cream">
            {project.title}
          </h3>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/65">{project.summary}</p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                className="rounded-full border border-line px-2.5 py-0.5 text-[10px] text-cream/60 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-cream/80"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpen}
              data-cursor="hover"
              className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-cream/60 transition-colors duration-300 hover:text-accent"
            >
              <span className="block h-px w-8 bg-cream/25 transition-all duration-300 group-hover:w-12 group-hover:bg-accent/60" />
              View case study
            </button>
            {hasLiveUrl && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="group/live inline-flex items-center gap-2 rounded-full border border-accent/40 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink sm:px-4 sm:py-2 sm:text-xs"
              >
                <span>Live preview</span>
                <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-accent/50 text-[8px] transition-all duration-300 group-hover/live:border-ink/30">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Case study overlay ─────────────────────────────────────────────────────
function ProjectOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasUrl = !!project.url && !project.url.startsWith("{{");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/95 backdrop-blur-sm sm:items-center"
    >
      <div className="flex h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden border border-line bg-ink sm:h-[90vh]">

        {/* Fixed close bar — always visible */}
        <div className="flex shrink-0 items-center justify-end border-b border-line px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-line bg-ink/70 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-cream/80 backdrop-blur-sm hover:border-accent hover:text-accent sm:px-4 sm:py-2.5 sm:text-xs"
            aria-label="Close"
          >
            Close ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="relative h-56 w-full overflow-hidden border-b border-line sm:h-72 md:h-80">
            <ProjectArt project={project} />
          </div>

          <div className="p-5 sm:p-10 md:p-14">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">
              {project.client} · {project.year}
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none tracking-tightest text-cream sm:mt-4 sm:text-5xl md:text-7xl">
              {project.title}
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/80 sm:mt-6 sm:text-base md:text-lg">
              {project.summary}
            </p>

            <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:mt-10 sm:gap-4 sm:pt-10">
              {project.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-sm text-cream/85 sm:gap-4 sm:text-base">
                  <span className="font-display text-accent">0{i + 1}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-6 sm:mt-10 sm:gap-2 sm:pt-8">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line px-2.5 py-0.5 text-[10px] text-cream/70 sm:px-3 sm:py-1 sm:text-xs"
                >
                  {s}
                </span>
              ))}
            </div>

            {hasUrl && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 border border-accent px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] text-accent hover:bg-accent hover:text-ink sm:mt-10 sm:px-6 sm:py-3 sm:text-xs"
              >
                Visit project ↗
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
