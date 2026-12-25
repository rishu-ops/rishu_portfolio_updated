import SectionHeading from "@/components/SectionHeading";
import { LinkedInIcon, ResumeIcon } from "@/components/Icons";
import { experience, profile, stats } from "@/lib/data";

const TILE = [
  { bg: "bg-[#f6d9b8]", tilt: "-rotate-[1.5deg]" },
  { bg: "bg-[#ddd5f5]", tilt: "rotate-[1deg]" },
  { bg: "bg-[#cfe6da]", tilt: "-rotate-[1deg]" },
];

// Phrases from the bio that get a yellow highlighter stroke.
const HIGHLIGHTS = [
  "2 years of experience",
  "React.js, Node.js, JavaScript, and REST APIs",
  "performance optimization",
  "AI feature integration",
  "reliable, scalable, and user-friendly applications",
];

/** Wraps each highlight phrase found in `text` in a <mark>. Unmatched phrases are simply skipped. */
function Highlighted({ text }: { text: string }) {
  const pattern = new RegExp(
    `(${HIGHLIGHTS.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g",
  );
  return (
    <>
      {text.split(pattern).map((part, i) =>
        HIGHLIGHTS.includes(part) ? (
          <mark key={i} className="highlight">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

// Short supporting line under each stat, all derived from data.ts.
const firstStart = experience[experience.length - 1]?.dates.split(/s*[—–-]s*/)[0];
const statNotes = [
  firstStart ? `since ${firstStart}` : "",
  [...new Set(experience.map((e) => e.mode.toLowerCase()))].join(" and ") + " roles",
  "AI tools, CRMs and websites",
];

const STAT_ICONS = [
  // clock
  <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>,
  // building
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    <path d="M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4" />
  </svg>,
  // rocket
  <svg key="r" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2c.8-.8.8-2.2 0-3s-2.2-.8-3 0Z" />
    <path d="M12 15 9 12a19 19 0 0 1 4-7.5A10 10 0 0 1 21 3a10 10 0 0 1-1.5 8A19 19 0 0 1 12 15Z" />
    <path d="M9 12H5l2-4h4M12 15v4l4-2v-4" />
  </svg>,
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="about-title" title="Frontend-leaning full-stack craftsman." />

        <div className="mt-12 grid gap-5 lg:mt-16 lg:gap-6">
          {/* ── Bio ── */}
          <div data-reveal className="card flex flex-col lg:!px-14 lg:!py-12">
            <p className="font-hand text-[23px] leading-none text-brand">a bit about me</p>
            <p className="mt-5 max-w-4xl text-lead leading-[1.65] text-ink">
              <Highlighted text={profile.about} />
            </p>
            <p className="mt-5 max-w-3xl text-muted">
              From {profile.location}. Currently shipping production work on CRM, content and commerce
              platforms, usually in React, Next.js and Node.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <a href="/Rishu_Rana_CV.pdf" download="Rishu_Rana_CV.pdf" className="btn btn-primary btn-lg">
                <ResumeIcon />
                Download CV
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          {/* ── Stat tiles ── */}
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
            {stats.map((st, i) => {
              const t = TILE[i % 3];
              return (
                <li
                  key={st.label}
                  data-reveal
                  style={{ "--reveal-delay": `${140 + i * 70}ms` } as React.CSSProperties}
                  className="group"
                >
                  <div
                    className={`relative grid h-full grid-cols-[auto_1fr] items-center gap-x-4 overflow-hidden rounded-[18px] px-5 py-4 shadow-soft transition-transform duration-300 ease-soft group-hover:-translate-y-1.5 group-hover:rotate-0 sm:block sm:rounded-[24px] sm:p-6 lg:p-7 ${t.bg} ${t.tilt}`}
                  >
                    {/* Big faded icon */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-6 -right-4 text-ink opacity-[0.08] transition-transform duration-500 ease-soft [&>svg]:h-24 [&>svg]:w-24 sm:[&>svg]:h-36 sm:[&>svg]:w-36 -rotate-12 group-hover:rotate-0 group-hover:scale-110"
                    >
                      {STAT_ICONS[i % 3]}
                    </span>

                    <p className="relative col-start-2 row-start-1 flex items-center gap-3 self-end text-[15px] font-semibold text-ink">
                      <span aria-hidden="true" className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink shadow-sm sm:flex [&>svg]:h-5 [&>svg]:w-5">
                        {STAT_ICONS[i % 3]}
                      </span>
                      {st.label}
                    </p>
                    <p className="relative col-start-1 row-span-2 row-start-1 min-w-[64px] font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-ink sm:mt-6 sm:min-w-0 sm:text-[52px] lg:text-[60px]">
                      {st.value}
                      {st.suffix ?? ""}
                    </p>
                    <p className="relative col-start-2 row-start-2 self-start text-[13px] font-medium text-body sm:mt-2 sm:text-[14px]">{statNotes[i]}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
