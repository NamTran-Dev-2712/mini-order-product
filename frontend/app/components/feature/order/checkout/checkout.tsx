import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { useCart } from "~/hooks/react-query/use-cart-query";
import { CartSortBy } from "~/types/entities/cart.types";
import CheckoutForm from "./checkout-form";
import CheckoutOrderSummary from "./checkout-order-summary";
import CheckoutPaymentMethod from "./checkout-payment-method";
import type { CheckoutFormData } from "~/lib/validation/checkout/checkout.schema";
import { orderService } from "~/services/order/order.service";
import { toast } from "sonner";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";

const Checkout = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get cart data
  const { data, isLoading, isError, error } = useCart({
    sortBy: CartSortBy.CREATE_AT_DESC,
    limit: 100,
  });

  const allItems = data?.pages.flatMap((page) => page.items) || [];
  const totalItems = data?.pages[0]?.totalItems || 0;
  const totalPrice = data?.pages[0]?.totalPrice || 0;
  const isEmpty = !isLoading && totalItems === 0;

  const handleSubmit = async (formData: CheckoutFormData) => {
    setIsSubmitting(true);
    try {
      const response = await orderService.createOrder({
        shippingAddress: formData.shippingAddress,
        phone: formData.phone,
        note: formData.note || undefined,
      });

      console.log(response);

      if (response.success && response.data) {
        toast.success("Đặt hàng thành công!", {
          description: "Đơn hàng của bạn đã được tạo thành công",
          duration: 3000,
        });
        // Navigate to success page with order ID
        navigate(`/order/${response.data}/success`);
      } else {
        const errorMessage = response.errors
          ? getFirstErrorMessage(response as any) || response.message
          : response.message;
        toast.error("Không thể đặt hàng", {
          description: errorMessage || "Vui lòng thử lại sau",
          duration: 4000,
        });
      }
    } catch (error) {
      toast.error("Đã xảy ra lỗi", {
        description: "Không thể kết nối đến server. Vui lòng thử lại sau.",
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Error state
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto border-destructive/50">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold">Không thể tải giỏ hàng</h2>
            <p className="text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Đã xảy ra lỗi khi tải giỏ hàng"}
            </p>
            <Button onClick={() => navigate("/cart")}>Quay lại giỏ hàng</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Empty cart state
  if (isEmpty) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold">Giỏ hàng trống</h2>
            <p className="text-muted-foreground">
              Bạn cần thêm sản phẩm vào giỏ hàng trước khi thanh toán
            </p>
            <Button onClick={() => navigate("/products")}>
              Tiếp tục mua sắm
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => navigate("/cart")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Quay lại giỏ hàng
        </Button>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Thanh toán đơn hàng
            </h1>
            <p className="text-muted-foreground mt-1">
              Vui lòng kiểm tra và hoàn tất thông tin đặt hàng
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        // Loading Skeletons
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        // Main Content Grid
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            <CheckoutForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            <CheckoutPaymentMethod />
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <CheckoutOrderSummary
              items={allItems}
              totalItems={totalItems}
              totalPrice={totalPrice}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
