import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProducts, updateProduct } from "../../services/productService";

export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    marca: ""
  });

  // 🔹 Cargar datos del producto al abrir la página
  useEffect(() => {
    const loadProduct = async () => {
      const products = await getProducts();
      const product = products.find(p => p._id === id);

      if (product) {
        setForm({
          codigo: product.codigo || "",
          nombre: product.nombre || "",
          marca: product.marca || ""
        });
      }
    };

    loadProduct();
  }, [id]);

  // 🔹 Manejar cambios en inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🔹 Enviar actualización
  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProduct(id, form);
    navigate("/products");
  };

  return (
    <div>
      <h2>Editar Producto</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="codigo"
          placeholder="Código"
          value={form.codigo}
          onChange={handleChange}
        />

        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />

        <input
          name="marca"
          placeholder="Marca"
          value={form.marca}
          onChange={handleChange}
        />

        <button type="submit">Actualizar</button>
        <button type="button" onClick={() => navigate("/products")}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
