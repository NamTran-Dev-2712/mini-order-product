import type { OrderSortBy, OrderStatus } from "~/types/entities/order.types";
import type { BaseGetRequest } from "~/types/global/base.request";

export interface GetAdminOrdersRequest extends BaseGetRequest {
  status?: OrderStatus;
  fromDate?: string;
  toDate?: string;
  sortBy?: OrderSortBy;
}
