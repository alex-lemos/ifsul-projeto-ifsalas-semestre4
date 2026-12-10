// src/routes/AdminRoute.jsx
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/Auth";

export default function AdminRoute() {
  const { usuario } = useAuth();

  return usuario?.is_admin
    ? <Outlet />
    : <Navigate to="/" replace />;
}