import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Hero from './pages/Hero';
import Profilo from './pages/Profilo';
import Percorso from './pages/Percorso';
import Progetti from './pages/Progetti';
import SiegeCore from './pages/SiegeCore';
import VectorPage from './pages/VectorPage';
import NotFound from './pages/NotFound';
import { experiences, education } from './data/profile';

// Indirizzi del vecchio sito: i link già condivisi restano validi.
const MOVED = {
  '/stats': '/profilo',
  '/quests': '/esperienze',
  '/achievements': '/formazione',
  '/gallery': '/progetti',
  '/projects/siegecore': '/progetti/siegecore',
  '/projects/vector': '/progetti/vector',
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
          <Route path="/profilo" element={<Profilo />} />
          <Route
            path="/esperienze"
            element={<Percorso title="Esperienze" band="Dal 2015 a oggi" items={experiences} description="Esperienze lavorative di Gabriele Tomasso: grafica, sviluppo e insegnamento." />}
          />
          <Route
            path="/formazione"
            element={<Percorso title="Formazione" band="Dal 2009 al 2025" items={education} description="Formazione di Gabriele Tomasso: sviluppo, game design e liceo scientifico." />}
          />
          <Route path="/progetti" element={<Progetti />} />
          <Route path="/progetti/siegecore" element={<SiegeCore />} />
          <Route path="/progetti/vector" element={<VectorPage />} />
          {Object.entries(MOVED).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
