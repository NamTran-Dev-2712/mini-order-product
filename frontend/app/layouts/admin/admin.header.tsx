import { useState } from "react";
import { useLocation } from "react-router";
import { useTheme } from "next-themes";
import {
  Search,
  Bell,
  Sun,
  Moon,
  User,
  LogOut,
  Settings,
  Menu,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import useAuth from "~/store/auth/auth.hook";
import { authSerivce } from "~/services/auth/auth.service";

interface AdminHeaderProps {
  onSidebarToggle: () => void;
  isMobile: boolean;
  sidebarOpen: boolean;
}

const AdminHeader = ({
  onSidebarToggle,
  isMobile,
  sidebarOpen,
}: AdminHeaderProps) => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [notifications] = useState(3);
  const { isLogin, user } = useAuth();

  // 🧭 Generate breadcrumb dynamically from URL path
  const getBreadcrumb = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const breadcrumbs: string[] = [];

    if (
      pathSegments.length === 0 ||
      (pathSegments.length === 1 && pathSegments[0] === "admin")
    ) {
      return "Bảng điều khiển";
    }

    pathSegments.forEach((segment) => {
      if (segment === "admin") return;
      const formatted =
        segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
      breadcrumbs.push(formatted);
    });

    return breadcrumbs.join(" / ");
  };

  const pageTitle = getBreadcrumb();

  const handleLogout = async () => {
    await authSerivce.logout();
    // Reload page to reset state
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 lg:px-6">
        {/* 🍔 Mobile Sidebar Toggle */}
        {(!sidebarOpen || isMobile) && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onSidebarToggle}
            className="mr-2"
          >
            <Menu className="size-5" />
            <span className="sr-only">Chuyển đổi thanh bên</span>
          </Button>
        )}

        {/* 🧭 Page Title / Breadcrumb */}
        <div className="flex-1 min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-tight">
            {pageTitle}
          </h1>
        </div>

        {/* 🔍 Search bar (hidden on mobile) */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
            <Input placeholder="Tìm kiếm..." className="pl-8 w-full" />
          </div>
        </div>

        {/* ⚙️ Right Side Controls */}
        <div className="flex items-center gap-2">
          {/* ☀️ Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="h-9 w-9 relative"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Chuyển đổi chủ đề</span>
          </Button>

          {/* 🔔 Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-9 w-9">
                <Bell className="size-4" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                    {notifications}
                  </span>
                )}
                <span className="sr-only">Thông báo</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Thông báo</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-80 overflow-y-auto">
                <DropdownMenuItem className="flex flex-col items-start p-3">
                  <div className="flex w-full justify-between">
                    <span className="font-medium">Đăng ký người dùng mới</span>
                    <span className="text-xs text-muted-foreground">
                      2 phút trước
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    John Doe đã đăng ký một tài khoản mới
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start p-3">
                  <div className="flex w-full justify-between">
                    <span className="font-medium">Cập nhật sản phẩm</span>
                    <span className="text-xs text-muted-foreground">
                      1 giờ trước
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Giá sản phẩm "iPhone 15" đã được cập nhật
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start p-3">
                  <div className="flex w-full justify-between">
                    <span className="font-medium">Bảo trì hệ thống</span>
                    <span className="text-xs text-muted-foreground">
                      3 giờ trước
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Bảo trì theo lịch trình sẽ diễn ra tối nay lúc 2 giờ sáng
                  </span>
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-center text-sm font-medium">
                Xem tất cả các thông báo
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* 👤 User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://i.pravatar.cc/" alt="Người dùng" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {user?.fullName}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Hồ sơ</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Cài đặt</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Đăng xuất</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
