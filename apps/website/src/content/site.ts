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
  lede: "AI product engineers, designers and platform builders who ship fast and keep production stable.",
  primaryCta: { label: "Talk to us", href: contactHref },
  secondaryCta: { label: "Meet the builders", href: "/#builders" },
};

export const examplePod: PodMember[] = [
  { role: "AI Product Engineer", count: 1, focus: "Scope, prototype, ship" },
  { role: "AI Engineer", count: 2, focus: "Agents, RAG, evals" },
  { role: "AI Platform Engineer", count: 1, focus: "Infrastructure, model gateway" },
  { role: "AI DevOps Engineer", count: 1, focus: "CI/CD, observability, on-call" },
];

export const capabilities: string[] = [
  "LLM applications",
  "Agentic workflows",
  "RAG & knowledge systems",
  "Evals & observability",
  "Kubernetes & IaC",
  "AWS · Azure · GCP",
  "AI governance",
];

export const roles: Role[] = [
  {
    slug: "ai-product-engineers",
    title: "AI Product Engineer",
    summary: "Turns a product idea into a shipped AI feature, from user problem to production.",
    focus: ["Product discovery", "Prototyping", "LLM features", "Shipping"],
  },
  {
    slug: "ai-engineers",
    title: "AI Engineer",
    summary: "Builds agents, retrieval and LLM features, and the evals that prove they work.",
    focus: ["Agents & tool use", "RAG", "Evals", "Python / TypeScript"],
  },
  {
    slug: "ai-full-stack-engineers",
    title: "AI Full Stack Engineer",
    summary: "Builds the whole feature: interface, API, data and the model calls in between.",
    focus: ["React / Next.js", "APIs", "Databases", "LLM integration"],
  },
  {
    slug: "ai-ux-designers",
    title: "AI UX Designer",
    summary: "Designs AI experiences people trust: clear inputs, honest outputs, easy recovery.",
    focus: ["Interaction design", "Prototyping", "User research", "Design systems"],
  },
  {
    slug: "ai-platform-engineers",
    title: "AI Platform Engineer",
    summary: "Builds the paved road AI teams ship on: infrastructure, gateways and tooling.",
    focus: ["Kubernetes", "Infrastructure as code", "Model gateways", "Developer platforms"],
  },
  {
    slug: "ai-devops-engineers",
    title: "AI DevOps Engineer",
    summary: "Keeps delivery fast and production calm with pipelines, observability and on-call.",
    focus: ["CI/CD", "Observability", "Reliability", "Cost tracking"],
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

export const hiringSteps: Step[] = [
  {
    title: "Tell us the role",
    summary: "The skills, hours and start date you need.",
  },
  {
    title: "Meet the engineer",
    summary: "We introduce one or two engineers. You interview and choose.",
  },
  {
    title: "Sign the agreement",
    summary: "A one-page cover page with the rate, hours and start date.",
  },
  {
    title: "They join your team",
    summary: "Your repos, tools and standups, from day one.",
  },
  {
    title: "One monthly invoice",
    summary: "Approve hours each month. End any time with two weeks' notice.",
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
