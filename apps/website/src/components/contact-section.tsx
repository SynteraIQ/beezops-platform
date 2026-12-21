import { contactMailto, linkedInUrl } from "../content/links";
import { brand, contact, contactHref } from "../content/site";

export function ContactSection() {
  const mailto = contactMailto();
  const linkedIn = linkedInUrl();

  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <p className="kicker">
          <span className="pulse" />
          Contact us
        </p>
        <h2>{contact.title}</h2>
        <p className="section-lede">{contact.lede}</p>
        <div className="hero-actions contact-actions">
          <a className="button" href={contactHref}>
            Tell us what you need
            <span aria-hidden="true">→</span>
          </a>
          {mailto ? (
            <a className="button button-ghost" href={mailto}>
              Email {brand.name}
            </a>
          ) : null}
          {linkedIn ? (
            <a className="button button-ghost" href={linkedIn} target="_blank" rel="noopener">
              Follow us on LinkedIn
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
