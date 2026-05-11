# Rishu Rana — Portfolio

A personal portfolio for **Rishu Rana**, fullstack developer (Chandigarh, India).
Visual language inspired by [gsap.com](https://gsap.com) — dark, confident, kinetic — built with Next.js, GSAP, and Lenis.

> All textual content is sourced from `RISHU_CV.pdf`. Any field that wasn't on the resume is marked with a `{{TODO}}` placeholder in [`src/lib/data.ts`](src/lib/data.ts).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for layout / utility
- **GSAP 3.13** + **ScrollTrigger** + **SplitText** for animation
- **Lenis** for smooth scroll
- **next/font** (Bricolage Grotesque + Inter)

## Aesthetic

| Token        | Value       |
| ------------ | ----------- |
| Background   | `#0a0a0a`   |
| Body text    | `#eee5d6`   |
| Accent       | `#88ce02` (acid green) |
| Muted        | `#8a8478`   |
| Hairline     | `rgba(238, 229, 214, 0.12)` |

Heavy display sans (Bricolage Grotesque @ 800) for headlines, Inter for body, generous spacing, asymmetric grids, marquee strips, custom cursor, and a subtle SVG grain overlay sitewide.

## Sections

1. **Hero** — full viewport, kinetic name reveal, animated conic-gradient shape, scroll hint, pinned on desktop.
2. **About** — synthesized bio + count-up stats on scroll.
3. **Skills / Stack** — two opposite-direction marquees + grouped chip grid (chips invert on hover).
4. **Experience** — numbered roles, rail-pinned timeline on desktop, staggered viewport reveals.
5. **Projects** — horizontal-scroll-on-vertical (pinned) on desktop, stacked grid on mobile, click for full case-study overlay.
6. **Education** — restrained two-column ledger.
7. **Contact / Footer** — massive "Let's Talk", shuffle-text email + socials, magnetic CTA.

## Motion notes

- Lenis is wired into `ScrollTrigger.update` so smooth scroll + pinning stay in sync.
- All decorative motion (pinning, horizontal scroll, parallax, custom cursor, marquee, grain animation) is **disabled when `prefers-reduced-motion: reduce` is set**. The cursor is also disabled on touch / coarse pointers.
- The horizontal projects scroll only runs at `≥ lg` (1024px). Below that, projects stack as a normal grid.

## Getting started

```bash
# 1. install
npm install

# 2. run the dev server
npm run dev
# → http://localhost:3000
```

### Useful scripts

| Command            | What it does                |
| ------------------ | --------------------------- |
| `npm run dev`      | Start the dev server        |
| `npm run build`    | Production build            |
| `npm run start`    | Serve the production build  |
| `npm run lint`     | ESLint (`next lint`)        |
| `npm run typecheck`| `tsc --noEmit`              |

## Deploying to Vercel

1. Push this repo to GitHub / GitLab.
2. In Vercel, **Import Project** → pick the repo.
3. Framework preset is auto-detected as **Next.js** — no overrides needed.
4. (Optional) Add an env var:

   ```
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

   This drives the canonical URL inside `<metadata>`, `sitemap.xml`, and `robots.txt`. If unset, it falls back to `https://rishurana.dev`.

5. Deploy. Vercel will produce `sitemap.xml`, `robots.txt`, and a dynamic `og-image` automatically.

## Customising

- **Resume content** lives in [`src/lib/data.ts`](src/lib/data.ts). Update profile, stats, skills, experience, projects, and education there — every section reads from this file.
- **Accent colour** is `--accent` in `globals.css` and `theme.colors.accent` in `tailwind.config.ts`. Change both if you swap green for coral / cobalt / magenta.
- **Fonts** are loaded via `next/font/google` in `src/app/layout.tsx`. Swap `Bricolage_Grotesque` for `Anton`, `Archivo_Black`, or a licensed display face (Migra, Boogy Brut, Neue Haas Grotesk Display) when you have one.

## Placeholder assets

See [`public/ASSETS.md`](public/ASSETS.md) for the list of optional images and their target dimensions (`favicon`, `apple-icon`, project case art). The OG image is generated dynamically by [`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx) and needs no static file.

## File tree

```
rishu_new/
├── .gitignore
├── README.md
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   ├── ASSETS.md
│   └── robots.txt
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── opengraph-image.tsx
    │   ├── page.tsx
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── About.tsx
    │   ├── Contact.tsx
    │   ├── CountUp.tsx
    │   ├── CustomCursor.tsx
    │   ├── Education.tsx
    │   ├── Experience.tsx
    │   ├── Grain.tsx
    │   ├── Hero.tsx
    │   ├── MagneticButton.tsx
    │   ├── Marquee.tsx
    │   ├── Nav.tsx
    │   ├── PageTransition.tsx
    │   ├── Projects.tsx
    │   ├── SectionHeader.tsx
    │   ├── ShuffleText.tsx
    │   ├── Skills.tsx
    │   └── SmoothScroll.tsx
    ├── hooks/
    │   ├── useIsomorphicLayoutEffect.ts
    │   └── useReducedMotion.ts
    └── lib/
        ├── data.ts
        └── gsap.ts
```

## Performance

- Fonts are loaded with `display: swap` via `next/font`.
- Hero uses CSS gradients + transforms, no images.
- `next/image` is ready to wire up the moment you add project imagery (see `ASSETS.md`).
- Motion is gated behind `prefers-reduced-motion` and pointer-fineness checks, so coarse / accessibility users get a calm, fast page.

## Known TODOs

Search `data.ts` for `{{TODO}}`:

- `profile.socials.portfolio` — the "Portfolio" link on the CV header (resolve and paste in).
- `projects.zyvo.url`, `projects.lgs-website.url` — public URLs if/when those are launched.

## Deploy checklist

Before shipping to Vercel (or any host), verify:

- [ ] `npm run build` exits clean (currently passes with **First Load JS 144 KB**)
- [ ] `npm run typecheck` exits clean
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production hostname in Vercel's env vars — drives canonical URL, sitemap, robots, JSON-LD
- [ ] Visit `/icon`, `/apple-icon`, `/opengraph-image`, `/manifest.webmanifest`, `/sitemap.xml`, `/robots.txt` on the deployed URL to confirm they all render
- [ ] Open Lighthouse on mobile — should land >90 on Performance, Accessibility, Best Practices, SEO
- [ ] Test on a real touch device: custom cursor must NOT render, marquee must scroll smoothly, hero must NOT pin
- [ ] Test with `prefers-reduced-motion: reduce` (DevTools → Rendering → Emulate CSS media features) — pinning, parallax, marquee, cursor all disabled
- [ ] Replace the three `{{TODO}}` markers in `src/lib/data.ts` with real URLs (or delete the fields if not applicable)

### What's wired up out of the box

- **Icons** — `src/app/icon.tsx` (32×32) and `src/app/apple-icon.tsx` (180×180) are generated dynamically via `next/og`. No PNGs to manage — change the JSX inside those files to redesign.
- **Manifest** — `src/app/manifest.ts` produces `/manifest.webmanifest`. Apps installed to a home screen show the accent-green `R` on the dark background.
- **OG image** — `src/app/opengraph-image.tsx` generates the social share card on demand at the edge.
- **JSON-LD** — `Person` schema injected into `<head>` from `src/app/layout.tsx` for richer search snippets.
- **Preconnect** — `cdn.simpleicons.org` (used by the Marquee for brand logos) is preconnected to avoid the TLS handshake on first marquee paint.
- **Robots + Sitemap** — `src/app/robots.ts` and `src/app/sitemap.ts` both consume `NEXT_PUBLIC_SITE_URL`.

### Performance notes

| Concern | Status |
| ------- | ------ |
| Bundle size | 144 KB First Load JS — GSAP + Lenis make up most of it; ScrollTrigger and SplitText are tree-shaken into the same chunk |
| Fonts | `next/font/google` with `display: swap`, only the weights used (700/800 + 400/500/600) are downloaded |
| Images | Brand icons are SVG via `cdn.simpleicons.org`, lazy-loaded, with `onError` to hide broken slugs. Marquee items duplicate for the seamless loop but each SVG is ~1 KB. |
| Cursor | One `mousemove` handler with delegated `closest()` hit-testing — no per-element listeners, no MutationObserver |
| Reduced motion | Custom cursor unmounts, marquees stop, ScrollTrigger pinning + parallax skip, decorative grain animation halts |
| Mobile | No pinning, no horizontal scroll, lighter type ramp, custom cursor renders `null` on touch devices |

### Pushing to Vercel

```bash
# from this directory
vercel             # first time: links to your project / creates one
vercel --prod      # production deploy
```

Or via the Vercel dashboard:

1. **New Project** → import the Git repo.
2. Root directory: `rishu_new` (if you keep this folder inside a monorepo).
3. Framework: **Next.js** (auto-detected).
4. Env vars: set `NEXT_PUBLIC_SITE_URL=https://your-domain.com`.
5. Deploy.

The build command (`next build`) and output directory (`.next`) are picked up automatically — no `vercel.json` required.
