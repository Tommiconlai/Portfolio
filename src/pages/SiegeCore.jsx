import PageHead from "../components/PageHead";
import RotationDemo from "../components/RotationDemo";
import * as siegecore from "../assets/siegecore";
import "../styles/siegecore.css";

const {
    attaccoAutomatico,
    aumentoForza,
    aumentoVelocita,
    congelamento,
    cura,
    danneggiamento,
    esplosione,
    pesca,
    rangeAzione,
    schivata,
    segnalinoScudo,
    stordimento,
    card,
    playerBoard,
    structureCard,
    leaderCard,
    iconsWhite,
} = siegecore;

const EFFECT_ICONS = [
    { src: congelamento, label: "Congela" },
    { src: danneggiamento, label: "Danno" },
    { src: cura, label: "Cura" },
    { src: stordimento, label: "Stun" },
    { src: aumentoForza, label: "Buff POW" },
    { src: aumentoVelocita, label: "Buff Mov" },
    { src: schivata, label: "Schivata" },
    { src: esplosione, label: "Esplosione" },
    { src: attaccoAutomatico, label: "Attacco auto" },
    { src: rangeAzione, label: "Range" },
    { src: pesca, label: "Pesca" },
    { src: segnalinoScudo, label: "Scudo" },
];

// TODO(gabriele): colori esatti delle 4 fazioni. Frost = ciano (noto dalle carte),
// gli altri tre sono segnaposto in attesa dei valori reali.
const FACTIONS = [
    { name: "RINNOVO", color: "#3fd97a", desc: "Proteggi e cura: porta le tue unità a destinazione, vive." },
    { name: "FROST", color: "#00cfff", desc: "Congela e rallenta: controlla il campo finché il nemico non può più muoversi." },
    { name: "INGRANAGGIO", color: "#f0962d", desc: "Danneggia tutto, anche te stesso: ogni rotazione è un'opportunità." },
    { name: "CYBERPUNK", color: "#b14cff", desc: "Il potenziale di tutte le fazioni, bloccato: sblocca gli effetti con l'Impianto." },
];

const GALLERY = [
    { src: leaderCard, label: "Carta leader" },
    { src: card, label: "Carta unità" },
    { src: structureCard, label: "Struttura" },
    { src: playerBoard, label: "Plancia" },
];

