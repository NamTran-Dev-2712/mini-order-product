import type { AdminOrderDetailResponse } from "~/services/order/dto/get-admin-order.response";

export interface OrderState {
  // Cache order details by ID to avoid refetching
  orderDetails: Record<number, AdminOrderDetailResponse>;
}

export const initialOrderState: OrderState = {
  orderDetails: {},
};
