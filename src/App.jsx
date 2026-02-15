// =======================
// App.jsx (rutas protegidas profesionales)
// =======================
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import LoginUserPage from "./pages/users/LoginUserPage";
import HomeDashboard from "./pages/HomeDashboard";
import UsuariosPage from "./pages/users/UsuariosPage";
import ProductosPage from "./pages/productos/ProductosPage";
import ClientesPage from "./pages/clientes/ClientesPage";
import SeguridadPage from "./pages/seguridad/SeguridadPage";

// función simple para validar token
const isAuthenticated = () => {
  return localStorage.getItem("token");
};

// componente de ruta protegida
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
        {/* Ruta pública */}
        <Route path="/login" element={<LoginUserPage />} />

        {/* Rutas protegidas dentro del layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomeDashboard />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          <Route path="productos" element={<ProductosPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="seguridad" element={<SeguridadPage />} />
        </Route>

        {/* Redirección global */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}


// =======================
// HomeDashboard.jsx (dashboard profesional)
// =======================
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, ShoppingCart, ShieldCheck } from "lucide-react";

const stats = [
  {
    title: "Usuarios",
    value: "12",
    icon: Users,
  },
  {
    title: "Productos",
    value: "35",
    icon: Package,
  },
  {
    title: "Ventas",
    value: "128",
    icon: ShoppingCart,
  },
  {
    title: "Seguridad",
    value: "OK",
    icon: ShieldCheck,
  },
];

export function HomeDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* título */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido al sistema de gestión de ventas.
        </p>
      </div>

      {/* tarjetas estadísticas */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index} className="shadow-md rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {item.title}
                </CardTitle>
                <Icon className="w-5 h-5 text-primary" />
              </CardHeader>

              <CardContent>
                <div className="text-2xl font-bold">{item.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* mensaje central bonito */}
      <Card className="rounded-2xl shadow-lg">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
          <h2 className="text-4xl font-bold text-primary">
            ¡Hola de nuevo!
          </h2>
          <p className="text-muted-foreground max-w-md">
            Usa el menú lateral para administrar usuarios, productos, clientes y
            configuraciones de seguridad del sistema.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
