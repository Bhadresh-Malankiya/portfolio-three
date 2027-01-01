import { capturedScreens } from "@/data/captured-screens";
import { projects as archive, type Project } from "@/data/projects";
import { profile } from "@/data/profile";

export const identity = {
  name: "Bhadreshkumar Malankiya",
  role: "Senior Software Engineer / Technical Lead, Full Stack",
  summary:
    "I build and lead SaaS products end to end: frontend, backend, AI features and deployment. Four years leading engineering on ExtendedForms.io (400K+ users) and building Quzo.ai from first commit to launch.",
  email: profile.email,
  site: profile.site,
  location: profile.location,
  resume: "/downloads/bhadresh-malankiya-resume.pdf",
};

export type PortfolioProject = Project & {
  problem: string;
  contribution: string;
  decisions: string[];
  outcomes: string[];
  imageCaptions?: string[];
  visualNote?: string;
};

// Keep historical routes/assets. The presentation layer distinguishes technical
// responsibility from legal ownership and does not promote unverified statistics.
const editorial: Record<string, Partial<PortfolioProject>> = {
  compassrt: {
    imageCaptions: [
      "Live watchlist: two AG Grid tables updating once a second, with green and red flashes on changed cells.",
      "Symbol search over the lookup API, adding a stock to the watchlist and its Socket.IO room.",
      "Sign-in screen. Screens captured from the original code running locally against a simulated price feed.",
    ],
    problem: "Market feeds fire many trades a second. Repainting the screen for each one freezes the table and floods every browser with symbols it never asked for.",
    contribution: "I built the Node.js streaming backend and the React trading grid: one shared upstream socket, RxJS batching on both sides, and Socket.IO rooms so each client only receives the symbols on its watchlist.",
    decisions: [
      "Keep one upstream market socket for everyone, and subscribe a symbol only while someone is watching it.",
      "Buffer trades for one second and send only the newest trade per symbol.",
      "Emit to a Socket.IO room per symbol, so a client never receives data it did not ask for.",
      "Buffer again in the browser and apply AG Grid async transactions by row ID, so only changed rows repaint.",
      "Ship a built-in simulator that fires a tick every 10 ms per symbol to load-test the same path.",
    ],
    outcomes: [
      "A watchlist that stays smooth while trades stream in.",
      "Upstream subscriptions that follow real demand: added on the first viewer, dropped when the room empties.",
      "Node.js, Express, RxJS 7, Socket.IO 4, MongoDB, JWT, React 17, Redux Toolkit and AG Grid.",
    ],
    narrative: [],
  },
  lazyxi: {
    problem: "A small shop needs short videos every week, but writing, recording and editing one takes hours.",
    contribution: "I am building the whole product: the web app, the API, the job queue and the engine that writes, voices and renders each video.",
    decisions: [
      "Show the plan and every scene before rendering, so people can change words before the video is made.",
      "Upload files straight from the browser to storage, so the API never carries them.",
      "Put each video on a queue, retry failures up to three times, and resume from the last finished step.",
      "Render a video in parts at the same time, then join the parts.",
      "Keep voice lines that did not change, so an edit only redoes the new ones.",
    ],
    outcomes: [
      "A working app on my own machine, from one line of text to a finished vertical or wide video.",
      "Script, voice and captions in English, Hindi and Gujarati.",
      "A 25 to 30 second video renders in about 12 to 15 seconds on my laptop, after the script is written.",
    ],
    narrative: ["The home page is a library you walk through. Each shelf is one kind of business, and every reel on it is a finished example.", "The AWS setup is written as code and has not been deployed yet. Launch comes after that."],
    imageCaptions: [
      "Home page: a walk-through library of ready reels.",
      "The script writer at work on the walk through the library.",
      "The whole crew, on a phone.",
      "The editor cuts scenes, captions and voice into one reel.",
      "The same reel in Hindi, English and Gujarati.",
      "Choosing a voice, on a phone.",
      "One idea in different looks.",
      "Scene editor with a Gujarati script. Every line can be changed.",
      "Trending reels, on a phone.",
    ],
  },
  "ai-accounting-agent": {
    problem: "An agent that works with a company's accounts can do real damage if it has too much freedom or follows a bad instruction.",
    contribution: "I built the agent for a client. Most of the work went into controlling what it can reach and checking what it wants to do.",
    decisions: [
      "Role based and attribute based access control (RBAC and ABAC) decide what each person may open.",
      "Give the agent a short list of tools and nothing more.",
      "Use separate model calls to check each request before the agent acts, and each reply before it leaves.",
      "Test the answers with evals.",
      "Treat control as the main feature.",
    ],
    outcomes: ["An accounting agent that works inside clear limits."],
    narrative: [],
    visualNote: "The client's name and screens stay private because this work involves their accounts.",
  },
  "ai-code-reviewer": {
    problem: "Reviewers lose time on the same small problems, and the harder questions get less attention.",
    contribution: "I wrote the review rules, set what counts as a go or a no-go, and tuned a model to give a first review.",
    decisions: [
      "Write the rules down first, so every verdict can be traced to one.",
      "Give a clear go or no-go, with the reason.",
      "Never merge on its own. A person approves every change.",
    ],
    outcomes: ["A first review on each pull request, before a person opens it."],
    narrative: [],
    visualNote: "This one runs in the background, so there is no product screen to show.",
  },
  bachalo: {
    problem: "Restaurants and caterers throw away good food every night, while NGOs nearby are looking for it. The food has only a few hours, so finding each other by phone is too slow.",
    contribution: "I shaped the idea, wrote the rules, tried several visual directions and built a working demo as one app for phone and web.",
    decisions: [
      "Give customers, restaurants, caterers, NGOs, volunteers and the team their own screens, because each has a different job.",
      "Sell first at a lower price, then offer what is left to NGOs for free.",
      "Hand over with a four digit code, so nobody collects the wrong box.",
      "Ask for the seal and the temperature at pickup, and show a serve-by time on every donation.",
      "Work in English, Hindi, Gujarati and Hinglish.",
    ],
    outcomes: ["A full walk through the idea, from listing a dish to an NGO receiving it.", "Shops, prices and counts in the demo are samples."],
    imageCaptions: ["The website.", "Food nearby, for a customer.", "One dish, with the time left to collect it.", "What a restaurant can do.", "Free meals for an NGO.", "Early direction with glass panels.", "Early direction in dark.", "Early direction that starts from a map."],
  },
  "3d-storefronts": {
    problem: "Most small online shops look the same, and a visitor has no reason to remember one.",
    contribution: "I set the direction and the rules, and built the shared parts: the bag, the shop and the checks every page has to pass. Each site starts from one sentence: what does this page do that no other page does?",
    decisions: [
      "Find the idea in the product or the buyer's day, then let the scroll act it out.",
      "Use live 3D only when turning, opening or taking the object apart is the explanation. A photo does the rest.",
      "Keep headlines, menus and prices as real text, so people and search engines can read them.",
      "Give every page a working bag and an order on WhatsApp.",
      "Make a complete still version for people who turn motion off.",
      "Test on phone and desktop, frame by frame, before a page counts as finished.",
    ],
    outcomes: ["79 designs for 29 kinds of business, from sarees, sweets and gadgets to solar, clinics and real estate.", "Every one starts from its own idea."],
    narrative: ["Brand names, products and prices in these designs are samples."],
    imageCaptions: ["One thread of oil runs down the whole page.", "Earbuds that switch the street off.", "A saree for each weekday, on a cupboard rail.", "See inside before you buy.", "The earbud comes apart in live 3D.", "The same page on a phone.", "One saree in three lights.", "A sweet shop that opens at four in the morning.", "One line of batter draws a jalebi.", "The sweet shop on a phone.", "Drag the sun and the page obeys.", "A dry page waiting for rain.", "A pharmacy with one big button."],
  },
  "dev-desk-agent": {
    problem: "Small teams lose time copying the same update between the task board, the code and the chat.",
    contribution: "I built an agent that connects the three: ClickUp for tasks, GitHub for code and Discord for the conversation.",
    decisions: ["Keep it local, close to the code it works with.", "Use each tool's own API instead of driving a browser."],
    outcomes: ["One place to ask and one place to hear back: Discord."],
    narrative: [],
    visualNote: "This one runs in the background, so there is no product screen to show.",
  },
  "outreach-agents": {
    problem: "Finding the right openings means hours of reading, sorting and following up.",
    contribution: "I split the work between agents with one task each. One researches companies and career pages, one compares each role with my skills, one writes and follows up by email, and one works in the browser.",
    decisions: ["Give each agent one narrow task and a schedule.", "Keep every lead, with its proof, in one Google Sheet.", "Set aside anything that needs a personal touch."],
    outcomes: ["A running tracker of leads, emails sent and roles that need me."],
    narrative: [],
    visualNote: "It works on private contacts, so I do not show its screens.",
  },
  "project-lifecycle-agents": {
    problem: "Running product work and client projects at the same time means research, planning, task tracking and follow-ups that never stop.",
    contribution: "I built a multi-agent system on Mastra's TypeScript SDK to manage the project lifecycle, and used it to test how far specialised agents can carry real work.",
    decisions: [
      "Give each agent one job: research, planning or execution.",
      "Keep conversation memory and task state in PostgreSQL so work survives restarts.",
      "Put approval gates on file changes, deletions and shell commands.",
      "Talk to the agents through Discord bots, where the team already is.",
      "Use Claude Opus for research and Claude Sonnet for the ongoing tasks.",
      "Expose connected tools as agent tools, and run recurring work on persistent schedules.",
    ],
    outcomes: [
      "Research, web fetch, task tracking and recurring schedules working inside one agent workspace.",
      "Hands-on findings on where multi-agent setups help and where one well-scoped agent is enough.",
    ],
    narrative: ["An R&D build for agentic workflows across product and client work."],
  },
  collahead: {
    frame: "phone",
    problem: "Delivery drivers need clear routes, and dispatchers need proof that each stop really happened.",
    contribution: "I built the driver app and an admin simulator: Mapbox routing, geofenced stops, live location and stop outcomes.",
    decisions: [
      "Draw each route with the Mapbox Directions API and show the driver's next stops in order.",
      "Use latitude and longitude zones around each stop to trigger stop events automatically.",
      "Only accept a stop submission inside a 1-mile radius, and attach a map snapshot as proof.",
      "Record outcomes as success, partially completed or failed, with a reason.",
      "Stream live locations and stop events over Socket.IO so the admin view updates in real time.",
    ],
    outcomes: [
      "A working driver and admin simulator with live tracking and proof of stop.",
      "The client paused the product before launch; the routing and geofencing work stands on its own.",
    ],
    narrative: [],
    imageCaptions: [
      "Route overview with stops and the driver's live position.",
      "Turn-by-turn route to the next stop.",
      "Submitting a stop with a map snapshot as proof.",
      "Submission blocked outside the 1-mile radius.",
      "Stop outcome with reason and distance.",
    ],
  },
  "helpdesk-ai": { kind: "Personal build", narrative: ["HelpXI started as a side project to take repetitive support work off small teams. The core flows work; it is not a launched product."] },
  jewelxi: {
    problem: "A jewellery catalog needs to make the details easy to explore, from material and category to the individual piece.",
    contribution: "I built the storefront, catalog filtering, product pages and custom-design enquiry flow, with an interactive 3D pendant study, plus the admin atelier behind it.",
    decisions: ["Give the product photography room, and keep the browsing controls close.", "Connect the catalog with product details and a custom-design enquiry path.", "Use 3D for a closer look at the piece, alongside a conventional shopping interface."],
    narrative: ["Jewelxi is a public preview with an illustrative collection and test checkout."],
    outcomes: ["A filterable jewellery catalog with search, material and category filters.", "A storefront, inspiration gallery and interactive product study.", "An admin atelier for the collection, inventory, orders, store settings and order processing."],
  },
  "hey-buddy": {
    frame: "phone",
    images: ["/images/heybuddy_4.png", "/images/heybuddy_1.jpeg", "/images/heybuddy_5.jpeg"],
    imageCaptions: ["Mobile app launch screen.", "Product welcome and app download.", "Account and pet-profile onboarding."],
  },
  "extendedforms-io": {
    kind: "Employer product",
    oneLiner:
      "Timed assessments, proctoring and reporting built around Google Forms.",
    role: "Technical lead and full-stack engineer at ExpressTech Systems",
    status: "Employer product · contribution through September 2026",
    problem:
      "Educators need more control over assessments without giving up the familiar Google Forms workflow.",
    contribution:
      "I led engineering across product features, performance-critical paths, integrations and ongoing delivery.",
    decisions: [
      "Improve the busiest user journeys before adding more infrastructure.",
      "Use caching and deliberate data fetching to reduce unnecessary work.",
      "Design proctoring feedback with attention to false positives and student experience.",
    ],
    outcomes: [
      "Production assessment workflows used by 400K+ people across the Google Workspace ecosystem.",
      "Page load cut from 3.2s to 1.2s; Redis caching took responses from 800ms to 120ms.",
      "Led engineering through two releases a month, a public API (v1 and v2) and enterprise escalations.",
    ],
    narrative: [
      "I owned the engineering of ExtendedForms at ExpressTech Systems: architecture, performance, releases and production support.",
      "The work connected customer-facing assessment features with backend reliability, subscriptions and operational support.",
    ],
    metrics: [
      { value: "400K+", label: "users" },
      { value: "10M+", label: "online exams held" },
      { value: "3x", label: "product revenue growth, 2022 to 2026" },
    ],
    imageCaptions: [
      "ExtendedForms product dashboard.",
    ],
  },
  "quzo-ai": {
    kind: "Employer product",
    oneLiner:
      "An ExpressTech assessment platform built for enterprise ExtendedForms clients.",
    role: "Full-stack and AI engineering at ExpressTech Systems",
    status: "Employer product · contribution through September 2026",
    problem:
      "Creating and running an assessment involves more than generating a list of questions: educators also need delivery, controls and useful reporting.",
    contribution:
      "I created Quzo at ExpressTech Systems, taking responsibility for full-stack implementation through its recent launch. Its modular-monolith architecture was designed for enterprise clients in the ExtendedForms context.",
    decisions: [
      "Connect question generation to the assessment workflow rather than treating AI as a separate chat window.",
      "Support different model providers behind a shared credit system.",
      "Use modular-monolith applications with clear boundaries between administration and exam delivery.",
      "Keep exam delivery, proctoring and reporting understandable for both educators and respondents.",
    ],
    outcomes: [
      "An integrated question-to-assessment workflow.",
      "OpenAI, Claude and Gemini behind one credit system; question creation cut from 30 minutes to 30 seconds.",
      "Product screens covering setup, delivery, reports and billing.",
    ],
    narrative: [
      "I built Quzo.ai at ExpressTech Systems and owned its engineering from the first commit to launch.",
      "The product combines AI-assisted authoring with the practical work of administering assessments and understanding the results.",
    ],
    images: [
      "/images/quzo_dashboard-c.webp",
      "/images/quzo_form_screen.png",
      "/images/quzo_exam_screen-c.webp",
      "/images/quzo_response_report-c.webp",
      "/images/quzo_in_app_billing.png",
      "/images/quzo_landing_page-c.webp",
    ],
    imageCaptions: [
      "Assessment dashboard.",
      "Assessment setup and question workflow.",
      "Respondent exam experience.",
      "Response reporting.",
      "In-app billing and credits.",
      "Public product introduction.",
    ],
  },
  "bps-trading": {
    status: "Delivered",
    narrative: ["A real-time crypto trading platform streaming live multi-pair prices over Socket.io, with frontend throttling to keep high-frequency data smooth."],
  },
  zwopr: {
    images: [2, 3, 4, 5, 6, 7, 1].map((n) => `/images/zwopr_${n}.png`),
    oneLiner: "A content management workspace for a Germany-based client.",
    problem:
      "Content teams need to manage a growing, multilingual collection without losing track of the publishing workflow.",
    contribution:
      "I delivered the full-stack admin experience with Next.js, NestJS and GraphQL.",
    decisions: [
      "Organize the admin experience around the content team's tasks.",
      "Use a GraphQL-backed data layer to connect the interface with the content catalog.",
      "Keep reusable interface patterns consistent across the workspace.",
    ],
    outcomes: [
      "A dedicated content administration workspace.",
      "Connected frontend and backend delivery.",
      "Support for multilingual content operations.",
    ],
    narrative: [
      "This was client delivery for ZWOPR, combining a practical administration interface with its backend data workflows.",
    ],
  },
  rightful: {
    tech: ["React", "TypeScript", "WebSocket", "Stripe"],
  },
};

