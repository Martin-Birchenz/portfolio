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

  // Guardamos los IDs de sesión que Meta envía por window.message antes de cerrar el popup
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

    window.FB.login(
      async (response) => {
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

  return (
    <div className="card bg-black border-primary p-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h5 className="fw-bold text-white mb-0">
            Conectar WhatsApp con Meta (Embedded Signup)
          </h5>
          <span className="text-secondary small font-mono">
            Alta automática Tech Provider • Canjea token y suscribe webhook sin
            copiar credenciales
          </span>
        </div>
        <span
          className={`badge font-mono ${
            sdkReady ? "bg-success bg-opacity-10 text-success" : "bg-secondary"
          }`}
        >
          {sdkReady ? "SDK Meta Listo" : "Cargando SDK..."}
        </span>
      </div>

      <form onSubmit={handleLaunchSignup} className="row g-2 align-items-end">
        <div className="col-md-3">
          <label className="form-label small text-secondary font-mono mb-1">
            Rubro SaaS *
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
            ID Empresa *
          </label>
          <input
            type="number"
            min="1"
            placeholder="Ej: 1"
            className="form-control form-control-sm bg-dark text-light border-secondary"
            value={form.empresaId}
            onChange={(e) => setForm({ ...form, empresaId: e.target.value })}
            required
          />
        </div>

        <div className="col-md-3">
          <label className="form-label small text-secondary font-mono mb-1">
            Nombre Comercial *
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
            Tel. Admin (derivación)
          </label>
          <input
            type="text"
            placeholder="5493435..."
            className="form-control form-control-sm bg-dark text-light border-secondary"
            value={form.adminPhone}
            onChange={(e) => setForm({ ...form, adminPhone: e.target.value })}
          />
        </div>

        <div className="col-md-2">
          <button
            type="submit"
            disabled={connecting || !sdkReady}
            className="btn btn-primary btn-sm w-100 fw-semibold py-2"
          >
            {connecting ? "Vinculando..." : "Conectar WhatsApp"}
          </button>
        </div>
      </form>
    </div>
  );
}
