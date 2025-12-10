import { Menu, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "~/components/ui/sheet";
import useAuth from "~/store/auth/auth.hook";
import { useAppDispatch } from "~/hooks/redux";
import { logout } from "~/store/auth/auth.slice";
import { useEffect } from "react";
import { authSerivce } from "~/services/auth/auth.service";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/products" },
  { label: "Về chúng tôi", href: "/about" },
  { label: "Liên hệ", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

const Header = () => {
  const navigate = useNavigate();
  const { isLogin, user } = useAuth();
  const dispatch = useAppDispatch();

  // TODO: Replace with actual cart item count from useCart hook
  const cartItemCount = 5;

  const handleLogout = async () => {
    dispatch(logout());
    await authSerivce.logout();
    navigate("/login");
  };

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold hover:text-primary transition-colors"
        >
          MyApp
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Khu vực phải */}
        <div className="hidden md:flex items-center gap-4">
          {/* Cart Button */}
          {isLogin && (
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => navigate("/cart")}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </Badge>
              )}
            </Button>
          )}

          {!isLogin ? (
            <>
              <Button variant="outline" onClick={() => navigate("/login")}>
                Đăng nhập
              </Button>
              <Button onClick={() => navigate("/register")}>Đăng ký</Button>
            </>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 focus:outline-none">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={"https://i.pravatar.cc/"}
                      alt={user?.fullName}
                    />
                    <AvatarFallback>
                      {user?.fullName?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">
                    {user?.fullName || "User"}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Tài khoản</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/profile")}>
                  Hồ sơ cá nhân
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/settings")}>
                  Cài đặt
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive focus:text-destructive"
                >
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Menu mobile */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="mt-6 flex flex-col gap-4">
                {/* Cart Button Mobile */}
                {isLogin && (
                  <Button
                    variant="outline"
                    className="justify-start gap-2 relative"
                    onClick={() => navigate("/cart")}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Giỏ hàng
                    {cartItemCount > 0 && (
                      <Badge
                        variant="destructive"
                        className="ml-auto h-5 px-2 text-xs"
                      >
                        {cartItemCount}
                      </Badge>
                    )}
                  </Button>
                )}

                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-base font-medium hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-6 flex flex-col gap-2">
                  {!isLogin ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => navigate("/login")}
                      >
                        Đăng nhập
                      </Button>
                      <Button onClick={() => navigate("/register")}>
                        Đăng ký
                      </Button>
                    </>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3 border-b pb-3 mb-2">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={"https://i.pravatar.cc/"} />
                          <AvatarFallback>
                            {user?.fullName?.[0]?.toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user?.fullName}</p>
                          <p className="text-xs text-muted-foreground">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => navigate("/profile")}
                      >
                        Hồ sơ cá nhân
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => navigate("/settings")}
                      >
                        Cài đặt
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={handleLogout}
                        className="mt-2"
                      >
                        Đăng xuất
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
