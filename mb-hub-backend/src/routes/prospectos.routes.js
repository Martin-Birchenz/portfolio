import { Router } from "express";
import { z } from "zod";
import pool from "../config/db.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

const estadosValidos = [
  "CONTACTADO",
  "RESPUESTA",
  "DEMO_AGENDADA",
  "PROPUESTA_ENVIADA",
  "CERRADO_GANADO",
  "DESCARTADO",
];

const prospectoSchema = z.object({
  fecha_contacto: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida (YYYY-MM-DD)"),
  vertical_codigo: z.string().min(2).max(40),
  empresa: z.string().min(2, "Empresa requerida").max(160),
  contacto_nombre: z.string().max(120).nullable().optional(),
  telefono_canal: z.string().min(3, "Teléfono o canal requerido").max(120),
  estado: z.enum(estadosValidos).default("CONTACTADO"),
  dolor_detectado: z.string().nullable().optional(),
  proxima_accion: z.string().max(255).nullable().optional(),
  fecha_seguimiento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .optional(),
});

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM hub_prospectos ORDER BY fecha_contacto DESC, id DESC",
    );
    return res.json({ ok: true, prospectos: rows });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = prospectoSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }

    const d = parsed.data;
    const [result] = await pool.query(
      `INSERT INTO hub_prospectos
        (fecha_contacto, vertical_codigo, empresa, contacto_nombre, telefono_canal, estado, dolor_detectado, proxima_accion, fecha_seguimiento)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.fecha_contacto,
        d.vertical_codigo,
        d.empresa,
        d.contacto_nombre || null,
        d.telefono_canal,
        d.estado,
        d.dolor_detectado || null,
        d.proxima_accion || null,
        d.fecha_seguimiento || null,
      ],
    );

    const [created] = await pool.query(
      "SELECT * FROM hub_prospectos WHERE id = ?",
      [result.insertId],
    );
    return res.status(201).json({ ok: true, prospecto: created[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });

    const parsed = prospectoSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }

    const fields = [];
    const values = [];
    for (const [key, val] of Object.entries(parsed.data)) {
      if (val !== undefined) {
        fields.push(`${key} = ?`);
        values.push(val === "" ? null : val);
      }
    }

    if (fields.length === 0) {
      return res.status(400).json({ ok: false, error: "Nada para actualizar" });
    }

    values.push(id);
    await pool.query(
      `UPDATE hub_prospectos SET ${fields.join(", ")} WHERE id = ?`,
      values,
    );

    const [updated] = await pool.query(
      "SELECT * FROM hub_prospectos WHERE id = ?",
      [id],
    );
    return res.json({ ok: true, prospecto: updated[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });

    await pool.query("DELETE FROM hub_prospectos WHERE id = ?", [id]);
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

export default router;
