import Opening from "@/components/home/Opening";
import Wall from "@/components/home/Wall";
import Speed from "@/components/home/Speed";
import Agents from "@/components/home/Agents";
import Clients from "@/components/home/Clients";
import Shops from "@/components/home/Shops";
import Career from "@/components/home/Career";
import Closing from "@/components/Closing";
import HomeMotion from "@/components/home/HomeMotion";
import JsonLd from "@/components/JsonLd";
import { profile } from "@/data/profile";

export default function Home() {
  const url = `https://${profile.site}`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url, mainEntity: { "@id": `${url}/#person` } }} />
      <HomeMotion>
        <Opening />
        <Wall />
        <Speed />
        <Agents />
        <Clients />
        <Shops />
        <Career />
        <Closing />
      </HomeMotion>
    </>
  );
}
