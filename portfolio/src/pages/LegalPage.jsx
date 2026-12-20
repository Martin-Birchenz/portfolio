import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";

const LEGAL_PAGES = {
  privacy: {
    title: "Política de Privacidad",
    subtitle:
      "Información sobre el tratamiento de datos en mbsoftware.com.ar y aplicaciones vinculadas",
    blocks: [
      {
        heading: "1. Responsable",
        text: `Este sitio y las aplicaciones asociadas son operados por ${personalInfo.name} (${personalInfo.location}). Correo de contacto: ${personalInfo.email}.`,
      },
      {
        heading: "2. Finalidad del procesamiento",
        text: "Los datos recibidos a través de formularios, integraciones o canales automatizados se utilizan exclusivamente para brindar el servicio solicitado, responder consultas y mantener la operación técnica del sistema.",
      },
      {
        heading: "3. Confidencialidad",
        text: "No vendemos ni cedemos información personal a terceros con fines comerciales o publicitarios.",
      },
    ],
  },
  terms: {
    title: "Condiciones del Servicio",
    subtitle: "Reglas generales de uso de la plataforma y sus integraciones",
    blocks: [
      {
        heading: "1. Uso del servicio",
        text: "El acceso y uso de este sitio y las aplicaciones conectadas implica la aceptación de estas condiciones y la normativa vigente.",
      },
      {
        heading: "2. Limitaciones y prohibiciones",
        text: "Queda prohibido utilizar los servicios con fines ilícitos, enviar spam, intentar vulnerar la seguridad o sobrecargar la infraestructura.",
      },
      {
        heading: "3. Disponibilidad",
        text: "Los servicios se ofrecen según disponibilidad técnica, pudiendo realizarse tareas de mantenimiento o actualizaciones sin previo aviso.",
      },
    ],
  },
  deletion: {
    title: "Instrucciones para la Eliminación de Datos",
    subtitle:
      "Procedimiento para solicitar la baja o borrado de datos de usuario",
    blocks: [
      {
        heading: "1. Solicitud de eliminación",
        text: `Si deseás solicitar la eliminación de tus datos asociados a la aplicación o servicio, enviá un correo a ${personalInfo.email} con el asunto "Eliminación de datos de usuario" indicando tu identificador o correo de contacto.`,
      },
      {
        heading: "2. Plazo de atención",
        text: "Las solicitudes se atienden a la brevedad dentro de un plazo razonable, eliminando o anonimizando los datos correspondientes salvo obligación legal de conservación.",
      },
    ],
  },
};

export default function LegalPage({ docKey = "privacy" }) {
  const doc = LEGAL_PAGES[docKey] || LEGAL_PAGES.privacy;

  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      <nav className="navbar navbar-dark bg-black border-bottom border-secondary py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <Link
            className="navbar-brand fw-bold font-mono text-decoration-none"
            to="/"
          >
            MB<span className="text-primary">.dev</span>
          </Link>
          <Link to="/" className="btn btn-outline-light btn-sm font-mono">
            ← Volver al inicio
          </Link>
        </div>
      </nav>

      <main
        className="container py-5 flex-grow-1"
        style={{ maxWidth: "820px" }}
      >
        <h1 className="fw-bold mb-2">{doc.title}</h1>
        <p className="text-secondary mb-4">{doc.subtitle}</p>

        <div className="d-flex flex-column gap-4">
          {doc.blocks.map((b, i) => (
            <div
              key={i}
              className="p-4 rounded bg-black border border-secondary"
            >
              <h2 className="h5 text-primary fw-bold mb-2">{b.heading}</h2>
              <p className="text-light mb-0 lh-lg">{b.text}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-auto py-3 bg-black border-top border-secondary text-center">
        <div className="container">
          <span className="text-secondary small font-mono">
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
