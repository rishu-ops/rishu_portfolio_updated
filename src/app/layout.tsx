import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Grain from "@/components/Grain";
import PageTransition from "@/components/PageTransition";
import Nav from "@/components/Nav";
import BackToTop from "@/components/BackToTop";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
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
    "Frontend-focused full-stack developer with 1.5+ years of experience in React.js and Node.js, building scalable, high-performance web applications.",
  applicationName: "Rishu Rana",
  keywords: [
    "Rishu Rana",
    "Fullstack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "Portfolio",
    "Chandigarh",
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
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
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
    addressLocality: "Chandigarh",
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
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        {/* External CDN used by Marquee brand icons — warm up the connection up front. */}
        <link rel="preconnect" href="https://cdn.simpleicons.org" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.simpleicons.org" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <PageTransition />
        <Grain />
        <CustomCursor />
        <Nav />
        <SmoothScroll>
          <main id="main">{children}</main>
        </SmoothScroll>
        <BackToTop />
      </body>
    </html>
  );
}
