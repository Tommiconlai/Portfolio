import { contacts } from "../data/profile";

// Chiude la pagina.
function Contatti() {
  return (
    <section id="contatti" className="page contact" aria-label="Contatti">
      <a className="band contact__mail" href={contacts.email}>
        <span>Contattami</span>
        <span className="contact__address">{contacts.email.replace("mailto:", "")}</span>
      </a>
      {contacts.links.map((c) => (
        <a key={c.label} className="contact__link pick" href={c.href} target="_blank" rel="noopener noreferrer">
          {c.label}
        </a>
      ))}
    </section>
  );
}

export default Contatti;
