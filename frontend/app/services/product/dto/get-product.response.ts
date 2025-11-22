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
