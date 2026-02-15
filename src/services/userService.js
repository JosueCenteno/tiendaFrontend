import axiosInstance from "../api/axiosInstance";

export const loginUser = async (data) => {
  const res = await axiosInstance.post("/users/login", data);
  return res.data;
};

export const getUsers = async () => {
  const res = await axiosInstance.get("/users");
  return res.data;
};

