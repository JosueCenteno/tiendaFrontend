import { Navigate } from "react-router-dom";
import { isAuth } from "../utils/auth";

export default function ProtectedRoute({ children }) {
  if (!isAuth()) return <Navigate to="/login" />;
  return children;
}
