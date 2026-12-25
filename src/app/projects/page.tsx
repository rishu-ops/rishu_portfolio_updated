import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/lib/data";
import { MailIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Rishu Rana: AI tools, CRMs, SaaS products and websites built with React, Next.js and Node.js.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects · Rishu Rana",
    description: "AI tools, CRMs, SaaS products and websites built with React, Next.js and Node.js.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section aria-labelledby="projects-title" className="pb-10 pt-32 md:pt-40">
        <div className="container-x">
          <div className="hero-in max-w-3xl">
            <h1 id="projects-title" className="text-h1">
              Everything I&apos;ve <span className="text-gradient">shipped.</span>
            </h1>
            <p className="mt-6 text-lead text-body">
              Client work, product work and side projects: {projects.length} in total.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="All projects" className="pb-24">
        <ul className="container-x grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((p, i) => (
            <li key={p.id} className="flex">
              <ProjectCard project={p} index={i} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects-cta" className="pb-24">
        <div className="container-x">
          <div data-reveal className="card flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="projects-cta" className="text-card-title">
                Have something in mind?
              </h2>
              <p className="mt-2 text-body">I&apos;m available for new work.</p>
            </div>
            <a href={`mailto:${profile.email}`} className="btn btn-primary btn-lg">
              <MailIcon />
              Say hello
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
