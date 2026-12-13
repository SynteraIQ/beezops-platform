import { brand, hero, navLinks } from "../content/site";
import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${brand.name} home`}>
          <BrandMark />
          <span>{brand.name}</span>
        </a>
        <nav className="primary-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="button button-small header-cta" href={hero.primaryCta.href}>
          {hero.primaryCta.label}
        </a>
        <details className="mobile-nav">
          <summary aria-label="Open menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a className="button" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
