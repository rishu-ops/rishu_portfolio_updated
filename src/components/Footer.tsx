import { extras, profile } from "@/lib/data";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Recent work", href: "/#work" },
  { label: "Projects", href: "/projects" },
  { label: "About me", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const links = [
  { label: "LinkedIn", href: profile.socials.linkedin, external: true },
  { label: "GitHub", href: profile.socials.github, external: true },
  { label: "Resume", href: "/Rishu_Rana_CV.pdf", download: "Rishu_Rana_CV.pdf" },
  { label: "Email", href: `mailto:${profile.email}` },
];

const linkClass =
  "text-[18px] text-body transition-colors duration-200 hover:text-brand hover:underline hover:underline-offset-4";
const headingClass = "heading-sub text-[clamp(26px,1.2vw+18px,34px)] leading-none tracking-[-0.02em]";

/** Turns any Spotify share link (or a bare track ID) into its embed-player URL. */
function spotifyEmbedUrl(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  const m = value.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/);
  if (m) return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator`;
  if (/^[A-Za-z0-9]{22}$/.test(value)) return `https://open.spotify.com/embed/track/${value}?utm_source=generator`;
  return null;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const embed = spotifyEmbedUrl(extras.spotifyUrl);

  return (
    <footer className="pb-28 pt-8 md:pb-10">
      <div className="container-x">
        <div className="card grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-8 lg:!px-12 lg:!py-12">
          {/* On repeat */}
          <div className="col-span-2 lg:col-span-7">
            <h2 className={headingClass}>On repeat</h2>
            <div className="mt-6 max-w-[380px]">
              {embed ? (
                // Spotify's official compact player (colours itself from the cover art)
                <iframe
                  title="Spotify player: what I have on repeat"
                  src={embed}
                  width="100%"
                  height="152"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  className="block rounded-[12px] border-0 shadow-soft"
                />
              ) : (
                // Placeholder shaped like the Spotify card until a link is added
                <div className="relative flex h-[152px] items-center gap-4 rounded-[12px] border-2 border-dashed border-white/40 bg-brand p-3 text-white shadow-soft">
                  <span className="flex h-[124px] w-[124px] shrink-0 items-center justify-center rounded-lg bg-white/15">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  </span>
                  <div className="min-w-0 pr-6">
                    <p className="font-semibold leading-tight">Your song here</p>
                    <span className="mt-1.5 inline-block rounded bg-white/20 px-1.5 py-0.5 text-[11px] font-semibold">Placeholder</span>
                    <p className="mt-2 text-[13px] leading-snug text-white/85">
                      Paste a Spotify link in <code className="text-[12px]">extras.spotifyUrl</code>
                    </p>
                  </div>
                  <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-labelledby="footer-nav" className="lg:col-span-3">
            <h2 id="footer-nav" className={headingClass}>
              Navigation
            </h2>
            <ul className="mt-6 space-y-2">
              {navigation.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={linkClass}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Links */}
          <div className="lg:col-span-2">
            <h2 className={headingClass}>Links</h2>
            <ul className="mt-6 space-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    download={l.download}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                    className={linkClass}
                  >
                    {l.label}
                    {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-2 text-[15px] text-muted md:flex-row md:items-center md:justify-between">
          <p>Design and code © {year} Rishu Rana. All rights reserved.</p>
          <p>
            Built with Next.js and Tailwind CSS. Want something similar?{" "}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-brand">
              Let&apos;s talk
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
