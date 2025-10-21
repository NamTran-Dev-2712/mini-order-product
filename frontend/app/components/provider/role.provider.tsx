import useAuth from "~/store/auth/auth.hook";
import { Role } from "~/types/entities/user.types";
import { Navigate, Outlet } from "react-router";

const RoleProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth();

  if (auth.user?.role === Role.USER) {
    return <Navigate to="/" />;
  }
  if (!auth.isLogin) {
    return <Navigate to="/login" />;
  }

  return <>{children ? children : <Outlet />}</>;
};

export default RoleProvider;