const vocalxi: PortfolioProject = {
  slug: "vocalxi",
  name: "VocalXI",
  category: "Voice AI",
  kind: "Personal build",
  experiment: true,
  motif: "forms",
  featured: true,
  oneLiner: "A voice-first way to answer forms through a guided conversation.",
  role: "Product engineer · design, voice AI, backend and deployment",
  status: "Working prototype · Google Forms connector in staging",
  tech: ["TypeScript", "Next.js", "Python", "PostgreSQL", "Claude"],
  metrics: [],
  problem:
    "Forms can be time-consuming to read and complete, especially when a conversation would feel more natural.",
  contribution:
    "I am building the product experience that turns form questions into a guided voice interaction and brings the answers back into a structured workflow.",
  decisions: [
    "Start with the form's questions and preserve their intent.",
    "Let people review and confirm answers instead of silently submitting them.",
    "Separate browser voice capabilities from telephone calling and integrations still in development.",
  ],
  outcomes: [
    "A working browser voice agent that asks form questions and captures spoken answers in English and Hindi.",
    "Phone calling is in development; an early test call asked a Google Form's questions and wrote the answers back to the form.",
    "Product design, application engineering and voice AI in one end-to-end build.",
  ],
  narrative: [
    "VocalXI explores voice as an interface for interviews, intake, feedback and other form-based tasks.",
    "Browser voice conversations work end to end today; the Google Forms connector is in staging and telephone calling is next.",
  ],
  images: ["/images/vocalxi-home-c.webp", "/images/vocalxi-review-c.webp", "/images/vocalxi-dashboard_1.webp", "/images/vocalxi-dashboard_2.webp"],
  imageCaptions: ["Public product website.", "Answer review before submitting.", "Owner workspace: voice agents and starter templates.", "Google Forms connection flow (connector in staging)."],
};

