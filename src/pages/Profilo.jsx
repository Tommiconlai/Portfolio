import PageHead from "../components/PageHead";
import { identity, bio, skills } from "../data/profile";

function Profilo() {
  const [lead, ...rest] = bio;

  return (
    <section id="profilo" className="page">
      <PageHead title="Profilo" band={identity.roles.join(", ")} />

      <div className="about">
        <p className="about__lead">{lead}</p>
        {rest.map((p) => <p key={p}>{p}</p>)}
        <p className="about__place">{identity.location}</p>
      </div>

      <section className="skills" aria-label="Competenze">
        {skills.map((s) => (
          <div key={s.group} className="skill pick">
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </section>
    </section>
  );
}

export default Profilo;
