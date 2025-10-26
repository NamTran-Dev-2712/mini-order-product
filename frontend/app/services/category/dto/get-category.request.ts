import type { BaseGetRequest } from "~/types/global/base.request";

export interface GetCategoryRequest extends BaseGetRequest {
  isParent: boolean;
  isActive?: boolean;
  parentId?: number;
}
