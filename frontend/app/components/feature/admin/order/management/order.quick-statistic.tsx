import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Package, Clock, Truck, CheckCircle } from "lucide-react";
import { OrderStatus } from "~/types/entities/order.types";
import StatisticCardLoading from "~/components/common/loading/statistic.card-loading";
import StatisticCard from "~/components/common/card/admin/statistic.card";
import type { AdminOrderResponse } from "~/services/order/dto/get-admin-order.response";

interface OrderQuickStatisticProps {
  orders: AdminOrderResponse[];
  totalItems: number;
  isLoading?: boolean;
}

const OrderQuickStatistic = ({
  orders,
  totalItems,
  isLoading = false,
}: OrderQuickStatisticProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <StatisticCardLoading key={i} />
        ))}
      </div>
    );
  }

  const pendingCount = orders.filter(
    (o) => o.status === OrderStatus.PENDING,
  ).length;
  const shippingCount = orders.filter(
    (o) => o.status === OrderStatus.SHIPPING,
  ).length;
  const completedCount = orders.filter(
    (o) => o.status === OrderStatus.COMPLETED,
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatisticCard
        title="Tổng đơn hàng"
        value={totalItems.toLocaleString()}
        description="Tổng số đơn hàng trong hệ thống"
        icon={<Package className="h-4 w-4" />}
      />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Chờ xác nhận
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">
            {pendingCount}
          </div>
          <p className="text-xs text-muted-foreground">Đơn hàng chờ xác nhận</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Đang giao
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-purple-600">
            {shippingCount}
          </div>
          <p className="text-xs text-muted-foreground">Đơn hàng đang giao</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Hoàn thành
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">
            {completedCount}
          </div>
          <p className="text-xs text-muted-foreground">
            Đơn hàng đã hoàn thành
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderQuickStatistic;
