import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./site.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { profile } from "@/data/profile";

// Archivo, variable width and weight. The width axis is part of the design.
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

const siteUrl = `https://${profile.site}`;
const title = "Bhadresh Malankiya | Senior Software Engineer, AI Forward Deployed Engineer";

export const viewport: Viewport = { themeColor: "#741434" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Bhadresh Malankiya" },
  description: profile.metaDescription,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title,
    description: profile.metaDescription,
    type: "profile",
    firstName: "Bhadresh",
    lastName: "Malankiya",
    url: siteUrl,
    siteName: "Bhadresh Malankiya",
  },
  twitter: { card: "summary_large_image", title, description: profile.metaDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: "Bhadresh Malankiya",
                alternateName: profile.name,
                jobTitle: ["Senior Software Engineer", "AI Forward Deployed Engineer"],
                description: profile.summary,
                url: siteUrl,
                image: `${siteUrl}/images/portrait.webp`,
                email: `mailto:${profile.email}`,
                telephone: profile.phone,
                address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
                alumniOf: { "@type": "CollegeOrUniversity", name: "Gujarat Technological University" },
                knowsAbout: [
                  "Full stack development", "React", "Next.js", "Node.js", "NestJS", "TypeScript", "Laravel",
                  "PostgreSQL", "Redis", "AWS", "AI agents", "Large language models", "Retrieval-augmented generation",
                  "Voice AI", "System design", "Web performance", "Engineering leadership",
                ],
                sameAs: [profile.linkedin, profile.github],
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                name: "Bhadresh Malankiya",
                url: siteUrl,
                description: profile.metaDescription,
                publisher: { "@id": `${siteUrl}/#person` },
              },
            ],
          }}
        />
        <SmoothScroll>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Nav />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
