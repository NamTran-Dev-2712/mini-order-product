import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import AdminHeader from "./admin.header";
import AdminSidebar from "./admin.sidebar";
import AuthProvider from "~/components/provider/auth.provider";
import RoleProvider from "~/components/provider/role.provider";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);

      // Auto-close sidebar on mobile
      if (width < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleSidebarToggle = () => setSidebarOpen(!sidebarOpen);

  return (
    <AuthProvider>
      {/* <RoleProvider> */}
      <div className="flex min-h-screen bg-background overflow-hidden">
        {/* Sidebar (hidden on mobile when closed) */}
        <div
          className={`transition-all duration-300 ${
            sidebarOpen ? "w-64 lg:w-64 md:w-56" : "w-0 md:w-0 lg:w-0"
          }`}
        >
          <AdminSidebar
            isOpen={sidebarOpen}
            onToggle={handleSidebarToggle}
            isMobile={isMobile}
            isTablet={isTablet}
          />
        </div>

        {/* Main content area */}
        <div className="flex flex-col flex-1 h-screen overflow-hidden">
          {/* Header */}
          <AdminHeader
            onSidebarToggle={handleSidebarToggle}
            isMobile={isMobile}
            sidebarOpen={sidebarOpen}
          />

          {/* Scrollable content */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 transition-all duration-300">
            <Outlet />
          </main>
        </div>
      </div>
      {/* </RoleProvider> */}
    </AuthProvider>
  );
};

export default AdminLayout;
