import { pages } from './data/pages'

// Gli indirizzi validi sono /, /#sezione e quelli di data/pages.js. tidy ci riporta gli altri: i link già condivisi,
// di quando ogni sezione era una pagina (#/profilo, #/stats, #/projects/siegecore), e quelli scritti a metà (/progetti/).
const SECTION_OF = {
  profilo: 'profilo', stats: 'profilo',
  esperienze: 'esperienze', quests: 'esperienze',
  formazione: 'formazione', achievements: 'formazione',
  progetti: 'progetti', gallery: 'progetti', projects: 'progetti',
}

function tidy() {
  const { origin, pathname, search, hash, href } = location
  const old = hash.startsWith('#/')
  const [name, ...rest] = (old ? hash.slice(1) : pathname).split('/').filter(Boolean)
  const id = SECTION_OF[name]
  const page = `/${id}/${rest.join('/')}`
  const section = id ? `#${id}` : old || name || hash === '#home' ? '' : hash
  const url = origin + (page in pages ? page + search : `/${search}${section}`)
  if (url !== href) history.replaceState(null, '', url)
}

export const openPage = () => (location.pathname in pages ? location.pathname : null)

export function subscribe(onChange) {
  const off = new AbortController()
  const on = { signal: off.signal }

  // popstate arriva prima che il browser rimetta lo scorrimento: tornando indietro, la home è già ridisegnata
  // e si ritrova il punto esatto da cui si era partiti.
  window.addEventListener('popstate', onChange, on)
  window.addEventListener('hashchange', () => { tidy(); onChange() }, on)

  // Tra la home e le pagine a parte si passa senza ricaricare. Sezioni, altri siti e nuove schede: fa il browser.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a')
    if (a?.origin !== location.origin || a.target || a.pathname === location.pathname) return
    if (a.pathname !== '/' && !(a.pathname in pages)) return
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    // Via #sezione dall'indirizzo che si lascia: altrimenti, con «indietro», Chrome torna all'inizio della sezione
    // e non alla scheda da cui si era partiti.
    history.replaceState(null, '', location.pathname + location.search)
    history.pushState(null, '', a.href)
    onChange()
  }, on)

  return () => off.abort()
}

tidy()
