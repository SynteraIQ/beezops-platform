import { contactMailto, linkedInUrl } from "../content/links";
import { brand, contact } from "../content/site";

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
          {mailto ? (
            <a className="button" href={mailto}>
              Email {brand.name}
              <span aria-hidden="true">→</span>
            </a>
          ) : null}
          {linkedIn ? (
            <a className="button button-ghost" href={linkedIn} target="_blank" rel="noopener">
              Follow us on LinkedIn
            </a>
          ) : null}
          <a className="button button-ghost" href="/#builders">
            Meet the builders
          </a>
        </div>
      </div>
    </section>
  );
}