function SiegeCore() {
    return (
        <div className="page">
            <PageHead
                title="SiegeCore"
                band="Il danno non uccide. Disorienta."
                description="SiegeCore: gioco da tavolo strategico in cui la salute di un'unità è il suo orientamento. Case study di game design, identità visiva e iconografia di Gabriele Tomasso."
            />
            <meta property="og:title" content="SiegeCore — Il danno non uccide. Disorienta." />
            <meta property="og:description" content="Gioco da tavolo strategico 2–4 giocatori: ogni danno ruota la carta di 90° cambiando le sue mosse. Case study di game e graphic design." />

            {/* ───────── INTRO + DEMO ───────── */}
            <section className="siege-intro">
                <div className="siege-intro__text">
                    <p className="lead">
                        SiegeCore è un gioco da tavolo di strategia per 2 o 4 giocatori. Le unità non hanno
                        punti vita: la loro salute è il loro orientamento.
                    </p>
                    <p>
                        Ogni danno ruota la carta di 90°, cambiando le direzioni in cui può muoversi — e a
                        volte ferire le proprie unità è la mossa che apre la strada alla vittoria. Ho
                        progettato il sistema di gioco, l'identità visiva, le carte e l'intero set di
                        iconografia degli effetti.
                    </p>
                    <p>
                        Game design · Graphic design · Iconografia — Progetto personale
                    </p>
                    <ul className="siege-facts">
                        <li>2–4 giocatori</li>
                        <li>13+</li>
                        <li>15–60 min</li>
                    </ul>
                </div>

                <div className="siege-demo">
                    <h2>La meccanica di rotazione</h2>
                    <p>Prova tu: ogni danno ruota l'unità e cambia le caselle che può raggiungere.</p>
                    <RotationDemo cardImage={card} />
                </div>
            </section>

            {/* ───────── LE QUATTRO FAZIONI ───────── */}
            <section className="block">
                <h2>Le quattro fazioni</h2>
                <dl className="factions">
                    {FACTIONS.map((f) => (
                        <div className="faction" key={f.name} style={{ "--faction": f.color }}>
                            <dt>{f.name}</dt>
                            <dd>{f.desc}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* ───────── IL PROCESSO DI DESIGN ───────── */}
            <section className="block">
                <h2>Il processo di design</h2>
                <div className="process">
                    <article>
                        {/* TODO(gabriele): foto del playtest o del prototipo fisico. Intanto: gli stati di un'unità. */}
                        <div className="process__media process__media--turns">
                            {[0, 90, 180].map((deg) => (
                                <img key={deg} src={card} alt="" style={{ rotate: `${deg}deg` }} />
                            ))}
                        </div>
                        <h3>Sistema di gioco</h3>
                        <p>
                            Dalla meccanica di rotazione al bilanciamento di quattro fazioni asimmetriche.
                            Iterato a tavolino e in playtest sul circuito IDEAG.
                        </p>
                    </article>

                    <article>
                        <div className="process__media">
                            <img src={iconsWhite} alt="Set completo delle icone effetto" loading="lazy" />
                        </div>
                        <h3>Iconografia</h3>
                        <p>
                            Un set di ~20 icone effetto (Congela, Frostbite, Hacking, Nerf, Stun, Impianto…)
                            progettato per restare leggibile a dimensione segnalino e in quattro orientamenti.
                        </p>
                    </article>

                    <article>
                        <div className="process__media">
                            <img src={playerBoard} alt="Plancia di gioco modulare" loading="lazy" />
                        </div>
                        <h3>Sistema carte e plancia</h3>
                        <p>
                            Layout della carta leggibile in ogni rotazione; plancia modulare 6×6 con quattro
                            plance giocatore 1×6 che si agganciano ai lati.
                        </p>
                    </article>
                </div>
            </section>

            {/* ───────── ICONOGRAFIA COMPLETA ───────── */}
            <section className="block">
                <h2>Set di iconografia</h2>
                <ul className="icons">
                    {EFFECT_ICONS.map((ic) => (
                        <li className="pick" key={ic.label}>
                            <img src={ic.src} width="200" height="200" alt="" loading="lazy" />
                            {ic.label}
                        </li>
                    ))}
                </ul>
            </section>

            {/* ───────── GALLERIA COMPONENTI ───────── */}
            <section className="block">
                <h2>Galleria componenti</h2>
                <div className="parts">
                    {GALLERY.map((g) => (
                        <figure className="pick" key={g.label}>
                            <img src={g.src} alt={g.label} loading="lazy" />
                            <figcaption>{g.label}</figcaption>
                        </figure>
                    ))}
                    <p className="parts__note">
                        Le illustrazioni del prototipo sono placeholder generati con AI; l'identità visiva, il
                        layout delle carte e l'iconografia sono progettati a mano.
                    </p>
                </div>
            </section>

            {/* ───────── STATO + CTA ───────── */}
            <section className="block">
                <p className="lead">
                    Regolamento v1.0 completo · Playtestato in cieco (circuito IDEAG) · In cerca di editore
                </p>
                {/* TODO(gabriele): caricare /assets/Siegecore_SellSheet_IT.pdf e mostrare il bottone.
                    Finché il PDF non esiste, il bottone resta nascosto (niente link rotti). */}
                <a className="cta" href="mailto:tomasso.job@gmail.com?subject=SiegeCore">
                    Contattami
                </a>
            </section>
        </div>
    );
}

export default SiegeCore;
