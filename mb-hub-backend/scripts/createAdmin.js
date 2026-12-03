import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import pool from "../src/config/db.js";

dotenv.config();

async function run() {
  const nombre = process.env.ADMIN_NAME || "Martín Birchenz";
  const email = (process.env.ADMIN_EMAIL || "birchenzmartin@gmail.com")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.error(
      "Definí ADMIN_PASSWORD en tu .env antes de correr este script.",
    );
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO hub_users (nombre, email, password_hash, activo)
     VALUES (?, ?, ?, 1)
     ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), password_hash = VALUES(password_hash), activo = 1`,
    [nombre, email, hash],
  );

  console.log(`Usuario admin listo: ${email}`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Error creando admin:", err.message);
  process.exit(1);
});
