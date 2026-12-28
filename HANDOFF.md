# Handoff — Portfolio gabrieletomasso.it

> Riassunto per riprendere il lavoro in una chat nuova.
> Repo: `Tommiconlai/Portfolio` · branch di lavoro: `main` · **ogni push su `main` pubblica il sito** (`.github/workflows/deploy.yml`).

## Progetto

Portfolio personale di **Gabriele "Tommi" Tomasso** (`tommiconlai`): UI/UX designer, developer, game designer. SPA **React 19 + Vite 7** con `HashRouter` (react-router-dom 7), CSS puro, nessuna libreria di animazione o di icone. Contenuti in italiano, hero in inglese.

Lo stile è la hero disegnata da Gabriele in Figma, portata in codice ed estesa a tutte le pagine: file [Portfolio TG](https://www.figma.com/design/nMgfSTx3nbJIIU3a4OU5c8/Portfolio-TG?node-id=4066-2324), regole in `DESIGN.md`. Il vecchio game-HUD rosso resta nella storia git, fino a `c707aa9`.

## Architettura

```
src/
  App.jsx                 # rotte; MOVED = redirect dai vecchi indirizzi (/stats, /quests, /projects/siegecore…)
  data/profile.js         # TUTTI i contenuti (identity, heroRole, contacts, skills, bio, experiences, education, projects, vectorWorks)
  components/
    Layout.jsx            # shell persistente: griglia di +, cornice, menu nella tacca in basso, cursore; scrive --mx/--my
    PageHead.jsx          # titolo a contorno nel riquadro + fascia + <title>/<meta>
    Portrait.jsx          # foto sdraiata a tre livelli: hero e profilo
    ScrollToTop.jsx       # a ogni cambio pagina: torna in cima e dà il focus a <main>
    RotationDemo.jsx      # demo interattiva SiegeCore
  pages/
    Hero.jsx              # /            entrata a battute (BEAT), nome che si riscrive al click
    Profilo.jsx           # /profilo     bio, foto, skill, contatti
    Percorso.jsx          # /esperienze e /formazione (stesso elenco, dati diversi)
    Progetti.jsx          # /progetti    Game, Graphic, Website
    SiegeCore.jsx         # /progetti/siegecore
    VectorPage.jsx        # /progetti/vector
    NotFound.jsx          # tutto il resto
  styles/
    base.css              # token, griglia, cornice, menu, .sel/.pick, .band, impaginazione comune
    pages.css             # hero, profilo, elenchi, progetti, vettorizzazione
    siegecore.css         # case study + demo
  assets/
    hero/                 # foto, testa ritagliata e triangoli esportati dal Figma
    fonts/                # Inter 3.19 (OFL)
    graphic/              # lavori di grafica, ricavati dai PDF di Illustrator
    sites/                # screenshot 1280×800 dei siti nella sezione Website
```

## Da sapere prima di toccare il CSS

- **Hero**: `--u` vale 1px del Figma (1920×1080). Le misure in `pages.css` sono quelle del file moltiplicate per `--u`, quindi la composizione scala intera. Su telefono e tablet verticale il testo va sopra e la foto entra da destra, sotto.
- **Riquadro di selezione**: `.sel` sempre visibile, `.pick` su hover; con la tastiera diventa a linea piena ciano. `--out` è la distanza dal contenuto.
- **Entrata della hero**: `BEAT` in `Hero.jsx` è la scaletta, in battute da 50 ms, e finisce in `data-step`; il resto è CSS (`pages.css`, "entrata"). Nome e foto partono da `--from` (il quadratino). Se la foto tarda, i quadratini lampeggiano ad aspettarla, 3 secondi al massimo. Con movimento ridotto si vede subito tutto.
- **Easter egg**: quando il nome diventa l'alias, in fondo alla fascia compare `aliasRole` (`profile.js`). Su desktop la fascia si allunga; su telefono il posto è già riservato nel testo.
- **Banner** (`graphic/banner.webp`): le cifre del telefono sono segnaposto, non rigenerarlo tale e quale dal PDF.
- **Prova generale** (`data-step="caret"`): il riquadro del nome si anima una volta nel colore del fondo. Non toglierla: alla prima visita la scheda grafica impiega circa 0,15 s a preparare il tratteggio, e senza la prova l'apertura scatta.
- **Cursore** (`.cursor`): cerchio bianco con `mix-blend-mode: difference`, solo con mouse o trackpad. La freccia di sistema è nascosta, quindi ciò che si clicca deve essere un `<a>` o un `<button>`: è lì che il cerchio si allarga.
- **Intensità dei `+`**: `opacity: 0.3` su `.grid::before, .grid::after`, sopra a un tratto già al 20%.
- **Galleria di `/progetti/vector`**: per aggiungere un lavoro basta una riga in `vectorWorks` (`profile.js`) con `ratio` giusto; l'impaginazione si adatta. Usare immagini, non SVG: i vettoriali dei clienti non vanno resi scaricabili.
- **Copertura della cornice in due strisce** (`.grid--top`, `.grid--bottom`): con un solo elemento a tutto schermo e `clip-path`, Chrome a fine animazione perdeva il ritaglio e copriva la pagina. Non riunirle.
- **Inter 3.19 statica, non Google Fonts**: la versione variabile ha i contorni sovrapposti e, a solo tratto, A e R mostrano le linee interne.
- **La griglia si ferma sotto al testo** (`.page :is(p, h2, …)` ha il fondo pieno): senza, i + accesi dal mouse passano dietro alle parole.
- **La foto è allargata di circa il 14%** in orizzontale come nel Figma: è voluto.
- Se la hero cambia, rifare `assets/sites/portfolio.webp` e `public/og-image.png` (1200×630, l'anteprima quando si condivide il link).

## Convenzioni

- Contenuti solo in `data/profile.js`, pagine = layout.
- Meta/SEO: React 19 porta in `<head>` i `<title>`/`<meta>` scritti nelle pagine; fallback in `index.html` (OG + Twitter card).
- Niente CV in PDF: il portfolio fa da CV. Niente sell sheet di SiegeCore: avrebbe lo stesso contenuto della pagina.
- TODO reali marcati `// TODO [INPUT GABRIELE]` o `// TODO(gabriele):` — mai inventare quei contenuti.
- Commit in inglese, convenzionali.
- Nomi file asset **minuscoli**: il sito gira su Linux, **case-sensitive**; un import con maiuscole sbagliate funziona su Windows e si rompe online.
- `eslint.config.js` ignora `dist`, `.github/skills`, `.claude/skills` (skill vendored, non lintare).

## Documenti di design e skill

- `PRODUCT.md` (a chi serve e perché) e `DESIGN.md` (token e regole, formato Stitch), con il sidecar `.impeccable/design.json`.
- Il controllo automatico di impeccable segnala Inter come "font abusato", i raggi da 1–3px e i colori delle fazioni SiegeCore: vengono dal Figma e dai dati, sono voluti.
- Skill: `impeccable` in `.github/skills` (tracciata) e `.claude/skills` (ignorata); 13 taste-skill in `.agents/skills` (ignorate).

## TODO aperti (INPUT GABRIELE nel codice)

- Foto del playtest per "Processo di design": in arrivo ad aprile 2027.
- Logo GB: cliente, anno e richiesta, se si vuole una pagina dedicata. Oggi è una scheda senza link in `/progetti`.
- Nuove foto per il profilo: per ora c'è quella della hero (`<Portrait />` in `Profilo.jsx`).
- URL Behance: il profilo non è ancora pronto.
- In `src/assets` restano senza uso `just_me.jpg`, `me_alias.jpg` e i quattro `Logo-*.png`.

## Gotchas

- **Cache Vite vecchia dopo operazioni git** (checkout, revert, cherry-pick): `rm -rf node_modules/.vite` e riavvio del dev server.
- **`vite.config.js` rispetta `process.env.PORT`**: serve ai tool che assegnano la porta. Nessun effetto su `dev`/`build`/`deploy`.
- `gh` CLI **non installato**: niente PR da terminale (`winget install GitHub.cli`).
- `node_modules` e `dist/` **non più tracciati** (commit `b2dc825`). Prima facevano fallire `gh-pages` su Windows con `spawn ENAMETOOLONG`. Se ritorna: `rm -rf node_modules/.cache/gh-pages`.
- **PowerShell + `git commit -m`**: gli here-string con `"` o `()` interni si rompono (`pathspec did not match`). Usare `git commit -F <file>`.
- **Immagini**: `sharp` non è una dipendenza. Per lavori una tantum: `npm install sharp --no-save`, script, fine.

## Comandi

```bash
npm run dev      # dev server (porta 5173)
npm run build    # build produzione
npm run lint     # eslint
npm run deploy   # gh-pages da dist/, a mano (di norma basta il push su main)
```
