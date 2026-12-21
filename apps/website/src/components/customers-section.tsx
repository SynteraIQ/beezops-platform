import { customers } from "../content/site";
import { SectionHeading } from "./section-heading";

export function CustomersSection() {
  if (customers.length === 0) {
    return null;
  }

  return (
    <section className="section" id="customers">
      <div className="container">
        <SectionHeading kicker="Customers" title="Teams we build with." />
        <div className="customer-grid">
          {customers.map((customer) => (
            <article className="customer-card" key={customer.name}>
              <h3>
                {customer.href ? (
                  <a href={customer.href} target="_blank" rel="noopener">
                    {customer.name}
                  </a>
                ) : (
                  customer.name
                )}
              </h3>
              <p>{customer.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
