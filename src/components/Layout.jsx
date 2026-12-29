import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "profilo", label: "Profilo" },
  { id: "esperienze", label: "Esperienze" },
  { id: "formazione", label: "Formazione" },
  { id: "progetti", label: "Progetti" },
];

// Posizione del puntatore in due variabili CSS: muovono .cursor e accendono i + vicini (.grid::after).
function usePointer() {
  useEffect(() => {
    const root = document.documentElement;
    const move = (e) => {
      if (e.pointerType === "touch") return;
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    const leave = () => root.style.removeProperty("--mx"); // fuori dalla finestra: torna a -999px
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);
}

// Sezione che attraversa il centro dello schermo: accende la voce del menu e la pastiglia.
// #home contiene anche il profilo, quindi vale l'ultima della lista. Le pagine a parte sono progetti.
function useCurrent(page) {
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    if (page) return;
    const ids = ["home", ...SECTIONS.map((s) => s.id)];
    const inside = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) inside[e.isIntersecting ? "add" : "delete"](e.target.id);
      setCurrent(ids.findLast((id) => inside.has(id)));
    }, { rootMargin: "-50% 0px" });
    ids.forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, [page]);
  return page ? "progetti" : current;
}

// Titolo e fascia entrano quando la testata arriva sullo schermo: fino ad allora il CSS li tiene in pausa.
function useReveal(page) {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.dataset.seen = "";
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -20%" });
    document.querySelectorAll(".head, .contact").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);
}

// Punto annotato all'uscita, per ritrovarlo dopo una ricarica: il browser ci prova da sé, ma a pagina ancora
// vuota, prima di React. Se la memoria è bloccata si riparte dalla sezione, come da un link.
function savedY() {
  if (performance.getEntriesByType("navigation")[0]?.type === "navigate") return null;
  try { return sessionStorage.getItem(location.pathname); } catch { return null; }
}

// Arrivo da un link diretto o da un'altra pagina: si parte dalla sezione dell'indirizzo, altrimenti dall'alto.
// Dopo un «indietro» il punto in cui si era lo rimette il browser; dopo una ricarica, savedY.
function useArrival(page) {
  const shown = useRef(page);
  useEffect(() => {
    const leave = () => sessionStorage.setItem(location.pathname, window.scrollY);
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, []);
  useLayoutEffect(() => {
    const from = shown.current;
    shown.current = page;
    // Niente scorrimento morbido, né qui né nel browser: dopo un «indietro» rimette il punto dopo di noi, a volte solo
    // quando disegna il primo fotogramma. Perciò lo si riaccende al secondo.
    const { style } = document.documentElement;
    style.scrollBehavior = "auto";
    requestAnimationFrame(() => requestAnimationFrame(() => { style.scrollBehavior = ""; }));
    const y = from === page ? savedY() : null;
    if (y !== null) {
      window.scrollTo(0, y);
      return;
    }
    (document.getElementById(location.hash.slice(1)) ?? document.body).scrollIntoView();
    if (from === page) return;
    // Focus: gli screen reader annunciano la pagina nuova e il Tab riparte da lì; tornando alla home, dalla scheda da cui si era partiti.
    (document.querySelector(`main a[href="${from}"]`) ?? document.querySelector("main")).focus({ preventScroll: true });
  }, [page]);
}

// Angolo della tacca: stessa curva del Figma, dip portato da 25.5 a 26px per restare nitido.
function Corner({ right }) {
  return (
    <svg className={right ? "rail__corner rail__corner--r" : "rail__corner"} viewBox="0 0 42 28">
      <path d="M0 1C5.4 1 10.5 3.2 14.3 7L27.7 21C31.5 24.8 36.6 27 42 27" />
    </svg>
  );
}

// Linea della cornice. Quella in basso è la stessa capovolta dal CSS.
// Le 4 pastiglie corrispondono alle 4 sezioni: si accende quella in cui ci si trova.
function Rail({ side, current }) {
  return (
    <div className={`rail rail--${side}`} aria-hidden="true">
      {SECTIONS.map((s) => (
        <i key={s.id} className={s.id === current ? "pill is-on" : "pill"} />
      ))}
      <i className="rail__line" />
      <Corner />
      <i className="rail__flat" />
      <Corner right />
      <i className="rail__line" />
    </div>
  );
}

// Griglia, cornice e menu restano fermi, scorre solo <main>.
export default function Layout({ page, children }) {
  const current = useCurrent(page);
  const home = page ? "/" : ""; // da una pagina a parte, le sezioni stanno nella home
  usePointer();
  useReveal(page);
  useArrival(page);

  return (
    <>
      <div className="grid" aria-hidden="true" />

      <nav className="nav" aria-label="Sezioni">
        {SECTIONS.map((s, i) => (
          <Fragment key={s.id}>
            {i === 2 && <a className="nav__home" href={home || "#home"} aria-label="Home" aria-current={current === "home"}><i className="trio" /></a>}
            <a className="nav__link pick" href={`${home}#${s.id}`} aria-current={current === s.id}>{s.label}</a>
          </Fragment>
        ))}
      </nav>

      <main tabIndex={-1}>{children}</main>

      {/* coprono ciò che scorre fuori dalle linee, con la stessa griglia sopra */}
      <div className="grid grid--top" aria-hidden="true" />
      <div className="grid grid--bottom" aria-hidden="true" />
      <Rail side="top" current={current} />
      <Rail side="bottom" current={current} />
      {/* doppione del Home nel menu: comodo col mouse, nascosto a tastiera e screen reader */}
      <a className="mark" href={home || "#home"} tabIndex={-1} aria-hidden="true" aria-current={current === "home"}><i className="trio" /></a>
      <i className="cursor" aria-hidden="true" />
    </>
  );
}
