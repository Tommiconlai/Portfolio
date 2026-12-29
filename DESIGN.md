---
name: Portfolio Gabriele Tomasso
description: Una tavola di lavoro Figma — griglia di +, cornice chiara, riquadri di selezione, un solo ciano su quasi nero.
colors:
  bg: "#111111"
  ink: "#f1f1f1"
  ink-2: "#b8b8b8"
  cyan: "#6ae4e4"
  media-black: "#000000"
  cursor-white: "#ffffff"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "min(6rem, (100vw - 2 * pad) / (letters * 0.68))"
    fontWeight: 500
    lineHeight: 1.0625
    letterSpacing: "-0.0085em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.5vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "normal"
rounded:
  none: "0px"
  line: "1px"
  pill: "3px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "clamp(4rem, 12vh, 7.5rem)"
components:
  band:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.bg}"
    rounded: "{rounded.none}"
    padding: "0.3125em"
  nav-link:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 11px"
  nav-link-active:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 11px"
  cta:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.bg}"
    rounded: "{rounded.none}"
    padding: "0.6em 1em"
  pill:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    width: "28px"
    height: "9px"
---

# Design System: Portfolio Gabriele Tomasso

## 1. Overview

**Creative North Star: "La tavola di lavoro"**

Il sito è un file di design aperto. Il fondo è la griglia della tavola, il titolo è un oggetto selezionato con le sue maniglie, l'elemento sotto il mouse riceve lo stesso riquadro. Chi guarda vede insieme il lavoro e lo strumento con cui è fatto.

La fonte è la hero disegnata da Gabriele in Figma ("Portfolio TG", 1920×1080): le misure in codice sono quelle del file. Il resto del sito usa solo gli elementi già presenti lì: una home a scorrimento verticale, più due pagine per i progetti da raccontare per esteso.

**Caratteristiche:**
- Fondo quasi nero `#111`, un solo tono chiaro `#F1F1F1`, un solo colore: il ciano `#6AE4E4`.
- Griglia di `+` ogni 63px, appena visibile; quelli vicini al mouse si accendono in ciano.
- Cornice da 2px con una tacca sopra e una sotto. Quella sotto contiene il menu.
- Titoli a solo contorno, dentro un riquadro di selezione tratteggiato.
- Fasce ciano piene che escono sempre dal bordo sinistro dello schermo.
- Cursore a cerchio che rende in negativo ciò che ha sotto.

## 2. Colors

Quasi nero, quasi bianco e una sola tinta.

### Primary
- **Ciano** (`#6AE4E4`): contorno dei titoli, fasce, maniglie dei riquadri, voce di menu attiva, bottoni, focus. Sul fondo ha contrasto 12:1, in entrambi i versi.

### Neutral
- **Fondo** (`#111111`): tutta la pagina. Non ci sono pannelli più chiari sopra.
- **Chiaro** (`#F1F1F1`): testo principale, cornice, pastiglie, triangoli, tratteggio dei riquadri. Al 22% i filetti tra le righe, al 6% la griglia.
- **Testo secondario** (`#B8B8B8`): descrizioni, date, didascalie (9.5:1).
- **Nero pieno** (`#000000`): solo dietro alle immagini che hanno già il fondo nero.
- **Bianco pieno** (`#FFFFFF`): solo nel cursore, dove serve a ottenere il negativo esatto.

### Named Rules
**Un solo colore.** Se una schermata chiede un secondo accento, la risposta è dimensione, peso o spazio. Fanno eccezione i colori che appartengono ai contenuti: le quattro fazioni di SiegeCore, i loghi, gli screenshot.

## 3. Typography

**Font unico:** Inter 3.19, pesi 400 e 500, servito dal sito (`src/assets/fonts`). È la versione usata nel Figma; quella variabile di Google Fonts mostra linee interne nei titoli a solo contorno.

### Hierarchy
- **Display** (500, solo contorno, maiuscolo): nome nella hero e titolo di ogni sezione. Il tratto è lo 0.0234em, cioè 3px a 128px. Il corpo si adatta alla parola più lunga, così il titolo non esce mai dallo schermo.
- **Headline** (400, maiuscolo): titoli dentro le sezioni (Game, Graphic, Website) e capitoli delle pagine progetto.
- **Title** (500, 1.5rem): progetti, righe, colonne.
- **Body** (400, 1.125rem, interlinea 1.55): testo, al massimo 58–60 caratteri per riga.
- **Label** (400, 15px): voci del menu.

