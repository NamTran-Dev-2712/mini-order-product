import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Skeleton } from "~/components/ui/skeleton";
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
import {
  User,
  Phone,
  MapPin,
  Package,
  Loader2,
  CheckCircle,
  Truck,
  XCircle,
} from "lucide-react";
import { formatCurrency, formatImageUrl } from "~/common/helpers/format.helper";
import { OrderStatus } from "~/types/entities/order.types";
import { orderStatusLabels, orderStatusColors } from "./order.filter";
import OrderTimeline from "~/components/common/shared/order-timeline";
import type { AdminOrderDetailResponse } from "~/services/order/dto/get-admin-order.response";
import {
  useAdminOrderDetail,
  useUpdateOrderStatus,
} from "~/hooks/react-query/use-order-query";
import { useOrderStore } from "~/store/admin/order/order.hook";
import { toast } from "sonner";

interface OrderDetailDialogProps {
  orderId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const OrderDetailDialog = ({
  orderId,
  open,
  onOpenChange,
}: OrderDetailDialogProps) => {
  const { getOrderDetail, saveOrderDetail, updateStatus } = useOrderStore();
  const [orderDetail, setOrderDetail] =
    useState<AdminOrderDetailResponse | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    status: OrderStatus;
    label: string;
  } | null>(null);

  // Check if order detail exists in Redux store
  const cachedOrder = orderId ? getOrderDetail(orderId) : null;
  const shouldFetch = orderId !== null && !cachedOrder && open;

  // Fetch order detail from API if not in cache
  const {
    data: fetchedOrderData,
    isLoading,
    isError,
  } = useAdminOrderDetail(orderId!, shouldFetch);

  const updateOrderMutation = useUpdateOrderStatus();

  // Load order detail from cache or API
  useEffect(() => {
    if (cachedOrder) {
      setOrderDetail(cachedOrder);
    } else if (fetchedOrderData) {
      setOrderDetail(fetchedOrderData);
      saveOrderDetail(fetchedOrderData);
    }
  }, [cachedOrder, fetchedOrderData, saveOrderDetail]);

  const getNextActions = (currentStatus: OrderStatus) => {
    switch (currentStatus) {
      case OrderStatus.PENDING:
        return [
          {
            status: OrderStatus.CONFIRMED,
            label: "Xác nhận đơn hàng",
            icon: CheckCircle,
          },
          {
            status: OrderStatus.CANCELLED,
            label: "Hủy đơn hàng",
            icon: XCircle,
            variant: "destructive" as const,
          },
        ];
      case OrderStatus.CONFIRMED:
        return [
          {
            status: OrderStatus.SHIPPING,
            label: "Bắt đầu giao hàng",
            icon: Truck,
          },
          {
            status: OrderStatus.CANCELLED,
            label: "Hủy đơn hàng",
            icon: XCircle,
            variant: "destructive" as const,
          },
        ];
      case OrderStatus.SHIPPING:
        return [
          {
            status: OrderStatus.COMPLETED,
            label: "Hoàn thành đơn hàng",
            icon: CheckCircle,
          },
        ];
      default:
        return [];
    }
  };

