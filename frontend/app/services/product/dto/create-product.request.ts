export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  isActive: boolean;
  stockQuantity: number;
  categoryId: number;
  image: File | null;
}
