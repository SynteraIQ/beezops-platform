import { guardrails } from "../content/site";
import { SectionHeading } from "./section-heading";

export function ApproachSection() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="How we build"
          title="Fast and safe, by design."
          lede="The same four guardrails on every engagement."
        />
        <div className="guardrail-grid">
          {guardrails.map((guardrail, position) => (
            <article className="guardrail" key={guardrail.title}>
              <span className="card-index mono">{String(position + 1).padStart(2, "0")}</span>
              <h3>{guardrail.title}</h3>
              <p>{guardrail.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
