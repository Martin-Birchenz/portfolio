import { Router } from "express";
import { z } from "zod";
import pool from "../config/db.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM hub_verticales ORDER BY id ASC",
    );
    return res.json({ ok: true, verticales: rows });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

const updateVerticalSchema = z.object({
  clientes_activos: z.number().int().min(0).optional(),
  estado_demo: z
    .enum(["EN_PRODUCCION", "DEMO_LISTA", "EN_DESARROLLO"])
    .optional(),
  tiene_loom: z.boolean().or(z.number().int().min(0).max(1)).optional(),
  tiene_folleto: z.boolean().or(z.number().int().min(0).max(1)).optional(),
  tiene_sla: z.boolean().or(z.number().int().min(0).max(1)).optional(),
  proximo_hito: z.string().max(255).nullable().optional(),
  nota_tarifa: z.string().max(255).nullable().optional(),
  setup_core: z.number().min(0).optional(),
  abono_core: z.number().min(0).optional(),
  setup_web: z.number().min(0).optional(),
  abono_web: z.number().min(0).optional(),
  setup_bot: z.number().min(0).optional(),
  abono_bot: z.number().min(0).optional(),
  meta_clientes: z.number().int().min(0).optional(),
  meta_con_web: z.number().int().min(0).optional(),
  meta_con_bot: z.number().int().min(0).optional(),
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });

    const parsed = updateVerticalSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }

    const data = parsed.data;
    const fields = [];
    const values = [];

    for (const [key, val] of Object.entries(data)) {
      if (val !== undefined) {
        fields.push(`${key} = ?`);
        values.push(typeof val === "boolean" ? (val ? 1 : 0) : val);
      }
    }

    if (fields.length === 0) {
      return res.status(400).json({ ok: false, error: "Nada para actualizar" });
    }

    values.push(id);
    await pool.query(
      `UPDATE hub_verticales SET ${fields.join(", ")} WHERE id = ?`,
      values,
    );

    const [updated] = await pool.query(
      "SELECT * FROM hub_verticales WHERE id = ?",
      [id],
    );
    return res.json({ ok: true, vertical: updated[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

export default router;
