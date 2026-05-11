"use client";

import MagneticButton from "@/components/MagneticButton";
import ShuffleText from "@/components/ShuffleText";
import BracketLabel from "@/components/BracketLabel";
import { profile } from "@/lib/data";

export default function Contact() {
  const socials: { label: string; href: string }[] = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "GitHub", href: profile.socials.github },
  ];

  return (
    <section id="contact" className="relative border-b border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32">
        <BracketLabel>Contact</BracketLabel>

        <h2 className="mt-8 font-display font-bold uppercase tracking-tightest text-cream text-display-xl sm:mt-10">
          <span className="block">Let&apos;s</span>
          <span className="block text-accent">talk.</span>
        </h2>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-14 sm:gap-10 sm:pt-10 md:mt-20 md:grid-cols-12 md:pt-12">
          <div className="md:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">
              Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block break-all font-display text-xl font-bold text-cream hover:text-accent sm:mt-3 sm:text-2xl md:text-3xl lg:text-4xl"
              data-cursor="hover"
            >
              <ShuffleText text={profile.email} />
            </a>

            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted sm:mt-8 sm:text-xs md:mt-10">
              Phone
            </p>
            <p className="mt-2 font-display text-lg font-bold text-cream sm:mt-3 sm:text-xl md:text-2xl lg:text-3xl">
              {profile.phone}
            </p>

            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted sm:mt-8 sm:text-xs md:mt-10">
              Based in
            </p>
            <p className="mt-2 font-display text-lg font-bold text-cream sm:mt-3 sm:text-xl md:text-2xl lg:text-3xl">
              {profile.location}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 md:col-span-6 md:gap-10">
            <ul className="grid gap-2 sm:gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      s.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    data-cursor="hover"
                    className="group flex items-baseline justify-between gap-3 border-b border-line py-3 text-cream/80 hover:text-accent sm:py-4"
                  >
                    <span className="text-[10px] uppercase tracking-[0.22em] text-muted group-hover:text-accent sm:text-xs">
                      {s.label}
                    </span>
                    <span className="truncate text-right font-display text-sm sm:text-base md:text-lg">
                      <ShuffleText
                        text={
                          s.label === "Email"
                            ? profile.email
                            : s.href.replace(/^https?:\/\//, "")
                        }
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="self-start md:self-end">
              <MagneticButton as="a" href={`mailto:${profile.email}`}>
                Start a conversation
                <span className="text-accent">→</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[9px] uppercase tracking-[0.22em] text-muted sm:gap-4 sm:px-8 sm:py-8 sm:text-[10px] md:px-10">
          <p>© {new Date().getFullYear()} Rishu Rana. All rights reserved.</p>
          <p>
            Built with <span className="text-cream">Next.js</span> ·{" "}
            <span className="text-cream">GSAP</span> ·{" "}
            <span className="text-cream">Lenis</span>
          </p>
        </div>
      </footer>
    </section>
  );
}
