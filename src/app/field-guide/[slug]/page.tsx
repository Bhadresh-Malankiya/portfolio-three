import Sea from "@/components/dive/Sea";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { fieldGuides } from "@/data/fieldGuides";
import { profile } from "@/data/profile";

export function generateStaticParams() {
  return fieldGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = fieldGuides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.intro,
    alternates: { canonical: `/field-guide/${guide.slug}` },
    openGraph: {
      title: `${guide.title} | Bhadresh Malankiya`,
      description: guide.intro,
      type: "article",
      url: `/field-guide/${guide.slug}`,
    },
  };
}

export default async function FieldGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = fieldGuides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const other = fieldGuides.find((g) => g.slug !== slug)!;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.intro,
          author: { "@type": "Person", name: profile.name },
          articleSection: guide.sections.map((s) => s.heading),
        }}
      />
      <Sea fixed={0.16} />
      <article className="page">
        <div className="page-head guide">
          <h1>{guide.title}</h1>
          <p className="lede">{guide.intro}</p>
          {guide.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
          <p className="guide-next">Next: <Link href={`/field-guide/${other.slug}`}>{other.title}</Link></p>
        </div>
      </article>
    </>
  );
}
