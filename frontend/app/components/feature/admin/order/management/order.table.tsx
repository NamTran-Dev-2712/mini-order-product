import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Eye, Package } from "lucide-react";
import { formatCurrency } from "~/common/helpers/format.helper";
import type { AdminOrderResponse } from "~/services/order/dto/get-admin-order.response";
import { orderStatusLabels, orderStatusColors } from "./order.filter";

interface OrderTableProps {
  orders: AdminOrderResponse[];
  onViewDetail: (orderId: number) => void;
  isLoading?: boolean;
}

const OrderTable = ({
  orders,
  onViewDetail,
  isLoading = false,
}: OrderTableProps) => {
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

  if (orders.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed rounded-lg">
        <Package className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Không có đơn hàng nào</h3>
        <p className="text-sm text-muted-foreground text-center">
          Chưa có đơn hàng nào phù hợp với bộ lọc của bạn
        </p>
      </div>
    );
  }

  console.log(orders);

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Mã ĐH</TableHead>
            <TableHead>Khách hàng</TableHead>
            <TableHead>Số lượng</TableHead>
            <TableHead className="text-right">Tổng tiền</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead className="w-[100px] text-center">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow
              key={order.id}
              className="cursor-pointer hover:bg-muted/50"
            >
              <TableCell className="font-medium">#{order.id}</TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{order.userName}</span>
                  <span className="text-xs text-muted-foreground">
                    {order.userEmail}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{order.totalItems} sản phẩm</Badge>
              </TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency(order.totalAmount + order.shippingFee)}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={orderStatusColors[order.status]}
                >
                  {orderStatusLabels[order.status]}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDate(order.createAt)}
              </TableCell>
              <TableCell className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetail(order.id);
                  }}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrderTable;
