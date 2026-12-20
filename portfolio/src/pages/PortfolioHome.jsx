import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { personalInfo, skillsData, projectsData } from "../data/portfolioData";

const ARCHITECTURE_TABS = [
  {
    id: "whatsapp",
    label: "WhatsApp Cloud API",
    endpoint: "POST /webhook/meta • Multi-Tenant Router",
    status: "200 OK • Latencia 42ms",
    highlights: [
      "Enrutamiento dinámico por phone_number_id → tenant",
      "6 rubros operativos conectados a bases SQL en vivo",
      "Derivación a operador humano con pausa de sesión",
      "Preparado para Embedded Signup (Meta Tech Provider)",
    ],
  },
  {
    id: "saas",
    label: "SaaS Multi-Tenant",
    endpoint: "GET /api/v1/public/:slug/bootstrap",
    status: "Aislamiento por Tenant • RBAC",
    highlights: [
      "Identidad visual y dominio propio por cada cliente",
      "Control granular de roles (SuperAdmin, Admin, Operador)",
      "Cobranzas online integradas con Mercado Pago",
      "Arquitectura por capas (Routes → Controllers → Services)",
    ],
  },
  {
    id: "infra",
    label: "Cloud & Resiliencia",
    endpoint: "MySQL Aiven Cloud + Render + Vercel",
    status: "99.9% Uptime • Backups Activos",
    highlights: [
      "Pools de conexión aislados y transacciones atómicas",
      "Validación estricta de payloads con Zod y JWT Bearer",
      "Almacenamiento multimedia optimizado en Cloudinary",
      "Saneamiento y migración estructurada desde Excel",
    ],
  },
];

const PROJECT_FILTERS = [
  { id: "todos", label: "Todos (9)" },
  { id: "clubes", label: "Clubes & Deporte" },
  { id: "comercio", label: "Comercio & Retail" },
  { id: "operativo", label: "Talleres, Distribuidoras & Costos" },
  { id: "ia", label: "WhatsApp & IA" },
  { id: "agro", label: "Agtech" },
];

