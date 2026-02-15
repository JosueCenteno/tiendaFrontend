import { Link, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Home, Users, Package, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getToken, removeToken } from "../utils/auth";

export default function Layout() {
  const navigate = useNavigate();
  const token = getToken();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  if (!token) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-4 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Tienda App</h1>

          <nav className="space-y-2">
            <Link to="/" className="block">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Home size={18} /> Inicio
              </Button>
            </Link>

            <Link to="/users" className="block">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Users size={18} /> Usuarios
              </Button>
            </Link>

            <Link to="/products" className="block">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Package size={18} /> Productos
              </Button>
            </Link>

            <Link to="/customers" className="block">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <ShoppingCart size={18} /> Clientes
              </Button>
            </Link>
          </nav>
        </div>

        <Button
          variant="destructive"
          className="gap-2"
          onClick={handleLogout}
        >
          <LogOut size={18} /> Cerrar sesión
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Card className="p-6 rounded-2xl shadow-sm bg-white">
          <Outlet />
        </Card>
      </main>
    </div>
  );
}
