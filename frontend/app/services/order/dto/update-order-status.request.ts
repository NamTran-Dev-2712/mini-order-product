import type { OrderStatus } from "~/types/entities/order.types";

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
  note?: string;
}
