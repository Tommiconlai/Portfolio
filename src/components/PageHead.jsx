// Testata di pagina: titolo come un livello selezionato in Figma + fascia ciano.
// --n = lettere della parola più lunga: il CSS ci calcola il corpo massimo che entra.
export default function PageHead({ title, band, description }) {
  const longest = Math.max(...title.split(" ").map((w) => w.length));

  return (
    <header className="head">
      <title>{`${title} — Gabriele Tomasso`}</title>
      <meta name="description" content={description} />
      <h1 className="head__title sel" style={{ "--n": longest }}>{title}</h1>
      <p className="band">{band}</p>
    </header>
  );
}
