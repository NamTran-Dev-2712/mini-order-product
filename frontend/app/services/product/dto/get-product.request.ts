import type { ProductStatus } from "~/types/entities/product.types";
import type { BaseGetRequest } from "~/types/global/base.request";

export interface GetProductRequest extends BaseGetRequest {
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  categoryId?: number;
  status?: ProductStatus;
}
