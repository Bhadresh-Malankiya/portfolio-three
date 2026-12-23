import Opening from "@/components/home/Opening";
import FullStack from "@/components/home/FullStack";
import Wall from "@/components/home/Wall";
import { Rush, Steady } from "@/components/home/Systems";
import Reels from "@/components/home/Reels";
import Ideas from "@/components/home/Ideas";
import Teams from "@/components/home/Teams";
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
        <FullStack />
        <Wall />
        <Agents />
        <Rush />
        <Steady />
        <Speed />
        <Reels />
        <Ideas />
        <Teams />
        <Clients />
        <Shops />
        <Career />
        <Closing />
      </HomeMotion>
    </>
  );
}
