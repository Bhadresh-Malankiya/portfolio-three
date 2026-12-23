import Agents from "@/components/dive/Agents";
import Career from "@/components/dive/Career";
import Drift from "@/components/dive/Drift";
import Sea from "@/components/dive/Sea";
import { Air, More, Pressure, Question, Surface, Systems, Teams, Work } from "@/components/dive/Sections";
import JsonLd from "@/components/JsonLd";
import { profile } from "@/data/profile";

export default function Home() {
  const url = `https://${profile.site}`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url, mainEntity: { "@id": `${url}/#person` } }} />
      <Sea />
      <Drift>
        <Surface />
        <Work />
        <More />
        <Teams />
        <Agents />
        <Systems />
        <Pressure />
        <Career />
        <Question />
        <Air />
      </Drift>
    </>
  );
}
