import type { CreateProductRequest } from "./create-product.request";

export interface UpdateProductRequest extends CreateProductRequest {
  id: number;
  isUpdateImage: boolean;
}
