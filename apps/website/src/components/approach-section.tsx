import { approach, guardrails } from "../content/site";
import { SectionHeading } from "./section-heading";

export function ApproachSection() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="How we build"
          title="Fast and safe, by design."
          lede="AI makes writing code cheap. We make it cheap to know a change is safe, with the same guardrails on every engagement."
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
        <ol className="approach-steps">
          {approach.map((step, position) => (
            <li key={step.title}>
              <span className="mono step-index">Step {position + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
