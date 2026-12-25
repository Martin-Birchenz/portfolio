import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import PortfolioHome from "./pages/PortfolioHome";
import LegalPage from "./pages/LegalPage";
import LoginPage from "./pages/LoginPage";
import PanelPage from "./pages/PanelPage";
import ConectarWhatsappPage from "./pages/ConectarWhatsappPage";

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
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioHome />} />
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
      </BrowserRouter>
    </AuthProvider>
  );
}
