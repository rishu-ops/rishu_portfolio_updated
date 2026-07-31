"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/70 backdrop-blur-lg"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 sm:gap-6 sm:px-8 sm:py-4 md:px-10">
          {/* Logo */}
          <Link href="#top" className="group flex items-center gap-3" aria-label="Rishu Rana — home">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-cream/20 transition-colors duration-300 group-hover:border-accent">
              <span className="font-display text-sm font-bold uppercase tracking-tightest text-cream transition-transform duration-500 group-hover:-translate-y-full">
                RR
              </span>
              <span className="absolute font-display text-sm font-bold uppercase tracking-tightest text-accent translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                ↗
              </span>
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-bold uppercase tracking-tightest text-cream">
                Rishu Rana
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.24em] text-muted">
                Fullstack Dev
              </span>
            </span>
          </Link>

          {/* Center pill nav (desktop) */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-ink/40 p-1.5 backdrop-blur-md">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/70 transition-all duration-300 hover:bg-cream/[0.04] hover:text-cream"
                  >
                    <span className="text-accent">0{i + 1}</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/Rishu_Rana_CV.pdf"
              download="Rishu_Rana_CV.pdf"
              data-cursor="hover"
              className="group hidden items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink md:inline-flex"
            >
              <svg className="h-3.5 w-3.5 fill-current transition-transform group-hover:translate-y-0.5" viewBox="0 0 24 24">
                <path d="M12 16l4-5h-3V4h-2v7H8l4 5zm-7 2h14v2H5v-2z" />
              </svg>
              <span>Resume</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group hidden items-center gap-2 rounded-full border border-cream/20 bg-ink/40 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-cream/90 transition-all duration-300 hover:border-accent hover:text-accent md:inline-flex"
            >
              <svg className="h-3.5 w-3.5 fill-current text-accent" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <span>Connect</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors duration-300 hover:border-accent md:hidden"
            >
              <span className="sr-only">Menu</span>
              <span
                className={`absolute h-px w-4 bg-cream transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-cream transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-[3px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 pt-24 pb-10">
          <nav aria-label="Mobile primary">
            <ul className="space-y-5">
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-line pb-5">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-5"
                  >
                    <span className="font-display text-xs uppercase tracking-[0.22em] text-accent">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl font-bold uppercase tracking-tightest text-cream transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Email</p>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className="mt-2 block font-display text-lg font-bold text-cream"
              >
                {profile.email}
              </a>
            </div>
            <a
              href="/Rishu_Rana_CV.pdf"
              download="Rishu_Rana_CV.pdf"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-3 rounded-full border border-accent/40 px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-accent transition-all hover:border-accent hover:bg-accent hover:text-ink"
            >
              Download Resume
              <span aria-hidden="true">↓</span>
            </a>
            <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-cream/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for new work
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
