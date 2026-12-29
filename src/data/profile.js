// CONTENUTI PORTFOLIO

import lbwy from "../assets/LBWY.png";
import cube from "../assets/CubeInvaders.png";
import dlac from "../assets/DLnC.png";
import siegecore from "../assets/siegecore_logo.png";
import ideacasa from "../assets/ideacasa_logo.png";
import pro_danza from "../assets/progetto_danza_logo.png";
import velvet from "../assets/velvetsin_logo.png";
import decibel from "../assets/graphic/decibel.webp";
import beverly from "../assets/graphic/beverly.webp";
import stemma from "../assets/graphic/stemma.webp";
import robycar from "../assets/graphic/robycar.webp";
import banner from "../assets/graphic/banner.webp";
import gb from "../assets/graphic/gb.webp";
import sitePortfolio from "../assets/sites/portfolio.webp";
import siteChillart from "../assets/sites/chillart.webp";
import siteProxodon from "../assets/sites/proxodon.webp";

export const identity = {
  name: 'Gabriele Tomasso',
  alias: "tommiconlai",
  roles: ["UI/UX Designer", "Developer", "Game Designer"],
  location: "Cinisello Balsamo, IT",
};

// fascia della hero: in inglese come nel Figma
export const heroRole = "Web, game, graphic & UI/UX designer + developer";
export const aliasRole = "Gamer"; // easter egg: compare in fondo al ruolo quando il nome diventa l'alias

export const contacts = {
  email: "mailto:tomasso.job@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/tommiconlai" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gabrieletomasso/" },
  ],
};

export const skills = [
  { group: "Design", items: ["Figma", "Illustrator", "InDesign", "Photoshop", "Premiere"] },
  { group: "Sviluppo", items: ["HTML/CSS", "JavaScript", "React", "Node.js", "Java", "Python"] },
  { group: "Game / 3D", items: ["Unity 3D", "C#"] },
  { group: "Soft skills", items: ["Problem Solving", "Creatività", "Ideazione", "Concentrazione", "Attitudine positiva", "Ricerca"] },
];

export const bio = [
  "UI/UX designer e sviluppatore front-end con un background in game design. Lavoro al confine tra estetica e codice: progetto interfacce in Figma e le porto in produzione con React senza passaggi di consegna intermedi.",
  "La mia esperienza recente include uno stage in AI generativa e agenti n8n presso NewMediaADV, oltre ad anni di formazione in grafica e game design.",
  "Ogni progetto nasce con un occhio alla user experience e l'altro alla pulizia del codice.",
];

export const experiences = [
  {
    title: "Freelance Graphic Designer",
    date: "in corso",
    bullets: ["Progetti web e grafici per clienti", "Identità visive e UI/UX"],
  },
  {
    title: "Barista",
    org: "Edelweiss Bar",
    date: "Mar 2026 - Giu 2026",
    bullets: ["Servizio clienti", "Gestione cassa e postazione"],
  },
  {
    title: "Developer Intern",
    org: "NewMediaADV - Milano",
    date: "Mag 2025 - Lug 2025",
    bullets: [
      "Sviluppo tool AI per scraping email a scopo marketing",
      "Agenti AI tramite tecnologia n8n",
      "Ricerca su novità e applicazioni pratiche AI",
    ],
  },
  {
    title: "Junior Graphic Designer",
    org: "Il Pertini Centro Culturale - Cinisello Balsamo",
    date: "Mag 2023 - Mag 2024",
    bullets: [
      "Materiale grafico/digitale per oltre 30 eventi",
      "Organizzazione eventi",
      "Helpdesk biblioteca",
    ],
  },
  {
    title: "Docente Corso Base Unity",
    org: "Biblioteca Il Pertini (CSBNO) - Cinisello Balsamo",
    date: "Gen 2023 - Feb 2023",
    bullets: [
      "Corso introduttivo a Unity per principianti",
      "Progettazione e svolgimento delle lezioni",
    ],
  },
  {
    title: "Esperienze precedenti",
    org: "Albertin Alcide snc / Centro ortopedico COR",
    date: "Set 2015 - Apr 2019",
    bullets: [
      "Operaio metalmeccanico magazziniere (2016–2019)",
      "Inventarista (2015)",
    ],
  },
];

export const education = [
  { title: "IFTS Developer", org: "ITS Angelo Rizzoli - Milano", date: "2024 - 2025" },
  { title: "Corso Game Design", org: "Event Horizon School - Milano", date: "2019 - 2022" },
  { title: "Diploma Liceo Scientifico Biologico", org: "Cinisello Balsamo", date: "2009 - 2014" },
];

