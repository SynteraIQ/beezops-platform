import { faqs } from "../content/site";
import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <section className="section" id="faq">
      <div className="container faq-layout">
        <SectionHeading
          index="05"
          kicker="FAQ"
          title="Questions we hear often."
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
