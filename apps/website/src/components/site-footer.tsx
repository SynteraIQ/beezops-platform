import { linkedInUrl } from "../content/links";
import { brand, navLinks } from "../content/site";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const linkedIn = linkedInUrl();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="/">
            <BrandMark />
            <span>{brand.name}</span>
          </a>
          <p>{brand.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="/#contact">Contact</a>
          {linkedIn ? (
            <a href={linkedIn} target="_blank" rel="noopener">
              LinkedIn
            </a>
          ) : null}
        </nav>
      </div>
      <div className="container footer-legal mono">
        <span>
          © {year} {brand.legalName}
        </span>
        <span className="footer-legal-links">
          <a href="/privacy">Privacy</a>
          <span>Move fast without breaking things</span>
        </span>
      </div>
    </footer>
  );
}
