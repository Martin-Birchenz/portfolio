import { useEffect, useRef, useState } from "react";
import { hubApi } from "../services/hubApi";

const META_APP_ID = import.meta.env.VITE_META_APP_ID || "";
const META_CONFIG_ID = import.meta.env.VITE_META_CONFIG_ID || "";
const GRAPH_VERSION = "v21.0";

export default function EmbeddedSignupCard({ rubros, onSuccess, onError }) {
  const [sdkReady, setSdkReady] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [form, setForm] = useState({
    rubro: rubros?.[0]?.value || "sportcore",
    empresaId: "",
    nombreMostrar: "",
    adminPhone: "",
  });

  const sessionInfoRef = useRef({ phoneNumberId: "", wabaId: "" });

  useEffect(() => {
    const handleMetaMessage = (event) => {
      if (
        event.origin !== "https://www.facebook.com" &&
        event.origin !== "https://web.facebook.com"
      ) {
        return;
      }

      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;

        if (data?.type === "WA_EMBEDDED_SIGNUP") {
          if (data.event === "FINISH" || data.event === "FINISH_ONLY_WABA") {
            const { phone_number_id, waba_id } = data.data || {};
            sessionInfoRef.current = {
              phoneNumberId: phone_number_id || "",
              wabaId: waba_id || "",
            };
          } else if (data.event === "CANCEL") {
            onError?.("El flujo de conexión con Meta fue cancelado.");
          }
        }
      } catch {
        // Ignoramos mensajes de otros orígenes/formatos
      }
    };

    window.addEventListener("message", handleMetaMessage);
    return () => window.removeEventListener("message", handleMetaMessage);
  }, [onError]);

  useEffect(() => {
    if (!META_APP_ID) return;

    if (window.FB) {
      window.FB.init({
        appId: META_APP_ID,
        autoLogAppEvents: true,
        xfbml: false,
        version: GRAPH_VERSION,
      });
      setSdkReady(true);
      return;
    }

    window.fbAsyncInit = function () {
      window.FB.init({
        appId: META_APP_ID,
        autoLogAppEvents: true,
        xfbml: false,
        version: GRAPH_VERSION,
      });
      setSdkReady(true);
    };

    if (!document.getElementById("facebook-jssdk")) {
      const script = document.createElement("script");
      script.id = "facebook-jssdk";
      script.src = "https://connect.facebook.net/en_US/sdk.js";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleLaunchSignup = (e) => {
    e.preventDefault();

    if (!META_APP_ID || !META_CONFIG_ID) {
      onError?.(
        "Falta configurar VITE_META_APP_ID o VITE_META_CONFIG_ID en Vercel.",
      );
      return;
    }
    if (!sdkReady || !window.FB) {
      onError?.(
        "El SDK de Meta todavía está cargando. Probá de nuevo en 2 segundos.",
      );
      return;
    }
    if (!form.empresaId || !form.nombreMostrar) {
      onError?.(
        "Completá el ID de Empresa/Club y el Nombre Comercial antes de conectar.",
      );
      return;
    }

    sessionInfoRef.current = { phoneNumberId: "", wabaId: "" };
    setConnecting(true);

    // IMPORTANTE: El callback de FB.login debe ser una función síncrona normal (no async)
    window.FB.login(
      function (response) {
        (async () => {
          try {
            const code = response?.authResponse?.code;
            if (!code) {
              setConnecting(false);
              onError?.("No se recibió el código de autorización de Meta.");
              return;
            }

            const { phoneNumberId, wabaId } = sessionInfoRef.current;
            if (!phoneNumberId || !wabaId) {
              setConnecting(false);
              onError?.(
                "Meta autorizó la cuenta pero no devolvió phone_number_id o waba_id. Verificá que el Configuration ID sea de tipo WhatsApp Embedded Signup.",
              );
              return;
            }

            const res = await hubApi.embeddedSignup({
              code,
              phoneNumberId,
              wabaId,
              rubro: form.rubro,
              empresaId: Number(form.empresaId),
              nombreMostrar: form.nombreMostrar,
              adminPhone: form.adminPhone.trim() || undefined,
            });

            setForm({
              rubro: form.rubro,
              empresaId: "",
              nombreMostrar: "",
              adminPhone: "",
            });
            onSuccess?.(res);
          } catch (err) {
            onError?.(
              err.message || "Error al completar la vinculación con Meta",
            );
          } finally {
            setConnecting(false);
          }
        })();
      },
      {
        config_id: META_CONFIG_ID,
        response_type: "code",
        override_default_response_type: true,
        extras: {
          setup: {},
          featureType: "",
          sessionInfoVersion: 2,
        },
      },
    );
  };

  const missingEnv = !META_APP_ID || !META_CONFIG_ID;

  return (
    <div
      className="card border-secondary border-opacity-25 p-3 p-md-4 rounded-3"
      style={{
        backgroundColor: "#11161f",
        borderLeft: "4px solid #10b981",
      }}
    >
      {/* Cabecera */}
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3 pb-3 border-bottom border-secondary border-opacity-25">
        <div className="d-flex align-items-start gap-3">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center shrink-0"
            style={{
              width: "42px",
              height: "42px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "#10b981",
            }}
          >
            <i className="bi bi-whatsapp fs-5" />
          </div>
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2">
              <h5 className="fw-bold text-white mb-0">
                Conectar WhatsApp con Meta
              </h5>
              <span
                className="badge font-mono"
                style={{
                  backgroundColor: "rgba(59, 130, 246, 0.15)",
                  color: "#60a5fa",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                  fontSize: "10px",
                }}
              >
                TECH PROVIDER • EMBEDDED SIGNUP
              </span>
            </div>
            <p className="text-secondary small mb-0 mt-1">
              Vinculación en 1 clic: abre el popup oficial de Meta, canjea el
              token de negocio, suscribe el webhook y da de alta el tenant en el
              motor IA.
            </p>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span
            className={`badge font-mono px-2.5 py-1.5 ${
              missingEnv
                ? "bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25"
                : sdkReady
                  ? "bg-success bg-opacity-10 text-success border border-success border-opacity-25"
                  : "bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25"
            }`}
          >
            {missingEnv
              ? "● Faltan variables VITE_META_*"
              : sdkReady
                ? "● SDK Meta Listo"
                : "◌ Cargando SDK..."}
          </span>
        </div>
      </div>

      {/* Formulario de Pre-asignación */}
      <form onSubmit={handleLaunchSignup} className="row g-3 align-items-end">
        <div className="col-md-3">
          <label className="form-label small text-secondary font-mono mb-1">
            1. RUBRO SAAS *
          </label>
          <select
            className="form-select form-select-sm bg-dark text-light border-secondary"
            value={form.rubro}
            onChange={(e) => setForm({ ...form, rubro: e.target.value })}
          >
            {rubros.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label small text-secondary font-mono mb-1">
            2. ID EMPRESA *
          </label>
          <input
            type="number"
            min="1"
            placeholder="Ej: 1"
            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
            value={form.empresaId}
            onChange={(e) => setForm({ ...form, empresaId: e.target.value })}
            required
          />
        </div>

        <div className="col-md-3">
          <label className="form-label small text-secondary font-mono mb-1">
            3. NOMBRE COMERCIAL *
          </label>
          <input
            type="text"
            placeholder="Ej: Club Deportivo"
            className="form-control form-control-sm bg-dark text-light border-secondary"
            value={form.nombreMostrar}
            onChange={(e) =>
              setForm({ ...form, nombreMostrar: e.target.value })
            }
            required
          />
        </div>

        <div className="col-md-2">
          <label className="form-label small text-secondary font-mono mb-1">
            4. TEL. ADMIN (OPC.)
          </label>
          <input
            type="text"
            placeholder="5493435..."
            className="form-control form-control-sm bg-dark text-light border-secondary font-mono"
            value={form.adminPhone}
            onChange={(e) => setForm({ ...form, adminPhone: e.target.value })}
          />
        </div>

        <div className="col-md-2">
          <button
            type="submit"
            disabled={connecting || !sdkReady || missingEnv}
            className="btn btn-success btn-sm w-100 fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{ height: "34px" }}
          >
            <i className="bi bi-box-arrow-up-right" />
            <span>{connecting ? "Vinculando..." : "Conectar Meta"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
