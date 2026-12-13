import { capabilities, examplePod, hero } from "../content/site";

export function Hero() {
  const headcount = examplePod.reduce((total, member) => total + member.count, 0);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="kicker">
            <span className="pulse" />
            {hero.eyebrow}
          </p>
          <h1>
            {hero.title} <em>{hero.titleEmphasis}</em>
          </h1>
          <p className="hero-lede">{hero.lede}</p>
          <div className="hero-actions">
            <a className="button" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
            <a className="button button-ghost" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <aside className="pod-card" aria-label="Example delivery pod">
          <div className="pod-card-header">
            <span className="mono">Delivery pod · example</span>
            <span className="pod-status">
              <i />
              Ready to staff
            </span>
          </div>
          <ul className="pod-list">
            {examplePod.map((member) => (
              <li key={member.role}>
                <span className="pod-count">{member.count}×</span>
                <div>
                  <strong>{member.role}</strong>
                  <small>{member.focus}</small>
                </div>
              </li>
            ))}
          </ul>
          <div className="pod-card-footer">
            <span>{headcount} engineers</span>
            <span className="mono">+ BeezOps platform</span>
          </div>
        </aside>
      </div>

      <div className="capability-strip" aria-label="Capabilities">
        <div className="container capability-list">
          {capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
