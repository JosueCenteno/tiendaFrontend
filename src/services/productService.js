import axios from "../api/axiosInstance";

export const getProducts = async () => {
  const res = await axios.get("/products");
  return res.data;
};

export const createProduct = async (data) => {
  const res = await axios.post("/products", data);
  return res.data;
};

export const updateProduct = async (id, data) => {
  const res = await axios.put(`/products/${id}`, data);
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await axios.delete(`/products/${id}`);
  return res.data;
};
