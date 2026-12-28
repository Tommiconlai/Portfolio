import PageHead from "../components/PageHead";

// Esperienze e Formazione: stessa pagina, dati diversi.
function Percorso({ title, band, description, items }) {
  return (
    <div className="page">
      <PageHead title={title} band={band} description={description} />

      <ol className="rows">
        {items.map((it) => (
          <li key={it.title} className="row pick">
            <p className={it.date === "in corso" ? "row__date is-now" : "row__date"}><span>{it.date}</span></p>
            <div>
              <h2 className="row__title">{it.title}</h2>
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
    </div>
  );
}

export default Percorso;
