import type { BaseResponse } from "~/types/global/base.response";

export interface CategoryResponse {
  id: number;
  name: string;
  description: string | null;
  slug: string;
  parentId?: number;
  parent?: CategoryResponse;
  isActive: boolean;
  children?: CategoryResponse[];
  createdAt: Date;
}

export interface GetCategoryResponse extends BaseResponse {
  categories: CategoryResponse[];
}
