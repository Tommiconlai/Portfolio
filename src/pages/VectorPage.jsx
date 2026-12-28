import PageHead from "../components/PageHead";
import { vectorWorks } from "../data/profile";

const STEPS = [
  { title: "Analisi del materiale", text: "Raccolta di riferimenti, analisi delle proporzioni e dei colori originali del logo." },
  { title: "Tracciamento vettoriale", text: "Ridisegno manuale in Adobe Illustrator con penne e curve di Bézier per la massima precisione." },
  { title: "Ottimizzazione e consegna", text: "Export nei formati richiesti (SVG, AI, PDF, PNG) con palette colori in CMYK e RGB." },
];

function VectorPage() {
  return (
    <div className="page">
      <PageHead
        title="Vettorizzazione Loghi"
        band="Adobe Illustrator"
        description="Vettorizzazione e ridisegno di loghi per aziende e organizzazioni. Lavori realizzati in Adobe Illustrator da Gabriele Tomasso."
      />
      <meta property="og:title" content="Vettorizzazione Loghi — Gabriele Tomasso" />
      <meta property="og:description" content="Vettorizzazione e ridisegno di loghi per aziende e organizzazioni in Adobe Illustrator." />

      <p className="lead">
        Ridisegno e vettorizzazione di loghi per aziende e organizzazioni,
        garantendo qualità scalabile e fedeltà al brand originale.
      </p>

      <section className="block">
        <h2>Lavori vettorizzati</h2>
        <p className="block__lead">
          Ogni lavoro è stato ridisegnato da zero in formato vettoriale SVG/AI
          partendo da riferimenti fotografici o logotipi a bassa risoluzione.
        </p>
        <div className="vectors">
          {vectorWorks.map((w) => (
            <figure key={w.name} className={w.light ? "vector vector--light pick" : "vector pick"} style={{ "--r": w.ratio }}>
              <img src={w.image} alt={w.alt} loading="lazy" decoding="async" />
              <figcaption>{w.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>Processo di lavoro</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default VectorPage;
