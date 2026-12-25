import Image from "next/image";
import HighlightTicker from "@/components/HighlightTicker";
import { ClaudeLogo, NextLogo, NodeLogo, OpenAILogo, ReactLogo } from "@/components/BrandIcons";
import { experience, highlights, profile, projects, skillGroups } from "@/lib/data";

const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as React.CSSProperties;

/** Inline pill with a real brand logo. `dark` = AI chips. */
function Chip({
  children,
  logo,
  dark = false,
}: {
  children: React.ReactNode;
  logo: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`mx-0.5 inline-flex translate-y-[-2px] items-center gap-1.5 whitespace-nowrap rounded-full py-1 pl-2 pr-3 align-middle text-[15px] font-semibold shadow-sm ${
        dark ? "bg-ink text-white" : "border border-line bg-white text-ink"
      }`}
    >
      {logo}
      {children}
    </span>
  );
}

const STACK_LOGOS = [ReactLogo, NextLogo, NodeLogo, ClaudeLogo, OpenAILogo];
const TINTS = ["bg-brand-soft", "bg-tag", "bg-[#e7ecf3]"];
const featured = projects.filter((p) => p.featured).slice(0, 3);

// Positions for the 3 items that pop out from behind a card on hover
const POP = ["left-[6%] -rotate-[12deg]", "left-[34%] rotate-[2deg]", "left-[62%] rotate-[12deg]"];
// Fixed pixel lifts so items fully clear the card's top edge (they start at top-6, hidden behind it)
const LIFT_WORK = ["group-hover:-translate-y-[92px]", "group-hover:-translate-y-[110px]", "group-hover:-translate-y-[88px]"];
const LIFT_LOGO = ["group-hover:-translate-y-[62px]", "group-hover:-translate-y-[78px]", "group-hover:-translate-y-[58px]"];

