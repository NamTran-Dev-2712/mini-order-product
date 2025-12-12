import type { OrderSortBy, OrderStatus } from "~/types/entities/order.types";
import type { BaseGetRequest } from "~/types/global/base.request";

export interface GetOrderRequest extends Omit<BaseGetRequest, "search"> {
  status?: OrderStatus;
  sortBy?: OrderSortBy;
}
