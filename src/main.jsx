import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/pages.css'
import App from './App.jsx'

// Indirizzi di prima, quando ogni sezione era una pagina (#/profilo, #/stats…): i link già condivisi restano validi.
const MOVED = { stats: 'profilo', quests: 'esperienze', achievements: 'formazione', gallery: 'progetti' }
const hash = location.hash
  .replace(/\/$/, '')
  .replace('#/projects/', '#/progetti/')
  .replace(/^#\/(\w+)$/, (_, id) => `#${MOVED[id] ?? id}`)
if (hash !== location.hash) history.replaceState(null, '', hash)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
