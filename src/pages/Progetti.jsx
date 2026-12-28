import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import { projects } from "../data/profile";

// Il link sta sul titolo e si allarga a tutta la scheda dal CSS (.tile__link::before).
// Senza link la scheda mostra il lavoro e basta.
function Tile({ project: p }) {
  const external = p.link?.startsWith("http");

  return (
    <article className="tile pick" style={{ "--r": p.ratio }}>
      <img src={p.image} alt="" loading="lazy" decoding="async" />
      <div className="tile__text">
        <h3>
          {!p.link ? p.title : external ? (
            <a className="tile__link" href={p.link} target="_blank" rel="noopener noreferrer">
              {p.title}<span className="sr-only"> (si apre in una nuova scheda)</span>
            </a>
          ) : (
            <Link className="tile__link" to={p.link}>{p.title}</Link>
          )}
        </h3>
        <p>{p.desc}</p>
        <p className="tile__meta">{p.role}<br />{p.tools}</p>
      </div>
    </article>
  );
}

function Progetti() {
  return (
    <div className="page">
      <PageHead
        title="Progetti"
        band="Game, graphic e website"
        description="Progetti di Gabriele Tomasso: game, graphic e website."
      />

      {Object.entries(projects).map(([group, items]) => (
        <section key={group} className={`work work--${group.toLowerCase()}`}>
          <h2>{group}</h2>
          <div className="work__grid">
            {items.map((p) => <Tile key={p.title} project={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Progetti;
