import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  CheckCircle2,
  ArrowLeft,
  Home,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import OrderDetailsCard from "./order-details-card";
import OrderItemsList from "./order-items-list";
import { orderService } from "~/services/order/order.service";
import { toast } from "sonner";

const OrderSuccess = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Fetch order details
  const {
    data: response,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      if (!id) throw new Error("Order ID is required");
      return await orderService.getOrderById(Number(id));
    },
    enabled: !!id,
    retry: 1,
  });

  const order = response?.data;

  // Show error toast if failed
  useEffect(() => {
    if (isError) {
      toast.error("Không thể tải thông tin đơn hàng", {
        description:
          error instanceof Error ? error.message : "Vui lòng thử lại sau",
      });
    }
  }, [isError, error]);

  // Redirect if no ID
  useEffect(() => {
    if (!id) {
      navigate("/");
    }
  }, [id, navigate]);

  // Error state
  if (isError || (response && !response.success)) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto border-destructive/50">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
              <ArrowLeft className="h-8 w-8 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold">Không tìm thấy đơn hàng</h2>
            <p className="text-muted-foreground">
              {response?.message ||
                (error instanceof Error ? error.message : "Đã xảy ra lỗi")}
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => navigate("/")}>
                <Home className="mr-2 h-4 w-4" />
                Về trang chủ
              </Button>
              <Button onClick={() => navigate("/products")}>
                <ShoppingBag className="mr-2 h-4 w-4" />
                Tiếp tục mua sắm
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10">
      {isLoading ? (
        // Loading Skeletons
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-8 text-center space-y-4">
              <Skeleton className="h-16 w-16 rounded-full mx-auto" />
              <Skeleton className="h-8 w-64 mx-auto" />
              <Skeleton className="h-4 w-96 mx-auto" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        </div>
      ) : order ? (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Success Header */}
          <Card className="border-green-200 dark:border-green-900 bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
            <CardContent className="p-8 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/50">
                <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-green-900 dark:text-green-100">
                  Đặt hàng thành công!
                </h1>
                <p className="text-lg text-green-800 dark:text-green-200 mt-2">
                  Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ xử lý đơn hàng của bạn
                  trong thời gian sớm nhất.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button
                  variant="outline"
                  onClick={() => navigate("/")}
                  className="border-green-300 dark:border-green-700"
                >
                  <Home className="mr-2 h-4 w-4" />
                  Về trang chủ
                </Button>
                <Button
                  onClick={() => navigate("/products")}
                  className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
                >
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Tiếp tục mua sắm
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Order Details */}
          <OrderDetailsCard order={order} />

          {/* Order Items */}
          <OrderItemsList items={order.orderItems} />

          {/* Additional Info */}
          <Card className="bg-muted/30">
            <CardContent className="p-6 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Bạn có thắc mắc về đơn hàng? Liên hệ với chúng tôi qua{" "}
                <Link to="/contact" className="text-primary hover:underline">
                  trang liên hệ
                </Link>{" "}
                hoặc hotline:{" "}
                <a
                  href="tel:1900xxxx"
                  className="font-semibold text-primary hover:underline"
                >
                  1900 xxxx
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
};

export default OrderSuccess;
