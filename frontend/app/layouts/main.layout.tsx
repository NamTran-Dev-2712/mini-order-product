import { Outlet } from "react-router";
import { Toaster } from "~/components/ui/sonner";

const MainLayout = () => {
  return (
    <div>
      <Outlet />
      <Toaster />
    </div>
  );
};

export default MainLayout;
