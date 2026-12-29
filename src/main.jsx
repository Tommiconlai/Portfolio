import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/pages.css'
import App from './App.jsx'

// Indirizzi di prima, quando ogni sezione era una pagina (#/profilo, #/stats…): i link già condivisi restano validi.
// La home sta senza #: sia arrivando dal vecchio #/, sia tornandoci con i triangoli (#home).
const MOVED = { stats: 'profilo', quests: 'esperienze', achievements: 'formazione', gallery: 'progetti' }
const tidyAddress = () => {
  const hash = location.hash
    .replace(/\/$/, '')
    .replace('#/projects/', '#/progetti/')
    .replace(/^#\/(\w+)$/, (_, id) => `#${MOVED[id] ?? id}`)
    .replace(/^#(home)?$/, '')
  const url = location.origin + location.pathname + location.search + hash
  if (url !== location.href) history.replaceState(null, '', url)
}
tidyAddress()
window.addEventListener('hashchange', tidyAddress)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
