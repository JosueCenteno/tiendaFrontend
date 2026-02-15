import { useState } from "react";
import { loginUser } from "../../services/userService";
import { saveToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

export default function LoginUserPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await loginUser(form);
    saveToken(data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button type="submit">Ingresar</button>
    </form>
  );
}
