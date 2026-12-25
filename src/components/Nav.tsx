"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { ResumeIcon, LinkedInIcon, MailIcon } from "@/components/Icons";

// Home-page sections → nav tab (scroll-spy for the in-page tabs).
const SECTION_TO_TAB: [section: string, tab: string][] = [
  ["top", "home"],
  ["work", "home"],
  ["about", "about"],
  ["experience", "about"],
  ["skills", "about"],
  ["contact", "contact"],
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [spy, setSpy] = useState("home");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      if (!isHome) return;
      const probe = window.innerHeight * 0.35;
      let current = "home";
      for (const [id, tab] of SECTION_TO_TAB) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = tab;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setSpy(atBottom ? "contact" : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isHome]);

  const active = isHome
    ? spy
    : pathname.startsWith("/projects") || pathname.startsWith("/work")
      ? "projects"
      : "";

  const sideHidden = scrolled ? "md:pointer-events-none md:opacity-0" : "opacity-100";

  const links = (size: "top" | "bottom") =>
    navLinks.map((link) => {
      const isActive = active === link.id;
      return (
        <li key={link.id}>
          <Link
            href={link.href}
            aria-current={isActive ? (link.href.includes("#") ? "location" : "page") : undefined}
            className={`flex items-center rounded-full font-medium transition-colors duration-200 ${
              size === "top" ? "h-10 px-5 text-[16px]" : "h-11 px-3.5 text-[15px] min-[380px]:px-4"
            } ${isActive ? "bg-brand text-white" : "text-body hover:bg-brand-soft hover:text-brand"}`}
          >
            {link.label}
          </Link>
        </li>
      );
    });

  return (
    <>
      {/* Mobile: scrolls away with the page. Desktop: fixed, floats on scroll. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-50 md:fixed">
        <div
          className={`nav-in container-x grid grid-cols-[1fr_auto_1fr] items-center transition-[padding] duration-300 ease-soft ${
            scrolled ? "pt-4 md:pt-3" : "pt-4 md:pt-6"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Rishu Rana — home"
            tabIndex={scrolled ? -1 : 0}
            className={`pointer-events-auto flex items-center gap-2.5 justify-self-start rounded-full pr-2 transition-opacity duration-300 sm:gap-3 ${sideHidden}`}
          >
            <span className="relative h-11 w-11 overflow-hidden rounded-full sm:h-12 sm:w-12">
              <Image src="/rishu-profile.jpg" alt="" fill sizes="48px" className="object-cover object-[center_15%]" />
            </span>
            <span className="whitespace-nowrap font-display text-[18px] font-semibold leading-none tracking-[-0.03em] text-ink min-[400px]:text-[20px] sm:text-[23px] md:hidden lg:inline">
              {profile.name}
            </span>
          </Link>

          {/* Pill navigation (desktop/tablet) — floats with a shadow once scrolled */}
          <nav aria-label="Primary" className="pointer-events-auto col-start-2 hidden justify-self-center md:block">
            <ul
              className={`flex items-center gap-1 rounded-full bg-[rgba(253,251,248,0.94)] p-2 backdrop-blur-md transition-shadow duration-300 ${
                scrolled ? "shadow-soft" : "shadow-[0_2px_14px_rgba(0,0,0,0.04)]"
              }`}
            >
              {links("top")}
            </ul>
          </nav>

          {/* Right: CTAs (black, like the rest of the main buttons) */}
          <div
            className={`pointer-events-auto col-start-3 flex items-center gap-2 justify-self-end transition-opacity duration-300 ${sideHidden}`}
          >
            <a href={`mailto:${profile.email}`} className="btn btn-primary btn-lg max-[359px]:hidden" tabIndex={scrolled ? -1 : 0}>
              <MailIcon />
              Say hello
            </a>
            <a
              href="/Rishu_Rana_CV.pdf"
              download="Rishu_Rana_CV.pdf"
              aria-label="Download CV (PDF)"
              title="Download CV"
              className="btn btn-primary btn-lg hidden w-11 !px-0 md:inline-flex"
              tabIndex={scrolled ? -1 : 0}
            >
              <ResumeIcon />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rishu Rana on LinkedIn (opens in a new tab)"
              className="btn btn-primary btn-lg w-11 !px-0"
              tabIndex={scrolled ? -1 : 0}
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile: floating pill nav at the bottom of the screen, always in reach */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-50 flex justify-center px-4 md:hidden"
      >
        <ul className="nav-in-up flex items-center gap-0.5 rounded-full border border-white/80 bg-[rgba(253,251,248,0.96)] p-1.5 shadow-soft backdrop-blur-md">
          {links("bottom")}
        </ul>
      </nav>
    </>
  );
}
