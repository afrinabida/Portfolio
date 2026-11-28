import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "./data";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github }],
  keywords: ["Abida Afrin", "Full Stack Developer", "Django", "React", "Next.js", "Machine Learning", "Computer Vision", "Researcher", "AIUB", "Portfolio"],
  openGraph: { type: "website", title: `${site.name} | ${site.role}`, description: site.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.role}`, description: site.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a111d" },
    { media: "(prefers-color-scheme: light)", color: "#f8fbfd" },
  ],
};

// Runs before first paint: restores saved theme (or OS preference, default dark) and marks JS as available.
const themeInit = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin, site.scholar],
  alumniOf: { "@type": "CollegeOrUniversity", name: "American International University-Bangladesh" },
  knowsAbout: ["Full-stack development", "Django", "Django REST Framework", "React", "Next.js", "PostgreSQL", "Machine learning", "Computer vision", "Vision-language models", "IoT"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
