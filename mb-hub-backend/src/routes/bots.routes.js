import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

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

// Enmascara cualquier token secreto antes de enviarlo al navegador
function sanitizeTenant(tenant) {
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

export default router;
