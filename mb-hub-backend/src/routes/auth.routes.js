import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import pool from "../config/db.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(4, "Contraseña requerida"),
});

router.post("/login", async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: parsed.error.issues[0].message });
    }

    const { email, password } = parsed.data;
    const [rows] = await pool.query(
      "SELECT id, nombre, email, password_hash, activo FROM hub_users WHERE email = ? LIMIT 1",
      [email.trim().toLowerCase()],
    );

    const user = rows[0];
    if (!user || !user.activo) {
      return res
        .status(401)
        .json({ ok: false, error: "Credenciales inválidas" });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res
        .status(401)
        .json({ ok: false, error: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, nombre: user.nombre },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
    );

    return res.json({
      ok: true,
      token,
      user: { id: user.id, nombre: user.nombre, email: user.email },
    });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({ ok: true, user: req.user });
});

export default router;
