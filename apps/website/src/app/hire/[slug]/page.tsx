import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { getHirePage, hirePages } from "../../../content/hire";
import { brand, contactHref, gettingStarted, guardrails, roles } from "../../../content/site";

type HireRolePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return hirePages.map((page) => ({ slug: page.roleSlug }));
}

export async function generateMetadata({ params }: HireRolePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getHirePage(slug);
  if (!page) {
    return {};
  }
  const title = `Hire ${page.plural} | ${brand.name}`;
  return {
    title,
    description: page.lede,
    alternates: { canonical: `/hire/${page.roleSlug}` },
    openGraph: { title, description: page.lede, type: "website" },
  };
}

export default async function HireRolePage({ params }: HireRolePageProps) {
  const { slug } = await params;
  const page = getHirePage(slug);
  const role = roles.find((item) => item.slug === slug);
  if (!page || !role) {
    notFound();
  }
  const otherRoles = roles.filter((item) => item.slug !== slug);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="section hire-hero">
          <div className="container">
            <a className="article-back" href="/hire">
              <span aria-hidden="true">←</span> All roles
            </a>
            <p className="kicker">
              <span className="kicker-line" />
              Hire {page.plural}
            </p>
            <h1 className="blog-title hire-title">{page.headline}</h1>
            <p className="section-lede">{page.lede}</p>
            <div className="hero-actions">
              <a className="button" href={contactHref}>
                Talk to us <span aria-hidden="true">→</span>
              </a>
              <a className="button button-ghost" href="#how-it-works">
                How it works
              </a>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container hire-columns">
            <div>
              <p className="kicker">
                <span className="kicker-line" />
                What they do
              </p>
              <ul className="hire-list">
                {page.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker">
                <span className="kicker-line" />
                Bring one in when
              </p>
              <ul className="hire-list">
                {page.goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <header className="section-heading">
              <p className="kicker">
                <span className="kicker-line" />
                Skills
              </p>
              <h2>What our {page.noun} work with.</h2>
            </header>
            <div className="skill-grid">
              {page.skills.map((group) => (
                <div className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className="chip-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="hire-guardrails">
              <p className="mono">Every engagement includes</p>
              <ul>
                {guardrails.map((guardrail) => (
                  <li key={guardrail.title}>{guardrail.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="how-it-works">
          <div className="container">
            <header className="section-heading">
              <p className="kicker">
                <span className="kicker-line" />
                How it works
              </p>
              <h2>Three steps to your first sprint.</h2>
            </header>
            <ol className="start-steps">
              {gettingStarted.map((step, position) => (
                <li key={step.title}>
                  <span className="start-number">{position + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {page.faqs.length > 0 ? (
          <section className="section">
            <div className="container faq-layout">
              <header className="section-heading">
                <p className="kicker">
                  <span className="kicker-line" />
                  FAQ
                </p>
                <h2>Common questions.</h2>
                <p className="section-lede">
                  More answers in the <a href="/#faq">main FAQ</a>.
                </p>
              </header>
              <div className="faq-list">
                {page.faqs.map((faq) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>
                      <span>{faq.question}</span>
                      <i aria-hidden="true" />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section section-alt">
          <div className="container">
            <p className="kicker">
              <span className="kicker-line" />
              Other roles
            </p>
            <ul className="other-roles">
              {otherRoles.map((item) => (
                <li key={item.slug}>
                  <a href={`/hire/${item.slug}`}>
                    {item.title}s <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="article-cta hire-cta">
              <p>Need {page.noun} on your team?</p>
              <a className="button" href={contactHref}>
                Talk to us <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
