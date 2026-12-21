import type { Metadata } from "next";
import { GettingStartedSection } from "../../components/getting-started-section";
import { RoleCard } from "../../components/role-card";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { brand, contactHref, roles } from "../../content/site";

const description =
  "Hire AI product engineers, AI engineers, full stack engineers, UX designers, platform and DevOps engineers from BeezOps: product builders who use AI to move fast without breaking things.";

export const metadata: Metadata = {
  title: `Hire AI product builders | ${brand.name}`,
  description,
  alternates: { canonical: "/hire" },
};

export default function HirePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section hire-hero">
          <div className="container">
            <p className="kicker">
              <span className="kicker-line" />
              Hire
            </p>
            <h1 className="blog-title">Hire AI product builders.</h1>
            <p className="section-lede">
              Add one specialist to your team or a complete product pod. Every BeezOps builder uses AI to ship faster and
              brings the guardrails that keep production stable.
            </p>
            <div className="hero-actions">
              <a className="button" href={contactHref}>
                Talk to us <span aria-hidden="true">→</span>
              </a>
              <a className="button button-ghost" href="#start">
                How it works
              </a>
            </div>
          </div>
        </section>
        <section className="section hire-roles">
          <div className="container">
            <div className="role-grid">
              {roles.map((role) => (
                <RoleCard key={role.slug} role={role} />
              ))}
            </div>
          </div>
        </section>
        <GettingStartedSection numbered={false} />
      </main>
      <SiteFooter />
    </>
  );
}
