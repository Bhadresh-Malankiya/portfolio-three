import Image from "next/image";
import Link from "next/link";

const crew = [
  ["Script", "A writer agent turns the line into scenes."],
  ["Look", "An art director picks from a library of styles."],
  ["Voice", "A voice artist reads it in English, Hindi or Gujarati."],
  ["Edit", "An editor cuts it with captions and music."],
] as const;

export default function Reels() {
  return (
    <section id="lazyxi" className="reels" aria-labelledby="reels-title">
      <header>
        <h2 id="reels-title" data-rise>LazyXI makes the reel for you</h2>
        <p>My own product for small shops. Type one line, or pick a reel you like, and a crew of agents makes yours. You can change any line before it is made. Launching soon.</p>
      </header>
      <p className="reels-line"><span>A reel for my sweet shop, Diwali offer</span></p>
      <ol className="reels-crew">{crew.map(([name, does]) => <li key={name}><b>{name}</b><p>{does}</p></li>)}</ol>
      <div className="reels-shots">
        <Image src="/images/lazyxi-library.webp" width={1440} height={860} alt="LazyXI home page, a walk-through library of reels" sizes="(max-width: 899px) 90vw, 56vw" />
        <Image src="/images/lazyxi-crew-phone.webp" width={780} height={1688} alt="LazyXI on a phone, the crew at work" sizes="(max-width: 899px) 42vw, 17vw" />
        <Image src="/images/lazyxi-trending-phone.webp" width={780} height={1688} alt="LazyXI on a phone, reels to remake" sizes="(max-width: 899px) 42vw, 17vw" />
      </div>
      <p className="reels-more"><Link href="/projects/lazyxi">See how a reel is made</Link></p>
    </section>
  );
}
