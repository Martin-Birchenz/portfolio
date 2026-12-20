import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import { useState } from "react";
import EmbeddedSignupCard from "../components/EmbeddedSignupCard";

const RUBROS_BOT = [
  { value: "sportcore", label: "Clubes Deportivos (sportcore)" },
  { value: "ecommerce_mt", label: "E-commerce Multi-Tienda (ecommerce_mt)" },
  { value: "nudo", label: "Nüdo e Hilarias (nudo)" },
  { value: "gestorcar", label: "Talleres Mecánicos (gestorcar)" },
  { value: "mayorista", label: "Distribuidoras (mayorista)" },
  { value: "agro", label: "Agro Gestión (agro)" },
  { value: "general", label: "General / Consultas (general)" },
];

export default function ConectarWhatsappPage() {
  const [statusMsg, setStatusMsg] = useState(null);

  return (
    <div
      className="min-vh-100 text-light py-4 px-3 d-flex flex-column justify-content-center"
      style={{ backgroundColor: "#090b10" }}
    >
      <div className="container" style={{ maxWidth: "900px" }}>
        <div className="mb-4">
          <div className="fw-bold font-mono text-white fs-5">
            MB<span className="text-primary">.command</span>
          </div>
          <p className="text-secondary small mb-0 font-mono">
            Vinculación de WhatsApp Business para clientes
          </p>
        </div>

        {statusMsg && (
          <div
            className={`alert alert-${statusMsg.type} small font-mono mb-3`}
            role="alert"
          >
            {statusMsg.text}
          </div>
        )}

        <EmbeddedSignupCard
          rubros={RUBROS_BOT}
          onSuccess={() =>
            setStatusMsg({
              type: "success",
              text: "Listo: WhatsApp quedó conectado y el webhook suscrito.",
            })
          }
          onError={(msg) =>
            setStatusMsg({
              type: "danger",
              text: msg,
            })
          }
        />
      </div>
    </div>
  );
}
