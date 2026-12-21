export type NavLink = {
  label: string;
  href: string;
};

export type Role = {
  slug: string;
  title: string;
  alias?: string;
  summary: string;
  focus: string[];
};

export type EngagementModel = {
  name: string;
  shape: string;
  summary: string;
  bestFor: string;
};

export type Guardrail = {
  title: string;
  summary: string;
};

export type Step = {
  title: string;
  summary: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type PodMember = {
  role: string;
  count: number;
  focus: string;
};

export type ProductStatus = "Live" | "In development";

export type Product = {
  name: string;
  status: ProductStatus;
  tagline: string;
  summary: string;
  href?: string;
};

export type Customer = {
  name: string;
  summary: string;
  href?: string;
};

export const brand = {
  name: "BeezOps",
  legalName: "BeezOps LLC",
  tagline: "AI-native product builders",
  url: "https://www.beezops.ai",
  description:
    "BeezOps provides product builders who use AI to move fast without breaking things: AI engineers, solution architects, platform engineers and DevOps specialists. We also build our own AI products.",
};

export const navLinks: NavLink[] = [
  { label: "Hire", href: "/hire" },
  { label: "How we build", href: "/#approach" },
  { label: "Products", href: "/#products" },
  { label: "Blog", href: "/blog" },
];

export const contactHref = "/start";

export const hero = {
  eyebrow: "AI-native product builders",
  title: "Move fast",
  titleEmphasis: "without breaking things.",
  lede: "AI engineers, architects and platform builders who ship fast and keep production stable.",
  primaryCta: { label: "Talk to us", href: contactHref },
  secondaryCta: { label: "Meet the builders", href: "/#builders" },
};

export const examplePod: PodMember[] = [
  { role: "AI Solution Architect", count: 1, focus: "Architecture, guardrails, cost model" },
  { role: "AI Engineer", count: 2, focus: "Agents, RAG, evals" },
  { role: "Platform Engineer", count: 1, focus: "Kubernetes, IaC, model gateway" },
  { role: "DevOps / SRE", count: 1, focus: "CI/CD, observability, on-call" },
];

export const capabilities: string[] = [
  "LLM applications",
  "Agentic workflows",
  "RAG & knowledge systems",
  "Evals & observability",
  "Kubernetes & IaC",
  "AWS · Azure · GCP",
  "MLOps / LLMOps",
  "AI governance",
];

export const roles: Role[] = [
  {
    slug: "ai-engineers",
    title: "AI Engineer",
    summary:
      "Builds LLM applications, agents and retrieval pipelines, and the evals that prove they work.",
    focus: ["Agents & tool use", "RAG", "Evals", "Python / TypeScript"],
  },
  {
    slug: "ai-solution-architects",
    title: "AI Solution Architect",
    summary:
      "Designs end-to-end AI systems: model choice, data flows, security boundaries and unit economics.",
    focus: ["System design", "Model selection", "Security review", "Cost modelling"],
  },
  {
    slug: "platform-engineers",
    title: "Platform Engineer",
    alias: "Systems Engineer",
    summary:
      "Builds the paved road AI teams ship on: compute, networking, gateways and self-service tooling.",
    focus: ["Kubernetes", "Infrastructure as code", "Model serving", "Developer platforms"],
  },
  {
    slug: "devops-engineers",
    title: "DevOps & SRE Engineer",
    summary:
      "Keeps delivery fast and production calm with pipelines, observability and incident response.",
    focus: ["CI/CD", "Observability", "Reliability", "FinOps"],
  },
  {
    slug: "data-engineers",
    title: "Data Engineer",
    summary:
      "Gets the right data to models reliably, through pipelines, warehouses and data-quality checks built for AI use.",
    focus: ["Pipelines", "Streaming", "Data quality", "Warehouses"],
  },
  {
    slug: "llmops-engineers",
    title: "ML / LLMOps Engineer",
    summary:
      "Runs models in production: fine-tuning, serving, evaluation harnesses, and drift and cost monitoring.",
    focus: ["Fine-tuning", "Serving", "Eval harnesses", "Drift monitoring"],
  },
];

export const guardrails: Guardrail[] = [
  {
    title: "Evals before release",
    summary: "Releases are gated on evals, like tests.",
  },
  {
    title: "Risk-aware review",
    summary: "Review effort goes where things broke before.",
  },
  {
    title: "Observability from day one",
    summary: "Quality, latency and cost tracked from release one.",
  },
  {
    title: "People own the decisions",
    summary: "AI drafts. Engineers approve and own what ships.",
  },
];

export const engagementModels: EngagementModel[] = [
  {
    name: "Advisory Sprint",
    shape: "Architect-led · short engagement",
    summary:
      "An assessment of your use cases, data and platform, ending in a target architecture and a sequenced roadmap.",
    bestFor: "Teams deciding where AI fits and what to build first.",
  },
  {
    name: "Product Pod",
    shape: "Cross-functional squad",
    summary:
      "A self-contained team of architect, AI, platform and DevOps engineers that owns an outcome from prototype to production.",
    bestFor: "A defined product or workflow you want shipped.",
  },
  {
    name: "Embedded Builders",
    shape: "Individual specialists",
    summary:
      "AI, platform or DevOps engineers who join your team, your rituals and your repositories, and transfer skills as they go.",
    bestFor: "Teams with a roadmap that need specific expertise.",
  },
  {
    name: "Managed AI Platform",
    shape: "Ongoing operations",
    summary:
      "We run, monitor and improve your agents and platform after launch, with clear service levels and regular reviews.",
    bestFor: "Organisations that want outcomes without growing headcount.",
  },
];

export const gettingStarted: Step[] = [
  {
    title: "Book a call",
    summary:
      "30 minutes on what you're building. No obligation.",
  },
  {
    title: "Meet your team",
    summary:
      "We propose builders, a first milestone and a written scope.",
  },
  {
    title: "Ship a first sprint",
    summary:
      "See working software early, then decide how to continue.",
  },
];

export const faqs: Faq[] = [
  {
    question: "What kind of work do you take on?",
    answer: "AI products and features, plus the platform, data and DevOps work to run them in production.",
  },
  {
    question: "Can we start small?",
    answer: "Yes. Start with one builder or a short advisory sprint and grow from there.",
  },
  {
    question: "What does it cost?",
    answer: "It depends on team size and length. You get a written proposal before you commit.",
  },
  {
    question: "Do you work inside our team and tools?",
    answer: "Yes. Builders join your repos and channels, and document as they go.",
  },
];

export const products: Product[] = [
  {
    name: "Red Zone",
    status: "Live",
    tagline: "Ship fast. Catch the risky change first.",
    summary:
      "Checks each pull request against your repo's history of reverts and review concerns, so risky changes get a closer look.",
    href: "https://redzone.beezops.ai",
  },
  {
    name: "Finance Ops",
    status: "In development",
    tagline: "AI agents for accounting teams.",
    summary:
      "Invoice intake, client matching and bank reconciliation, with every agent action logged.",
  },
];

export const customers: Customer[] = [
  {
    name: "24x7Systems",
    summary:
      "IT services and consulting, Roswell, Georgia.",
    href: "https://24x7systems.com/",
  },
  {
    name: "WAISL Digital",
    summary:
      "AI and operations technology for airports and transport.",
    href: "https://www.waisldigital.com/",
  },
];

export const hireRequest = {
  title: "Tell us what you need.",
  lede: "A few details and we'll reply with suggested builders and a first milestone.",
  teamSizes: ["1 builder", "2–3 builders", "4–6 builders", "7 or more", "Not sure yet"],
  timelines: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
  notSureModel: "Not sure yet",
  successTitle: "Thanks, we've got it.",
  successBody: "Your request is on its way to our team. We'll reply to the email you gave us.",
  emailSubject: "Hire request from beezops.ai",
};

export const contact = {
  title: "Tell us what you're building.",
  lede: "Share the problem and your timeline. We'll suggest builders and a first milestone.",
  emailSubject: "Enquiry from beezops.ai",
};
