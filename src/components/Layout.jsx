import { Fragment, useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const PAGES = [
  { to: "/profilo", label: "Profilo" },
  { to: "/esperienze", label: "Esperienze" },
  { to: "/formazione", label: "Formazione" },
  { to: "/progetti", label: "Progetti" },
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

// Angolo della tacca: stessa curva del Figma, dip portato da 25.5 a 26px per restare nitido.
function Corner({ right }) {
  return (
    <svg className={right ? "rail__corner rail__corner--r" : "rail__corner"} viewBox="0 0 42 28">
      <path d="M0 1C5.4 1 10.5 3.2 14.3 7L27.7 21C31.5 24.8 36.6 27 42 27" />
    </svg>
  );
}

// Linea della cornice. Quella in basso è la stessa capovolta dal CSS.
// Le 4 pastiglie corrispondono alle 4 pagine: si accende quella aperta.
function Rail({ side, current }) {
  return (
    <div className={`rail rail--${side}`} aria-hidden="true">
      {PAGES.map((p, i) => (
        <i key={p.to} className={i === current ? "pill is-on" : "pill"} />
      ))}
      <i className="rail__line" />
      <Corner />
      <i className="rail__flat" />
      <Corner right />
      <i className="rail__line" />
    </div>
  );
}

// Shell persistente: griglia, cornice e menu restano fermi, cambia solo <main>.
export default function Layout() {
  const { pathname } = useLocation();
  const current = PAGES.findIndex((p) => pathname.startsWith(p.to));
  usePointer();

  return (
    <>
      <div className="grid" aria-hidden="true" />

      <nav className="nav" aria-label="Pagine">
        {PAGES.map((p, i) => (
          <Fragment key={p.to}>
            {i === 2 && <NavLink className="nav__home" to="/" aria-label="Home"><i className="trio" /></NavLink>}
            <NavLink className="nav__link pick" to={p.to}>{p.label}</NavLink>
          </Fragment>
        ))}
      </nav>

      {/* key: ogni rotta rimonta e rigioca l'entrata */}
      <main key={pathname} tabIndex={-1}>
        <Outlet />
      </main>

      {/* coprono ciò che scorre fuori dalle linee, con la stessa griglia sopra */}
      <div className="grid grid--top" aria-hidden="true" />
      <div className="grid grid--bottom" aria-hidden="true" />
      <Rail side="top" current={current} />
      <Rail side="bottom" current={current} />
      {/* doppione del Home nel menu: comodo col mouse, nascosto a tastiera e screen reader */}
      <NavLink className="mark" to="/" tabIndex={-1} aria-hidden="true"><i className="trio" /></NavLink>
      <i className="cursor" aria-hidden="true" />
    </>
  );
}
