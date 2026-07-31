"use client";

import MagneticButton from "@/components/MagneticButton";
import ShuffleText from "@/components/ShuffleText";
import BracketLabel from "@/components/BracketLabel";
import { profile } from "@/lib/data";

export default function Contact() {
  const socials: { label: string; href: string; download?: string; icon: JSX.Element }[] = [
    {
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: (
        <svg className="h-4 w-4 fill-current text-accent" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: profile.socials.linkedin,
      icon: (
        <svg className="h-4 w-4 fill-current text-accent" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.77a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: profile.socials.github,
      icon: (
        <svg className="h-4 w-4 fill-current text-accent" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
    {
      label: "Download CV",
      href: "/Rishu_Rana_CV.pdf",
      download: "Rishu_Rana_CV.pdf",
      icon: (
        <svg className="h-4 w-4 fill-current text-accent" viewBox="0 0 24 24">
          <path d="M12 16l4-5h-3V4h-2v7H8l4 5zm-7 2h14v2H5v-2z" />
        </svg>
      ),
    },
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
                    download={s.download}
                    target={s.href.startsWith("mailto:") || s.download ? undefined : "_blank"}
                    rel={
                      s.href.startsWith("mailto:") || s.download
                        ? undefined
                        : "noopener noreferrer"
                    }
                    data-cursor="hover"
                    className="group flex items-center justify-between gap-3 border-b border-line py-3 text-cream/80 hover:text-accent sm:py-4"
                  >
                    <span className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-muted group-hover:text-accent sm:text-xs">
                      {s.icon}
                      <span>{s.label}</span>
                    </span>
                    <span className="truncate text-right font-display text-sm sm:text-base md:text-lg">
                      <ShuffleText
                        text={
                          s.label === "Email"
                            ? profile.email
                            : s.download
                            ? "Rishu_Rana_CV.pdf"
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
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 fill-current text-accent" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>Start a conversation</span>
                  <span className="text-accent">→</span>
                </span>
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
