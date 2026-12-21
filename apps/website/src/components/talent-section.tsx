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
          lede="One specialist or a full product pod."
        />
        <ul className="role-list">
          {roles.map((role) => (
            <li key={role.slug}>
              <a href={`/hire/${role.slug}`}>
                {role.title}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
