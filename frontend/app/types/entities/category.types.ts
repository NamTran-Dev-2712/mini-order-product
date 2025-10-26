export interface Category {
  id: number;
  parentId?: number;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
  createAt: Date;
  updateAt?: Date;
  parentCategory?: Category;
  childCategories?: Category[];
}

export interface CategoryStats {
  total: number;
  active: number;
  inactive: number;
}

export interface CategoryFilters {
  search: string;
  isActive?: boolean;
  parentId?: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
