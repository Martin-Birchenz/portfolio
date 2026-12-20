const API_BASE = (
  import.meta.env.VITE_HUB_API_URL || "https://portfolio-9cdy.onrender.com/api"
).replace(/\/$/, "");

export function getStoredToken() {
  return localStorage.getItem("mb_hub_token");
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem("mb_hub_token", token);
  } else {
    localStorage.removeItem("mb_hub_token");
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.ok === false) {
    if (response.status === 401) {
      setStoredToken(null);
    }
    throw new Error(data.error || `Error HTTP ${response.status}`);
  }

  return data;
}

export const hubApi = {
  embeddedSignup: (payload) =>
    request("/bots/embedded-signup", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  me: () => request("/auth/me"),

  // Verticales y Simulador
  getPlaybook: () => request("/playbook"),
  getVerticales: () => request("/verticales"),
  updateVertical: (id, payload) =>
    request(`/verticales/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  // CRM B2B
  getProspectos: () => request("/prospectos"),
  createProspecto: (payload) =>
    request("/prospectos", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProspecto: (id, payload) =>
    request(`/prospectos/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteProspecto: (id) =>
    request(`/prospectos/${id}`, {
      method: "DELETE",
    }),

  // Bots & Tenants (mb-chatbot-motor)
  getTenants: () => request("/bots/tenants"),
  vincularTenant: (payload) =>
    request("/bots/vincular", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  cambiarEstadoTenant: (payload) =>
    request("/bots/estado", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  eliminarTenant: (rubro, empresaId) => {
    const qs = new URLSearchParams({
      rubro: String(rubro),
      empresaId: String(empresaId),
    }).toString();
    return request(`/bots/tenants?${qs}`, {
      method: "DELETE",
    });
  },
  resolverHandoff: (payload) =>
    request("/bots/handoff/resolver", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Inbox de Conversaciones (whatsapp_business_messaging)
  getConversaciones: (rubro, empresaId) => {
    const qs = new URLSearchParams({
      rubro,
      empresaId: String(empresaId),
    }).toString();
    return request(`/bots/mensajes/conversaciones?${qs}`);
  },
  getChatMensajes: (rubro, empresaId, telefono) => {
    const qs = new URLSearchParams({
      rubro,
      empresaId: String(empresaId),
      telefono: String(telefono),
    }).toString();
    return request(`/bots/mensajes/chat?${qs}`);
  },
  enviarMensajeWa: (payload) =>
    request("/bots/mensajes/enviar", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Gestión de Templates (whatsapp_business_management)
  getTemplates: (rubro, empresaId) => {
    const qs = new URLSearchParams({
      rubro,
      empresaId: String(empresaId),
    }).toString();
    return request(`/bots/templates?${qs}`);
  },
  createTemplate: (payload) =>
    request("/bots/templates", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Finanzas Personales & Independencia
  getFinanzas: () => request("/finanzas"),
  createPresupuestoItem: (payload) =>
    request("/finanzas/presupuesto", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updatePresupuestoItem: (id, payload) =>
    request(`/finanzas/presupuesto/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deletePresupuestoItem: (id) =>
    request(`/finanzas/presupuesto/${id}`, {
      method: "DELETE",
    }),
  createMovimiento: (payload) =>
    request("/finanzas/movimientos", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  deleteMovimiento: (id) =>
    request(`/finanzas/movimientos/${id}`, {
      method: "DELETE",
    }),
};
