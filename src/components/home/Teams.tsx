import Image from "next/image";

const strands = [
  ["Engineering", "Design, review, two releases a month"],
  ["Support", "The hard customer calls, solved for good"],
  ["SEO", "Fast pages that search can read"],
  ["Marketing", "Marketplace listing, launches, case studies"],
  ["Planning", "What to build next, and what to leave out"],
] as const;

/** Departments as strands of one rope. */
export default function Teams() {
  return (
    <section className="lead" aria-labelledby="lead-title">
      <Image className="lead-shadow" src="/images/portrait-shadow.webp" width={412} height={480} alt="" sizes="60vw" />
      <Image className="lead-man" src="/images/portrait.webp" width={1168} height={1682} alt="" sizes="(max-width: 899px) 100vw, 60vw" />
      <div className="lead-copy">
        <h2 id="lead-title" data-rise>I keep every department pulling the same way</h2>
        <p>On ExtendedForms I managed more than code. Engineering, support, SEO and marketing all worked towards the same release, and I was the person holding the ends together. Revenue tripled in four years.</p>
      </div>
      <ul className="duties">{strands.map(([name, does]) => <li key={name}><b>{name}</b><p>{does}</p></li>)}</ul>
    </section>
  );
}
