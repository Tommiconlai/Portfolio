// Testata: titolo come un livello selezionato in Figma + fascia ciano.
// --n = lettere della parola più lunga: il CSS ci calcola il corpo massimo che entra.
// Con page è la testata di una pagina a parte (h1); senza, di una sezione della home (h2).
export default function PageHead({ title, band, page }) {
  const longest = Math.max(...title.split(" ").map((w) => w.length));
  const Title = page ? "h1" : "h2";

  return (
    <header className="head">
      <Title className="head__title sel" style={{ "--n": longest }}>{title}</Title>
      <p className="band">{band}</p>
    </header>
  );
}
