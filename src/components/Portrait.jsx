import portrait from "../assets/hero/portrait.webp";
import portraitHead from "../assets/hero/portrait_head.webp";

// Foto sdraiata che entra dal bordo destro: hero e profilo.
// Tre livelli come nel Figma: foto, riquadro sul viso, testa ritagliata sopra il riquadro.
export default function Portrait() {
  return (
    <div className="portrait">
      <img className="portrait__me" src={portrait} width="1024" height="770" alt="Ritratto di Gabriele in bianco e nero, ruotato di 90 gradi: entra dal bordo destro" />
      <span className="portrait__face sel" />
      <img className="portrait__head" src={portraitHead} width="340" height="544" alt="" />
    </div>
  );
}