export const portfolioProjects: PortfolioProject[] = [
  ...archive
    .filter((p) => p.slug !== "vocalxi")
    .map(
      (p): PortfolioProject => ({
        ...p,
        metrics: [],
        problem: p.oneLiner,
        contribution: p.narrative[0] ?? p.role,
        decisions: [],
        outcomes: [],
        // Legacy narratives contain historical claims without attached evidence.
        // Keep the factual project scope and role instead of repeating those claims.
        narrative: [p.oneLiner, `My contribution: ${p.role}.`],
        ...editorial[p.slug],
      }),
    ),
  vocalxi,
];

// Apply captured public screens while retaining existing product screenshots.
for (const project of portfolioProjects) {
  const publicScreens = capturedScreens[project.slug];
  if (publicScreens) {
    const originalImages = project.images ?? [];
    const originalCaptions = originalImages.map(
      (_, index) =>
        project.imageCaptions?.[index] ??
        project.name + ", existing product screen " + (index + 1) + ".",
    );
    project.images = [...originalImages, ...publicScreens.images];
    project.imageCaptions = [
      ...originalCaptions,
      ...publicScreens.imageCaptions,
    ];
  }
}

export const selectedWork = [
  "ai-accounting-agent",
  "quzo-ai",
  "vocalxi",
  "lazyxi",
  "project-lifecycle-agents",
  "extendedforms-io",
  "compassrt",
  "3d-storefronts",
].map((slug) => portfolioProjects.find((p) => p.slug === slug)!);

export const expertise = [
  {
    number: "01",
    title: "Interface",
    stack: "React · Next.js · TypeScript",
    description:
      "Clear, responsive experiences built around what people need to do.",
    example: "Explore the ZWOPR workspace",
    href: "/projects/zwopr",
  },
  {
    number: "02",
    title: "System",
    stack: "Node.js · PostgreSQL · Redis",
    description:
      "APIs, data workflows and reliable product foundations behind the interface.",
    example: "Explore ExtendedForms",
    href: "/projects/extendedforms-io",
  },
  {
    number: "03",
    title: "Intelligence",
    stack: "Applied AI · RAG · Voice",
    description:
      "AI capabilities connected to a useful workflow, not added for a demo.",
    example: "Explore VocalXI",
    href: "/projects/vocalxi",
  },
];
