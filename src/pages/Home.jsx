import { Hand } from "lucide-react";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-full">

      <div className="bg-white shadow-xl rounded-3xl p-16 text-center max-w-2xl w-full">

        <Hand className="mx-auto text-blue-600 mb-6" size={60} />

        <h1 className="text-5xl font-bold text-blue-600 mb-4">
          ¡Hola de nuevo!
        </h1>

        <p className="text-xl text-gray-600 mb-2">
          Bienvenido al Sistema de Gestión de Mini Tienda
        </p>

        <p className="text-gray-400">
          Usa el menú lateral para administrar tus registros.
        </p>

      </div>
    </div>
  );
}
