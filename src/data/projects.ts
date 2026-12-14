/**
 * Every project on the site comes from this list, in this order.
 * Add a project by adding an entry; its page at /projects/<slug> is generated automatically.
 * Screenshots live in /public/projects. Leave `cover` out to get a generated cover instead.
 */

export type ProjectTag = "AI" | "React" | "Next.js" | "Vue" | "React Native";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  client: string;
  company: string;
  role: string;
  platforms: string[];
  tags: ProjectTag[];
  stack: string[];
  links: { label: string; href: string }[];
  /** Shown as a small label, e.g. "Closed beta". */
  status?: string;
  cover?: string;
  gallery?: { src: string; alt: string; device: "desktop" | "mobile" }[];
  /** Hue (0-360) for the generated cover and accent glow. */
  hue: number;
  featured?: boolean;
  overview: string[];
  contributions: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "convorally",
    title: "ConvoRally",
    tagline: "A construction job, from first conversation to final payment, in one app.",
    summary:
      "All-in-one job management for construction businesses: project channels, estimates, contracts, change orders, invoices and payments.",
    client: "Searchable Design",
    company: "Searchable Design",
    role: "Senior Software Engineer · Frontend lead",
    platforms: ["Web", "PWA"],
    tags: ["Vue"],
    stack: ["Vue 3", "TypeScript", "Vite", "Tailwind CSS", "shadcn-vue", "Pinia", "TanStack Query", "Socket.IO", "Stripe", "Workbox", "Tiptap", "Playwright"],
    links: [
      { label: "Visit ConvoRally", href: "https://www.convorally.com/" },
      { label: "Open the beta", href: "https://beta.convorally.com/" },
    ],
    cover: "/projects/convorally.png",
    hue: 25,
    featured: true,
    overview: [
      "Construction jobs usually run across a group chat, a spreadsheet, an estimating tool and an invoicing app. ConvoRally replaces them: project channels, estimates, smart contracts, task flow, change orders, invoices and payments in one place. Clients join by email or phone invitation, then review, approve, e-sign and pay online.",
      "I led a complete rebuild of the frontend in Vue 3 and TypeScript, designed its domain-based architecture and design system, and set up how the team ships with AI agents.",
    ],
    contributions: [
      {
        title: "Rebuild and design system",
        body: "A domain-based Vue 3 and TypeScript architecture with a shadcn-vue and Tailwind design system the whole app is built on.",
      },
      {
        title: "Real-time chat across languages",
        body: "Socket.IO project chat with threads, reliable reconnects and English/Spanish machine translation, so crews and clients work together in their own language.",
      },
      {
        title: "Offline-first PWA",
        body: "Workbox and IndexedDB caching, so users can open project data on a job site with no connection.",
      },
      {
        title: "Documents that close the loop",
        body: "Estimates, contracts, change orders and invoices with approvals, e-signatures, PDF output, a template form builder and Tiptap rich-text editing.",
      },
      {
        title: "Payments and integrations",
        body: "Stripe card and bank-transfer payments inside the app, plus Google Calendar sync, Google Maps and Google Sign-In.",
      },
      {
        title: "CI/CD and agentic workflow",
        body: "GitLab CI/CD with Docker and Nginx that blocks failing builds, Playwright end-to-end tests, and Claude Code skills, MCP and AI code review on every merge request.",
      },
    ],
  },
  {
    slug: "autofin",
    title: "AutoFin",
    tagline: "AI expense tracking that reads your bank alerts so you don't have to.",
    summary:
      "Turns Gmail bank alerts, statements and SMS into organised transactions with an LLM, then answers questions about your money.",
    client: "Personal project",
    company: "Personal project",
    role: "Designer & full-stack developer",
    platforms: ["Web", "PWA"],
    tags: ["AI", "React"],
    stack: ["TanStack Start", "React", "TypeScript", "Gmail API", "LLM APIs", "PWA"],
    links: [{ label: "Visit AutoFin", href: "https://www.autofin.site/" }],
    status: "Closed beta",
    cover: "/projects/autofin.png",
    hue: 355,
    featured: true,
    overview: [
      "Banks in Nepal send an email or SMS for every transaction, but nobody wants to type them into a budgeting app. AutoFin reads those alerts and does the bookkeeping.",
      "I designed and built it end to end: the AI extraction pipeline, the review flows, the assistant and the installable PWA.",
    ],
    contributions: [
      {
        title: "Bank alerts to transactions",
        body: "An AI pipeline that turns Gmail bank alerts into organised transactions, with an LLM extracting amount, merchant and date and choosing a category.",
      },
      {
        title: "Import anything",
        body: "AI import of PDF and image bank statements and pasted bank SMS, with a review step and duplicate detection before anything is saved.",
      },
      {
        title: "Ask your own data",
        body: "An assistant that answers questions about spending, trends and loans from the user's own records. External AI assistants can connect from Settings.",
      },
      {
        title: "Rules you control",
        body: "Editable AI categories with custom rules and instructions, loan tracking, dashboards and an installable PWA with notifications.",
      },
    ],
  },
  {
    slug: "socialflow-ai",
    title: "SocialFlow AI",
    tagline: "An AI reply agent that knows when to hand the conversation to a person.",
    summary:
      "AI customer messaging and automation for Instagram, Messenger and WhatsApp, with grounded answers, guardrails and adjustable autonomy.",
    client: "Personal project",
    company: "Personal project",
    role: "Designer & full-stack developer",
    platforms: ["Web"],
    tags: ["AI", "Next.js", "React"],
    stack: ["Next.js 15", "React 19", "TypeScript", "NestJS", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "React Flow", "LLM APIs"],
    links: [],
    hue: 265,
    featured: true,
    overview: [
      "Small businesses answer the same customer questions all day across three inboxes. SocialFlow AI drafts or sends replies for them, but only as far as each business trusts it.",
      "I built the whole platform: the agent, the retrieval layer, the multi-provider LLM layer, the guardrails, the automation builder and the real-time inbox.",
    ],
    contributions: [
      {
        title: "Four levels of autonomy",
        body: "From suggestions only to fully automatic replies, so each business decides how much the AI does on its own.",
      },
      {
        title: "Grounded, cited answers",
        body: "RAG over the business's own knowledge base with PostgreSQL full-text search in English and Nepali, with a confidence score and cited sources on every draft.",
      },
      {
        title: "One LLM layer, six providers",
        body: "Gemini, OpenAI, Claude, Groq, OpenRouter and Ollama behind one interface, with automatic fallback and schema-validated structured output.",
      },
      {
        title: "Guardrails and human handoff",
        body: "Prompt-injection detection, and low-confidence or risky replies are never sent automatically; they go to a person.",
      },
      {
        title: "Automations and a live inbox",
        body: "A React Flow automation builder and a real-time inbox for Instagram, Messenger and WhatsApp.",
      },
    ],
  },
  {
    slug: "nepal-census",
    title: "Nepal Census Results Portal",
    tagline: "Nepal's official Census 2021 results, explorable in the browser.",
    summary: "Data visualisations for the official Census 2021 results portal of Nepal's Central Bureau of Statistics.",
    client: "Central Bureau of Statistics, Nepal",
    company: "YoungInnovations",
    role: "Software Engineer II",
    platforms: ["Web"],
    tags: ["React"],
    stack: ["React 19", "TypeScript", "Data visualisation"],
    links: [{ label: "Visit portal", href: "https://censusnepal.cbs.gov.np/" }],
    hue: 210,
    overview: [
      "The national census is the most important dataset a country publishes. This portal is where Nepal's Census 2021 results are made public.",
      "I built the React 19 data visualisations that turn the results tables into charts people can read.",
    ],
    contributions: [
      {
        title: "Census visualisations",
        body: "React 19 charts and visual summaries of the official Census 2021 results.",
      },
      {
        title: "Built for the public",
        body: "A government portal that has to work for everyone, from researchers to journalists to citizens.",
      },
    ],
  },
  {
    slug: "ngo-openbook",
    title: "NGO-Openbook",
    tagline: "The impact and transparency site of Belgian NGOs.",
    summary:
      "A transparency platform where anyone can explore the partner countries, sectors, finances and projects of Belgian NGOs.",
    client: "Belgian NGO sector",
    company: "YoungInnovations",
    role: "Software Engineer II",
    platforms: ["Web"],
    tags: ["Next.js", "React"],
    stack: ["Next.js 14", "React", "TypeScript", "D3.js", "OAuth"],
    links: [{ label: "Visit website", href: "https://ngo-openbook.be/" }],
    cover: "/projects/ngo-openbook.png",
    hue: 285,
    overview: [
      "NGO-Openbook publishes what more than 50 Belgian NGOs do: where they work, in which sectors, with what money and people.",
      "I built Next.js 14 frontend features, including interactive D3.js maps and charts for exploring the data by country, and the OAuth-secured areas.",
    ],
    contributions: [
      {
        title: "Explore by country",
        body: "Interactive D3.js world maps and charts that let NGOs and the public explore aid data by country.",
      },
      {
        title: "Server-rendered Next.js",
        body: "Next.js 14 with Server Components for fast, indexable pages across a large dataset.",
      },
      {
        title: "Secure access",
        body: "OAuth login, access and refresh tokens and role-based access control for the areas NGOs manage.",
      },
    ],
  },
  {
    slug: "iati-publisher",
    title: "IATI Publisher",
    tagline: "The official IATI tool for publishing aid data.",
    summary:
      "The International Aid Transparency Initiative's free tool for adding, editing and publishing IATI data.",
    client: "International Aid Transparency Initiative",
    company: "YoungInnovations",
    role: "Software Engineer II",
    platforms: ["Web"],
    tags: ["Vue"],
    stack: ["Vue.js", "TypeScript", "SCSS", "Laravel (API)"],
    links: [{ label: "Visit website", href: "https://publisher.iatistandard.org/" }],
    cover: "/projects/iati-publisher.png",
    hue: 190,
    overview: [
      "IATI makes resource flows into developing countries transparent and comparable. IATI Publisher is its own free tool for the organisations that publish that data.",
      "I built the Vue.js frontend on a Laravel backend, including the complex forms the IATI standard requires.",
    ],
    contributions: [
      {
        title: "IATI-standard forms",
        body: "Complex, deeply nested forms that map to the IATI standard, kept usable for non-technical programme staff.",
      },
      {
        title: "Vue.js on Laravel",
        body: "A Vue.js frontend working against a Laravel backend, with API contracts agreed with the backend team.",
      },
    ],
  },
  {
    slug: "aidstream",
    title: "AidStream",
    tagline: "Publishing aid data to the IATI standard, rebuilt in Vue 3.",
    summary:
      "A platform that helps organisations report and publish their aid data in the International Aid Transparency Initiative standard.",
    client: "AidStream",
    company: "YoungInnovations",
    role: "Software Engineer I",
    platforms: ["Web"],
    tags: ["Vue"],
    stack: ["Vue 3", "TypeScript", "SCSS", "jQuery (legacy)"],
    links: [{ label: "Visit website", href: "https://aidstream.org/" }],
    cover: "/projects/aidstream.png",
    hue: 199,
    overview: [
      "AidStream turns the complex IATI data format into forms and workflows an NGO's programme team can use. Its site lists more than 1,000 organisations publishing through it.",
      "I redesigned the platform, migrating its legacy jQuery frontend to Vue 3.",
    ],
    contributions: [
      {
        title: "jQuery to Vue 3",
        body: "Migrated the legacy jQuery frontend to Vue 3 as part of a full redesign.",
      },
      {
        title: "Forms that follow the standard",
        body: "Multi-section forms with validation that follows the IATI standard's data rules.",
      },
    ],
  },
  {
    slug: "charging-stations-nepal",
    title: "Charging Stations Nepal",
    tagline: "Finding an EV charger anywhere in Nepal, on web and mobile.",
    summary:
      "A web and mobile platform that maps 100+ electric vehicle charging stations across Nepal and finds chargers along your route.",
    client: "Charging Stations Nepal",
    company: "Four Walls Innovations",
    role: "Lead Frontend Developer",
    platforms: ["Web", "Android", "iOS"],
    tags: ["Next.js", "React Native", "React"],
    stack: ["Next.js", "React Native", "TypeScript", "Google Maps API", "Directions API", "SCSS"],
    links: [
      { label: "Visit website", href: "https://chargingstationsnepal.com/" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.chargingstationsnepal&hl=en",
      },
    ],
    cover: "/projects/charging-stations-nepal.png",
    gallery: [
      {
        src: "/projects/charging-stations-nepal-mobile.png",
        alt: "Charging Stations Nepal mobile web view showing chargers clustered across the map of Nepal",
        device: "mobile",
      },
    ],
    hue: 142,
    overview: [
      "Nepal's electric vehicle fleet is growing faster than the information about where to charge. Charging Stations Nepal puts every known charger on one map, with plug types, power output, amenities and directions.",
      "I led the Next.js web app and built the React Native mobile app.",
    ],
    contributions: [
      {
        title: "Map-first discovery",
        body: "Google Maps integration that shows 100+ chargers across Nepal with station details: plugs, kW output and amenities.",
      },
      {
        title: "Chargers along your route",
        body: "Google Maps and Directions APIs that show chargers within a set radius of the route you're driving.",
      },
      {
        title: "Native mobile app",
        body: "A React Native app for EV drivers, published on Google Play.",
      },
    ],
  },
  {
    slug: "ailepay",
    title: "AilePay",
    tagline: "Nepali payment gateways, unified.",
    summary: "An e-commerce platform with integrated payment gateways for businesses in Nepal.",
    client: "AilePay",
    company: "Four Walls Innovations",
    role: "Lead Frontend Developer",
    platforms: ["Web"],
    tags: ["Vue"],
    stack: ["Vue.js", "TypeScript", "SCSS", "REST APIs"],
    links: [{ label: "Visit website", href: "https://ailepay.io/" }],
    cover: "/projects/ailepay.png",
    hue: 220,
    overview: [
      "Selling online in Nepal often means stitching together several local payment providers. AilePay brings products and payment gateways into one platform for businesses.",
      "I built its Vue.js frontend.",
    ],
    contributions: [
      {
        title: "Vue.js frontend",
        body: "The merchant-facing frontend of an e-commerce platform with integrated payment gateways.",
      },
    ],
  },
  {
    slug: "career-service-center",
    title: "Career Service Center",
    tagline: "Bridging Nepal's academia and industry: evaluate, explore, apply.",
    summary:
      "A student job platform that connects students with employers through self-assessments, learning events and job opportunities.",
    client: "Skill Lab",
    company: "YoungInnovations",
    role: "Software Engineer",
    platforms: ["Web"],
    tags: ["Next.js", "React"],
    stack: ["Next.js 13", "React", "TypeScript", "SCSS"],
    links: [{ label: "Visit website", href: "https://careerservicelab.com/" }],
    cover: "/projects/career-service-center.png",
    hue: 20,
    overview: [
      "Career Service Center works with industry and academia to reduce educated unemployment. Students take self-assessments, join learning events and apply for jobs, and recruiters find candidates.",
      "I worked on its Next.js 13 frontend.",
    ],
    contributions: [
      {
        title: "Next.js 13 frontend",
        body: "Student and recruiter journeys (evaluate, explore, apply) in one Next.js codebase.",
      },
    ],
  },
  {
    slug: "preprlabs",
    title: "PreprLabs",
    tagline: "Hands-on learning, verifiable credentials and real-world opportunities.",
    summary: "A learning and credentials platform where people prove what they can do through hands-on work.",
    client: "PreprLabs",
    company: "Client project",
    role: "Frontend Developer",
    platforms: ["Web"],
    tags: ["React"],
    stack: ["React.js", "JavaScript", "REST APIs"],
    links: [{ label: "Visit website", href: "https://preprlabs.org/" }],
    cover: "/projects/preprlabs.png",
    hue: 212,
    overview: [
      "PreprLabs lets learners pursue hands-on projects, earn verifiable credentials and find real-world opportunities, and lets organisations run those programmes.",
      "I worked on its React.js frontend.",
    ],
    contributions: [
      {
        title: "React.js frontend",
        body: "UI for the learner and organisation sides of the platform.",
      },
    ],
  },
];

export const projectTags: ProjectTag[] = ["AI", "React", "Next.js", "Vue", "React Native"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
