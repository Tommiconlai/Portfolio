import PageHead from "../components/PageHead";

// Esperienze e Formazione: stessa sezione, dati diversi.
function Percorso({ id, title, band, items }) {
  return (
    <section id={id} className="page">
      <PageHead title={title} band={band} />

      <ol className="rows">
        {items.map((it) => (
          <li key={it.title} className="row pick">
            <p className={it.date === "in corso" ? "row__date is-now" : "row__date"}><span>{it.date}</span></p>
            <div>
              <h3 className="row__title">{it.title}</h3>
              {it.org && <p className="row__org">{it.org}</p>}
            </div>
            {it.bullets && (
              <ul className="row__list">
                {it.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Percorso;
