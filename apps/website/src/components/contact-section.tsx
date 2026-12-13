import { contactMailto } from "../content/contact-email";
import { contact, hero } from "../content/site";

export function ContactSection() {
  const mailto = contactMailto();

  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <p className="kicker">
          <span className="pulse" />
          Start a conversation
        </p>
        <h2>{contact.title}</h2>
        <p className="section-lede">{contact.lede}</p>
        <div className="hero-actions contact-actions">
          {mailto ? (
            <a className="button" href={mailto}>
              {hero.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
          ) : null}
          <a className="button button-ghost" href="#talent">
            Browse roles
          </a>
        </div>
      </div>
    </section>
  );
}
