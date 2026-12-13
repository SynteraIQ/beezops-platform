import { approach, principles } from "../content/site";
import { SectionHeading } from "./section-heading";

export function ApproachSection() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <SectionHeading
          index="05"
          kicker="Approach"
          title="From idea to operated system, in four steps."
        />
        <ol className="approach-steps">
          {approach.map((step, position) => (
            <li key={step.title}>
              <span className="mono step-index">Step {position + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
        <ul className="principles">
          {principles.map((principle) => (
            <li key={principle}>{principle}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
