import { engagementModels } from "../content/site";
import { SectionHeading } from "./section-heading";

export function EngagementsSection() {
  return (
    <section className="section" id="engagements">
      <div className="container">
        <SectionHeading
          index="04"
          kicker="Engagement models"
          title="Pick the shape that fits where you are."
          lede="Start small and scale up, or bring in a full team from day one. Engagements can move between models as your needs change."
        />
        <div className="engagement-grid">
          {engagementModels.map((model) => (
            <article className="engagement-card" key={model.name}>
              <span className="mono engagement-shape">{model.shape}</span>
              <h3>{model.name}</h3>
              <p>{model.summary}</p>
              <p className="engagement-fit">
                <span className="mono">Best for</span>
                {model.bestFor}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
