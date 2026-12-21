import { services } from "../content/site";
import { SectionHeading } from "./section-heading";

export function ServicesSection() {
  return (
    <section className="section section-alt" id="services">
      <div className="container">
        <SectionHeading
          index="03"
          kicker="Consulting services"
          title="From first use case to a platform that runs it."
          lede="We work across the whole stack AI needs in production: strategy, engineering, data, platform, operations and governance."
        />
        <div className="service-grid">
          {services.map((service, position) => (
            <article className="service-card" key={service.title}>
              <span className="card-index mono">{String(position + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ul className="tag-list">
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
