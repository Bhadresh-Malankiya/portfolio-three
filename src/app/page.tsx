import Hero from "@/components/model/Hero";
import Agents from "@/components/model/Agents";
import Career from "@/components/model/Career";
import Motion from "@/components/model/Motion";
import { Action, Attention, Card, Deploy, Evals, Memory, Reasoning, Vision } from "@/components/model/Sections";
import JsonLd from "@/components/JsonLd";
import { profile } from "@/data/profile";

export default function Home() {
  const url = `https://${profile.site}`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url, mainEntity: { "@id": `${url}/#person` } }} />
      <Motion>
        <Hero />
        <Card />
        <Reasoning />
        <Vision />
        <Agents />
        <Attention />
        <Memory />
        <Evals />
        <Action />
        <Career />
        <Deploy />
      </Motion>
    </>
  );
}
