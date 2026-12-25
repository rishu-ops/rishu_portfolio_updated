import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CopyEmailButton from "@/components/CopyEmailButton";
import { GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from "@/components/Icons";
import { extras, letter, profile } from "@/lib/data";

// Colourful handwritten word (own decoration; letters cycle through a warm palette)
const PALETTE = ["#e9b949", "#e07a5f", "#02594e", "#7c6fd8", "#3d8a99", "#ef6f8e"];
function HandWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`font-hand leading-none ${className}`}>
      {word.split("").map((ch, i) => (
        <span key={i} style={{ color: PALETTE[i % PALETTE.length] }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** Small four-point sparkle doodle. */
function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5c.6 4.8 2.7 7.6 7.8 9.3v.4c-5.1 1.7-7.2 4.5-7.8 9.3h-.4c-.6-4.8-2.7-7.6-7.8-9.3v-.4c5.1-1.7 7.2-4.5 7.8-9.3Z" />
    </svg>
  );
}

/** Own hand-drawn sun doodle for the letter's corner. */
function SunDoodle() {
  return (
    <svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96" fill="none" className="shrink-0">
      <path
        d="M48 30c10 0 18 8 17 18-1 9-9 16-18 15-9 0-16-8-15-17 1-9 7-16 16-16Z"
        stroke="#c9c2ef"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M47 33c7 1 12 7 11 14" stroke="#f3d77a" strokeWidth="3" strokeLinecap="round" />
      {[
        "M48 8v12",
        "M48 76v12",
        "M8 48h12",
        "M76 48h12",
        "M20 20l8 8",
        "M68 68l8 8",
        "M76 20l-8 8",
        "M28 68l-8 8",
      ].map((d) => (
        <path key={d} d={d} stroke="#c9c2ef" strokeWidth="4" strokeLinecap="round" />
      ))}
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          title="Let's talk."
          intro="I wrote you a little letter, in case you're wondering what working with me is like."
        />

        <div data-reveal className="card relative mt-12 overflow-hidden max-sm:!px-3 max-sm:!pt-5 lg:mt-16 lg:!px-12 lg:!pb-14 lg:!pt-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            {/* ── Letter + connect ── */}
            <div className="lg:col-span-7">
              <figure className="relative rotate-[1.2deg] rounded-[22px] border-[7px] border-letter bg-white shadow-soft transition-transform duration-300 ease-soft hover:rotate-0">
                <div className="relative px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9">
                  <div className="absolute right-4 top-4 hidden sm:block">
                    <SunDoodle />
                  </div>

                  <blockquote className="max-w-[34ch] font-hand text-[19px] leading-[1.35] text-ink sm:max-w-[40ch] sm:text-[21px]">
                    <p>{letter.greeting}</p>
                    {letter.paragraphs.map((p) => (
                      <p key={p} className="mt-4">
                        {p}
                      </p>
                    ))}
                    <p className="mt-5">{letter.signoff}</p>
                    <p className="mt-3">{letter.signature}</p>
                  </blockquote>

                  <div className="mt-4 flex justify-end sm:absolute sm:bottom-7 sm:right-8 sm:mt-0">
                    <HandWord word="have a great day!" className="-rotate-6 text-[26px] sm:text-[30px]" />
                  </div>
                </div>
                <figcaption className="sr-only">A letter from Rishu Rana</figcaption>
              </figure>

              <div className="max-sm:px-2">
                <h3 className="heading-sub mt-12 text-[clamp(28px,1.3vw+19px,38px)] leading-none tracking-[-0.02em]">
                  Let&apos;s connect
                </h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                  >
                    <LinkedInIcon />
                    LinkedIn
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <a href="/Rishu_Rana_CV.pdf" download="Rishu_Rana_CV.pdf" className="btn btn-primary btn-lg">
                    <ResumeIcon />
                    Resume
                  </a>
                  <CopyEmailButton email={profile.email} className="btn btn-primary btn-lg" />
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                  >
                    <GitHubIcon />
                    GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <a href={`mailto:${profile.email}`} className="btn btn-primary btn-lg">
                    <MailIcon />
                    Email me
                  </a>
                </div>

                <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-muted">
                  <a href={`mailto:${profile.email}`} className="hover:text-brand">
                    {profile.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="hover:text-brand">
                    {profile.phone}
                  </a>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                </p>

                {extras.mentoringUrl ? (
                  <div className="mt-10">
                    <p className="text-lead text-body">
                      If you&apos;d like some mentoring,
                      <br />
                      feel free to book a slot.
                    </p>
                    <a
                      href={extras.mentoringUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-lg mt-5"
                    >
                      Book a session
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </div>

            {/* ── Decorations (desktop) ── */}
            <div aria-hidden="true" className="group/deco relative hidden min-h-[560px] lg:col-span-5 lg:block">
              <HandWord word="namaste!" className="absolute right-6 top-2 -rotate-[8deg] text-[56px]" />

              {/* Sparkle doodles */}
              <Sparkle className="absolute left-[18%] top-[6%] h-7 w-7 text-[#e9b949]" />
              <Sparkle className="absolute right-[6%] top-[40%] h-5 w-5 text-[#7c6fd8]" />
              <Sparkle className="absolute bottom-[26%] left-[6%] h-6 w-6 text-[#ef6f8e]" />

              {/* Polaroid with tape */}
              <figure className="absolute left-1/2 top-[38%] w-[210px] -translate-x-[40%] rotate-[5deg] rounded-[6px] bg-white p-3 pb-12 shadow-soft transition-transform duration-500 ease-soft group-hover/deco:rotate-[1deg]">
                <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 rounded-sm bg-[#f6d9b8]/80" />
                <span className="relative block aspect-square overflow-hidden rounded-[3px] bg-brand-soft">
                  <Image src="/rishu-profile.jpg" alt="" fill sizes="200px" className="object-cover object-[center_15%]" />
                </span>
                <figcaption className="absolute inset-x-0 bottom-3 text-center font-hand text-[22px] leading-none text-ink">
                  hello from Kotdwar!
                </figcaption>
              </figure>

              <div className="absolute left-2 top-[20%] flex items-center gap-4">
                <svg width="80" height="46" viewBox="0 0 80 46" fill="none" className="shrink-0 text-body">
                  <path
                    d="M78 12C64 3 50 7 44 18c-4 7 2 12 6 8s0-12-9-10C30 18 17 28 6 37"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path d="M6 37l3-11M6 37l11-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="-rotate-[4deg] font-hand text-[40px] leading-none text-body">a letter for you.</span>
              </div>

              <HandWord word="let's build!" className="absolute bottom-0 right-2 -rotate-[8deg] text-[64px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
