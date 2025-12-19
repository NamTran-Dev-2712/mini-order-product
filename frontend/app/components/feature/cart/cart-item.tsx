import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Trash2, Loader2, AlertCircle, Minus, Plus } from "lucide-react";
import type { CartItemResponse } from "~/services/cart/dto/get-cart.response";
import { formatCurrency, formatImageUrl } from "~/common/helpers/format.helper";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { useUpdateCartItemQuantity } from "~/hooks/react-query/use-cart-query";

interface CartItemProps {
  item: CartItemResponse;
  onRemove: (itemId: number) => void;
  onQuantityUpdateStart?: () => void;
  onQuantityUpdateEnd?: () => void;
  isRemoving?: boolean;
}

const CartItem = ({
  item,
  onRemove,
  onQuantityUpdateStart,
  onQuantityUpdateEnd,
  isRemoving = false,
}: CartItemProps) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const updateCartItemMutation = useUpdateCartItemQuantity();

  const isOutOfStock = item.stockQuantity === 0;
  const isExceedStock = localQuantity > item.stockQuantity;
  const hasIssue = !item.isActive || isOutOfStock || isExceedStock;

  // Sync local quantity with prop changes
  useEffect(() => {
    setLocalQuantity(item.quantity);
  }, [item.quantity]);

  // Debounced update function
  const updateQuantity = useCallback(
    async (newQuantity: number) => {
      if (newQuantity === item.quantity) return;

      setIsUpdatingQuantity(true);
      onQuantityUpdateStart?.();

      try {
        const response = await updateCartItemMutation.mutateAsync({
          cartItemId: item.id,
          quantity: newQuantity,
        });

        if (!response.success) {
          toast.error("Không thể cập nhật số lượng", {
            description: response.message,
            duration: 3000,
          });
          // Revert to original quantity on error
          setLocalQuantity(item.quantity);
        }
      } catch (error) {
        toast.error("Đã xảy ra lỗi khi cập nhật số lượng");
        setLocalQuantity(item.quantity);
      } finally {
        setIsUpdatingQuantity(false);
        onQuantityUpdateEnd?.();
      }
    },
    [
      item.id,
      item.quantity,
      updateCartItemMutation,
      onQuantityUpdateStart,
      onQuantityUpdateEnd,
    ],
  );

  // Handle quantity change with debounce
  const handleQuantityChange = (newQuantity: number) => {
    // Validate quantity
    if (newQuantity < 1 || newQuantity > item.stockQuantity) {
      if (newQuantity > item.stockQuantity) {
        toast.warning(`Chỉ còn ${item.stockQuantity} sản phẩm`, {
          duration: 2000,
        });
      }
      return;
    }

    setLocalQuantity(newQuantity);

    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer for debounced update
    debounceTimer.current = setTimeout(() => {
      updateQuantity(newQuantity);
    }, 800);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const handleRemove = () => {
    setShowDeleteDialog(false);
    onRemove(item.id);
  };

  return (
    <>
      <Card
        className={`transition-all hover:shadow-md ${hasIssue ? "border-destructive/50" : ""}`}
      >
        <CardContent className="p-4 md:p-6">
          <div className="flex gap-4">
            {/* Product Image */}
            <Link
              to={`/products/${item.productSlug}`}
              className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-muted hover:opacity-80 transition-opacity"
            >
              <img
                src={formatImageUrl(item.productImage || "")}
                alt={item.productName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/placeholder-product.png";
                }}
              />
            </Link>

            {/* Product Info */}
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.productSlug}`}
                    className="font-semibold text-base md:text-lg hover:text-primary transition-colors line-clamp-2"
                  >
                    {item.productName}
                  </Link>

                  {/* Status Badges */}
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    {!item.isActive && (
                      <Badge variant="secondary" className="text-xs">
                        Ngừng bán
                      </Badge>
                    )}
                    {isOutOfStock && (
                      <Badge variant="destructive" className="text-xs">
                        Hết hàng
                      </Badge>
                    )}
                    {isExceedStock && !isOutOfStock && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-yellow-500/10 text-yellow-700 border-yellow-600"
                      >
                        Chỉ còn {item.stockQuantity} sản phẩm
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Delete Button - Desktop */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:flex shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => setShowDeleteDialog(true)}
                  disabled={isRemoving}
                >
                  {isRemoving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Warning Message */}
              {hasIssue && (
                <div className="flex items-start gap-2 p-2 rounded-md bg-destructive/10 text-destructive text-xs">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    {!item.isActive && "Sản phẩm đã ngừng bán"}
                    {isOutOfStock && item.isActive && "Sản phẩm tạm hết hàng"}
                    {isExceedStock &&
                      !isOutOfStock &&
                      item.isActive &&
                      `Số lượng vượt quá tồn kho (còn ${item.stockQuantity})`}
                  </span>
                </div>
              )}

              {/* Price and Quantity - Responsive */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-lg md:text-xl font-bold text-primary">
                    {formatCurrency(item.price * localQuantity)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({formatCurrency(item.price)} x {localQuantity})
                  </span>
                </div>

                {/* Quantity Controls & Delete */}
                <div className="flex items-center justify-between md:justify-end gap-3">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleQuantityChange(localQuantity - 1)}
                      disabled={
                        localQuantity <= 1 ||
                        isUpdatingQuantity ||
                        !item.isActive ||
                        isOutOfStock
                      }
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <div className="relative">
                      <span className="font-semibold text-sm min-w-8 text-center inline-block">
                        {localQuantity}
                      </span>
                      {isUpdatingQuantity && (
                        <Loader2 className="h-3 w-3 animate-spin absolute -right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleQuantityChange(localQuantity + 1)}
                      disabled={
                        localQuantity >= item.stockQuantity ||
                        isUpdatingQuantity ||
                        !item.isActive ||
                        isOutOfStock
                      }
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Delete Button - Mobile */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => setShowDeleteDialog(true)}
                    disabled={isRemoving}
                  >
                    {isRemoving ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-1" />
                    ) : (
                      <Trash2 className="h-4 w-4 mr-1" />
                    )}
                    Xóa
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa sản phẩm</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa <strong>{item.productName}</strong> khỏi
              giỏ hàng? Hành động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRemove}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default CartItem;
