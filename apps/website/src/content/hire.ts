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
    roleSlug: "ai-solution-architects",
    plural: "AI Solution Architects",
    noun: "AI solution architects",
    headline: "Hire AI solution architects who make the big decisions early, and right.",
    lede: "BeezOps architects design end-to-end AI systems: which models, where the data flows, what the security boundaries are, and what it will cost to run.",
    responsibilities: [
      "Assess use cases and decide what to build first",
      "Design target architecture for AI features and platforms",
      "Choose models and hosting with clear cost models",
      "Define security, privacy and data-handling boundaries",
      "Review designs and code as the build progresses",
    ],
    skills: [
      { label: "Architecture", items: ["System design", "Event-driven systems", "API design", "Multi-tenant SaaS"] },
      { label: "AI", items: ["Model selection", "RAG design", "Agent architecture", "Evaluation strategy"] },
      { label: "Cloud", items: ["AWS", "Azure", "GCP", "Kubernetes"] },
      { label: "Governance", items: ["Security review", "Data privacy", "Cost modelling"] },
    ],
    goodFit: [
      "You're deciding where AI fits in your product or operations",
      "You need a second opinion before committing to a design or vendor",
      "Costs or reliability of an existing AI system are getting out of hand",
    ],
    faqs: [
      {
        question: "Is this a one-off review or ongoing work?",
        answer:
          "Either. Many clients start with a short Advisory Sprint that ends in an architecture and roadmap, then keep the architect involved through the build.",
      },
      {
        question: "Will the architect also write code?",
        answer: "Yes, where it helps. Our architects build prototypes and review pull requests, not just diagrams.",
      },
    ],
  },
  {
    roleSlug: "platform-engineers",
    plural: "Platform Engineers",
    noun: "platform engineers",
    headline: "Hire platform engineers who build the paved road your teams ship on.",
    lede: "BeezOps platform engineers, also called systems engineers, build the infrastructure and self-service tooling that lets product teams ship AI features quickly and safely.",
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
        question: "What's the difference between a platform engineer and a DevOps engineer?",
        answer:
          "Platform engineers build the shared foundation and tooling. DevOps and SRE engineers focus on delivery pipelines, reliability and operations. Many teams need both.",
      },
    ],
  },
  {
    roleSlug: "devops-engineers",
    plural: "DevOps & SRE Engineers",
    noun: "DevOps and SRE engineers",
    headline: "Hire DevOps and SRE engineers who keep delivery fast and production calm.",
    lede: "BeezOps DevOps and SRE engineers build the pipelines, observability and incident practices that let teams release often without waking up at night.",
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
  {
    roleSlug: "data-engineers",
    plural: "Data Engineers",
    noun: "data engineers",
    headline: "Hire data engineers who get the right data to your models, reliably.",
    lede: "BeezOps data engineers build the pipelines, warehouses and quality checks that AI features depend on, so models answer from accurate, current data.",
    responsibilities: [
      "Build batch and streaming pipelines",
      "Prepare and index data for retrieval and fine-tuning",
      "Model data in warehouses and lakehouses",
      "Add data-quality checks and lineage",
      "Handle sensitive data with the right access controls",
    ],
    skills: [
      { label: "Pipelines", items: ["Airflow", "dbt", "Kafka", "Spark"] },
      { label: "Storage", items: ["Postgres", "Snowflake", "BigQuery", "Databricks"] },
      { label: "AI data", items: ["Document parsing", "Embedding pipelines", "Dataset curation"] },
      { label: "Quality", items: ["Data contracts", "Validation", "Lineage"] },
    ],
    goodFit: [
      "Your AI answers are only as good as messy source data",
      "Data lives in many systems and nobody trusts the numbers",
      "You need to prepare data for retrieval or fine-tuning",
    ],
    faqs: [
      {
        question: "Can you work with sensitive or regulated data?",
        answer: "Yes. We design access controls and data handling with you up front, and keep data inside your environment.",
      },
    ],
  },
  {
    roleSlug: "llmops-engineers",
    plural: "ML & LLMOps Engineers",
    noun: "ML and LLMOps engineers",
    headline: "Hire ML and LLMOps engineers who keep models working after launch.",
    lede: "BeezOps ML and LLMOps engineers run models in production: fine-tuning, serving, evaluation and monitoring for drift and cost.",
    responsibilities: [
      "Fine-tune and evaluate models for your use case",
      "Deploy and scale model serving",
      "Build evaluation harnesses that run on every change",
      "Monitor quality, drift, latency and cost",
      "Manage model and prompt versions",
    ],
    skills: [
      { label: "Training", items: ["Fine-tuning", "LoRA", "Distillation", "Dataset curation"] },
      { label: "Serving", items: ["vLLM", "Triton", "Batching", "Caching"] },
      { label: "Evaluation", items: ["Eval harnesses", "A/B testing", "Regression suites"] },
      { label: "Operations", items: ["MLflow", "Weights & Biases", "Drift monitoring", "Cost tracking"] },
    ],
    goodFit: [
      "You're running your own or open-weight models",
      "Model quality changes and you can't tell when or why",
      "You want to cut inference cost without losing quality",
    ],
    faqs: [
      {
        question: "Do we need our own models to need LLMOps?",
        answer:
          "No. Teams using hosted models still need evaluation, prompt versioning and cost and quality monitoring. That's LLMOps too.",
      },
    ],
  },
];

export function getHirePage(slug: string): HirePage | undefined {
  return hirePages.find((page) => page.roleSlug === slug);
}
