import Image from "next/image";

const prints = [
  { src: "/images/quzo_dashboard-c.webp", w: 1610, h: 652, alt: "Quzo.ai assessment dashboard", text: "The screen a teacher works in all day" },
  { src: "/images/collahead_1.webp", w: 420, h: 890, alt: "Driver app with a live route", text: "Live routes in a driver app", phone: true },
  { src: "/images/quzo_response_report-c.webp", w: 1600, h: 905, alt: "Quzo.ai response report", text: "Results, the moment an exam ends" },
  { src: "/images/captured/vocalxi-mobile.webp", w: 390, h: 844, alt: "VocalXI voice agent on a phone", text: "A form that talks", phone: true },
];

/** Four screens hung on the thread. */
export default function FullStack() {
  return (
    <section className="full" aria-labelledby="full-title">
      <div className="full-copy">
        <h2 id="full-title" data-rise>Full stack, end to end</h2>
        <p>Interface, API, database, payments, deployment. I build all of it, and I am the one who picks up when it breaks.</p>
      </div>
      <ul className="prints">
        {prints.map(print => (
          <li key={print.src} className={print.phone ? "is-phone" : undefined}>
            <Image src={print.src} width={print.w} height={print.h} alt={print.alt} sizes={print.phone ? "(max-width: 899px) 40vw, 14vw" : "(max-width: 899px) 86vw, 32vw"} />
            <p>{print.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
