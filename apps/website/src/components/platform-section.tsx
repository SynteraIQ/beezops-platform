import { platformCapabilities, solutions } from "../content/site";
import { SectionHeading } from "./section-heading";

export function PlatformSection() {
  return (
    <section className="section section-alt" id="platform">
      <div className="container">
        <SectionHeading
          index="04"
          kicker="The BeezOps platform"
          title="Consulting that ships with a platform."
          lede="Every engagement starts on our own production-tested foundation, so your team spends its time on your problem instead of rebuilding plumbing."
        />
        <div className="platform-layout">
          <div className="platform-stack">
            {platformCapabilities.map((capability) => (
              <article className="platform-layer" key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.summary}</p>
              </article>
            ))}
          </div>
          <div className="solutions-panel">
            <p className="mono solutions-label">Solutions built on the platform</p>
            {solutions.map((solution) => (
              <article className="solution" key={solution.name}>
                <h3>{solution.name}</h3>
                <p>{solution.summary}</p>
              </article>
            ))}
            <p className="solutions-note">
              Your workflow can be next. We build new solutions on the same runtime, connectors and audit layer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
