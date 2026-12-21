import { roles } from "../content/site";
import { SectionHeading } from "./section-heading";

export function TalentSection() {
  return (
    <section className="section section-alt" id="builders">
      <div className="container">
        <SectionHeading
          index="01"
          kicker="Builders"
          title="Product builders who ship with AI, and ship safely."
          lede="Add individual builders or a complete product pod. Every engineer uses AI to work faster and brings the production habits that keep that speed from turning into incidents."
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
