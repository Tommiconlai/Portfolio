import PageHead from "../components/PageHead";
import Portrait from "../components/Portrait";
import { identity, bio, skills, contacts } from "../data/profile";

function Profilo() {
  const [lead, ...rest] = bio;

  return (
    <div className="page">
      <PageHead
        title="Profilo"
        band={identity.roles.join(", ")}
        description="Profilo, bio, competenze e contatti di Gabriele Tomasso: design, sviluppo, game e soft skills."
      />

      <section className="about">
        <div className="about__text">
          <p className="about__lead">{lead}</p>
          {rest.map((p) => <p key={p}>{p}</p>)}
          <p className="about__place">{identity.location}</p>
        </div>
        <div className="about__photo"><Portrait /></div>
      </section>

      <section className="skills" aria-label="Competenze">
        {skills.map((s) => (
          <div key={s.group} className="skill pick">
            <h2>{s.group}</h2>
            <ul>
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="contact" aria-label="Contatti">
        <a className="band contact__mail" href={contacts.email}>
          <span>Contattami</span>
          <span className="contact__address">{contacts.email.replace("mailto:", "")}</span>
        </a>
        {contacts.links.map((c) => (
          <a key={c.label} className="contact__link pick" href={c.href} target="_blank" rel="noopener noreferrer">
            {c.label}
          </a>
        ))}
      </section>
    </div>
  );
}

export default Profilo;
