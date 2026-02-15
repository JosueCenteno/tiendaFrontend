import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;
    await deleteProduct(id);
    loadData();
  };

  return (
    <div>
      <h2>Gestión de Productos</h2>

      <button onClick={() => navigate("/products/create")}>
        + Nuevo
      </button>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.codigo}</td>
              <td>{p.nombre}</td>
              <td>{p.marca}</td>
              <td>
                <button onClick={() => navigate(`/products/edit/${p._id}`)}>✏</button>
                <button onClick={() => handleDelete(p._id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
