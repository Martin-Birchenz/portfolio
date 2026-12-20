import { useEffect, useState } from "react";
import HeroNetwork from "../components/home/HeroNetwork";
import { panels } from "../components/home/SistemaPanels";
import "./home.css";

const WHATSAPP = "https://wa.me/5491176850348";
const EMAIL = "mailto:birchenzmartin@gmail.com";

const sistemas = [
  { id: "sportcore", nombre: "SportCore", rubro: "Clubes" },
  { id: "depor", nombre: "Club Deportivo Nogoyá", rubro: "Web de club" },
  { id: "nudo", nombre: "Nüdo", rubro: "Tienda online" },
  { id: "ecom", nombre: "E-commerce MT", rubro: "Comercios" },
  { id: "gestocar", nombre: "GestoCar", rubro: "Talleres" },
  { id: "mayorista", nombre: "GestorMayorista", rubro: "Distribuidoras" },
  { id: "agro", nombre: "Agro Gestión", rubro: "Campo" },
  { id: "bot", nombre: "Asistente de WhatsApp", rubro: "Todos los rubros" },
];

const pasos = [
  ["Te escuchamos", "Vemos cómo trabajás hoy y qué te cuesta tiempo o plata."],
  ["Pasamos tus datos", "Ordenamos tus planillas y las cargamos por vos."],
  ["Capacitamos a tu equipo", "Arrancás con tu información desde el primer día."],
  ["Seguimos ahí", "Soporte directo por WhatsApp, copias de seguridad y mejoras."],
];

const preguntas = [
  ["¿Tengo que instalar algo?", "No. Funciona en el navegador, desde la computadora, la tablet o el celular."],
  ["Tengo todo en Excel, ¿se puede pasar?", "Sí. Ordenamos tus planillas y las cargamos nosotros, para que arranques con tu información desde el primer día."],
  ["¿Mis datos están separados de los de otros clientes?", "Sí. Cada negocio tiene sus datos separados, con copias de seguridad en la nube."],
  ["¿Y si necesito algo que no está?", "Lo desarrollamos. Contanos qué necesitás y te pasamos una propuesta."],
  ["¿Cuánto cuesta?", "Se paga una implementación inicial y un abono mensual fijo, según el sistema y lo que use tu negocio. Escribinos y te pasamos los valores."],
];

// Muestra cada bloque marcado con .rv o .line cuando entra en pantalla.
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(".mbh .rv, .mbh .line");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Punto() {
  return <span className="mbh-dot-accent">.</span>;
}