export default function PortfolioHome() {
  const [activeArch, setActiveArch] = useState("whatsapp");
  const [selectedCategory, setSelectedCategory] = useState("todos");

  const currentArch = useMemo(
    () =>
      ARCHITECTURE_TABS.find((t) => t.id === activeArch) ||
      ARCHITECTURE_TABS[0],
    [activeArch],
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "todos") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const whatsappDirectUrl = `https://wa.me/${personalInfo.phone.replace(
    /\D/g,
    "",
  )}?text=${encodeURIComponent(
    "Hola Martín, vi tu portfolio de MB Software y me gustaría conversar sobre un sistema.",
  )}`;

  return (
    <div className="mb-canvas text-light min-vh-100 d-flex flex-column">
      {/* NAVBAR GLASS */}
      <nav className="navbar navbar-expand-lg navbar-dark mb-navbar sticky-top py-3">
        <div className="container">
          <a
            className="navbar-brand fw-bold font-mono brand-hover d-flex align-items-center gap-2 text-white"
            href="#hero"
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-2 bg-primary text-white fw-bold"
              style={{ width: "30px", height: "30px", fontSize: "0.85rem" }}
            >
              MB
            </span>
            <span>
              MB<span className="text-primary">.software</span>
            </span>
          </a>

          <button
            className="navbar-toggler border-secondary"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navMenu"
          >
            <ul className="navbar-nav align-items-lg-center gap-2">
              <li className="nav-item">
                <a
                  className="nav-link nav-custom-link text-light"
                  href="#enfoque"
                >
                  Enfoque
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-custom-link text-light"
                  href="#proyectos"
                >
                  Sistemas
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-custom-link text-light"
                  href="#habilidades"
                >
                  Stack Técnico
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link nav-custom-link text-light"
                  href="#contacto"
                >
                  Contacto
                </a>
              </li>
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a
                  href={personalInfo.cvUrl}
                  download
                  className="btn btn-sm mb-btn-primary text-white px-3 py-2 font-mono"
                >
                  Descargar CV
                </a>
              </li>
              <li className="nav-item mt-2 mt-lg-0">
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light px-3 py-2 font-mono"
                >
                  Iniciar Sesión
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO ASIMÉTRICO DE ALTA DENSIDAD */}
      <header
        id="hero"
        className="py-5 border-bottom border-secondary border-opacity-25"
      >
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            {/* Columna Izquierda: Propuesta de Valor */}
            <div className="col-lg-7 text-start">
              <div className="mb-live-pill font-mono mb-4 text-light">
                <span className="mb-pulse-dot"></span>
                <span>{personalInfo.brand} • Sistemas en Producción</span>
              </div>

              <h1 className="mb-hero-title text-white mb-3">
                Software operativo y{" "}
                <span className="mb-gradient-text">plataformas SaaS</span>{" "}
                listas para escalar.
              </h1>

              <p
                className="fs-5 text-light opacity-75 lh-base mb-4"
                style={{ maxWidth: "600px" }}
              >
                Soy <strong className="text-white">{personalInfo.name}</strong>,{" "}
                {personalInfo.subtitle}
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <a
                  href="#proyectos"
                  className="btn mb-btn-primary text-white fw-semibold px-4 py-2"
                >
                  Explorar 9 Sistemas
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-success text-white fw-semibold px-4 py-2 font-mono"
                >
                  Hablemos por WhatsApp
                </a>
              </div>

              <div className="d-flex flex-wrap gap-4 pt-2 text-light opacity-75 small font-mono">
                <span>▹ Entre Ríos, Argentina</span>
                <span>▹ Meta WhatsApp Cloud API</span>
                <span>▹ Arquitectura Multi-Tenant</span>
              </div>
            </div>

            {/* Columna Derecha: Consola de Arquitectura Interactiva */}
            <div className="col-lg-5">
              <div className="mb-terminal-window">
                <div className="mb-terminal-header">
                  <div className="mb-window-dots">
                    <span style={{ background: "#ef4444" }}></span>
                    <span style={{ background: "#f59e0b" }}></span>
                    <span style={{ background: "#10b981" }}></span>
                  </div>
                  <span className="text-light opacity-75 small font-mono">
                    mb-architecture.spec
                  </span>
                </div>

                <div className="p-3 p-sm-4">
                  {/* Selector de capa */}
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {ARCHITECTURE_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveArch(tab.id)}
                        className={`btn btn-sm font-mono ${
                          activeArch === tab.id
                            ? "btn-primary text-white"
                            : "btn-dark text-light border-secondary border-opacity-50"
                        }`}
                        style={{ fontSize: "0.74rem" }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Detalle técnico vivo */}
                  <div className="p-3 rounded-3 bg-black border border-secondary border-opacity-50 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
                      <code className="text-info small">
                        {currentArch.endpoint}
                      </code>
                    </div>
                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 font-mono">
                      {currentArch.status}
                    </span>
                  </div>

                  <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                    {currentArch.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="small text-light d-flex align-items-start gap-2"
                      >
                        <span className="text-primary font-mono fw-bold">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* BANDA DE MÉTRICAS Y ENFOQUE */}
      <section
        id="enfoque"
        className="py-5 border-bottom border-secondary border-opacity-25"
      >
        <div className="container">
          <div className="row g-3 mb-5">
            <div className="col-6 col-lg-3">
              <div className="mb-bento-card p-3 p-md-4 h-100">
                <div className="text-primary font-mono small mb-1">
                  ECOSISTEMA
                </div>
                <div className="fs-2 fw-bold text-white">9 Sistemas</div>
                <div className="text-light opacity-75 small">
                  Desarrollados de extremo a extremo
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="mb-bento-card p-3 p-md-4 h-100">
                <div className="text-success font-mono small mb-1">
                  VERTICALES
                </div>
                <div className="fs-2 fw-bold text-white">6 Rubros</div>
                <div className="text-light opacity-75 small">
                  Clubes, Retail, Talleres, Agro y B2B
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="mb-bento-card p-3 p-md-4 h-100">
                <div className="text-info font-mono small mb-1">MENSAJERÍA</div>
                <div className="fs-2 fw-bold text-white">Cloud API</div>
                <div className="text-light opacity-75 small">
                  Motor WhatsApp multi-tenant con IA
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="mb-bento-card p-3 p-md-4 h-100">
                <div className="text-warning font-mono small mb-1">
                  INGENIERÍA
                </div>
                <div className="fs-2 fw-bold text-white">Full Stack</div>
                <div className="text-light opacity-75 small">
                  React, Node/Express, MySQL Aiven
                </div>
              </div>
            </div>
          </div>

          <div className="mb-bento-card p-4 p-md-5">
            <div className="row align-items-center g-4">
              <div className="col-lg-4">
                <span className="text-primary font-mono small text-uppercase fw-bold">
                  Sobre mí & Metodología
                </span>
                <h2 className="fw-bold text-white mt-1 mb-0">
                  Ingeniería aplicada a problemas operativos reales
                </h2>
              </div>
              <div className="col-lg-8">
                <p className="text-light opacity-75 fs-6 lh-lg mb-0">
                  {personalInfo.about}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROYECTOS CON FILTRO INTERACTIVO */}
      <section
        id="proyectos"
        className="py-5 border-bottom border-secondary border-opacity-25"
      >
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
              <span className="text-primary font-mono small text-uppercase fw-bold">
                Portafolio de Productos
              </span>
              <h2 className="fw-bold text-white mt-1 mb-0">
                Sistemas Desarrollados
              </h2>
            </div>

            {/* Pills de filtro por rubro */}
            <div className="d-flex flex-wrap gap-2">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedCategory(f.id)}
                  className={`mb-filter-pill text-light font-mono ${
                    selectedCategory === f.id ? "active text-white" : ""
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <div className="mb-bento-card h-100 p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
                      {project.status === "production" ? (
                        <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2 py-1 font-mono">
                          ● En Producción
                        </span>
                      ) : (
                        <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 px-2 py-1 font-mono">
                          ● En Desarrollo
                        </span>
                      )}
                      <span className="text-light opacity-75 small font-mono">
                        {project.vertical}
                      </span>
                    </div>

                    <h4 className="fw-bold text-white mb-1">{project.title}</h4>
                    <p className="text-primary small fw-semibold mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-light opacity-75 small lh-base mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="d-flex flex-wrap gap-1 mb-4">
                      {project.tech.map((t, index) => (
                        <span
                          key={index}
                          className="mb-tech-chip text-light font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex gap-2">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm mb-btn-primary text-white flex-fill py-2"
                        >
                          Abrir Sistema ↗
                        </a>
                      ) : (
                        <button
                          className="btn btn-sm btn-dark border-secondary text-light opacity-75 flex-fill py-2 font-mono"
                          disabled
                        >
                          Entorno Privado
                        </button>
                      )}
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-light flex-fill py-2 font-mono"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STACK TECNOLÓGICO */}
      <section
        id="habilidades"
        className="py-5 border-bottom border-secondary border-opacity-25"
      >
        <div className="container py-2">
          <div className="mb-4">
            <span className="text-primary font-mono small text-uppercase fw-bold">
              Capacidades Técnicas
            </span>
            <h2 className="fw-bold text-white mt-1 mb-0">
              Stack & Arquitectura
            </h2>
          </div>

          <div className="row g-4">
            {Object.entries(skillsData).map(([category, items], idx) => (
              <div key={idx} className="col-md-6 col-lg-3">
                <div className="mb-bento-card p-4 h-100">
                  <h5 className="fw-bold text-white mb-3 pb-2 border-bottom border-secondary border-opacity-25">
                    {category}
                  </h5>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                    {items.map((skill, sIdx) => (
                      <li
                        key={sIdx}
                        className="text-light opacity-75 small font-mono"
                      >
                        <span className="text-primary me-2">▹</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA COMERCIAL Y CONTACTO */}
      <section id="contacto" className="py-5">
        <div className="container py-2">
          <div className="mb-cta-banner p-4 p-md-5 text-center">
            <span className="text-primary font-mono small text-uppercase fw-bold">
              Contacto Directo
            </span>
            <h2 className="fw-bold text-white mt-2 mb-3">
              ¿Querés digitalizar tu operación o implementar un sistema?
            </h2>
            <p
              className="text-light opacity-75 mx-auto mb-4"
              style={{ maxWidth: "600px" }}
            >
              Solicitá una demostración en vivo de cualquiera de las plataformas
              o conversemos sobre un desarrollo a medida para tu empresa o
              institución.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="btn mb-btn-success text-white px-4 py-2.5 font-mono"
              >
                WhatsApp: {personalInfo.phone}
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn btn-outline-light px-4 py-2.5 font-mono"
              >
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light px-4 py-2.5 font-mono"
              >
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light px-4 py-2.5 font-mono"
              >
                GitHub
              </a>
            </div>

            <p className="text-light opacity-75 small mb-0 font-mono">
              {personalInfo.location}
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto py-4 bg-black border-top border-secondary border-opacity-25">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <span className="text-light opacity-75 small font-mono">
            © {new Date().getFullYear()} {personalInfo.name} —{" "}
            {personalInfo.brand}
          </span>
          <div className="d-flex flex-wrap justify-content-center gap-3 small font-mono">
            <Link
              to="/privacy-policy"
              className="mb-footer-link text-light opacity-75 text-decoration-none"
            >
              Política de privacidad
            </Link>
            <Link
              to="/terms-of-service"
              className="mb-footer-link text-light opacity-75 text-decoration-none"
            >
              Condiciones del servicio
            </Link>
            <Link
              to="/data-deletion"
              className="mb-footer-link text-light opacity-75 text-decoration-none"
            >
              Eliminación de datos
            </Link>
            <Link
              to="/login"
              className="mb-operator-link text-info text-decoration-none"
            >
              Operador
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
