import { Router } from "express";
import { z } from "zod";
import pool from "../config/db.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

const presupuestoSchema = z.object({
  categoria: z.string().min(2).max(60),
  concepto: z.string().min(2).max(140),
  pagador: z.enum(["YO", "PAPA", "FUTURO_ALQUILER"]),
  monto_mensual: z.coerce.number().min(0),
  medio_pago: z.string().max(60).nullable().optional(),
  notas: z.string().max(255).nullable().optional(),
  activo: z.boolean().or(z.number().int().min(0).max(1)).optional(),
});

const movimientoSchema = z.object({
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida (YYYY-MM-DD)"),
  tipo: z.enum(["INGRESO", "GASTO"]),
  categoria: z.string().min(2).max(60),
  descripcion: z.string().min(2).max(180),
  monto: z.coerce.number().positive("El monto debe ser mayor a 0"),
  medio_pago: z.string().min(2).max(60).default("Mercado Pago"),
  pagador: z.enum(["YO", "PAPA"]).default("YO"),
});

// Obtener estructura mensual + movimientos recientes
router.get("/", async (req, res) => {
  try {
    const [presupuesto] = await pool.query(
      "SELECT * FROM hub_finanzas_presupuesto ORDER BY pagador ASC, categoria ASC, id ASC",
    );
    const [movimientos] = await pool.query(
      "SELECT * FROM hub_finanzas_movimientos ORDER BY fecha DESC, id DESC LIMIT 150",
    );
    return res.json({ ok: true, presupuesto, movimientos });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// Crear ítem de costo fijo / recurrente
router.post("/presupuesto", async (req, res) => {
  try {
    const parsed = presupuestoSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }
    const d = parsed.data;
    const [result] = await pool.query(
      `INSERT INTO hub_finanzas_presupuesto (categoria, concepto, pagador, monto_mensual, medio_pago, notas, activo)
       VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [
        d.categoria,
        d.concepto,
        d.pagador,
        d.monto_mensual,
        d.medio_pago || null,
        d.notas || null,
      ],
    );
    const [created] = await pool.query(
      "SELECT * FROM hub_finanzas_presupuesto WHERE id = ?",
      [result.insertId],
    );
    return res.status(201).json({ ok: true, item: created[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// Editar monto, pagador o estado de un ítem del presupuesto
router.patch("/presupuesto/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });

    const parsed = presupuestoSchema.partial().safeParse(req.body);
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
        values.push(typeof val === "boolean" ? (val ? 1 : 0) : val);
      }
    }

    if (!fields.length)
      return res.status(400).json({ ok: false, error: "Nada para actualizar" });

    values.push(id);
    await pool.query(
      `UPDATE hub_finanzas_presupuesto SET ${fields.join(", ")} WHERE id = ?`,
      values,
    );

    const [updated] = await pool.query(
      "SELECT * FROM hub_finanzas_presupuesto WHERE id = ?",
      [id],
    );
    return res.json({ ok: true, item: updated[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.delete("/presupuesto/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });
    await pool.query("DELETE FROM hub_finanzas_presupuesto WHERE id = ?", [id]);
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

// Registrar ingreso o gasto diario
router.post("/movimientos", async (req, res) => {
  try {
    const parsed = movimientoSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }
    const d = parsed.data;
    const [result] = await pool.query(
      `INSERT INTO hub_finanzas_movimientos (fecha, tipo, categoria, descripcion, monto, medio_pago, pagador)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        d.fecha,
        d.tipo,
        d.categoria,
        d.descripcion,
        d.monto,
        d.medio_pago,
        d.pagador,
      ],
    );
    const [created] = await pool.query(
      "SELECT * FROM hub_finanzas_movimientos WHERE id = ?",
      [result.insertId],
    );
    return res.status(201).json({ ok: true, movimiento: created[0] });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.delete("/movimientos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ ok: false, error: "ID inválido" });
    await pool.query("DELETE FROM hub_finanzas_movimientos WHERE id = ?", [id]);
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

export default router;
