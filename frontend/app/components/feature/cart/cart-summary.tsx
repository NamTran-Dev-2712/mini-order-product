import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { Badge } from "~/components/ui/badge";
import { ShoppingCart, CreditCard, Truck, Tag, Package } from "lucide-react";
import { formatCurrency } from "~/common/helpers/format.helper";

interface CartSummaryProps {
  totalItems: number;
  totalPrice: number;
  onCheckout?: () => void;
  isCheckingOut?: boolean;
  isUpdating?: boolean;
}

const CartSummary = ({
  totalItems,
  totalPrice,
  onCheckout,
  isCheckingOut = false,
  isUpdating = false,
}: CartSummaryProps) => {
  const shippingFee = totalPrice > 500000 ? 0 : 30000; // Free shipping over 500k
  const discount = 0; // Placeholder for discount logic
  const finalTotal = totalPrice + shippingFee - discount;

  return (
    <div className="space-y-4">
      {/* Summary Card */}
      <Card className="sticky top-20">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <ShoppingCart className="h-5 w-5" />
            Tóm tắt đơn hàng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Items Count */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Tổng sản phẩm</span>
            <Badge variant="secondary" className="font-semibold">
              {totalItems} sản phẩm
            </Badge>
          </div>

          <Separator />

          {/* Price Breakdown */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Tạm tính</span>
              <span className="font-medium">{formatCurrency(totalPrice)}</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Phí vận chuyển</span>
              </div>
              <span className="font-medium">
                {shippingFee === 0 ? (
                  <Badge
                    variant="outline"
                    className="bg-green-500/10 text-green-700 border-green-600"
                  >
                    Miễn phí
                  </Badge>
                ) : (
                  formatCurrency(shippingFee)
                )}
              </span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Giảm giá</span>
                </div>
                <span className="font-medium text-green-600">
                  -{formatCurrency(discount)}
                </span>
              </div>
            )}
          </div>

          <Separator />

          {/* Total */}
          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-semibold">Tổng cộng</span>
            <span className="text-2xl font-bold text-primary">
              {formatCurrency(finalTotal)}
            </span>
          </div>

          {/* Free Shipping Notice */}
          {shippingFee > 0 && totalPrice < 500000 && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 text-xs text-blue-700">
              <p>
                Mua thêm <strong>{formatCurrency(500000 - totalPrice)}</strong>{" "}
                để được <strong>miễn phí vận chuyển</strong>
              </p>
            </div>
          )}

          {/* Checkout Button */}
          <Button
            size="lg"
            className="w-full"
            onClick={onCheckout}
            disabled={isCheckingOut || totalItems === 0 || isUpdating}
          >
            <CreditCard className="h-5 w-5 mr-2" />
            {isUpdating
              ? "Đang cập nhật..."
              : isCheckingOut
                ? "Đang xử lý..."
                : "Thanh toán"}
          </Button>

          {/* Payment Methods */}
          <div className="space-y-2 pt-2">
            <p className="text-xs text-muted-foreground text-center">
              Chúng tôi chấp nhận
            </p>
            <div className="flex justify-center items-center gap-2">
              <div className="h-8 w-12 border rounded bg-white flex items-center justify-center text-[10px] font-bold">
                VISA
              </div>
              <div className="h-8 w-12 border rounded bg-white flex items-center justify-center text-[10px] font-bold">
                MC
              </div>
              <div className="h-8 w-12 border rounded bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                MOMO
              </div>
              <div className="h-8 w-12 border rounded bg-red-600 text-white flex items-center justify-center text-[10px] font-bold">
                ZALOPAY
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guarantee Card */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
              <Truck className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Giao hàng nhanh chóng</p>
              <p className="text-xs text-muted-foreground">
                Giao hàng trong 2-3 ngày
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
              <CreditCard className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Thanh toán an toàn</p>
              <p className="text-xs text-muted-foreground">
                Bảo mật thông tin 100%
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
              <ShoppingCart className="h-4 w-4 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Đổi trả miễn phí</p>
              <p className="text-xs text-muted-foreground">Trong vòng 7 ngày</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CartSummary;
