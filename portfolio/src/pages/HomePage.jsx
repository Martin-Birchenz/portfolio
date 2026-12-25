import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";

const PRINCIPALES = [
  {
    nombre: "GestoCar",
    para: "Para talleres mecánicos",
    texto:
      "Desde que entra el auto hasta que lo cobrás: trabajos, presupuestos que el cliente acepta desde el celular, stock, caja y factura electrónica.",
    imagen: "/sistemas/gestocar.webp",
    url: "https://gestocar.mbsoftware.com.ar/promo",
  },
  {
    nombre: "GestorMayorista",
    para: "Para distribuidoras y mayoristas",
    texto:
      "Del pedido al cobro: preventa en el celular aun sin señal, depósito, reparto, cheques, cuentas corrientes, factura electrónica y rentabilidad.",
    imagen: "/sistemas/gestormayorista.webp",
    url: "https://gestormayorista.mbsoftware.com.ar",
  },
];

const OTROS = [
  {
    nombre: "SportCore",
    para: "Para clubes",
    texto: "Socios, cuotas con Mercado Pago, carnet digital y turnos de canchas.",
    url: "https://sportcore.mbsoftware.com.ar",
  },
  {
    nombre: "Ecommerce",
    para: "Para comercios",
    texto: "Tu tienda online con catálogo, stock y pedidos por WhatsApp.",
    url: "https://ecommerce.mbsoftware.com.ar/t/demo",
  },
  {
    nombre: "AgroGestión",
    para: "Para el campo · en desarrollo",
    texto: "Rodeos, potreros, campañas y pesaje con balanza electrónica.",
    url: "https://agrogestion.mbsoftware.com.ar",
  },
];

const PASOS = [
  ["Nos contás cómo trabajás", "Por WhatsApp o videollamada. Sin cargo."],
  ["Lo ves funcionando", "Te mostramos el sistema con ejemplos parecidos a los tuyos."],
  ["Lo dejamos listo", "Pasamos tus datos desde Excel y te enseñamos a usarlo."],
  ["Seguimos ahí", "Hablás directo con quien hace el sistema."],
];