  const handleStatusAction = (status: OrderStatus, label: string) => {
    setPendingAction({ status, label });
    setShowConfirmDialog(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!pendingAction || !orderDetail) return;

    try {
      let statusVal: number;
      switch (pendingAction.status) {
        case OrderStatus.PENDING:
          statusVal = 0;
          break;
        case OrderStatus.CONFIRMED:
          statusVal = 1;
          break;
        case OrderStatus.SHIPPING:
          statusVal = 2;
          break;
        case OrderStatus.COMPLETED:
          statusVal = 3;
          break;
        case OrderStatus.CANCELLED:
          statusVal = 4;
          break;
        default:
          statusVal = -1;
      }

      await updateOrderMutation.mutateAsync({
        orderId: orderDetail.id,
        data: { status: statusVal },
      });

      // Update local state and Redux store
      const now = new Date().toISOString();
      const updates: any = {
        status: pendingAction.status,
        updateAt: now,
      };

      if (pendingAction.status === OrderStatus.CONFIRMED) {
        updates.confirmAt = now;
      } else if (pendingAction.status === OrderStatus.SHIPPING) {
        updates.shipAt = now;
      } else if (pendingAction.status === OrderStatus.COMPLETED) {
        updates.completeAt = now;
      } else if (pendingAction.status === OrderStatus.CANCELLED) {
        updates.cancelAt = now;
      }

      setOrderDetail({ ...orderDetail, ...updates });
      updateStatus(orderDetail.id, pendingAction.status, updates);

      toast.success("Cập nhật thành công", {
        description: `Đơn hàng #${orderDetail.id} đã được ${pendingAction.label.toLowerCase()}`,
      });

      setShowConfirmDialog(false);
      setPendingAction(null);
    } catch (error) {
      toast.error("Cập nhật thất bại", {
        description: error instanceof Error ? error.message : "Có lỗi xảy ra",
      });
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const totalAmount = orderDetail
    ? (orderDetail.totalAmount || 0) + (orderDetail.shippingFee || 0)
    : 0;

  console.log(orderDetail);

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Chi tiết đơn hàng {orderDetail && `#${orderDetail.id}`}
            </DialogTitle>
            <DialogDescription>
              Xem thông tin chi tiết và cập nhật trạng thái đơn hàng
            </DialogDescription>
          </DialogHeader>

          {isLoading ? (
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : isError ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-semibold mb-2">
                Không thể tải thông tin đơn hàng
              </p>
              <p className="text-sm text-muted-foreground">
                Vui lòng thử lại sau
              </p>
            </div>
          ) : orderDetail ? (
            <div className="space-y-6">
              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className={`text-base py-1.5 px-4 ${orderStatusColors[orderDetail.status as OrderStatus]}`}
                >
                  {orderStatusLabels[orderDetail.status as OrderStatus]}
                </Badge>
                <div className="text-sm text-muted-foreground">
                  Ngày tạo: {formatDate(orderDetail.createAt)}
                </div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">
                    Thông tin khách hàng
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span>User ID: {orderDetail.userId}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span>{orderDetail.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">
                    Địa chỉ giao hàng
                  </h4>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                    <span>{orderDetail.shippingAddress}</span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-4">
                <h4 className="font-semibold text-sm text-muted-foreground">
                  Sản phẩm đặt hàng
                </h4>
                <div className="space-y-3 border rounded-lg p-4">
                  {orderDetail.orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 py-3 border-b last:border-0"
                    >
                      <img
                        src={formatImageUrl(item.productImage || "")}
                        alt={item.productName}
                        className="h-16 w-16 object-cover rounded-md shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder-product.png";
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium line-clamp-2">
                          {item.productName}
                        </p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>x{item.quantity}</span>
                          <span>{formatCurrency(item.price)}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-semibold">
                          {formatCurrency(item.totalPrice)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tạm tính</span>
                  <span className="font-medium">
                    {formatCurrency(orderDetail.totalAmount || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Phí vận chuyển</span>
                  <span className="font-medium">
                    {formatCurrency(orderDetail.shippingFee || 0)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-semibold">Tổng cộng</span>
                  <span className="text-xl font-bold text-primary">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Note */}
              {orderDetail.note && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                    Ghi chú
                  </h4>
                  <p className="text-sm">{orderDetail.note}</p>
                </div>
              )}

              {/* Timeline */}
              <div className="p-4 border rounded-lg">
                <OrderTimeline
                  createAt={orderDetail.createAt}
                  confirmAt={orderDetail.confirmAt}
                  shipAt={orderDetail.shipAt}
                  completeAt={orderDetail.completeAt}
                  cancelAt={orderDetail.cancelAt}
                  currentStatus={orderDetail.status as OrderStatus}
                />
              </div>

              {/* Actions */}
              {getNextActions(orderDetail.status as OrderStatus).length > 0 && (
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  {getNextActions(orderDetail.status as OrderStatus).map(
                    (action) => {
                      const Icon = action.icon;
                      return (
                        <Button
                          key={action.status}
                          variant={action.variant || "default"}
                          onClick={() =>
                            handleStatusAction(action.status, action.label)
                          }
                          disabled={updateOrderMutation.isPending}
                        >
                          <Icon className="h-4 w-4 mr-2" />
                          {action.label}
                        </Button>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận thao tác</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn {pendingAction?.label.toLowerCase()} này?
              {pendingAction?.status === OrderStatus.CANCELLED &&
                " Hành động này không thể hoàn tác."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={updateOrderMutation.isPending}>
              Hủy
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmStatusChange}
              disabled={updateOrderMutation.isPending}
              className={
                pendingAction?.status === OrderStatus.CANCELLED
                  ? "bg-destructive hover:bg-destructive/90"
                  : ""
              }
            >
              {updateOrderMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang xử lý...
                </>
              ) : (
                "Xác nhận"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default OrderDetailDialog;
