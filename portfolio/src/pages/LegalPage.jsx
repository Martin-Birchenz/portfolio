import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";

const LEGAL_CONTENT = {
  privacy: {
    title: "Política de Privacidad",
    subtitle: "Tratamiento de datos y privacidad en aplicaciones y servicios",
    sections: [
      {
        heading: "1. Responsable del tratamiento",
        body: `Este sitio y las aplicaciones asociadas son operados por ${personalInfo.name} (${personalInfo.location}). Contacto: ${personalInfo.email}.`,
      },
      {
        heading: "2. Datos que se procesan",
        body: "Cuando interactuás con nuestros sistemas, formularios o canales automatizados de atención, se procesan únicamente los datos necesarios para brindar el servicio solicitado, responder consultas y mantener la integridad operativa.",
      },
      {
        heading: "3. Uso y resguardo de la información",
        body: "No vendemos ni comercializamos datos personales a terceros. Aplicamos medidas razonables de seguridad y retención limitada al cumplimiento del servicio o requerimientos legales.",
      },
    ],
  },
  terms: {
    title: "Condiciones del Servicio",
    subtitle: "Términos de uso de la plataforma y aplicaciones vinculadas",
    sections: [
      {
        heading: "1. Aceptación de condiciones",
        body: "Al acceder o utilizar este sitio y las aplicaciones vinculadas, aceptás estas condiciones de uso y las políticas operativas vigentes.",
      },
      {
        heading: "2. Disponibilidad y uso permitido",
        body: "Los servicios se proveen según disponibilidad técnica. Queda prohibido el uso indebido, automatización no autorizada, intentos de intrusión o envío de contenido ilícito o abusivo.",
      },
      {
        heading: "3. Propiedad intelectual",
        body: `El código, diseño, marcas y contenidos desarrollados por ${personalInfo.name} están protegidos por la normativa aplicable.`,
      },
    ],
  },
  "data-deletion": {
    title: "Instrucciones para la Eliminación de Datos",
    subtitle: "Cómo solicitar la baja o eliminación de tus datos personales",
    sections: [
      {
        heading: "1. Cómo solicitar la eliminación",
        body: `Podés solicitar la eliminación de tus datos enviando un correo a ${personalInfo.email} con el asunto "Eliminación de datos", indicando tu nombre, correo o identificador utilizado en el servicio.`,
      },
      {
        heading: "2. Plazos y confirmación",
        body: "Una vez verificada la solicitud, procesamos la eliminación o anonimización de los registros correspondientes dentro de un plazo razonable, salvo aquellos datos que deban conservarse por obligación legal o auditoría.",
      },
      {
        heading: "3. Devolución de llamada (Data Deletion Callback)",
        body: "Las solicitudes automatizadas desde plataformas integradas (como Meta) pueden notificarse al endpoint de callback configurado en el backend para generar un código de seguimiento.",
      },
    ],
  },
};

export default function LegalPage({ type = "privacy" }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;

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
            ← Volver al portfolio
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
          {doc.sections.map((sec, idx) => (
            <div
              key={idx}
              className="p-4 rounded bg-black border border-secondary"
            >
              <h2 className="h5 text-primary fw-bold mb-2">{sec.heading}</h2>
              <p className="text-light mb-0 lh-lg">{sec.body}</p>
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