const whatsapp = (texto) =>
  `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

export default function HomePage() {
  const consulta = whatsapp(
    "Hola Martín, vi la página de MB Software y me gustaría conversar sobre un sistema para mi negocio.",
  );

  return (
    <div className="mb-canvas text-light min-vh-100 d-flex flex-column">
      <nav className="mb-navbar sticky-top py-3" aria-label="Principal">
        <div className="container d-flex align-items-center justify-content-between gap-3">
          <a
            href="#inicio"
            className="fw-bold brand-hover d-flex align-items-center gap-2 text-white text-decoration-none"
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-2 bg-primary text-white fw-bold"
              style={{ width: "32px", height: "32px", fontSize: "0.85rem" }}
              aria-hidden="true"
            >
              MB
            </span>
            MB Software
          </a>
          <div className="d-flex align-items-center gap-2">
            <a href="#sistemas" className="nav-custom-link text-decoration-none d-none d-md-inline">
              Sistemas
            </a>
            <a href="#como-trabajamos" className="nav-custom-link text-decoration-none d-none d-md-inline">
              Cómo trabajamos
            </a>
            <a href={consulta} target="_blank" rel="noreferrer" className="btn btn-sm mb-btn-primary text-white px-3 py-2">
              Hablemos
            </a>
          </div>
        </div>
      </nav>

      <main>
        <header id="inicio" className="container py-5">
          <div className="py-lg-5" style={{ maxWidth: "820px" }}>
            <h1 className="mb-hero-title mb-4">
              Sistemas simples para{" "}
              <span className="mb-gradient-text">ordenar tu negocio</span>
            </h1>
            <p className="fs-5 text-light opacity-75 mb-4">
              Dejá el cuaderno, las planillas y los mensajes perdidos. Tus
              ventas, tu stock y tu caja en un solo lugar, desde la computadora
              o el celular.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#sistemas" className="btn mb-btn-primary text-white px-4 py-3">
                Ver los sistemas
              </a>
              <a href={consulta} target="_blank" rel="noreferrer" className="btn btn-outline-light px-4 py-3">
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </header>

        <section id="sistemas" className="container py-5">
          <h2 className="fw-bold text-white mb-4">¿Qué negocio tenés?</h2>
          <div className="row g-4">
            {PRINCIPALES.map((s) => (
              <div key={s.nombre} className="col-lg-6">
                <article className="mb-bento-card h-100 d-flex flex-column overflow-hidden">
                  <img
                    src={s.imagen}
                    alt={`Pantalla de ${s.nombre} con datos de ejemplo`}
                    width="1360"
                    height="850"
                    className="w-100 h-auto"
                  />
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <p className="text-info fw-semibold mb-1">{s.para}</p>
                    <h3 className="fw-bold text-white">{s.nombre}</h3>
                    <p className="text-light opacity-75 flex-grow-1">{s.texto}</p>
                    <div className="d-flex flex-wrap gap-2">
                      <a href={s.url} className="btn mb-btn-primary text-white px-4 py-2">
                        Conocer {s.nombre}
                      </a>
                      <a
                        href={whatsapp(`Hola Martín, quiero una demostración de ${s.nombre}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline-light px-4 py-2"
                      >
                        Pedir demo
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
            {OTROS.map((s) => (
              <div key={s.nombre} className="col-md-4">
                <article className="mb-bento-card h-100 p-4 d-flex flex-column">
                  <p className="text-info small fw-semibold mb-1">{s.para}</p>
                  <h3 className="h5 fw-bold text-white">{s.nombre}</h3>
                  <p className="text-light opacity-75 flex-grow-1">{s.texto}</p>
                  <a href={s.url} className="text-info fw-semibold">
                    Ver {s.nombre}
                  </a>
                </article>
              </div>
            ))}
          </div>
          <p className="text-light opacity-75 mt-4 mb-0">
            ¿Tu negocio es otro? También hacemos sistemas a medida.
          </p>
        </section>

        <section id="como-trabajamos" className="container py-5">
          <h2 className="fw-bold text-white mb-4">Cómo trabajamos</h2>
          <ol className="row g-4 list-unstyled mb-0">
            {PASOS.map(([titulo, texto], i) => (
              <li key={titulo} className="col-sm-6 col-lg-3">
                <span className="fs-3 fw-bold text-info">{i + 1}</span>
                <h3 className="h5 fw-bold text-white mt-1">{titulo}</h3>
                <p className="text-light opacity-75 mb-0">{texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="container py-5">
          <div className="mb-cta-banner p-4 p-md-5">
            <h2 className="fw-bold text-white">Hablás con quien hace el sistema</h2>
            <p className="text-light opacity-75" style={{ maxWidth: "640px" }}>
              Soy {personalInfo.name}, de {personalInfo.location}. Contame qué
              te complica hoy y te digo si puedo ayudarte.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href={consulta} target="_blank" rel="noreferrer" className="btn mb-btn-primary text-white px-4 py-2">
                WhatsApp {personalInfo.phone}
              </a>
              <a href={`mailto:${personalInfo.email}`} className="btn btn-outline-light px-4 py-2 text-break">
                {personalInfo.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-auto py-4 bg-black border-top border-secondary border-opacity-25">
        <div className="container d-flex flex-column flex-md-row justify-content-between gap-3 small">
          <span className="text-light opacity-75">
            © {new Date().getFullYear()} {personalInfo.brand} · {personalInfo.name}
          </span>
          <div className="d-flex flex-wrap gap-3">
            {[
              ["/portfolio", "Portfolio"],
              ["/privacy-policy", "Política de privacidad"],
              ["/terms-of-service", "Condiciones del servicio"],
              ["/data-deletion", "Eliminación de datos"],
              ["/login", "Operador"],
            ].map(([ruta, texto]) => (
              <Link key={ruta} to={ruta} className="mb-footer-link text-light opacity-75 text-decoration-none">
                {texto}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
