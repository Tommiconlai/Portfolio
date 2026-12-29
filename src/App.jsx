import { useSyncExternalStore } from 'react';
import Layout from './components/Layout';
import Hero from './pages/Hero';
import Profilo from './pages/Profilo';
import Percorso from './pages/Percorso';
import Progetti from './pages/Progetti';
import Contatti from './pages/Contatti';
import SiegeCore from './pages/SiegeCore';
import VectorPage from './pages/VectorPage';
import { experiences, education } from './data/profile';

// Le due pagine a parte. Ogni altro indirizzo è la home, con la sua sezione (#progetti).
const PAGES = { '#/progetti/siegecore': SiegeCore, '#/progetti/vector': VectorPage };

// popstate, non hashchange: arriva prima che il browser rimetta lo scorrimento. Così, tornando
// indietro, la home è già ridisegnata e si ritrova il punto esatto da cui si era partiti.
const subscribe = (onChange) => {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
};
const openPage = () => (location.hash in PAGES ? location.hash : null);

function App() {
  const page = useSyncExternalStore(subscribe, openPage);
  const Page = PAGES[page];

  return (
    <Layout page={page}>
      {Page ? <Page /> : (
        <>
          {/* il profilo sta dentro la hero: la foto è una sola e li accompagna tutti e due */}
          <Hero>
            <Profilo />
          </Hero>
          <Percorso id="esperienze" title="Esperienze" band="Dal 2015 a oggi" items={experiences} />
          <Percorso id="formazione" title="Formazione" band="Dal 2009 al 2025" items={education} />
          <Progetti />
          <Contatti />
        </>
      )}
    </Layout>
  );
}

export default App;
