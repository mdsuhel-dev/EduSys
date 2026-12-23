import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export const GuestRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading session...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
