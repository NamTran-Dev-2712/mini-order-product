import type { CartSortBy } from "~/types/entities/cart.types";
import type { BaseGetRequest } from "~/types/global/base.request";

export interface GetCartRequest extends Omit<BaseGetRequest, "search"> {
  sortBy: CartSortBy;
}
