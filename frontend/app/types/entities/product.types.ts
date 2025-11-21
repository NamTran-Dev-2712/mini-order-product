export interface Product {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  price: number;
  stockQuantity: number;
  isActive: boolean;
  createAt: Date;
  updateAt?: Date;
  category?: Category;
}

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

export interface ProductStats {
  total: number;
  active: number;
  inactive: number;
  totalValue: number;
  lowStock: number;
}

export interface ProductFilters {
  search: string;
  isActive?: boolean;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export enum ProductStatus {
  IN_STOCK = "IN_STOCK",
  OUT_OF_STOCK = "OUT_OF_STOCK",
}
