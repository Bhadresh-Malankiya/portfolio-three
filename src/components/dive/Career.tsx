const jobs = [
  {
    years: "2022 to 2026", company: "ExpressTech Systems", title: "Senior Software Engineer / Technical Lead",
    text: "Led engineering on ExtendedForms and built Quzo.ai. Owned performance, two releases a month, a public API with webhooks, and the enterprise clients who called when something was wrong.",
  },
  {
    years: "2018 to 2022", company: "HQ Infosystem", title: "Backend Developer",
    text: "Started in the backend and grew into full-stack client service work, from requirements to deployment. More than 15 web applications in education, logistics, finance and e-commerce, and APIs serving over 50K requests a day. Finished my engineering degree while working full time.",
  },
];

const stack = [
  ["Languages", "TypeScript, JavaScript, PHP, SQL"],
  ["Interface", "React, Next.js, Vue.js, React Native, Tailwind CSS, Three.js, GSAP"],
  ["Backend", "Node.js, NestJS, Express, Laravel, REST, GraphQL, WebSockets"],
  ["Data", "PostgreSQL, MySQL, MongoDB, Redis, pgvector, DynamoDB"],
  ["AI", "OpenAI, Claude, Gemini, RAG, AI agents, MCP, voice agents"],
  ["Cloud", "AWS, Docker, NGINX, GitHub Actions, Kafka, RabbitMQ"],
  ["Quality", "Jest, Cypress, Mocha, code review, production support"],
];

const writing = [
  ["How to prevent “Site Unavailable” errors on high-traffic web apps", "https://medium.com/@bhadreshm3418/how-to-prevent-site-unavailable-errors-on-high-traffic-web-apps-without-breaking-the-bank-babbb5f8ec96"],
  ["Cost-effective and accurate AI prompts", "https://medium.com/@bhadreshm3418/cost-effective-and-accurate-ai-prompts-optimizing-for-efficiency-b1ce57880210"],
  ["Case study: QR code sharing in ExtendedForms.io", "https://medium.com/@bhadreshm3418/case-study-enhancing-user-experience-with-qr-code-sharing-in-extendedforms-io-d75ede68ea00"],
];

export default function Career() {
  return (
    <section id="experience" className="career" data-depth="0.93" data-diver="0.66,0.3,1.3" data-diver-phone="0.3,0.74,1.1" aria-labelledby="career-title">
      <h2 id="career-title">On the sea floor, everything rests on this</h2>
      <p className="career-lead">Eight years, two companies, and more ownership each time.</p>
      <ol className="jobs" data-depth="0.95">
        {jobs.map(job => (
          <li key={job.company}>
            <p className="job-years">{job.years}</p>
            <div><h3>{job.company}</h3><p className="job-title">{job.title}</p><p>{job.text}</p></div>
          </li>
        ))}
      </ol>
      <div className="career-foot">
        <div>
          <h3>What I work with</h3>
          <dl className="stack">{stack.map(([label, items]) => <div key={label}><dt>{label}</dt><dd>{items}</dd></div>)}</dl>
        </div>
        <div>
          <h3>Recognition</h3>
          <ul className="plain"><li>B.E. Information Technology, First Class with Distinction, Gujarat Technological University</li><li>Turing Certified Full Stack Developer</li><li>GDG Mobile Track Winner, 2021</li></ul>
          <h3>Things I wrote</h3>
          <ul className="plain">{writing.map(([title, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{title}</a></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
