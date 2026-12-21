export type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  publishedOn: string;
  author: string;
  sections: BlogSection[];
};

const posts: BlogPost[] = [
  {
    slug: "move-fast-without-breaking-things",
    title: "Move fast without breaking things: building products with AI",
    summary:
      "AI has made writing code cheap. Shipping it safely is still hard. Here is how we think about speed and stability on every product we build.",
    publishedOn: "2026-12-13",
    author: "BeezOps",
    sections: [
      {
        paragraphs: [
          "AI coding assistants and agents have changed the economics of software. A small team can now produce in a week what used to take a quarter. But the cost of a bad change has not gone down. An outage, a data leak or a wrong answer from an agent costs as much as it ever did, and more code shipped faster means more chances for one to slip through.",
          "That is the gap we started BeezOps to close: product builders who use AI to move fast, with the engineering habits that keep production stable.",
        ],
      },
      {
        heading: "Speed is not the hard part any more",
        paragraphs: [
          "Most teams adopting AI find the first gains easy. Prototypes appear quickly, and demos look impressive. The difficulty comes later: the prototype meets real data, real users and real failure modes, and nobody can say with confidence whether the next change makes things better or worse.",
          "The answer is not to slow down. It is to make it cheap to know whether a change is safe.",
        ],
      },
      {
        heading: "What we put around every AI feature",
        paragraphs: [
          "Evals before release. Every AI feature gets an evaluation suite, and releases are gated on it the same way they are gated on tests. If quality drops, the change does not ship.",
          "Risk-aware review. Not every change deserves the same scrutiny. We look at what has broken before, which areas reviewers have flagged and what has been reverted, and focus human attention there. We built this into a product, Red Zone.",
          "Observability from day one. Quality, latency and cost are measured in production from the first release, so regressions show up on a dashboard instead of in a support ticket.",
          "People own the decisions. AI drafts, explores and accelerates. Engineers review, approve and stay accountable for what reaches production.",
        ],
      },
      {
        heading: "Builders, and products of our own",
        paragraphs: [
          "BeezOps provides AI engineers, solution architects, platform engineers and DevOps specialists who work this way, as individual builders or complete product pods. We also keep building our own products, because using these practices every day is the best way to keep them sharp.",
          "If you are trying to move faster with AI without putting production at risk, we would like to hear what you are building.",
        ],
      },
    ],
  },
];

export function getPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPublishedOn(publishedOn: string): string {
  return new Date(`${publishedOn}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
