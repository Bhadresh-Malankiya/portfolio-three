import Sea from "@/components/dive/Sea";
import type { Metadata } from "next";
import Link from "next/link";
import { fieldGuides } from "@/data/fieldGuides";

export const metadata: Metadata = {
  title: "Field Guide",
  description:
    "Two chapters written directly for people earlier in their own career: cracking DSA and technical interviews, and landing a first job with no track record yet.",
  alternates: { canonical: "/field-guide" },
  openGraph: {
    title: "Field Guide | Bhadresh Malankiya",
    description:
      "Written directly to you, not about him, DSA/interview prep and landing a first job.",
    type: "website",
    url: "/field-guide",
  },
};

export default function FieldGuideIndexPage() {
  return (
    <>
    <Sea fixed={0.16} />
    <div className="page">
      <h1>Interview guides</h1>
      <p className="lede">Two practical guides for people earlier in their career, written from years of mentoring developers.</p>
      <div className="guides">
        {fieldGuides.map(guide => <article key={guide.slug}><h2><Link href={`/field-guide/${guide.slug}`}>{guide.title}</Link></h2><p>{guide.intro}</p></article>)}
      </div>
    </div>
    </>
  );
}
