export type Experience = {
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  type?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: "Searchable Design LLC",
    role: "Senior Software Engineer",
    period: "Jul 2025 — Present",
    summary:
      "Leading the frontend of ConvoRally, job management for construction businesses, from a complete rebuild to AI-assisted delivery.",
    highlights: [
      "Led a full rebuild in Vue 3 and TypeScript with a domain-based architecture and a shadcn-vue + Tailwind design system.",
      "Built real-time project chat on Socket.IO with threads, reliable reconnects and English/Spanish machine translation.",
      "Shipped an offline-first PWA with Workbox and IndexedDB so crews can open cached project data with no connection.",
      "Built the document workflow (estimates, contracts, change orders, invoices) with approvals, e-signatures, PDFs and Tiptap editing.",
      "Integrated Stripe card and bank payments, Google Calendar sync, Google Maps and Google Sign-In.",
      "Built GitLab CI/CD with Docker and Nginx, added Playwright end-to-end tests, and set up an agentic coding workflow with Claude Code skills, MCP and AI code review.",
    ],
    stack: ["Vue 3", "TypeScript", "shadcn-vue", "Socket.IO", "PWA", "Stripe", "Claude Code"],
  },
  {
    company: "YoungInnovations Pvt. Ltd.",
    companyUrl: "https://www.linkedin.com/company/young-innovations-pvt.-ltd./",
    role: "Software Engineer II",
    period: "Dec 2023 — Jun 2025",
    summary: "Led frontend work on client projects for NGOs, governments and international organisations.",
    highlights: [
      "Built server-rendered Next.js 14 apps with Server Components, forms, dashboards and multi-language support.",
      "Secured apps with OAuth, access and refresh tokens and role-based access control.",
      "Built interactive D3.js world maps and charts that let NGOs and the public explore aid data by country.",
      "Built React 19 data visualisations for Nepal's official Census 2021 results portal.",
      "Built the Vue.js frontend of the official IATI publishing tool, including complex IATI-standard forms.",
      "Led code reviews, defined API contracts, interviewed candidates and mentored new hires.",
    ],
    stack: ["Next.js 14", "React 19", "Vue.js", "D3.js", "TypeScript", "OAuth"],
  },
  {
    company: "Four Walls Innovations Pvt. Ltd.",
    companyUrl: "https://www.linkedin.com/company/fwipl/",
    role: "Lead Frontend Developer",
    type: "Part-time",
    period: "Jan 2022 — Jul 2024",
    summary: "Led the frontends of Charging Stations Nepal (web and mobile) and AilePay.",
    highlights: [
      "Led the web app and built the React Native app, helping EV drivers find 100+ chargers in Nepal.",
      "Used Google Maps and Directions APIs to show chargers within a set radius along a route.",
      "Built the Vue.js frontend of AilePay, e-commerce with integrated payment gateways for Nepali businesses.",
    ],
    stack: ["Next.js", "React Native", "Google Maps", "Vue.js"],
  },
  {
    company: "YoungInnovations Pvt. Ltd.",
    companyUrl: "https://www.linkedin.com/company/young-innovations-pvt.-ltd./",
    role: "Software Engineer I",
    period: "Dec 2021 — Dec 2023",
    summary: "Shipped React, Next.js, Vue and Nuxt apps, including the AidStream redesign.",
    highlights: [
      "Redesigned AidStream, migrating its legacy jQuery frontend to Vue 3.",
      "Built complex, multi-section forms with validation that follows the IATI standard's data rules.",
      "Managed state with Redux, Vuex and Pinia, and improved page load and rendering speed.",
    ],
    stack: ["Vue 3", "React", "Next.js", "Nuxt.js", "Pinia", "Redux"],
  },
  {
    company: "YoungInnovations Pvt. Ltd.",
    companyUrl: "https://www.linkedin.com/company/young-innovations-pvt.-ltd./",
    role: "Frontend Trainee & Intern",
    period: "Jun 2021 — Dec 2021",
    summary: "Where it started: pages and components in Vue.js and React, in agile sprints.",
    highlights: [
      "Built UI components in Vue.js and React connected to REST APIs.",
      "Built responsive layouts with HTML, CSS, Sass and Bootstrap, and fixed cross-browser bugs.",
    ],
    stack: ["Vue.js", "React", "Sass", "Bootstrap"],
  },
];

export const skillGroups = [
  {
    title: "AI & LLM",
    items: [
      "Gemini, OpenAI, Claude, Groq, OpenRouter, Ollama",
      "RAG",
      "AI data extraction",
      "Structured output",
      "Prompt engineering",
      "Prompt-injection guardrails",
      "Human-in-the-loop agents",
      "Token & cost tracking",
    ],
  },
  {
    title: "Agentic development",
    items: ["Claude Code", "Subagents & multi-agent workflows", "MCP", "Context engineering", "AI code review", "AI browser testing", "Design-to-code"],
  },
  {
    title: "Languages & frameworks",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "TanStack Start", "Vue 3", "Nuxt.js", "React Native", "HTML & CSS", "Sass"],
  },
  {
    title: "State & data",
    items: ["Pinia", "Vuex", "Redux", "Zustand", "TanStack Query", "REST", "WebSockets (Socket.IO)"],
  },
  {
    title: "UI & libraries",
    items: ["Tailwind CSS", "shadcn/ui", "shadcn-vue", "Radix UI", "Zod", "React Hook Form", "React Flow", "Tiptap", "Stripe", "D3.js", "GSAP", "Recharts"],
  },
  {
    title: "PWA & testing",
    items: ["Workbox", "IndexedDB", "Vitest", "Playwright", "ESLint", "Husky"],
  },
  {
    title: "Backend & DevOps",
    items: ["NestJS", "PostgreSQL", "Redis", "BullMQ", "Docker", "Nginx", "GitLab CI/CD", "GitHub Actions", "Vite", "Turborepo", "pnpm"],
  },
];