export const projects = {
  Game: [
    { title: "SiegeCore", role: "Game Design", tools: "Game Design, Illustrator, Photoshop, Figma", image: siegecore, link: "#/progetti/siegecore", desc: "Gioco da tavolo in cui la salute di un'unità è il suo orientamento: ogni danno la ruota di 90°." },
    { title: "Lost But With You", role: "Game Dev / Grafica", tools: "Unity, C#, Figma, Adobe", image: lbwy, link: "https://eventhorizonschool.itch.io/lost-but-with-you", desc: "Un cane viaggia in un mondo spirituale per rincontrare il suo padrone in un 2D puzzle platformer." },
    { title: "Cube Invaders", role: "Game Dev / Grafica", tools: "Unity, C#, Figma, Adobe", image: cube, link: "https://eventhorizonschool.itch.io/cube-invaders", desc: "Proteggi il tuo pianeta cubo di Rubik in questo tower defense spaziale." },
    { title: "Daemons Love and Carnage", role: "Game Dev / Grafica", tools: "Unity, C#, Figma, Adobe", image: dlac, link: "https://eventhorizonschool.itch.io/daemons-love-and-carnage", desc: "Un demone che diventa una spada, tanti cattivoni da picchiare e una sottotrama amorosa." },
  ],
  // ratio = larghezza / altezza dell'immagine: nella stessa riga vengono alte uguali
  Graphic: [
    { title: "Vettorizzazione loghi", role: "Graphic Design", tools: "Adobe Illustrator, Photoshop", image: pro_danza, ratio: 1.58, link: "#/progetti/vector", desc: "Ridisegno e vettorizzazione di loghi e grafiche, partendo da immagini a bassa risoluzione." },
    { title: "Logo GB", role: "Graphic Design", tools: "Adobe Illustrator", image: gb, ratio: 2.28, desc: "Le iniziali G e B: la G è un cavo con la spina, la B nasce da un fulmine. In verde e in blu." },
  ],
  Website: [
    { title: "Portfolio React", role: "Web Dev / Design", tools: "React, Vite, CSS", image: sitePortfolio, link: "https://gabrieletomasso.it", desc: "Questo portfolio: SPA React disegnata in Figma." },
    { title: "Chillart Studio", role: "Web Dev / Design", tools: "React, Vite, CSS", image: siteChillart, link: "https://chillartstudio.it", desc: "Sito vetrina per studio creativo." },
    { title: "Proxodon", role: "Web Dev / Design", tools: "React, Vite, CSS", image: siteProxodon, link: "https://proxodon.com", desc: "Tool per impaginare PDF di carte da gioco pronte per la stampa." },
  ],
};

// Galleria di #/progetti/vector. light = su foglio chiaro: loghi scuri o con il fondo bianco.
export const vectorWorks = [
  { name: "Progetto Danza", image: pro_danza, ratio: 1.58, alt: "Scritta a mano bianca e magenta, con una ballerina che salta tra nastri al vento" },
  { name: "Decibel Clandestino, podcast e radio", image: decibel, ratio: 2, light: true, alt: "Microfono verde su una macchia nera e scritta gialla a pennello, nelle versioni Podcast e Radio" },
  { name: "Ideacasa, servizi immobiliari", image: ideacasa, ratio: 3.95, light: true, alt: "Casa stilizzata in un cerchio rosso, accanto alla scritta Ideacasa" },
  { name: "Beverly, ristorante con pizza", image: beverly, ratio: 1, light: true, alt: "Scritta Beverly in stile déco dentro una cornice di riccioli e foglie" },
  { name: "Stemma per anello", image: stemma, ratio: 1, light: true, alt: "Stemma araldico al tratto: elmo con corona, fogliame e scudo con una corazza" },
  { name: "RobyCAR, carrozzeria e autofficina", image: robycar, ratio: 3.484, alt: "Scritta RobyCAR in corsivo rosso con bordo bianco" },
  { name: "Velvet Sin Agency, booking e management", image: velvet, ratio: 1.9, alt: "Scritta Velvet effetto metallo e Sin in rosso, con due corna" },
  { name: "Banner Ns Private Collection, 200×60 cm", image: banner, ratio: 3.333, light: true, alt: "Banner immobiliare bianco e marrone, con il profilo di due case al tratto" },
];
