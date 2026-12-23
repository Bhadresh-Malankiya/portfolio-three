import Image from "next/image";
import Link from "next/link";

const phone = (src: string, alt: string) => <Image src={`/images/${src}.webp`} width={780} height={1688} alt={alt} sizes="(max-width: 899px) 44vw, 18vw" />;

/** Two products that started as problems in Surat. */
export default function Ideas() {
  return (
    <>
      <section id="ideas" className="rescue" aria-labelledby="rescue-title">
        <header>
          <h2 id="rescue-title" data-rise>Good food should not end up in a bin</h2>
          <p>Bachalo is my food rescue idea for Surat. Restaurants sell the day&apos;s surplus for less, and what is still left goes to NGOs for free. Customers, restaurants, caterers, NGOs, volunteers and the team each get their own screens. It works end to end today, with sample data.</p>
        </header>
        <div className="rescue-shots">
          <Image src="/images/bachalo-home.webp" width={1800} height={960} alt="Bachalo website: good food, lower price, zero waste" sizes="(max-width: 899px) 92vw, 64vw" />
          {phone("bachalo-food-phone", "Bachalo app: food near you at half price")}
          {phone("bachalo-dish-phone", "Bachalo app: one dish, with time left to collect it")}
          {phone("bachalo-ngo-phone", "Bachalo app: free meals an NGO can take, with temperature and serve-by time")}
        </div>
        <div className="rescue-designs">
          <p>Before building, I drew it several ways. These are three of the early directions.</p>
          {phone("bachalo-design-glass-phone", "Early design with glass panels over large food photos")}
          {phone("bachalo-design-dark-phone", "Early design in dark colours")}
          {phone("bachalo-design-map-phone", "Early design that starts from a map")}
        </div>
        <p className="rescue-more"><Link href="/projects/bachalo">See how Bachalo works</Link></p>
      </section>
      <section className="rent" aria-labelledby="rent-title">
        <div className="rent-copy">
          <h2 id="rent-title" data-rise>Rent without the monthly knock on the door</h2>
          <p>On my desk right now. Many small landlords still collect rent in person and keep it in a diary. I am designing an app that lets the bank do the asking.</p>
          <ul>
            <li><b>Rent pays itself</b> from the tenant&apos;s bank to the landlord&apos;s, through a licensed payment company. The app never holds the money.</li>
            <li><b>One meter, fair shares.</b> A shared electricity bill is split the way the agreement says, and everyone sees the original.</li>
            <li><b>A clean record.</b> Deposit, receipts and notices in one place that both sides can open.</li>
          </ul>
        </div>
        <div className="bill" role="img" aria-label="Sample rent bill for January, paid automatically">
          <p className="bill-head"><b>January</b><span>Room 4</span></p>
          <dl>
            <div><dt>Rent</dt><dd>₹8,500</dd></div>
            <div><dt>Electricity, 1 of 3 shares</dt><dd>₹640</dd></div>
            <div><dt>Late fee</dt><dd>₹0</dd></div>
            <div className="bill-total"><dt>Total</dt><dd>₹9,140</dd></div>
          </dl>
          <p className="bill-paid">Paid by itself on the 5th</p>
          <p className="bill-note">Sample bill</p>
        </div>
      </section>
    </>
  );
}
