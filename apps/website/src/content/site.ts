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

export type PlatformCapability = {
  title: string;
  summary: string;
};

export type Solution = {
  name: string;
  summary: string;
};

export type Step = {
  title: string;
  summary: string;
};

export type PodMember = {
  role: string;
  count: number;
  focus: string;
};

export const brand = {
  name: "BeezOps",
  tagline: "AI-native consulting & platform",
  description:
    "BeezOps is an AI-native consulting and platform company. We provide AI engineers, AI solution architects, platform engineers and DevOps specialists, and we bring our own platform, so teams ship production AI faster.",
};

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Talent", href: "#talent" },
  { label: "Engagements", href: "#engagements" },
  { label: "Platform", href: "#platform" },
  { label: "Approach", href: "#approach" },
];

export const hero = {
  eyebrow: "AI-native consulting & platform",
  title: "Engineers who put AI",
  titleEmphasis: "into production.",
  lede: "We embed AI engineers, solution architects, platform engineers and DevOps specialists in your team. We also bring a working platform, so your first sprint starts with running software instead of an empty repo.",
  primaryCta: { label: "Plan an engagement", href: "#contact" },
  secondaryCta: { label: "Explore roles", href: "#talent" },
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

export const roles: Role[] = [
  {
    title: "AI Engineer",
    summary:
      "Builds LLM applications, agents and retrieval pipelines, and the evals that prove they work.",
    focus: ["Agents & tool use", "RAG", "Evals", "Python / TypeScript"],
  },
  {
    title: "AI Solution Architect",
    summary:
      "Designs end-to-end AI systems: model choice, data flows, security boundaries and unit economics.",
    focus: ["System design", "Model selection", "Security review", "Cost modelling"],
  },
  {
    title: "Platform Engineer",
    alias: "Systems Engineer",
    summary:
      "Builds the paved road AI teams ship on: compute, networking, gateways and self-service tooling.",
    focus: ["Kubernetes", "Infrastructure as code", "Model serving", "Developer platforms"],
  },
  {
    title: "DevOps & SRE Engineer",
    summary:
      "Keeps delivery fast and production calm with pipelines, observability and incident response.",
    focus: ["CI/CD", "Observability", "Reliability", "FinOps"],
  },
  {
    title: "Data Engineer",
    summary:
      "Gets the right data to models reliably, through pipelines, warehouses and data-quality checks built for AI use.",
    focus: ["Pipelines", "Streaming", "Data quality", "Warehouses"],
  },
  {
    title: "ML / LLMOps Engineer",
    summary:
      "Runs models in production: fine-tuning, serving, evaluation harnesses, and drift and cost monitoring.",
    focus: ["Fine-tuning", "Serving", "Eval harnesses", "Drift monitoring"],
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
    name: "Delivery Pod",
    shape: "Cross-functional squad",
    summary:
      "A self-contained team of architect, AI, platform and DevOps engineers that owns an outcome from prototype to production.",
    bestFor: "A defined product or workflow you want shipped.",
  },
  {
    name: "Embedded Engineers",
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

export const platformCapabilities: PlatformCapability[] = [
  {
    title: "Agent runtime & durable workflows",
    summary: "Long-running, resumable agent runs with approval steps and full run history.",
  },
  {
    title: "Connectors",
    summary: "Managed OAuth connections to tools like Google Drive, GitHub, Slack and accounting systems.",
  },
  {
    title: "Multi-tenant auth & audit",
    summary: "Tenant isolation, role-based access, and a record of every action an agent takes.",
  },
  {
    title: "Prompts, evals & learning",
    summary: "Versioned prompts, evaluation suites, and agents that capture reviewer feedback and improve.",
  },
];

export const solutions: Solution[] = [
  {
    name: "Finance Ops",
    summary: "Invoice intake and extraction, client matching, and bank reconciliation workflows.",
  },
  {
    name: "Red Zone",
    summary: "Code-risk review that flags changes overlapping with past review concerns.",
  },
];

export const approach: Step[] = [
  {
    title: "Discover",
    summary: "Map the workflow, the data and the constraints. Agree what success looks like and how we will measure it.",
  },
  {
    title: "Prototype",
    summary: "Build a working slice on the BeezOps platform against real data, with evals from the first day.",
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

export const principles: string[] = [
  "AI-native delivery: we use agents in our own engineering every day.",
  "Working software over slideware, from the first sprint.",
  "Senior engineers on every engagement.",
  "Your code, your cloud, your IP.",
];

export const contact = {
  title: "Tell us what you're building.",
  lede: "Share the problem, your stack and your timeline. We'll suggest the right team shape and a first milestone.",
  emailSubject: "Engagement enquiry",
};
