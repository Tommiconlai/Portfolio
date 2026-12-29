# Handoff — Portfolio gabrieletomasso.it

> Riassunto per riprendere il lavoro in una chat nuova.
> Repo: `Tommiconlai/Portfolio` · branch di lavoro: `main` · **ogni push su `main` pubblica il sito** (`.github/workflows/deploy.yml`).

## Progetto

Portfolio personale di **Gabriele "Tommi" Tomasso** (`tommiconlai`): UI/UX designer, developer, game designer. **React 19 + Vite 7**, CSS puro, nessuna libreria: né router, né animazioni, né icone. Contenuti in italiano, hero in inglese.

È **una home a scorrimento verticale** (hero, profilo, esperienze, formazione, progetti, contatti) più **due pagine a parte**: SiegeCore e la vettorizzazione loghi.

Lo stile è la hero disegnata da Gabriele in Figma, portata in codice ed estesa a tutto il sito: file [Portfolio TG](https://www.figma.com/design/nMgfSTx3nbJIIU3a4OU5c8/Portfolio-TG?node-id=4066-2324), regole in `DESIGN.md`. Il vecchio game-HUD rosso resta nella storia git, fino a `c707aa9`.

## Architettura

```
src/
  address.js              # indirizzi: i vecchi (#/profilo, #/stats, #/projects/siegecore…) portati a quelli di oggi; home ↔ pagine a parte senza ricaricare
  App.jsx                 # la home, sezione per sezione; PAGES = le due pagine a parte
  data/pages.js           # pagine a parte: indirizzo, titolo e anteprima del link. Le legge anche vite.config.js
  data/profile.js         # TUTTI gli altri contenuti (identity, heroRole, contacts, skills, bio, experiences, education, projects, vectorWorks)
  components/
    Layout.jsx            # griglia di +, cornice, menu, cursore; sezione accesa, entrate dei titoli, punto di arrivo (useArrival)
    PageHead.jsx          # titolo a contorno nel riquadro + fascia; con page è una pagina a parte (h1)
    Portrait.jsx          # foto sdraiata a tre livelli, una sola per hero e profilo
    RotationDemo.jsx      # demo interattiva SiegeCore
  pages/
    Hero.jsx              # #home        entrata a battute (BEAT), nome che si riscrive al click; contiene Profilo
    Profilo.jsx           # #profilo     bio e skill
    Percorso.jsx          # #esperienze e #formazione (stesso elenco, dati diversi)
    Progetti.jsx          # #progetti    Game, Graphic, Website
    Contatti.jsx          # #contatti    fascia Contattami, GitHub, LinkedIn
    SiegeCore.jsx         # /progetti/siegecore    pagina a parte
    VectorPage.jsx        # /progetti/vector       pagina a parte
  styles/
    base.css              # token, griglia, cornice, menu, .sel/.pick, .band, impaginazione comune
    pages.css             # hero, profilo, elenchi, progetti, vettorizzazione, contatti
    siegecore.css         # case study + demo
  assets/
    hero/                 # foto, testa ritagliata e triangoli esportati dal Figma
    fonts/                # Inter 3.19 (OFL)
    graphic/              # lavori di grafica, ricavati dai PDF di Illustrator
    sites/                # screenshot 1280×800 dei siti nella sezione Website
```

## Come ci si muove nel sito

- **Sezioni**: sono ancore (`#progetti`), scorre il browser; `scroll-padding` le ferma sotto la cornice. Per aggiungerne una basta un `id`; per metterla anche nel menu, una riga in `SECTIONS` (`Layout.jsx`).
- **Pagine a parte**: una voce in `data/pages.js`, una riga in `PAGES` (`App.jsx`), `page` in `PageHead` e l'immagine 1200×630 in `public/`.
- **File per GitHub Pages**: risponde solo con file che esistono, quindi la build ne crea uno per pagina (`progetti/siegecore.html`, visibile anche senza `.html`) più `404.html`, che è la home: indirizzi sbagliati o con la barra finale passano da lì e li sistema `tidy` (`address.js`). Lo fa `pageFiles` in `vite.config.js`; se `index.html` perde un meta che le serve, la build si ferma.
- **Link interni**: un `<a href>` normale. `address.js` intercetta il clic e cambia pagina senza ricaricare; con Ctrl o in una nuova scheda si apre il file vero.
- **«Indietro» riporta al punto esatto**, e lo fa il browser. Tre accorgimenti da non togliere: ascoltare `popstate`, che arriva prima che il browser rimetta lo scorrimento; togliere `#sezione` dall'indirizzo che si lascia (`address.js`), perché con `#progetti` Chrome torna all'inizio della sezione; e lo scorrimento morbido spento per due fotogrammi (`useArrival`), altrimenti il ritorno è una corsa dall'alto.
- **Ricarica**: il punto lo rimette `savedY`, perché il browser ci prova quando React non ha ancora disegnato.
- Dopo aver toccato queste parti provare: scheda e indietro, menu da una pagina a parte, ricarica a metà pagina, un vecchio link (`/#/progetti/siegecore`).

## Da sapere prima di toccare il CSS

- **Hero**: `--u` vale 1px del Figma (1920×1080). Le misure in `pages.css` sono quelle del file moltiplicate per `--u`, quindi la composizione scala intera. Su telefono e tablet verticale il testo va sopra e la foto entra da destra, sotto.
- **Foto unica**: `.hero` contiene anche il profilo. Su desktop `.hero__stage` è `sticky` e la foto resta ferma mentre scorrono tutti e due; su telefono e tablet verticale sta solo nella hero.
- **Riquadro di selezione**: `.sel` sempre visibile, `.pick` su hover; con la tastiera diventa a linea piena ciano. `--out` è la distanza dal contenuto.
- **Entrata della hero**: `BEAT` in `Hero.jsx` è la scaletta, in battute da 50 ms, e finisce in `data-step`; il resto è CSS (`pages.css`, "entrata"). Nome e foto partono da `--from` (il quadratino). Se la foto tarda, i quadratini lampeggiano ad aspettarla, 3 secondi al massimo. Con movimento ridotto si vede subito tutto. Chi arriva direttamente a una sezione salta il saluto (`firstBeat`).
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
- Se la hero cambia, rifare `assets/sites/portfolio.webp` e `public/og-image.png` (1200×630, l'anteprima quando si condivide il link). Le pagine a parte hanno le loro, con titolo, fascia e un'immagine della pagina: `og-siegecore.png` e `og-vector.png`.

## Convenzioni

- Contenuti solo in `data/`, pagine = layout.
- Meta/SEO: la home usa quelli di `index.html` (OG + Twitter card); le due pagine a parte quelli di `data/pages.js`, scritti nel loro `.html` dalla build, perché chi fa l'anteprima di un link non esegue JavaScript. Navigando cambia solo il `<title>` (`App.jsx`).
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
- Logo GB: cliente, anno e richiesta, se si vuole una pagina dedicata. Oggi è una scheda senza link in `#progetti`.
- Nuove foto per il profilo: per ora hero e profilo condividono la stessa (`<Portrait />` in `Hero.jsx`).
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
