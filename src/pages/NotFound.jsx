import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";

function NotFound() {
  return (
    <div className="page">
      <PageHead title="404" band="Pagina non trovata" description="Pagina non trovata." />
      <p className="lead">L'indirizzo richiesto non esiste o è stato spostato.</p>
      <Link className="cta" to="/">Torna alla home</Link>
    </div>
  );
}

export default NotFound;
