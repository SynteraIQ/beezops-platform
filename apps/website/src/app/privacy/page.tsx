import type { Metadata } from "next";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { formatPublishedOn } from "../../content/blog";
import { contactEmail } from "../../content/links";
import { privacyPolicy } from "../../content/privacy";
import { brand } from "../../content/site";

export const metadata: Metadata = {
  title: `${privacyPolicy.title} | ${brand.name}`,
  description: privacyPolicy.summary,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = contactEmail();

  return (
    <>
      <SiteHeader />
      <main className="section blog-page">
        <article className="container article">
          <p className="mono post-date">Last updated {formatPublishedOn(privacyPolicy.updatedOn)}</p>
          <h1 className="blog-title">{privacyPolicy.title}</h1>
          <p className="article-summary">{privacyPolicy.summary}</p>
          {privacyPolicy.sections.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section className="article-section">
            <h2>Contact</h2>
            <p>
              {brand.legalName}
              {email ? (
                <>
                  {" "}
                  · <a href={`mailto:${email}`}>{email}</a>
                </>
              ) : null}
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
