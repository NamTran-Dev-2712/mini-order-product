import { Outlet, useLoaderData, type LoaderFunctionArgs } from "react-router";
import { Toaster } from "~/components/ui/sonner";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react.js";
import { store } from "~/store/store";
import { persistor } from "~/store/store";
import type { LoginResponse } from "~/services/auth/dto/login.response";
import { authServiceFromServer } from "~/services/auth/auth.server";
import UserProvider from "~/components/provider/user.provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { withCookieForwarding } from "~/common/helpers/loader.helper";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const res = await authServiceFromServer.getProfile(request);

    if (res.success && res.data) {
      // Automatically forward any new cookies (from token refresh) to browser
      return withCookieForwarding(res.data);
    } else {
      return withCookieForwarding(null);
    }
  } catch (error) {
    return null;
  }
};

const queryClient = new QueryClient();

const MainLayout = () => {
  const user = useLoaderData<LoginResponse | null>();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <UserProvider user={user}>
          <QueryClientProvider client={queryClient}>
            <div className="flex flex-col min-h-screen">
              <Outlet />
              <Toaster />
            </div>
          </QueryClientProvider>
        </UserProvider>
      </PersistGate>
    </Provider>
  );
};

export default MainLayout;
