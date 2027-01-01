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

// Host Grotesk, variable weight.
const host = localFont({
  src: "./fonts/host-grotesk.woff2",
  variable: "--font-host",
  weight: "300 800",
  display: "swap",
});

const siteUrl = `https://${profile.site}`;
const title = "Bhadreshkumar Malankiya | Senior Software Engineer / Technical Lead, Full Stack";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Bhadreshkumar Malankiya" },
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
    firstName: "Bhadreshkumar",
    lastName: "Malankiya",
    url: siteUrl,
    siteName: "Bhadreshkumar Malankiya",
  },
  twitter: { card: "summary_large_image", title, description: profile.metaDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={host.variable}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: "Bhadreshkumar Malankiya",
                alternateName: "Bhadresh Malankiya",
                jobTitle: ["Senior Software Engineer", "Technical Lead"],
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
                name: "Bhadreshkumar Malankiya",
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
