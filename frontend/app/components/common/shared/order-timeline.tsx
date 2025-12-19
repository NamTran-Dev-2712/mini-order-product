import {
  Check,
  X,
  Clock,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { OrderStatus } from "~/types/entities/order.types";
import { cn } from "~/lib/utils";

interface TimelineItem {
  status: OrderStatus;
  label: string;
  timestamp?: string;
  isActive: boolean;
  isCompleted: boolean;
  icon: React.ReactNode;
  color: string;
}

interface OrderTimelineProps {
  createAt: string;
  confirmAt?: string;
  shipAt?: string;
  completeAt?: string;
  cancelAt?: string;
  currentStatus: OrderStatus;
}

const OrderTimeline = ({
  createAt,
  confirmAt,
  shipAt,
  completeAt,
  cancelAt,
  currentStatus,
}: OrderTimelineProps) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  // Build timeline items based on order status
  const getTimelineItems = (): TimelineItem[] => {
    const isCancelled = currentStatus === OrderStatus.CANCELLED;

    if (isCancelled) {
      return [
        {
          status: OrderStatus.PENDING,
          label: "Đơn hàng được tạo",
          timestamp: createAt,
          isActive: false,
          isCompleted: true,
          icon: <Clock className="h-4 w-4" />,
          color: "text-blue-600 bg-blue-100",
        },
        {
          status: OrderStatus.CANCELLED,
          label: "Đơn hàng đã hủy",
          timestamp: cancelAt,
          isActive: true,
          isCompleted: true,
          icon: <XCircle className="h-4 w-4" />,
          color: "text-red-600 bg-red-100",
        },
      ];
    }

    const items: TimelineItem[] = [
      {
        status: OrderStatus.PENDING,
        label: "Đơn hàng được tạo",
        timestamp: createAt,
        isActive: currentStatus === OrderStatus.PENDING,
        isCompleted: currentStatus !== OrderStatus.PENDING,
        icon: <Clock className="h-4 w-4" />,
        color: "text-yellow-600 bg-yellow-100",
      },
      {
        status: OrderStatus.CONFIRMED,
        label: "Đã xác nhận",
        timestamp: confirmAt,
        isActive: currentStatus === OrderStatus.CONFIRMED,
        isCompleted: [OrderStatus.SHIPPING, OrderStatus.COMPLETED].includes(
          currentStatus,
        ),
        icon: <Check className="h-4 w-4" />,
        color: "text-blue-600 bg-blue-100",
      },
      {
        status: OrderStatus.SHIPPING,
        label: "Đang giao hàng",
        timestamp: shipAt,
        isActive: currentStatus === OrderStatus.SHIPPING,
        isCompleted: currentStatus === OrderStatus.COMPLETED,
        icon: <Truck className="h-4 w-4" />,
        color: "text-purple-600 bg-purple-100",
      },
      {
        status: OrderStatus.COMPLETED,
        label: "Hoàn thành",
        timestamp: completeAt,
        isActive: currentStatus === OrderStatus.COMPLETED,
        isCompleted: currentStatus === OrderStatus.COMPLETED,
        icon: <CheckCircle2 className="h-4 w-4" />,
        color: "text-green-600 bg-green-100",
      },
    ];

    return items;
  };

  const timelineItems = getTimelineItems();

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-sm text-muted-foreground">
        Tiến trình đơn hàng
      </h4>
      <div className="relative">
        {timelineItems.map((item, index) => {
          const isLast = index === timelineItems.length - 1;
          const showLine = !isLast;

          return (
            <div
              key={item.status}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              {/* Timeline Line */}
              {showLine && (
                <div
                  className={cn(
                    "absolute left-5 top-10 w-0.5 h-full -ml-px",
                    item.isCompleted ? "bg-primary" : "bg-muted",
                  )}
                />
              )}

              {/* Icon */}
              <div
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                  item.isCompleted
                    ? "border-primary bg-primary text-primary-foreground"
                    : item.isActive
                      ? cn("border-primary", item.color)
                      : "border-muted bg-background text-muted-foreground",
                )}
              >
                {item.icon}
              </div>

              {/* Content */}
              <div className="flex-1 space-y-1 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={cn(
                      "font-medium leading-none",
                      item.isCompleted || item.isActive
                        ? "text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </p>
                  {item.isActive && !item.isCompleted && (
                    <Badge variant="outline" className="shrink-0">
                      Hiện tại
                    </Badge>
                  )}
                </div>
                {item.timestamp && (
                  <p className="text-sm text-muted-foreground">
                    {formatDate(item.timestamp)}
                  </p>
                )}
                {!item.timestamp && !item.isCompleted && (
                  <p className="text-sm text-muted-foreground italic">
                    Chưa cập nhật
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
