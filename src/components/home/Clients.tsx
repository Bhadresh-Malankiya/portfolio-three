import Image from "next/image";
import Link from "next/link";

const Shot = ({ src, w, h }: { src: string; w: number; h: number }) => <Image className="inline-shot" src={src} alt="" width={w} height={h} sizes="180px" />;

/** Client work told as one sentence, with the work itself set into the line. */
export default function Clients() {
  return (
    <section id="custom" className="clients" aria-labelledby="clients-title">
      <h2 id="clients-title">Made to fit the problem</h2>
      <p className="clients-line" data-fill>
        A <Link href="/projects/bps-trading">crypto trading platform <Shot src="/images/bps_16.png" w={388} h={794} /></Link> with live prices.
        A <Link href="/projects/collahead">driver app <Shot src="/images/collahead_2.webp" w={420} h={890} /></Link> that proves each stop.
        {" "}<Link href="/projects/rightful">Video consultations <Shot src="/images/rightful.png" w={2604} h={1764} /></Link> for a legal service in Australia.
        A <Link href="/projects/zwopr">publishing workspace <Shot src="/images/zwopr_5.png" w={1675} h={760} /></Link> for a German team.
        {" "}<Link href="/projects/kexy-restaurants">Payouts <Shot src="/images/kexy.png" w={3406} h={1764} /></Link> that split between restaurant vendors.
        A <Link href="/projects/hey-buddy">pet tracker <Shot src="/images/heybuddy_2.png" w={812} h={1786} /></Link> with NFC tags.
        A <Link href="/projects/ebaggagedrop">bag drop kiosk</Link> for airports.
        And <Link href="/projects/3d-storefronts">shops in live 3D <Shot src="/images/storefront-sarees.webp" w={1440} h={810} /></Link>.
      </p>
      <p className="clients-note">Different industries, same first step: sit with the people who have the problem, then design for them. The 3D shops use sample brands. <a href="/lab/live-building.html">Open a live 3D building I made</a>.</p>
    </section>
  );
}
