import { Outlet } from "react-router";
import { Toaster } from "~/components/ui/sonner";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store } from "~/store/store";
import { persistor } from "~/store/store";

const MainLayout = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className="flex flex-col min-h-screen">
          <Outlet />
          <Toaster />
        </div>
      </PersistGate>
    </Provider>
  );
};

export default MainLayout;
