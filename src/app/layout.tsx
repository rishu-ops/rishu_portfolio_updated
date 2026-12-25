import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, Patrick_Hand } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import RevealObserver from "@/components/RevealObserver";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600"],
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["500", "600"],
  display: "swap",
});

// Handwritten face, used only for the contact letter.
const hand = Patrick_Hand({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["400"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rishurana.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rishu Rana — Fullstack Developer",
    template: "%s · Rishu Rana",
  },
  description:
    "Frontend-focused full-stack developer with 2 years of experience in React.js and Node.js, building scalable, high-performance web applications.",
  applicationName: "Rishu Rana",
  keywords: [
    "Rishu Rana",
    "Fullstack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "Portfolio",
    "Kotdwar",
    "Uttarakhand",
    "India",
  ],
  authors: [{ name: "Rishu Rana", url: SITE_URL }],
  creator: "Rishu Rana",
  publisher: "Rishu Rana",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Rishu Rana — Fullstack Developer",
    description:
      "Frontend-focused full-stack developer building scalable, high-performance web applications with React and Node.",
    siteName: "Rishu Rana",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishu Rana — Fullstack Developer",
    description:
      "Frontend-focused full-stack developer building with React, Next.js, and Node.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#faf6ef",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rishu Rana",
  jobTitle: "Fullstack Developer",
  url: SITE_URL,
  email: "mailto:rishurana639@gmail.com",
  telephone: "+91-6398301762",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kotdwar",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/in/rishu-rana-a00110282/",
    "https://github.com/rishu-ops",
  ],
  knowsAbout: [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "PostgreSQL",
    "MongoDB",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Arms the scroll-reveal styles only when JS runs, so no-JS visitors see everything. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('reveal-on')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="btn btn-primary fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
