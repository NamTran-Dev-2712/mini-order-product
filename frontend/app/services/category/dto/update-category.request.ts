import type { CreateCategoryRequest } from "./create-category.request";

export interface UpdateCategoryRequest extends CreateCategoryRequest {
  id: number;
  isActive?: boolean;
}
