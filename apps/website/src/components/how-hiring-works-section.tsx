import { contactHref, hiringSteps } from "../content/site";
import { SectionHeading } from "./section-heading";

export function HowHiringWorksSection() {
  return (
    <section className="section section-alt" id="how-it-works">
      <div className="container">
        <SectionHeading
          kicker="How hiring works"
          title="From first call to first commit."
          lede="The engineer works through BeezOps, so you skip recruiting and payroll. You own the work they create."
        />
        <ol className="hiring-steps">
          {hiringSteps.map((step, position) => (
            <li key={step.title}>
              <span className="mono">{String(position + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
        <div className="start-actions">
          <a className="button" href={contactHref}>
            Tell us the role
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
