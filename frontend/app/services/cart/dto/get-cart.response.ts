export interface CartItemResponse {
  id: number;
  productId: number;
  productName: string;
  productSlug: string;
  productImage?: string | null;
  price: number;
  quantity: number;
  totalPrice: number;
  stockQuantity: number;
  isActive: boolean;
  createAt: string;
}

export interface GetCartResponse {
  page: number;
  limit: number;
  total: number;
  totalPrice: number;
  totalItems: number;
  items: CartItemResponse[];
}
