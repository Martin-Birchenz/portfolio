import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v21.0";

function getChatbotConfig() {
  const baseUrl = (process.env.CHATBOT_API_URL || "").replace(/\/$/, "");
  const adminKey = process.env.CHATBOT_ADMIN_KEY || "";
  if (!baseUrl || !adminKey) {
    throw new Error(
      "Falta configurar CHATBOT_API_URL o CHATBOT_ADMIN_KEY en el servidor",
    );
  }
  return { baseUrl, adminKey };
}

function mapEstadoTenant(rawEstado) {
  const normalized = String(rawEstado || "ACTIVE")
    .trim()
    .toUpperCase();
  if (normalized === "ACTIVE" || normalized === "ACTIVO") return "activo";
  if (normalized === "PAUSED" || normalized === "PAUSADO") return "pausado";
  if (normalized === "INACTIVE" || normalized === "INACTIVO") return "inactivo";
  return "inactivo";
}

function normalizeTenantContract(tenant) {
  if (!tenant) return null;

  const {
    accessToken,
    access_token,
    empresaId,
    empresa_id,
    nombreMostrar,
    nombre_mostrar,
    nombreCliente,
    nombre_cliente,
    phoneNumberId,
    phone_number_id,
    wabaId,
    waba_id,
    displayPhone,
    display_phone,
    adminPhone,
    admin_phone,
    estado,
    status,
    hasToken,
  } = tenant;

  const resolvedEmpresaId = Number(empresaId ?? empresa_id ?? 0) || null;
  const resolvedHasToken =
    typeof hasToken === "boolean"
      ? hasToken
      : Boolean(accessToken || access_token);

  return {
    id: tenant.id ?? null,
    rubro: tenant.rubro ?? "",
    empresaId: resolvedEmpresaId,
    nombreMostrar:
      nombreMostrar ?? nombre_mostrar ?? nombreCliente ?? nombre_cliente ?? "",
    phoneNumberId: phoneNumberId ?? phone_number_id ?? null,
    wabaId: wabaId ?? waba_id ?? null,
    displayPhone: displayPhone ?? display_phone ?? null,
    adminPhone: adminPhone ?? admin_phone ?? null,
    estado: mapEstadoTenant(estado ?? status),
    hasToken: resolvedHasToken,
  };
}

function sanitizeTenant(tenant) {
  if (!tenant) return null;
  const { accessToken, access_token, ...safe } = tenant;
  return {
    ...safe,
    hasToken: Boolean(accessToken || access_token),
  };
}

async function handleEmbeddedSignup(req, res) {
  try {
    const {
      code,
      phoneNumberId,
      wabaId,
      rubro,
      empresaId,
      nombreMostrar,
      adminPhone,
    } = req.body || {};

    if (!code || !phoneNumberId || !wabaId || !rubro || !empresaId) {
      return res.status(400).json({
        ok: false,
        error:
          "Faltan datos obligatorios (code, phoneNumberId, wabaId, rubro o empresaId)",
      });
    }

    const appId = process.env.META_APP_ID;
    const appSecret = process.env.META_APP_SECRET;
    if (!appId || !appSecret) {
      return res.status(500).json({
        ok: false,
        error:
          "Falta configurar META_APP_ID o META_APP_SECRET en mb-hub-backend",
      });
    }

    const tokenParams = new URLSearchParams({
      client_id: appId,
      client_secret: appSecret,
      code: String(code),
    });

    const tokenRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token?${tokenParams.toString()}`,
    );
    const tokenData = await tokenRes.json();

    if (!tokenRes.ok || !tokenData.access_token) {
      return res.status(400).json({
        ok: false,
        error:
          tokenData?.error?.message ||
          "Meta rechazó el intercambio del código OAuth (code expirado o inválido)",
      });
    }

    const accessToken = tokenData.access_token;

    const subRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(wabaId)}/subscribed_apps`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    const subData = await subRes.json().catch(() => ({}));
    if (!subRes.ok || !subData.success) {
      console.warn("[EMBEDDED SIGNUP] Aviso al suscribir WABA:", subData);
    }

    const { baseUrl, adminKey } = getChatbotConfig();
    const vincularRes = await fetch(`${baseUrl}/api/tenants/vincular`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify({
        rubro,
        empresaId: Number(empresaId),
        nombreMostrar: nombreMostrar || `${rubro}-${empresaId}`,
        phoneNumberId: String(phoneNumberId),
        wabaId: String(wabaId),
        accessToken,
        adminPhone: adminPhone || undefined,
      }),
    });

    const vincularData = await vincularRes.json();
    if (!vincularRes.ok || !vincularData.ok) {
      return res.status(vincularRes.status).json({
        ok: false,
        error:
          vincularData.error ||
          "Error al guardar el tenant en mb-chatbot-motor",
      });
    }

    return res.status(201).json({
      ok: true,
      webhookSubscribed: Boolean(subData.success),
      tenant: sanitizeTenant(vincularData.tenant),
    });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
}

