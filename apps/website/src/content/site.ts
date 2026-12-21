export type NavLink = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  summary: string;
  outcomes: string[];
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
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Blog", href: "/blog" },
];

export const contactHref = "/start";

export const hero = {
  eyebrow: "AI-native product builders",
  title: "Move fast",
  titleEmphasis: "without breaking things.",
  lede: "Every team can now ship faster with AI. Few can do it safely. BeezOps provides product builders who pair AI-speed delivery with the engineering discipline that keeps production stable, and we keep building products of our own.",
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
    summary: "Every AI feature ships with an evaluation suite, and releases are gated on it like tests.",
  },
  {
    title: "Risk-aware review",
    summary: "Changes are checked against what broke before. It is the same idea behind our product Red Zone.",
  },
  {
    title: "Observability from day one",
    summary: "Quality, latency and cost are measured in production from the first release, not after an incident.",
  },
  {
    title: "People own the decisions",
    summary: "AI drafts, explores and accelerates. Engineers review, approve and stay accountable for what ships.",
  },
];

export const approach: Step[] = [
  {
    title: "Discover",
    summary: "Map the workflow, the data and the constraints. Agree what success looks like and how we will measure it.",
  },
  {
    title: "Prototype",
    summary: "Build a working slice against real data, with evals from the first day.",
  },
  {
    title: "Productionize",
    summary: "Harden security, observability, cost controls and release gates, then roll out in stages.",
  },
  {
    title: "Operate & transfer",
    summary: "Run it with you, improve it from real usage, and hand over the runbooks and the skills.",
  },
];

export const services: Service[] = [
  {
    title: "AI Strategy & Readiness",
    summary:
      "Find the use cases worth building, check your data and systems are ready for them, and leave with a roadmap your team can actually execute.",
    outcomes: ["Use-case portfolio & ROI", "Data readiness review", "Build vs. buy decisions"],
  },
  {
    title: "Agentic & GenAI Engineering",
    summary:
      "Agents, copilots and workflow automation built on current models, with tool use, memory and human approval steps where they matter.",
    outcomes: ["Production agents", "Human-in-the-loop flows", "Tool & API integration"],
  },
  {
    title: "Data, RAG & Knowledge",
    summary:
      "Ingestion, document extraction and retrieval pipelines that give models the right context, grounded in your own sources.",
    outcomes: ["Document extraction", "Vector & graph retrieval", "Source-grounded answers"],
  },
  {
    title: "Platform Engineering",
    summary:
      "The internal platform that AI workloads run on: golden paths, multi-tenant foundations, model gateways and secure connectors.",
    outcomes: ["Internal developer platform", "Model & tool gateways", "Multi-tenant foundations"],
  },
  {
    title: "DevOps, MLOps & LLMOps",
    summary:
      "CI/CD for code, prompts and models. Evaluation pipelines, release gates, and monitoring for quality, latency and spend.",
    outcomes: ["Eval-gated releases", "Prompt & model versioning", "Cost & latency monitoring"],
  },
  {
    title: "AI Governance & Security",
    summary:
      "Access control, audit trails, PII handling and policy guardrails, designed in from day one rather than bolted on before an audit.",
    outcomes: ["RBAC & tenant isolation", "Full audit trails", "Red-teaming & guardrails"],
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
      "A 30-minute conversation about what you're building, your stack and your timeline. No preparation needed and no obligation.",
  },
  {
    title: "Meet your team",
    summary:
      "Within a few days we propose the builders and the engagement model that fit, with a first milestone and a written scope.",
  },
  {
    title: "Ship a first sprint",
    summary:
      "Start with a short, focused sprint against that milestone. You see working software early and decide how to continue from there.",
  },
];

export const faqs: Faq[] = [
  {
    question: "What kind of work do you take on?",
    answer:
      "Products and workflows where AI is part of the build: agents, retrieval and LLM features, plus the platform, data and DevOps work that gets them safely into production.",
  },
  {
    question: "Can we start small?",
    answer:
      "Yes. Many clients start with an Advisory Sprint or a single embedded builder, then grow into a Product Pod once the first milestone lands.",
  },
  {
    question: "How quickly can builders start?",
    answer:
      "It depends on the roles and the size of the team. We confirm a start date on the first call and in the written scope.",
  },
  {
    question: "What does it cost?",
    answer:
      "Pricing depends on the engagement model and team size. After the first call we send a written proposal for the first sprint, so you know the cost before you commit.",
  },
  {
    question: "How do you keep fast work from breaking things?",
    answer:
      "Every engagement uses the same guardrails: evals before release, risk-aware code review, observability from day one, and people who own each decision.",
  },
  {
    question: "Do you work inside our team and tools?",
    answer:
      "Yes. Builders join your repositories, rituals and communication channels, and document as they go so your team can own the work afterwards.",
  },
];

export const products: Product[] = [
  {
    name: "Red Zone",
    status: "Live",
    tagline: "Ship fast. Catch the risky change first.",
    summary:
      "Red Zone checks a code change against your repository's history: past review concerns, reverts and risky areas. Teams can move quickly and still see which changes deserve a closer look before they merge.",
    href: "https://redzone.beezops.ai",
  },
  {
    name: "Finance Ops",
    status: "In development",
    tagline: "AI agents for accounting teams.",
    summary:
      "Invoice intake and extraction, client matching and bank reconciliation, with every agent action recorded for review.",
  },
];

export const customers: Customer[] = [
  {
    name: "24x7Systems",
    summary:
      "IT services and consulting firm in Roswell, Georgia, delivering cloud, security, data and custom software for public and private sector clients.",
    href: "https://24x7systems.com/",
  },
  {
    name: "WAISL Digital",
    summary:
      "Digital transformation company building AI, analytics and operations technology for airports, transport, energy and smart cities.",
    href: "https://www.waisldigital.com/",
  },
];

export const hireRequest = {
  title: "Tell us what you need.",
  lede: "A few details about the work and your team. We will reply with suggested builders and a first milestone.",
  teamSizes: ["1 builder", "2–3 builders", "4–6 builders", "7 or more", "Not sure yet"],
  timelines: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
  notSureModel: "Not sure yet",
  successTitle: "Thanks, we've got it.",
  successBody: "Your request is on its way to our team. We'll reply to the email you gave us.",
  emailSubject: "Hire request from beezops.ai",
};

export const contact = {
  title: "Tell us what you're building.",
  lede: "Share the problem, your stack and your timeline. We'll suggest the right builders and a first milestone.",
  emailSubject: "Enquiry from beezops.ai",
};
