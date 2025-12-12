import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import {
  MapPin,
  Phone,
  FileText,
  Calendar,
  DollarSign,
  Package,
} from "lucide-react";
import type { GetOrderDetailResponse } from "~/services/order/dto/get-order.response";
import { formatCurrency } from "~/common/helpers/format.helper";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

interface OrderDetailsCardProps {
  order: GetOrderDetailResponse;
}

const getStatusInfo = (status: string) => {
  const statusMap: Record<
    string,
    {
      label: string;
      variant: "default" | "secondary" | "destructive" | "outline";
    }
  > = {
    pending: { label: "Chờ xác nhận", variant: "secondary" },
    confirmed: { label: "Đã xác nhận", variant: "default" },
    shipping: { label: "Đang giao", variant: "default" },
    delivered: { label: "Đã giao", variant: "default" },
    cancelled: { label: "Đã hủy", variant: "destructive" },
  };

  return (
    statusMap[status.toLowerCase()] || {
      label: status,
      variant: "outline" as const,
    }
  );
};

const OrderDetailsCard = ({ order }: OrderDetailsCardProps) => {
  const statusInfo = getStatusInfo(order.status);

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Chi tiết đơn hàng</h2>
            <p className="text-muted-foreground mt-1">
              Mã đơn hàng:{" "}
              <span className="font-mono font-semibold">#{order.id}</span>
            </p>
          </div>
          <Badge className="w-fit" variant={statusInfo.variant}>
            {statusInfo.label}
          </Badge>
        </div>

        <Separator />

        {/* Order Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Address */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">Địa chỉ giao hàng</span>
            </div>
            <p className="text-sm pl-6">{order.shippingAddress}</p>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">Số điện thoại</span>
            </div>
            <p className="text-sm pl-6 font-mono">{order.phone}</p>
          </div>

          {/* Created Date */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-medium">Ngày đặt hàng</span>
            </div>
            <p className="text-sm pl-6">
              {format(new Date(order.createAt), "dd/MM/yyyy HH:mm", {
                locale: vi,
              })}
            </p>
          </div>

          {/* Updated Date */}
          {order.updateAt && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-sm font-medium">Cập nhật lần cuối</span>
              </div>
              <p className="text-sm pl-6">
                {format(new Date(order.updateAt), "dd/MM/yyyy HH:mm", {
                  locale: vi,
                })}
              </p>
            </div>
          )}
        </div>

        {/* Note */}
        {order.note && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">Ghi chú</span>
              </div>
              <p className="text-sm pl-6 text-muted-foreground italic">
                {order.note}
              </p>
            </div>
          </>
        )}

        <Separator />

        {/* Price Summary */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <DollarSign className="h-5 w-5" />
            Tổng quan thanh toán
          </div>

          <div className="space-y-2 pl-7">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tổng tiền hàng:</span>
              <span className="font-medium">
                {formatCurrency(order.totalAmount - order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Phí vận chuyển:</span>
              <span className="font-medium">
                {formatCurrency(order.shippingFee)}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Tổng thanh toán:</span>
              <span className="text-primary">
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
          <Package className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Thông tin giao hàng
            </p>
            <p className="text-xs text-blue-800 dark:text-blue-300">
              Đơn hàng của bạn sẽ được xử lý trong vòng 24 giờ. Bạn sẽ nhận được
              thông báo khi đơn hàng được vận chuyển.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OrderDetailsCard;
