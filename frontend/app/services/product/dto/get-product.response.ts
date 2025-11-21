export interface ProductResponse {
  id: number;
  name: string;
  slug: string;
  price: number;
  stockQuantity: number;
  image: string;
  isActive: boolean;
  createAt: string;
  categoryName: string;
}

export interface GetProductResponse {
  data: ProductResponse[];
  total: number;
}
