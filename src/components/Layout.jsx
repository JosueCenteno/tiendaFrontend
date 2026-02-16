import { Link, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Home, Users, Package, ShoppingCart } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5 space-y-4">
        <h2 className="text-2xl font-bold">Mi Sistema</h2>

        <nav className="space-y-2">
          <Link to="/" className="flex items-center gap-2 hover:text-blue-400">
            <Home size={18} /> Inicio
          </Link>

          <Link to="/usuarios" className="flex items-center gap-2 hover:text-blue-400">
            <Users size={18} /> Usuarios
          </Link>

          <Link to="/productos" className="flex items-center gap-2 hover:text-blue-400">
            <Package size={18} /> Productos
          </Link>

          <Link to="/clientes" className="flex items-center gap-2 hover:text-blue-400">
            <ShoppingCart size={18} /> Clientes
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 py-2 rounded"
        >
          <LogOut className="inline mr-2" size={16} />
          Cerrar sesión
        </button>
      </aside>

      {/* Contenido */}
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
}
