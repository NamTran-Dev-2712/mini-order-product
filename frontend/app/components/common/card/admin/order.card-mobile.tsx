import { Card, CardContent, CardHeader } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Eye, Package, User, Phone, MapPin, Calendar } from "lucide-react";
import { formatCurrency } from "~/common/helpers/format.helper";
import type { AdminOrderResponse } from "~/services/order/dto/get-admin-order.response";
import { OrderStatus } from "~/types/entities/order.types";
import {
  orderStatusLabels,
  orderStatusColors,
} from "~/components/feature/admin/order/management/order.filter";

interface OrderCardMobileProps {
  order: AdminOrderResponse;
  onViewDetail: (orderId: number) => void;
}

const OrderCardMobile = ({ order, onViewDetail }: OrderCardMobileProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-bold text-lg">#{order.id}</span>
              <Badge
                variant="outline"
                className={orderStatusColors[order.status]}
              >
                {orderStatusLabels[order.status]}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {formatDate(order.createAt)}
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onViewDetail(order.id)}
          >
            <Eye className="h-4 w-4 mr-1" />
            Chi tiết
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Customer Info */}
        <div className="space-y-2 pb-3 border-b">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="font-medium">{order.userName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 shrink-0" />
            {order.phone}
          </div>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
            <span className="line-clamp-2">{order.shippingAddress}</span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Số lượng:</span>
            </div>
            <Badge variant="secondary">{order.totalItems} sản phẩm</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Tổng tiền:</span>
            <span className="text-lg font-bold text-primary">
              {formatCurrency(order.totalAmount + order.shippingFee)}
            </span>
          </div>
        </div>

        {/* Note if exists */}
        {order.note && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Ghi chú:</span> {order.note}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default OrderCardMobile;
