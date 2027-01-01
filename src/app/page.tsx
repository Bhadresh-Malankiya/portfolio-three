import Career from "@/components/work/Career";
import { Contact, Hello, More, Question, Shops, Speed, Systems, Teams, Work } from "@/components/work/Sections";
import JsonLd from "@/components/JsonLd";
import { profile } from "@/data/profile";

export default function Home() {
  const url = `https://${profile.site}`;
  return (
    <div className="home">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url, mainEntity: { "@id": `${url}/#person` } }} />
      <Hello />
      <Work />
      <Shops />
      <More />
      <Speed />
      <Systems />
      <Teams />
      <Career />
      <Question />
      <Contact />
    </div>
  );
}
