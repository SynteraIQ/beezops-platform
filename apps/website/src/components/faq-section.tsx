import { faqs } from "../content/site";
import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <section className="section" id="faq">
      <div className="container faq-layout">
        <SectionHeading
          index="07"
          kicker="FAQ"
          title="Questions we hear often."
          lede="If yours isn't here, ask us directly."
        />
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
