import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { lazy, Suspense } from "react";
import HomePage from "./pages/HomePage";

// Todo lo que no es la home se carga aparte: el panel interno y sus datos
// no viajan con el sitio público.
const PortfolioHome = lazy(() => import("./pages/PortfolioHome"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const PanelPage = lazy(() => import("./pages/PanelPage"));
const ConectarWhatsappPage = lazy(() => import("./pages/ConectarWhatsappPage"));

function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="bg-dark text-light min-vh-100 d-flex align-items-center justify-content-center font-mono">
        Verificando sesión...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={null}>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<HomePage />} />
          <Route path="/martin" element={<PortfolioHome />} />
          <Route
            path="/privacy-policy"
            element={<LegalPage docKey="privacy" />}
          />
          <Route
            path="/terms-of-service"
            element={<LegalPage docKey="terms" />}
          />
          <Route
            path="/data-deletion"
            element={<LegalPage docKey="deletion" />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/conectar-whatsapp" element={<ConectarWhatsappPage />} />

          {/* Zona Privada Autenticada */}
          <Route
            path="/panel"
            element={
              <PrivateRoute>
                <PanelPage />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
