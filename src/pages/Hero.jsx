import { useEffect, useState } from "react";
import Portrait from "../components/Portrait";
import { identity, heroRole, aliasRole } from "../data/profile";

const NAMES = [identity.name.split(" ")[0], identity.alias];

const HI = "Hi there";
const IM = "I’m";
const CODE = "/#<+=*>%0[1]";

// Entrata, in battute da 50 ms: solo la cornice, cursore, saluto, «I’m», quadratini in attesa.
// A "open" il CSS apre insieme nome e foto, poi fa entrare la fascia.
const BEAT = { caret: 8, hi: 12, im: 24, ready: 29, open: 36 };

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Chi arriva più in basso (#profilo) trova la foto subito: si salta alla battuta prima dell'apertura, che la aspetta.
const firstBeat = () => (calm() ? BEAT.open : ["", "#home"].includes(location.hash) ? 0 : BEAT.open - 1);

// Aprire un riquadro vuoto non ha senso: si aspetta la foto, ma non più di 3 secondi.
const photoReady = () => Promise.race([
  Promise.allSettled([...document.querySelectorAll(".portrait img")].map((img) => img.decode())),
  new Promise((done) => setTimeout(done, 3000)),
]);

function useBeat() {
  const [beat, setBeat] = useState(firstBeat);
  useEffect(() => {
    if (beat === BEAT.open) return;
    const id = setTimeout(async () => {
      if (beat === BEAT.open - 1) await photoReady();
      setBeat(beat + 1);
    }, 50);
    return () => clearTimeout(id);
  }, [beat]);
  return beat;
}

// Cancella e riscrive lettera per lettera finché il testo non è `target`.
function useRetype(target) {
  const [text, setText] = useState(target);
  useEffect(() => {
    if (text === target) return;
    const step = target.startsWith(text) ? target.slice(0, text.length + 1) : text.slice(0, -1);
    const id = setTimeout(() => setText(calm() ? target : step), calm() ? 0 : 45);
    return () => clearTimeout(id);
  }, [text, target]);
  return text;
}

// Riga battuta a macchina: gli ultimi due segni sono ancora in codice, poi diventano lettere.
function Typed({ text, beat }) {
  const typed = text.slice(0, Math.max(0, beat));
  const ok = Math.max(0, Math.min(typed.length, beat - 2));
  const code = [...typed.slice(ok)].map((c, i) => (c === " " ? c : CODE[(beat * 5 + i * 7) % CODE.length])).join("");
  // lo spazio a larghezza zero tiene alta la riga quando è vuota
  return <>{typed.slice(0, ok)}<i className="hero__code">{code}</i>{"\u200b"}</>;
}

// children: ciò che scorre accanto alla foto, che su desktop resta ferma.
function Hero({ children }) {
  const beat = useBeat();
  const step = Object.keys(BEAT).findLast((k) => beat >= BEAT[k]); // l'ultima raggiunta; nessuna all'inizio
  const [alias, setAlias] = useState(false);
  const name = NAMES[Number(alias)];
  const text = useRetype(name);

  return (
    <div id="home" className="hero" data-step={step}>
      <div className="hero__screen">
        <div className="hero__text" lang="en">
          <h1 className="hero__title">
            <span className="sr-only">{HI}, {IM}</span>
            <span className="hero__hi" aria-hidden="true">
              <Typed text={HI} beat={beat - BEAT.hi} />
              {beat >= BEAT.caret && beat < BEAT.im && <i className="hero__caret" />}
            </span>
            <span className="hero__im" aria-hidden="true">
              <Typed text={IM} beat={beat - BEAT.im} />
              {beat >= BEAT.im && beat < BEAT.ready && <i className="hero__caret" />}
            </span>
            <button
              type="button"
              className="hero__name sel"
              data-long={text !== "" && NAMES[1].startsWith(text)}
              data-typing={text !== name}
              aria-label={name}
              onClick={() => setAlias((a) => !a)}
            >
              <span className="hero__letters">{text}{"\u200b"}</span>
            </button>
          </h1>
          <p className="band">
            {heroRole} <span className="hero__gamer" data-on={alias && text === name}>{aliasRole}</span>
          </p>
        </div>

        <div className="hero__stage"><Portrait /></div>
      </div>

      {children}
    </div>
  );
}

export default Hero;
