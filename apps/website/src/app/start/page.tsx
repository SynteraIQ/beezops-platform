import type { Metadata } from "next";
import { HireRequestForm } from "../../components/hire-request-form";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { contactMailto, linkedInUrl } from "../../content/links";
import { brand, gettingStarted, hireRequest } from "../../content/site";
import { hireRequestMailConfig } from "../../lib/hire-request";

export const metadata: Metadata = {
  title: `Start a project | ${brand.name}`,
  description: hireRequest.lede,
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  const mailto = contactMailto();
  const linkedIn = linkedInUrl();
  const formEnabled = hireRequestMailConfig() !== null;

  return (
    <>
      <SiteHeader />
      <main className="section start-page">
        <div className="container start-layout">
          <aside className="start-aside">
            <p className="kicker">
              <span className="kicker-line" />
              Start a project
            </p>
            <h1 className="blog-title">{hireRequest.title}</h1>
            <p className="section-lede">{hireRequest.lede}</p>
            <ol className="start-mini-steps">
              {gettingStarted.map((step, position) => (
                <li key={step.title}>
                  <span className="start-number">{position + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
            {formEnabled && (mailto || linkedIn) ? (
              <p className="start-alt">
                Prefer email?{" "}
                {mailto ? <a href={mailto}>Write to us</a> : null}
                {mailto && linkedIn ? " or " : null}
                {linkedIn ? (
                  <a href={linkedIn} target="_blank" rel="noopener">
                    find us on LinkedIn
                  </a>
                ) : null}
                .
              </p>
            ) : null}
          </aside>
          <div className="start-panel">
            {formEnabled ? (
              <HireRequestForm mailto={mailto} />
            ) : (
              <div className="form-success">
                <h2>Email us to get started.</h2>
                <p>Tell us what you're building, the builders you need and when you'd like to start.</p>
                <div className="hero-actions">
                  {mailto ? (
                    <a className="button" href={mailto}>
                      Email {brand.name} <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                  {linkedIn ? (
                    <a className="button button-ghost" href={linkedIn} target="_blank" rel="noopener">
                      LinkedIn
                    </a>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
