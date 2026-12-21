import { products } from "../content/site";
import { SectionHeading } from "./section-heading";

export function ProductsSection() {
  return (
    <section className="section section-alt" id="products">
      <div className="container">
        <SectionHeading
          index="05"
          kicker="Products"
          title="We build products, not just projects."
          lede="Alongside client work, we keep building our own AI products. Using our practices every day is how we keep them sharp."
        />
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-meta">
                <span className={product.status === "Live" ? "product-status live" : "product-status"}>
                  <i />
                  {product.status}
                </span>
              </div>
              <h3>{product.name}</h3>
              <p className="product-tagline">{product.tagline}</p>
              <p>{product.summary}</p>
              {product.href ? (
                <a className="product-link" href={product.href} target="_blank" rel="noopener">
                  Visit {product.name}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
