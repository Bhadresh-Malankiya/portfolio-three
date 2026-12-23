import Link from "next/link";

const steps = [
  ["A client asks", "“How much do I still owe?”"],
  ["Who is asking", "Plain code confirms the person first. The model never decides whose records to open."],
  ["Is the request safe", "A second model reads the message for tricks before the agent sees it."],
  ["A short list of tools", "The agent can read that client's invoices. Everything it was not given is refused."],
  ["Is the answer safe", "Another check reads the reply before it leaves."],
  ["Money and advice stop here", "A payment is a secure link, never a card number. A tax opinion waits for the accountant."],
] as const;

/** One question on its way through the accounting agent. */
export default function Accounting() {
  return (
    <div className="ledger">
      <div className="ledger-copy">
        <h3>Inside the accounting agent</h3>
        <p>Built for a client whose books hold other people&apos;s money. The hard part was not making it clever. It was making sure it could not do the wrong thing.</p>
        <p><Link href="/projects/ai-accounting-agent">Read how it is kept safe</Link></p>
      </div>
      <ol className="ledger-steps">{steps.map(([lead, rest]) => <li key={lead}><b>{lead}</b><p>{rest}</p></li>)}</ol>
    </div>
  );
}