function PopItems({ kind }: { kind: "work" | "experience" | "stack" }) {
  const wrap =
    "absolute top-6 translate-y-0 scale-90 opacity-0 group-hover:scale-100 transition-all duration-300 ease-soft group-hover:opacity-100 group-focus-within:opacity-100";

  if (kind === "work") {
    return (
      <>
        {featured.map((p, i) => (
          <div key={p.id} className={`${wrap} ${POP[i]} ${LIFT_WORK[i]} w-[44%] max-w-[150px]`} style={{ transitionDelay: `${i * 40}ms` }}>
            <div className="overflow-hidden rounded-lg border border-white bg-white shadow-soft">
              <div className="flex h-3.5 items-center gap-0.5 bg-white px-1.5">
                <span className="h-1 w-1 rounded-full bg-[#e8a598]" />
                <span className="h-1 w-1 rounded-full bg-[#e9c46a]" />
                <span className="h-1 w-1 rounded-full bg-[#9cc5a1]" />
              </div>
              {p.image ? (
                <div className="relative aspect-[16/10]">
                  <Image src={p.image} alt="" fill sizes="150px" className="object-cover object-top" />
                </div>
              ) : (
                <div className={`flex aspect-[16/10] items-center justify-center px-2 ${TINTS[i % TINTS.length]}`}>
                  <span className="truncate font-display text-[13px] font-semibold text-brand">{p.title}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </>
    );
  }

  if (kind === "experience") {
    return (
      <>
        {experience.slice(0, 3).map((role, i) => (
          <div key={role.id} className={`${wrap} ${POP[i]} ${LIFT_LOGO[i]} w-[64px]`} style={{ transitionDelay: `${i * 40}ms` }}>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-white shadow-soft">
              {role.logo ? (
                <Image src={role.logo} alt="" width={52} height={52} className="h-12 w-12 object-contain" />
              ) : null}
            </span>
          </div>
        ))}
      </>
    );
  }

  // stack: 5 small logo bubbles
  const pos = [
    "left-[4%] -rotate-[10deg] group-hover:-translate-y-[50px]",
    "left-[22%] rotate-[6deg] group-hover:-translate-y-[66px]",
    "left-[42%] -rotate-[4deg] group-hover:-translate-y-[54px]",
    "left-[61%] rotate-[8deg] group-hover:-translate-y-[68px]",
    "left-[79%] -rotate-[8deg] group-hover:-translate-y-[50px]",
  ];
  return (
    <>
      {STACK_LOGOS.map((Logo, i) => (
        <div key={i} className={`${wrap} ${pos[i]}`} style={{ transitionDelay: `${i * 35}ms` }}>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-white text-ink shadow-soft">
            <Logo className="h-6 w-6" />
          </span>
        </div>
      ))}
    </>
  );
}

// Entrance: cards are dealt in from below, more steeply fanned and desaturated,
// then settle into their tilt. The photo card lands last.
const DEAL = [
  { "--hero-delay": "620ms", "--deal-rot": "-16deg", "--deal-x": "-40px" },
  { "--hero-delay": "1040ms", "--deal-rot": "-6deg", "--deal-x": "0px" },
  { "--hero-delay": "760ms", "--deal-rot": "12deg", "--deal-x": "30px" },
  { "--hero-delay": "900ms", "--deal-rot": "20deg", "--deal-x": "60px" },
] as unknown as React.CSSProperties[];

// Fanned cards. Every number is derived from data.ts.
const cards = [
  {
    kind: "text" as const,
    pop: "work" as const,
    title: "Recent work",
    text: `${projects.length} projects, from an AI job-hunting bot to a CRM built from scratch.`,
    cta: "See recent work",
    href: "#work",
    bg: "bg-[#f6d9b8]",
    tilt: "rotate-[-1.5deg] lg:rotate-[-5deg] lg:translate-y-6",
  },
  {
    kind: "photo" as const,
    tilt: "rotate-[1.5deg] lg:rotate-[3deg] lg:translate-y-1",
  },
  {
    kind: "text" as const,
    pop: "experience" as const,
    title: "Experience",
    text: `${experience.length} companies and 2+ years of shipping production web apps, from CRMs to payments.`,
    cta: "See my journey",
    href: "#experience",
    bg: "bg-[#ddd5f5]",
    tilt: "rotate-[-1deg] lg:rotate-[4deg] lg:translate-y-4",
  },
  {
    kind: "text" as const,
    pop: "stack" as const,
    title: "My stack",
    text: `${skillGroups.reduce((n, g) => n + g.items.length, 0)} tools I use in production, led by React, Next.js and Node.js.`,
    cta: "Explore my stack",
    href: "#skills",
    bg: "bg-[#cfe6da]",
    tilt: "rotate-[1deg] lg:rotate-[-3deg] lg:translate-y-2",
  },
];

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="pt-20 outline-none md:pt-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-surface shadow-[0_1px_2px_rgba(30,41,59,0.04)]">
          {/* ── Heading + intro ── */}
          <div className="relative px-5 pt-10 sm:px-10 sm:pt-14 lg:px-14 lg:pt-16">
            <h1 id="hero-title" className="text-h1">
              <span className="hero-in block" style={delay(120)}>
                Hi, I&apos;m Rishu.
              </span>
              <span className="hero-in text-gradient block pb-[0.08em]" style={delay(260)}>
                {profile.role}.
              </span>
            </h1>

            <p className="hero-in mt-8 max-w-4xl text-lead leading-[1.7] text-body" style={delay(400)}>
              I build fast, scalable web apps with{" "}
              <Chip logo={<ReactLogo />}>React</Chip>, <Chip logo={<NextLogo />}>Next.js</Chip> and{" "}
              <Chip logo={<NodeLogo />}>Node.js</Chip>, and ship AI features with{" "}
              <Chip dark logo={<ClaudeLogo />}>
                Claude
              </Chip>{" "}
              and{" "}
              <Chip dark logo={<OpenAILogo />}>
                OpenAI
              </Chip>
              .
            </p>
            <p className="hero-in mt-3 text-lead text-body" style={delay(500)}>
              Recently: <HighlightTicker items={highlights} />
            </p>

            {/* Mobile/tablet: one big CTA (desktop uses the fanned cards below) */}
            <a
              href="#work"
              className="hero-in mt-9 flex h-14 w-full items-center justify-center rounded-full bg-brand sm:inline-flex text-[17px] font-semibold text-white shadow-soft transition-colors hover:bg-brand-hover sm:w-auto sm:px-10 lg:hidden"
              style={delay(580)}
            >
              See recent work
            </a>
          </div>

          {/* ── Fanned cards ── */}
          <ul className="no-scrollbar relative mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-10 pt-4 sm:scroll-px-10 sm:px-10 lg:mt-20 lg:-mb-14 lg:snap-none lg:gap-0 lg:overflow-visible lg:px-8 lg:pb-0 lg:pt-0">
            {cards.map((c, i) => (
              <li
                key={i}
                className="deal-in group relative w-[76%] max-w-[300px] shrink-0 snap-start hover:z-20 focus-within:z-20 sm:w-[44%] lg:-mx-2 lg:w-auto lg:max-w-none lg:flex-1 lg:shrink"
                style={DEAL[i]}
              >
                {c.kind === "photo" ? (
                  <div
                    className={`relative h-[340px] overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-soft transition-transform duration-300 ease-soft lg:h-[460px] ${c.tilt}`}
                  >
                    {/* Taller-than-card frame shifted up so the face sits in the upper half */}
                    <div className="absolute inset-x-0 -top-[42%] h-[142%] transition-transform duration-500 ease-soft group-hover:scale-[1.08]">
                      <Image
                        src="/rishu-hero.jpg"
                        alt="Rishu Rana working on his laptop"
                        fill
                        priority
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
                        className="object-cover object-[66%_50%]"
                      />
                    </div>
                    {/* Hover: soft vignette + handwritten sticker */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-4 rotate-[8deg] scale-75 rounded-md bg-letter px-3 py-1 font-hand text-[20px] leading-tight text-ink opacity-0 shadow-soft transition-all duration-300 ease-soft group-hover:rotate-[4deg] group-hover:scale-100 group-hover:opacity-100"
                    >
                      hi, that&apos;s me!
                    </span>
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-semibold text-ink shadow-sm">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-40" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                      </span>
                      Available for work
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Items that peek out from behind the card on hover (desktop) */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
                      <PopItems kind={c.pop} />
                    </div>
                    <a
                      href={c.href}
                      className={`relative z-10 flex h-[340px] flex-col rounded-[22px] p-6 shadow-soft transition-transform duration-300 ease-soft sm:p-7 lg:h-[460px] lg:p-8 lg:pb-24 ${c.bg} ${c.tilt}`}
                    >
                      <h2 className="text-card-title !text-ink">{c.title}</h2>
                      <p className="mt-4 text-body">{c.text}</p>
                      <span className="btn btn-primary mt-auto self-start">{c.cta}</span>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
