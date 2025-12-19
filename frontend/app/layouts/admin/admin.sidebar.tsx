import React, { useState } from "react";
import { useLocation, Link } from "react-router";
import {
  LayoutDashboard,
  Users,
  Package,
  List,
  Tag,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

interface NavItem {
  title: string;
  href?: string;
  icon: React.ElementType;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    title: "Bảng điều khiển",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Người dùng",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Sản phẩm",
    icon: Package,
    children: [
      {
        title: "Danh sách",
        href: "/admin/products",
        icon: List,
      },
      {
        title: "Danh mục",
        href: "/admin/products/categories",
        icon: Tag,
      },
    ],
  },
  {
    title: "Đơn hàng",
    href: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Cài đặt",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  isMobile: boolean;
  isTablet: boolean;
}

const AdminSidebar = ({
  isOpen,
  onToggle,
  isMobile,
  isTablet,
}: SidebarProps) => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  const isActive = (href?: string) => {
    if (!href) return false;
    return location.pathname === href;
  };

  const isParentActive = (item: NavItem) => {
    if (item.href && isActive(item.href)) return true;
    if (item.children) {
      return item.children.some((child) => child.href && isActive(child.href));
    }
    return false;
  };

  const renderNavItem = (item: NavItem, level = 0) => {
    const isExpanded = expandedItems.has(item.title);
    const hasChildren = item.children && item.children.length > 0;
    const active = isParentActive(item);
    const Icon = item.icon;

    if (isMobile) {
      return (
        <div key={item.title} className="w-full">
          <Link
            to={item.href || "#"}
            onClick={(e) => {
              if (hasChildren) {
                e.preventDefault();
                toggleExpanded(item.title);
              }
            }}
            className={cn(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors w-full",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent",
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="flex-1">{item.title}</span>
            {hasChildren && (
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 shrink-0"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleExpanded(item.title);
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="size-4" />
                ) : (
                  <ChevronRight className="size-4" />
                )}
              </Button>
            )}
          </Link>
          {hasChildren && isExpanded && (
            <div className="mt-1 ml-4 space-y-1">
              {item.children?.map((child) => renderNavItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div key={item.title} className="w-full">
        <Link
          to={item.href || "#"}
          onClick={(e) => {
            if (hasChildren) {
              e.preventDefault();
              toggleExpanded(item.title);
            }
          }}
          className={cn(
            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors w-full",
            active
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-accent",
          )}
        >
          <Icon className="size-4 shrink-0" />
          {(!isTablet || level === 0) && (
            <>
              <span className="flex-1">{item.title}</span>
              {hasChildren && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 shrink-0"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleExpanded(item.title);
                  }}
                >
                  {isExpanded ? (
                    <ChevronDown className="size-4" />
                  ) : (
                    <ChevronRight className="size-4" />
                  )}
                </Button>
              )}
            </>
          )}
        </Link>
        {hasChildren && isExpanded && !isTablet && (
          <div className="mt-1 ml-4 space-y-1">
            {item.children?.map((child) => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (isMobile) {
    return (
      <>
        {/* Mobile overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={onToggle}
          />
        )}

        {/* Mobile sidebar */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform transition-transform duration-300 ease-in-out lg:hidden",
            isOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-full flex-col">
            {/* Mobile header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Bảng quản trị</h2>
              <Button variant="ghost" size="icon" onClick={onToggle}>
                <X className="size-4" />
              </Button>
            </div>

            {/* Mobile navigation */}
            <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
              {navItems.map((item) => renderNavItem(item))}
            </nav>
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      className={cn(
        "hidden md:flex flex-col h-screen bg-background border-r transition-all duration-300",
        isOpen ? (isTablet ? "w-16" : "w-64") : "w-0 border-0",
      )}
    >
      {/* Desktop/Tablet header */}
      <div
        className={cn(
          "flex items-center justify-between p-4 border-b transition-opacity duration-300",
          !isOpen && "opacity-0 pointer-events-none",
        )}
      >
        {!isTablet && <h2 className="text-lg font-semibold">Bảng quản trị</h2>}
        <Button variant="ghost" size="icon" onClick={onToggle}>
          {isTablet ? <Menu className="size-4" /> : <X className="size-4" />}
        </Button>
      </div>

      {/* Desktop/Tablet navigation */}
      <nav
        className={cn(
          "flex-1 space-y-1 p-4 overflow-y-auto transition-opacity duration-300",
          !isOpen && "opacity-0 pointer-events-none",
        )}
      >
        {navItems.map((item) => renderNavItem(item))}
      </nav>
    </div>
  );
};

export default AdminSidebar;