// --- EMBEDDED SIGNUP (META TECH PROVIDER - ACCESO CLIENTE / PANEL) ---
router.post("/embedded-signup", handleEmbeddedSignup);

// A partir de aquí, todas las rutas de administración exigen sesión autenticada
router.use(requireAuth);

// --- TENANTS ---
router.get("/tenants", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const response = await fetch(`${baseUrl}/api/tenants`, {
      headers: { "x-admin-key": adminKey },
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al consultar tenants en el motor",
      });
    }

    const normalizedTenants = (data.tenants || []).map(normalizeTenantContract);
    return res.json({ ok: true, tenants: normalizedTenants });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/vincular", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const response = await fetch(`${baseUrl}/api/tenants/vincular`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(req.body || {}),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al vincular tenant",
      });
    }

    return res
      .status(201)
      .json({ ok: true, tenant: sanitizeTenant(data.tenant) });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.patch("/estado", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const body = req.body || {};
    const empId = body.empresaId ?? body.empresa_id;
    const payload = {
      ...body,
      empresaId: empId,
      empresa_id: empId,
    };

    const response = await fetch(`${baseUrl}/api/tenants/estado`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al actualizar estado del tenant",
      });
    }

    return res.json({ ok: true, tenant: sanitizeTenant(data.tenant) });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.delete("/tenants", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const rubro = req.query.rubro || req.body?.rubro;
    const empresaId =
      req.query.empresaId ||
      req.query.empresa_id ||
      req.body?.empresaId ||
      req.body?.empresa_id;

    if (!rubro || !empresaId) {
      return res.status(400).json({
        ok: false,
        error: "Faltan rubro o empresaId para eliminar el tenant",
      });
    }

    const qs = new URLSearchParams({
      rubro: String(rubro),
      empresaId: String(empresaId),
    }).toString();

    const response = await fetch(`${baseUrl}/api/tenants?${qs}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify({
        rubro: String(rubro),
        empresaId: Number(empresaId),
        empresa_id: Number(empresaId),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.ok === false) {
      return res.status(response.status || 500).json({
        ok: false,
        error: data.error || "Error al eliminar tenant en el motor",
      });
    }

    return res.json({ ok: true, ...data });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/handoff/resolver", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const response = await fetch(`${baseUrl}/api/tenants/handoff/resolver`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(req.body || {}),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al reactivar bot para el contacto",
      });
    }

    return res.json({ ok: true, ...data });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// --- INBOX DE CONVERSACIONES (whatsapp_business_messaging) ---
router.get("/mensajes/conversaciones", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const qs = new URLSearchParams(req.query).toString();
    const response = await fetch(
      `${baseUrl}/api/mensajes/conversaciones?${qs}`,
      {
        headers: { "x-admin-key": adminKey },
      },
    );
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al obtener conversaciones",
      });
    }
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.get("/mensajes/chat", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const qs = new URLSearchParams(req.query).toString();
    const response = await fetch(`${baseUrl}/api/mensajes/chat?${qs}`, {
      headers: { "x-admin-key": adminKey },
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al obtener historial del chat",
      });
    }
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/mensajes/enviar", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const response = await fetch(`${baseUrl}/api/mensajes/enviar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(req.body || {}),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al enviar mensaje por WhatsApp",
      });
    }
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// --- GESTIÓN DE TEMPLATES (whatsapp_business_management) ---
router.get("/templates", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const qs = new URLSearchParams(req.query).toString();
    const response = await fetch(`${baseUrl}/api/templates?${qs}`, {
      headers: { "x-admin-key": adminKey },
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al listar templates de Meta",
      });
    }
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/templates", async (req, res) => {
  try {
    const { baseUrl, adminKey } = getChatbotConfig();
    const response = await fetch(`${baseUrl}/api/templates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(req.body || {}),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data.error || "Error al crear template en Meta",
      });
    }
    return res.status(201).json(data);
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

export default router;
