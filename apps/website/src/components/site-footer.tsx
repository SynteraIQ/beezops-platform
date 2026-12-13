import { brand, navLinks } from "../content/site";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top">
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
        </nav>
      </div>
      <div className="container footer-legal mono">
        <span>© {year} {brand.name}</span>
        <span>Built AI-native</span>
      </div>
    </footer>
  );
}
