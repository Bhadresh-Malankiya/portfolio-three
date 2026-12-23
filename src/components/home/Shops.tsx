import Image from "next/image";
import Link from "next/link";

const shops = [
  { id: "gadgets-street-goes-silent", name: "Earbuds that switch the street off", line: "A wall of street noise falls silent the moment the bud goes in." },
  { id: "ayurveda-kesh-pour", name: "One thread of oil", line: "It leaves the bottle at the top and runs down the whole page." },
  { id: "sarees-monday-to-friday", name: "A saree for each weekday", line: "Scrolling slides along the cupboard rail." },
  { id: "gadgets-exploded-earbud", name: "See inside before you buy", line: "The only one that needs live 3D, because the bud comes apart in front of you." },
  { id: "mithai-halwai-at-4-am", name: "Four in the morning", line: "The scroll is a clock, and the zero is always something from the kitchen." },
  { id: "sarees-three-lights", name: "One saree, three lights", line: "Drag the light across the silk to see the true colour." },
  { id: "solar-drag-the-sun", name: "Drag the sun", line: "Shadows swing and the meter runs backwards." },
  { id: "fragrance-first-rain", name: "Dry since March", line: "Rain falls on the page and uncovers other words." },
];

/** Finished shop sites. Two rows drift in opposite directions as the page moves. */
export default function Shops() {
  const row = (items: typeof shops, className: string) => (
    <ul className={`shop-row ${className}`}>
      {items.map((shop, i) => (
        <li key={shop.id} className={i % 2 ? "shop is-phone" : "shop"}>
          <Image src={`/images/shop-${shop.id}${i % 2 ? "-phone" : ""}.webp`} alt={`${shop.name}, ${i % 2 ? "on a phone" : "desktop home page"}`} width={i % 2 ? 390 : 1440} height={i % 2 ? 800 : 856} sizes={i % 2 ? "(max-width: 899px) 46vw, 20vw" : "(max-width: 899px) 86vw, 52vw"} />
          <p><b>{shop.name}</b> {shop.line}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="shops" className="shops" aria-labelledby="shops-title">
      <header>
        <h2 id="shops-title" data-rise>Ten shops, ten different ideas</h2>
        <p>My own series of shop websites. Each one acts out a single idea from the product, with a working bag and orders on WhatsApp. 3D appears only where a photo cannot explain it. Brands and prices are samples. <Link href="/projects/3d-storefronts">See the series</Link></p>
      </header>
      {row(shops.slice(0, 4), "row-a")}
      {row(shops.slice(4), "row-b")}
    </section>
  );
}
