import type { Role } from "../content/site";

type RoleCardProps = {
  role: Role;
};

export function RoleCard({ role }: RoleCardProps) {
  return (
    <a className="role-card role-card-link" href={`/hire/${role.slug}`}>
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
      <span className="role-more">
        Hire {role.title}s <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
