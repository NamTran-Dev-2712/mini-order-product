import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Skeleton } from "~/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Loader2, Package, ArrowUp } from "lucide-react";
import { useCart, useRemoveCartItem } from "~/hooks/react-query/use-cart-query";
import { CartSortBy } from "~/types/entities/cart.types";
import CartItem from "./cart-item";
import CartSummary from "./cart-summary";
import EmptyCart from "./empty-cart";
import { toast } from "sonner";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import { useNavigate } from "react-router";

const CartView = () => {
  const [sortBy, setSortBy] = useState<CartSortBy>(CartSortBy.CREATE_AT_DESC);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [pendingUpdates, setPendingUpdates] = useState(0);
  const observerTarget = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useCart({ sortBy, limit: 10 });

  const removeCartItemMutation = useRemoveCartItem();

  // Get all cart items from pages
  const allItems = data?.pages.flatMap((page) => page.items) || [];
  const totalItems = data?.pages[0]?.totalItems || 0;
  const totalPrice = data?.pages[0]?.totalPrice || 0;
  const isEmpty = !isLoading && totalItems === 0;

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRemoveItem = async (itemId: number) => {
    try {
      const response = await removeCartItemMutation.mutateAsync(itemId);

      if (response.success) {
        toast.success("Đã xóa sản phẩm khỏi giỏ hàng", {
          duration: 3000,
        });
      } else {
        const errorMessage = response.errors
          ? getFirstErrorMessage(response as any) || response.message
          : response.message;
        toast.error("Không thể xóa sản phẩm", {
          description: errorMessage || "Vui lòng thử lại sau",
          duration: 4000,
        });
      }
    } catch (error) {
      toast.error("Đã xảy ra lỗi", {
        description: "Không thể kết nối đến server. Vui lòng thử lại sau.",
        duration: 4000,
      });
    }
  };

  const handleCheckout = () => {
    // Check if there are pending updates
    if (pendingUpdates > 0) {
      toast.warning("Vui lòng đợi cập nhật số lượng hoàn tất", {
        description: "Đang cập nhật số lượng sản phẩm...",
        duration: 3000,
      });
      return;
    }

    // Check if any items have issues
    const hasIssues = allItems.some(
      (item) =>
        !item.isActive ||
        item.stockQuantity === 0 ||
        item.quantity > item.stockQuantity,
    );

    if (hasIssues) {
      toast.error("Có sản phẩm không hợp lệ trong giỏ hàng", {
        description:
          "Vui lòng xóa hoặc cập nhật các sản phẩm hết hàng/ngừng bán",
        duration: 4000,
      });
      return;
    }

    // Navigate to checkout page
    navigate("/order/checkout");
  };

  const handleQuantityUpdateStart = () => {
    setPendingUpdates((prev) => prev + 1);
  };

  const handleQuantityUpdateEnd = () => {
    setPendingUpdates((prev) => Math.max(0, prev - 1));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Error state
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto border-destructive/50">
          <CardContent className="p-8 text-center space-y-4">
            <Package className="h-16 w-16 mx-auto text-destructive" />
            <h2 className="text-2xl font-bold">Không thể tải giỏ hàng</h2>
            <p className="text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Đã xảy ra lỗi khi tải giỏ hàng"}
            </p>
            <Button onClick={() => window.location.reload()}>Thử lại</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Empty state
  if (isEmpty) {
    return <EmptyCart />;
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Giỏ hàng của bạn
          </h1>
          <p className="text-muted-foreground mt-1">
            {isLoading ? "Đang tải..." : `${totalItems} sản phẩm`}
          </p>
        </div>

        {/* Sort Dropdown */}
        {!isLoading && totalItems > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Sắp xếp:
            </span>
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as CartSortBy)}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={CartSortBy.CREATE_AT_DESC}>
                  Mới nhất
                </SelectItem>
                <SelectItem value={CartSortBy.CREATE_AT_ASC}>
                  Cũ nhất
                </SelectItem>
                <SelectItem value={CartSortBy.PRICE_DESC}>
                  Giá cao nhất
                </SelectItem>
                <SelectItem value={CartSortBy.PRICE_ASC}>
                  Giá thấp nhất
                </SelectItem>
                <SelectItem value={CartSortBy.PRODUCT_NAME_ASC}>
                  Tên A-Z
                </SelectItem>
                <SelectItem value={CartSortBy.PRODUCT_NAME_DESC}>
                  Tên Z-A
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items - Left Column */}
        <div className="lg:col-span-2 space-y-4">
          {isLoading ? (
            // Loading Skeletons
            <>
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Skeleton className="h-24 w-24 rounded-lg" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-8 w-32" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          ) : (
            <>
              {/* Cart Items */}
              {allItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={handleRemoveItem}
                  onQuantityUpdateStart={handleQuantityUpdateStart}
                  onQuantityUpdateEnd={handleQuantityUpdateEnd}
                  isRemoving={removeCartItemMutation.isPending}
                />
              ))}

              {/* Infinite Scroll Trigger */}
              <div ref={observerTarget} className="flex justify-center py-4">
                {isFetchingNextPage && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Đang tải thêm...</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Cart Summary - Right Column */}
        <div className="lg:col-span-1">
          {isLoading ? (
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>
          ) : (
            <CartSummary
              totalItems={totalItems}
              totalPrice={totalPrice}
              onCheckout={handleCheckout}
              isUpdating={pendingUpdates > 0}
            />
          )}
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          size="icon"
          className="fixed bottom-6 right-6 rounded-full shadow-lg z-50 h-12 w-12"
          onClick={scrollToTop}
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
};

export default CartView;