export default function HomePage() {
  const [abierto, setAbierto] = useState("sportcore");
  useReveal();

  useEffect(() => {
    document.title = "MB Software | Software que hace funcionar tu negocio";
  }, []);

  return (
    <div className="mbh">
      <section className="mbh-hero">
        <HeroNetwork />
        <header className="mbh-wrap mbh-nav">
          <a href="#" className="mbh-logo" aria-label="MB Software, inicio">
            <span className="mbh-logo-mark">
              MB<Punto />
            </span>
            <span className="mbh-logo-sub">Software</span>
          </a>
          <nav aria-label="Principal">
            <a href="#sistemas">Sistemas</a>
            <a href="#como">Cómo trabajamos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#preguntas">Preguntas</a>
            <a href="#contacto" className="mbh-btn mbh-btn-light">Pedí una demo</a>
          </nav>
        </header>
        <div className="mbh-wrap mbh-hero-body">
          <span className="up mbh-pill">
            <span className="dot" />
            Disponibles · respondemos por WhatsApp
          </span>
          <h1>
            <span className="up d1">Software que hace</span>
            <span className="up d2">
              funcionar tu negocio<Punto />
            </span>
          </h1>
          <p className="up d3">
            Sistemas de gestión, tiendas online, webs y asistentes de WhatsApp
            con IA, para clubes, comercios, talleres, distribuidoras y el campo.
            Y una empresa que sigue ahí cuando la necesitás.
          </p>
          <div className="up d4 mbh-actions">
            <a className="mbh-btn mbh-btn-light" href={WHATSAPP}>Hablemos por WhatsApp</a>
            <a className="mbh-btn mbh-btn-ghost" href="#sistemas">Ver los sistemas</a>
          </div>
        </div>
      </section>

      <section id="sistemas" className="mbh-wrap mbh-section">
        <div className="rv mbh-head">
          <div>
            <span className="mbh-eyebrow">Los sistemas</span>
            <h2>Cada uno, con su propia cara.</h2>
          </div>
          <p>
            Tocá un sistema para abrirlo y verlo con su diseño. Cada rubro
            trabaja distinto, así que cada sistema se diseña para quien lo usa
            todos los días.
          </p>
        </div>
        <div className="mbh-list">
          {sistemas.map((s, i) => {
            const open = abierto === s.id;
            return (
              <div key={s.id}>
                <button
                  type="button"
                  className="mbh-row"
                  aria-expanded={open}
                  aria-controls={`panel-${s.id}`}
                  onClick={() => setAbierto(open ? null : s.id)}
                >
                  <span className="mbh-row-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mbh-row-name">{s.nombre}</span>
                  <span className="mbh-row-rubro">{s.rubro}</span>
                  <span className={`mbh-row-plus${open ? " is-open" : ""}`} aria-hidden="true">+</span>
                </button>
                {open && (
                  <div id={`panel-${s.id}`} className="mbh-panel">
                    {panels[s.id]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="mbh-note">
          ¿No ves tu rubro? También desarrollamos a medida: costos y márgenes,
          procesos internos e integraciones.
        </p>
      </section>

      <section id="como" className="mbh-como">
        <div className="mbh-wrap mbh-section">
          <h2 className="rv">No te dejamos solo después de instalarlo.</h2>
          <div className="mbh-pasos">
            {pasos.map(([t, d], i) => (
              <div key={t}>
                <span className="line" aria-hidden="true" />
                <span className="mbh-paso-n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="mbh-wrap mbh-section mbh-nosotros">
        <div className="rv mbh-foto">Foto de Martín</div>
        <div className="rv mbh-nosotros-txt">
          <span className="mbh-eyebrow">Quién está detrás</span>
          <h2>Hablás con quien hace el sistema.</h2>
          <p>
            MB Software es de Nogoyá, Entre Ríos. La fundó Martín Birchenz, que
            diseña, programa y acompaña cada sistema. Cuando escribís, no te
            atiende un call center: te responde quien conoce tu sistema por
            dentro.
          </p>
          <div className="mbh-datos">
            <div><strong>8</strong><span>sistemas y proyectos</span></div>
            <div><strong>5</strong><span>rubros distintos</span></div>
            {/* TODO: completar con la cantidad real de negocios */}
            <div><strong>[N]</strong><span>negocios que ya los usan</span></div>
          </div>
        </div>
      </section>

      <section id="preguntas" className="mbh-faq">
        <div className="mbh-wrap mbh-section mbh-narrow">
          <h2 className="rv">Preguntas frecuentes</h2>
          <div className="mbh-faq-list">
            {preguntas.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span className="pl" aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mbh-contacto">
        <div className="mbh-wrap mbh-contacto-top">
          <h2 className="rv">
            Contanos qué necesita tu negocio<Punto />
          </h2>
          <div className="mbh-actions">
            <a className="mbh-btn mbh-btn-light" href={WHATSAPP}>WhatsApp</a>
            <a className="mbh-btn mbh-btn-ghost" href={EMAIL}>Mandar un mail</a>
          </div>
        </div>
        <div className="mbh-wrap mbh-footer">
          <span>© {new Date().getFullYear()} MB Software · Nogoyá, Entre Ríos</span>
          <span className="mbh-horario">
            <span className="mbh-dot-static" />
            Lunes a viernes, 9 a 18 h
          </span>
        </div>
      </section>
    </div>
  );
}
