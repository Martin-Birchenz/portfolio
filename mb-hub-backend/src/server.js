import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import verticalesRoutes from "./routes/verticales.routes.js";
import prospectosRoutes from "./routes/prospectos.routes.js";
import botsRoutes from "./routes/bots.routes.js";
import finanzasRoutes from "./routes/finanzas.routes.js";
import playbookRoutes from "./routes/playbook.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  }),
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "mb-hub-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/verticales", verticalesRoutes);
app.use("/api/prospectos", prospectosRoutes);
app.use("/api/bots", botsRoutes);
app.use("/api/finanzas", finanzasRoutes);
app.use("/api/playbook", playbookRoutes);

async function start() {
  try {
    const conn = await pool.getConnection();
    console.log("Conectado a MySQL (mb_hubdb) correctamente.");
    conn.release();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`mb-hub-backend escuchando en puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error fatal al conectar con MySQL:", error.message);
    process.exit(1);
  }
}

start();
