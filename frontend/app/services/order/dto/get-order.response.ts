export interface GetOrderResponse {
  page: number;
  limit: number;
  total: number;
  orders: OrderResponse[];
}

export interface OrderResponse {
  id: number;
  userId: number;
  totalAmount: number;
  shippingFee: number;
  status: string;
  shippingAddress: string;
  phone: string;
  note?: string;
  totalItems: number;
  createAt: Date;
  updateAt?: Date;
}

export interface GetOrderDetailResponse {
  id: number;
  userId: number;
  totalAmount: number;
  shippingFee: number;
  status: string;
  shippingAddress: string;
  phone: string;
  note?: string;
  createAt: Date;
  confirmAt?: Date;
  shipAt?: Date;
  completeAt?: Date;
  cancelAt?: Date;
  updateAt?: Date;
  orderItems: OrderItemDetailResponse[];
}

export interface OrderItemDetailResponse {
  id: number;
  productId: number;
  productName: string;
  productSlug: string;
  productImage?: string;
  quantity: number;
  price: number;
  totalPrice: number;
}
