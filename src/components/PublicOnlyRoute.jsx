import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function PublicOnlyRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const redirectTo = location.state?.from?.pathname || "/movies";
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}