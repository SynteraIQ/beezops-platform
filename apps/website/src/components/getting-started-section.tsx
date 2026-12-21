import { contactHref, gettingStarted } from "../content/site";
import { SectionHeading } from "./section-heading";

type GettingStartedSectionProps = {
  numbered?: boolean;
};

export function GettingStartedSection({ numbered = true }: GettingStartedSectionProps) {
  return (
    <section className="section section-alt" id="start">
      <div className="container">
        <SectionHeading
          index={numbered ? "06" : undefined}
          kicker="Getting started"
          title="Three steps to your first sprint."
          lede="No long sales cycle. One conversation, a clear proposal, then working software."
        />
        <ol className="start-steps">
          {gettingStarted.map((step, position) => (
            <li key={step.title}>
              <span className="start-number">{position + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
        <div className="start-actions">
          <a className="button" href={contactHref}>
            Talk to us
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