### Named Rules
**Il contorno è per i titoli.** Un solo titolo a contorno per sezione. Sotto i 30px il testo è sempre pieno.

## 4. Elevation

Nessuna ombra, nessun bagliore, nessuna sfumatura. L'unica profondità è l'ordine dei livelli: griglia, contenuto, cornice. Il contenuto che scorre passa sotto le linee e sparisce.

## 5. Components

### Riquadro di selezione (`.sel`, `.pick`)
Tratteggio chiaro da 1px con quattro maniglie ciano da 6px, a cavallo del bordo.
- `.sel`: sempre visibile. Titolo di sezione, nome nella hero, viso nella foto.
- `.pick`: compare sull'elemento sotto il mouse. Progetti, righe, icone, carte.
- **Focus da tastiera:** lo stesso riquadro, a linea piena ciano.
- `--out` è la distanza dal contenuto: 3px, oppure 0.75rem attorno alle immagini.

### Fascia (`.band`)
Ciano pieno, testo `#111` maiuscolo, attaccata al bordo sinistro dello schermo. Sta sotto al titolo e, in fondo alla home, regge il link "Contattami". Nel case study SiegeCore prende il colore di ogni fazione.

### Cornice e menu
Due linee identiche, quella in basso capovolta. Le quattro pastiglie corrispondono alle quattro sezioni del menu: si accende, insieme alla voce, quella al centro dello schermo. Nelle pagine progetto resta accesa Progetti. Il menu sta nella tacca in basso, con i triangoli al centro che riportano alla hero. Nella hero i triangoli, sopra e sotto, sono ciano. Su telefono la tacca si stringe attorno ai triangoli e le voci si dividono la larghezza.

### Schede progetto
Immagine e testo senza contenitore. Le immagini Graphic, e la galleria dei lavori vettorizzati, hanno la stessa altezza in ogni riga e larghezza proporzionale; i loghi scuri stanno su un foglio `#F1F1F1`. SiegeCore apre la sezione a tutta larghezza, con il testo allineato in alto all'immagine.

### Bottoni
Rettangoli ciano pieni o a filo ciano, senza raggio. In hover diventano chiari.

### Foto (`Portrait`)
Sdraiata, entra dal bordo destro. Tre livelli: foto, riquadro sul viso, testa ritagliata sopra il riquadro. Una sola per hero e profilo: su desktop resta ferma mentre il testo scorre; su telefono sta solo nella hero.

### Cursore (`.cursor`)
Cerchio da 2.75rem centrato sul puntatore, che sostituisce la freccia: rende in negativo ciò che ha sotto. Si allarga di una volta e mezza su link e bottoni, al posto della manina. Solo con mouse o trackpad.

### Movimento
- Apertura del sito: le linee della cornice si aprono dal centro.
- Entrata delle sezioni, quando il titolo arriva sullo schermo: il riquadro si traccia da angolo ad angolo, la fascia scivola dal bordo.
- Il menu scorre fino alla sezione. Verso una pagina progetto e ritorno si passa di netto, e si ritrova il punto da cui si era partiti.
- Entrata della hero, circa 3 secondi: solo la cornice; cursore ciano; «Hi there» battuto a macchina, con due segni in codice ciano che diventano lettere; «I’m» e un quadratino ciano; il quadratino si apre nel riquadro del nome e, insieme, un secondo si apre sulla foto; per ultima la fascia.
- Il quadratino sono le quattro maniglie sovrapposte: aprendosi, ognuna va al suo angolo.
- Interazione: il nome si cancella e si riscrive (Gabriele / Tommiconlai) e il riquadro si adatta; con Tommiconlai in fondo alla fascia compare GAMER, a colori invertiti; la griglia risponde al mouse.
- Curva unica: `cubic-bezier(0.16, 1, 0.3, 1)`. Con `prefers-reduced-motion` tutto è immediato.

## 6. Do's and Don'ts

### Do:
- **Do** partire dagli elementi del Figma prima di inventarne altri.
- **Do** far partire testo e fascia dalla stessa verticale (`--pad`).
- **Do** dare il fondo pieno al testo che sta sulla griglia.
- **Do** mantenere il contrasto AA: testo secondario non più scuro di `#B8B8B8`.

### Don't:
- **Don't** aggiungere un secondo colore di interfaccia.
- **Don't** usare schede con bordo e fondo, ombre, bagliori o sfumature.
- **Don't** arrotondare gli angoli: fanno eccezione solo le pastiglie (3px) e le estremità delle linee.
- **Don't** usare il riquadro come decorazione: indica sempre un oggetto selezionato o puntato.
