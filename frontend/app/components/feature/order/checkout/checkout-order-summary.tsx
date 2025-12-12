import { Package, ShoppingCart } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import type { CartItemResponse } from "~/services/cart/dto/get-cart.response";
import { formatCurrency, formatImageUrl } from "~/common/helpers/format.helper";
import { Link } from "react-router";

interface CheckoutOrderSummaryProps {
  items: CartItemResponse[];
  totalItems: number;
  totalPrice: number;
  shippingFee?: number;
}

const CheckoutOrderSummary = ({
  items,
  totalItems,
  totalPrice,
  shippingFee = 30000,
}: CheckoutOrderSummaryProps) => {
  const finalTotal = totalPrice + shippingFee;

  return (
    <Card className="sticky top-6">
      <CardContent className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Đơn hàng của bạn
          </h2>
          <Badge variant="secondary" className="text-sm">
            {totalItems} sản phẩm
          </Badge>
        </div>

        <Separator />

        {/* Product List */}
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              {/* Product Image */}
              <Link
                to={`/products/${item.productSlug}`}
                className="shrink-0 w-16 h-16 rounded-md overflow-hidden bg-muted"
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
              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item.productSlug}`}
                  className="font-medium text-sm hover:text-primary transition-colors line-clamp-2"
                >
                  {item.productName}
                </Link>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatCurrency(item.price)} x {item.quantity}
                  </span>
                  <span className="font-semibold text-sm text-primary">
                    {formatCurrency(item.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Price Summary */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tạm tính:</span>
            <span className="font-medium">{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Phí vận chuyển:</span>
            <span className="font-medium">{formatCurrency(shippingFee)}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-lg font-bold">Tổng cộng:</span>
            <span className="text-xl font-bold text-primary">
              {formatCurrency(finalTotal)}
            </span>
          </div>
        </div>

        {/* Note */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
          <Package className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
          <p className="text-xs text-blue-800 dark:text-blue-300">
            Đơn hàng sẽ được xử lý trong vòng 24 giờ sau khi xác nhận thanh
            toán.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CheckoutOrderSummary;
