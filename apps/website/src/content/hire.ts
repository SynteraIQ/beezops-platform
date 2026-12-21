import type { Faq } from "./site";

export type SkillGroup = {
  label: string;
  items: string[];
};

export type HirePage = {
  roleSlug: string;
  plural: string;
  noun: string;
  headline: string;
  lede: string;
  responsibilities: string[];
  skills: SkillGroup[];
  goodFit: string[];
  faqs: Faq[];
};

export const hirePages: HirePage[] = [
  {
    roleSlug: "ai-product-engineers",
    plural: "AI Product Engineers",
    noun: "AI product engineers",
    headline: "Hire AI product engineers who turn ideas into shipped AI features.",
    lede: "BeezOps AI product engineers own a feature end to end: they work out the user problem, prototype fast, and ship something that holds up in production.",
    responsibilities: [
      "Turn a product idea into a small, testable first release",
      "Prototype with real models and real data in days, not weeks",
      "Decide where AI helps and where plain software is better",
      "Ship to production with evals, monitoring and a rollback plan",
      "Measure whether users actually get value, then iterate",
    ],
    skills: [
      { label: "Product", items: ["Discovery", "Scoping", "Metrics", "User feedback"] },
      { label: "Build", items: ["TypeScript", "Python", "Next.js", "LLM APIs"] },
      { label: "Quality", items: ["Evals", "Feature flags", "Observability"] },
    ],
    goodFit: [
      "You have an AI idea but no one to own it from start to finish",
      "Prototypes keep getting built but never reach users",
      "You want a small team that moves fast without a long spec",
    ],
    faqs: [
      {
        question: "How is an AI product engineer different from an AI engineer?",
        answer:
          "An AI engineer goes deep on models, retrieval and evals. An AI product engineer owns the whole feature, including what to build and whether it works for users.",
      },
    ],
  },
  {
    roleSlug: "ai-engineers",
    plural: "AI Engineers",
    noun: "AI engineers",
    headline: "Hire AI engineers who ship LLM features that hold up in production.",
    lede: "BeezOps AI engineers build agents, retrieval systems and LLM features, and the evals that show they work before your users find out they don't.",
    responsibilities: [
      "Design and build agents, tool use and multi-step workflows",
      "Build retrieval (RAG) over your documents and data",
      "Write eval suites and regression tests for prompts and models",
      "Add guardrails: input checks, output validation and fallbacks",
      "Instrument cost, latency and quality in production",
    ],
    skills: [
      { label: "Models & APIs", items: ["Claude", "OpenAI", "Open-weight models", "Structured outputs", "Tool calling"] },
      { label: "Retrieval", items: ["Embeddings", "Vector databases", "Hybrid search", "Re-ranking", "Chunking strategies"] },
      { label: "Quality", items: ["Eval harnesses", "LLM-as-judge", "Golden datasets", "Tracing"] },
      { label: "Languages", items: ["Python", "TypeScript"] },
    ],
    goodFit: [
      "You have a working prototype and need it production-ready",
      "Your AI feature behaves differently from week to week and nobody can say why",
      "You want to add an agent or assistant to an existing product",
    ],
    faqs: [
      {
        question: "Do your AI engineers only work with one model provider?",
        answer:
          "No. We pick the model for the job and keep the design portable, so you can change providers as models and prices move.",
      },
      {
        question: "Can an AI engineer work with our existing developers?",
        answer:
          "Yes. Most join an existing team, work in your repositories and pair with your developers so the skills stay with you.",
      },
    ],
  },
  {
    roleSlug: "ai-full-stack-engineers",
    plural: "AI Full Stack Engineers",
    noun: "AI full stack engineers",
    headline: "Hire AI full stack engineers who build the whole feature, not just the model call.",
    lede: "BeezOps AI full stack engineers build the interface, the API, the data and the model calls in between, so an AI feature works as one product.",
    responsibilities: [
      "Build web interfaces for chat, search, review and approval flows",
      "Design APIs and data models around AI features",
      "Stream model output and handle slow or failed responses well",
      "Add auth, rate limits and audit logs around model use",
      "Write tests across the stack, including evals for the AI parts",
    ],
    skills: [
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind"] },
      { label: "Backend", items: ["Node.js", "Python", "Postgres", "Queues"] },
      { label: "AI", items: ["LLM APIs", "Streaming", "Tool calling", "Vector search"] },
    ],
    goodFit: [
      "Your AI feature needs a real product around it",
      "Frontend and backend teams keep waiting on each other",
      "You need one engineer who can ship a feature alone",
    ],
    faqs: [
      {
        question: "Which stacks do you work in?",
        answer: "Mostly TypeScript and Python, with React and Next.js on the frontend. We work in your stack and repositories.",
      },
    ],
  },
  {
    roleSlug: "ai-ux-designers",
    plural: "AI UX Designers",
    noun: "AI UX designers",
    headline: "Hire AI UX designers who make AI features people trust and use.",
    lede: "BeezOps AI UX designers design how people work with AI: what they ask, what they see back, and how they fix it when the model gets it wrong.",
    responsibilities: [
      "Design prompts, inputs and results people understand",
      "Show confidence, sources and limits honestly",
      "Design review, edit and undo flows for AI output",
      "Prototype and test with real users and real model output",
      "Keep AI features consistent with your design system",
    ],
    skills: [
      { label: "Design", items: ["Interaction design", "Figma", "Prototyping", "Design systems"] },
      { label: "Research", items: ["User interviews", "Usability testing", "Analytics"] },
      { label: "AI", items: ["Conversational UX", "Human-in-the-loop", "Error states"] },
    ],
    goodFit: [
      "Users try your AI feature once and don't come back",
      "Your product needs a review or approval step for AI output",
      "You're adding AI to an existing product and want it to feel native",
    ],
    faqs: [
      {
        question: "Do your designers work with engineers?",
        answer: "Yes. They prototype with real model output and work alongside the engineers building the feature.",
      },
    ],
  },
  {
    roleSlug: "ai-platform-engineers",
    plural: "AI Platform Engineers",
    noun: "AI platform engineers",
    headline: "Hire AI platform engineers who build the paved road your teams ship on.",
    lede: "BeezOps AI platform engineers build the infrastructure and self-service tooling that lets product teams ship AI features quickly and safely.",
    responsibilities: [
      "Build and run Kubernetes and cloud infrastructure as code",
      "Set up model gateways, serving and secrets management",
      "Create self-service templates and internal developer platforms",
      "Harden networking, identity and access",
      "Reduce cloud cost without slowing teams down",
    ],
    skills: [
      { label: "Infrastructure", items: ["Kubernetes", "Terraform", "Pulumi", "Helm"] },
      { label: "Cloud", items: ["AWS", "Azure", "GCP", "Vercel"] },
      { label: "AI platform", items: ["Model gateways", "GPU scheduling", "Model serving", "Secrets management"] },
      { label: "Developer experience", items: ["Internal platforms", "Golden paths", "Self-service tooling"] },
    ],
    goodFit: [
      "Every team builds its own infrastructure, differently",
      "You're moving AI workloads from experiments to production",
      "Cloud bills are growing faster than usage",
    ],
    faqs: [
      {
        question: "Do you work with our existing cloud provider?",
        answer: "Yes. We work in your accounts and with your providers, and everything we build is defined as code you own.",
      },
      {
        question: "What's the difference between an AI platform engineer and an AI DevOps engineer?",
        answer:
          "Platform engineers build the shared foundation and tooling. DevOps engineers focus on delivery pipelines, reliability and operations. Many teams need both.",
      },
    ],
  },
  {
    roleSlug: "ai-devops-engineers",
    plural: "AI DevOps Engineers",
    noun: "AI DevOps engineers",
    headline: "Hire AI DevOps engineers who keep delivery fast and production calm.",
    lede: "BeezOps AI DevOps engineers build the pipelines, observability and incident practices that let teams release often without waking up at night.",
    responsibilities: [
      "Build CI/CD pipelines with tests and release gates",
      "Set up logging, metrics, tracing and alerting",
      "Define service levels and run incident response",
      "Automate rollouts, rollbacks and environment setup",
      "Track and reduce infrastructure and model spend",
    ],
    skills: [
      { label: "Delivery", items: ["GitHub Actions", "GitLab CI", "Argo CD", "Feature flags"] },
      { label: "Observability", items: ["OpenTelemetry", "Prometheus", "Grafana", "Datadog"] },
      { label: "Reliability", items: ["SLOs", "Incident response", "Runbooks", "Chaos testing"] },
      { label: "Cost", items: ["FinOps", "Usage monitoring", "Rightsizing"] },
    ],
    goodFit: [
      "Releases are slow, manual or scary",
      "You find out about outages from customers",
      "AI features are live but nobody is watching cost or quality",
    ],
    faqs: [
      {
        question: "Can you join our on-call rotation?",
        answer: "We can agree on-call cover as part of the engagement, and we set up runbooks so your team can take it over.",
      },
      {
        question: "Do you replace our existing tools?",
        answer: "Only when it's worth it. We usually improve what you already run before suggesting anything new.",
      },
    ],
  },
];

export function getHirePage(slug: string): HirePage | undefined {
  return hirePages.find((page) => page.roleSlug === slug);
}
