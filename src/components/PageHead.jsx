// Testata: titolo come un livello selezionato in Figma + fascia ciano.
// --n = lettere della parola più lunga: il CSS ci calcola il corpo massimo che entra.
// Con description è una pagina a parte (h1, titolo della scheda e meta); senza, una sezione della home (h2).
export default function PageHead({ title, band, description }) {
  const longest = Math.max(...title.split(" ").map((w) => w.length));
  const Title = description ? "h1" : "h2";

  return (
    <header className="head">
      {description && <title>{`${title} — Gabriele Tomasso`}</title>}
      {description && <meta name="description" content={description} />}
      <Title className="head__title sel" style={{ "--n": longest }}>{title}</Title>
      <p className="band">{band}</p>
    </header>
  );
}
