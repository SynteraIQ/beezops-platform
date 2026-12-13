import { roles } from "../content/site";
import { SectionHeading } from "./section-heading";

export function TalentSection() {
  return (
    <section className="section section-alt" id="talent">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="Talent"
          title="The engineers AI programmes actually need."
          lede="Add individual specialists or a complete team. Every engineer is experienced in production systems and works in an AI-native way."
        />
        <div className="role-grid">
          {roles.map((role) => (
            <article className="role-card" key={role.title}>
              <div className="role-title">
                <h3>{role.title}</h3>
                {role.alias ? <span className="mono">aka {role.alias}</span> : null}
              </div>
              <p>{role.summary}</p>
              <ul className="chip-list">
                {role.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
