import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function PrivateRoute({ roles = [] }) {
  const { isAuthenticated, hasRole } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles.length > 0 && !hasRole(...roles)) return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
}
