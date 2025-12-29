import { Navigate, Outlet } from "react-router-dom";
import { Role } from "../types/employee";
import { useAuth } from "../contexts/AuthContext";

interface RequiredRoleProps {
  roles: Role[];
}

export default function RequireRole({ roles }: RequiredRoleProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }
  return <Outlet />;
}
