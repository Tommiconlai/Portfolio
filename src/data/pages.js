// PAGINE A PARTE: indirizzo, titolo nella scheda del browser e anteprima di quando si condivide il link.
// Le legge anche vite.config.js, che ne ricava un file .html ciascuna: qui niente import di immagini.
// Le immagini og-*.png stanno in public/, 1200×630 e sotto i 300 KB (oltre, WhatsApp può non mostrarle).
export const pages = {
  "/progetti/siegecore": {
    title: "SiegeCore — Gabriele Tomasso",
    description: "SiegeCore: gioco da tavolo strategico in cui la salute di un'unità è il suo orientamento. Case study di game design, identità visiva e iconografia di Gabriele Tomasso.",
    "og:title": "SiegeCore — Il danno non uccide. Disorienta.",
    "og:description": "Gioco da tavolo strategico 2–4 giocatori: ogni danno ruota la carta di 90° cambiando le sue mosse. Case study di game e graphic design.",
    "og:image": "https://gabrieletomasso.it/og-siegecore.png",
    "og:image:alt": "SiegeCore. Il danno non uccide. Disorienta. Accanto, una carta unità ruotata di 90°",
  },
  "/progetti/vector": {
    title: "Vettorizzazione Loghi — Gabriele Tomasso",
    description: "Vettorizzazione e ridisegno di loghi per aziende e organizzazioni. Lavori realizzati in Adobe Illustrator da Gabriele Tomasso.",
    "og:title": "Vettorizzazione Loghi — Gabriele Tomasso",
    "og:description": "Vettorizzazione e ridisegno di loghi per aziende e organizzazioni in Adobe Illustrator.",
    "og:image": "https://gabrieletomasso.it/og-vector.png",
    "og:image:alt": "Vettorizzazione loghi, Adobe Illustrator. Accanto, uno dei loghi ridisegnati",
  },
};
