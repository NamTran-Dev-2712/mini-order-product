export interface ProductResponse {
  id: number;
  name: string;
  slug: string;
  price: number;
  stockQuantity: number;
  image: string;
  isActive: boolean;
  createAt: Date;
  categoryName: string;
}

export interface GetProductResponse {
  products: ProductResponse[];
  total: number;
}

export interface GetProductDetailResponse {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stockQuantity: number;
  image: string;
  isActive: boolean;
  categoryId: number;
  parentCategoryId: number;
}
