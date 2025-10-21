import useAuth from "~/store/auth/auth.hook";
import { Role } from "~/types/entities/user.types";
import { Navigate, Outlet } from "react-router";

const ClientProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth();

  if (auth.user?.role === Role.ADMIN) {
    return <Navigate to="/admin/dashboard" />;
  }

  return <>{children ? children : <Outlet />}</>;
};

export default ClientProvider;
