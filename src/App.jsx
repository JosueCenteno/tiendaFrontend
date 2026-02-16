import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import LoginUserPage from "./pages/users/LoginUserPage";
import Home from "./pages/Home";

import UsuariosPage from "./pages/users/UsuariosPage";
import ProductsPage from "./pages/products/ProductsPage";

import ClientesPage from "./pages/clientes/ClientesPage";
import SeguridadPage from "./pages/seguridad/SeguridadPage";

// validar token
const isAuthenticated = () => {
  return localStorage.getItem("token");
};

// ruta protegida
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* pública */}
        <Route path="/login" element={<LoginUserPage />} />

        {/* privadas */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          <Route path="productos" element={<ProductsPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="seguridad" element={<SeguridadPage />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
