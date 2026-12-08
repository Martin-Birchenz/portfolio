import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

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

function sanitizeTenant(tenant) {
  if (!tenant) return null;
  const { accessToken, access_token, ...safe } = tenant;
  return {
    ...safe,
    hasToken: Boolean(accessToken || access_token),
  };
}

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

    const safeTenants = (data.tenants || []).map(sanitizeTenant);
    return res.json({ ok: true, tenants: safeTenants });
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
    const response = await fetch(`${baseUrl}/api/tenants/estado`, {
      method: "PATCH",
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
        error: data.error || "Error al actualizar estado del tenant",
      });
    }

    return res.json({ ok: true, tenant: sanitizeTenant(data.tenant) });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// Intercambio OAuth de WhatsApp Embedded Signup (Tech Provider)
router.post("/embedded-signup", async (req, res) => {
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

    // 1. Canjear el code de Embedded Signup por el access_token de negocio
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

    // 2. Suscribir nuestra App a los webhooks de la WABA del cliente
    const subRes = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(wabaId)}/subscribed_apps`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    const subData = await subRes.json().catch(() => ({}));
    if (!subRes.ok || !subData.success) {
      console.warn("[EMBEDDED SIGNUP] Aviso al suscribir WABA:", subData);
    }

    // 3. Vincular el tenant en mb-chatbot-motor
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
});

export default router;
