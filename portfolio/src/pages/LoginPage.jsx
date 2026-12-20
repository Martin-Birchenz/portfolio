import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/panel" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/panel", { replace: true });
    } catch (err) {
      setError(err.message || "No se pudo iniciar sesión");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column justify-content-center align-items-center p-3">
      <div
        className="card bg-black border-secondary p-4 shadow-lg w-100"
        style={{ maxWidth: "420px" }}
      >
        <div className="text-center mb-4">
          <Link
            to="/"
            className="text-decoration-none fw-bold fs-4 font-mono text-white"
          >
            MB<span className="text-primary">.hub</span>
          </Link>
          <p className="text-secondary small mt-1 mb-0">
            Centro de Comando Operativo & Gestión Multi-Tenant
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small font-mono" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label small text-secondary font-mono">
              Email operador
            </label>
            <input
              type="email"
              className="form-control bg-dark text-light border-secondary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="birchenzmartin@gmail.com"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="form-label small text-secondary font-mono">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control bg-dark text-light border-secondary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary fw-semibold py-2 mt-2"
          >
            {submitting ? "Ingresando..." : "Ingresar al Centro de Comando"}
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <Link
            to="/"
            className="text-secondary small text-decoration-none font-mono"
          >
            ← Volver al portfolio público
          </Link>
        </div>
      </div>
    </div>
  );
}
