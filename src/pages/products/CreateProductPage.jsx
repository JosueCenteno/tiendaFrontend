import { useState } from "react";
import { createProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";

export default function CreateProductPage() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await createProduct(form);
    navigate("/products");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="codigo" placeholder="Código" onChange={handleChange} />
      <input name="nombre" placeholder="Nombre" onChange={handleChange} />
      <input name="marca" placeholder="Marca" onChange={handleChange} />

      <button type="submit">Guardar</button>
    </form>
  );
}
