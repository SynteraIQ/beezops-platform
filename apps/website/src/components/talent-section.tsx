import { roles } from "../content/site";
import { RoleCard } from "./role-card";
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
            <RoleCard key={role.slug} role={role} />
          ))}
        </div>
      </div>
    </section>
  );
}
