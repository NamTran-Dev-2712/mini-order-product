import { Outlet } from "react-router";
import GuestOnlyProvider from "~/components/provider/guest-only.provider";

const AuthLayout = () => {
  return (
    <GuestOnlyProvider>
      <div className="flex flex-col min-h-screen">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </GuestOnlyProvider>
  );
};

export default AuthLayout;
