/**
public class GetOrderDetailResponse
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal ShippingFee { get; set; }
    public string Status { get; set; }
    public string ShippingAddress { get; set; }
    public string Phone { get; set; }
    public string? Note { get; set; }
    public DateTime CreateAt { get; set; }
    public DateTime? UpdateAt { get; set; }
    public OrderItemDetailResponse[] OrderItems { get; set; }
}

 */

import type { OrderStatus } from "~/types/entities/order.types";
import type { BaseResponse } from "~/types/global/base.response";
import type { OrderItemDetailResponse } from "./get-order.response";

export interface AdminOrderResponse {
  id: number;
  userId: number;
  userName: string;
  userEmail: string;
  totalAmount: number;
  shippingFee: number;
  status: OrderStatus;
  shippingAddress: string;
  phone: string;
  note?: string;
  totalItems: number;
  createAt: string;
  updateAt?: string;
}

export interface GetAdminOrdersResponse extends BaseResponse {
  orders: AdminOrderResponse[];
}

export interface AdminOrderDetailResponse {
  id: number;
  userId: number;
  totalAmount: number;
  shippingFee: number;
  status: OrderStatus;
  shippingAddress: string;
  phone: string;
  note?: string;
  createAt: string;
  confirmAt?: string;
  shipAt?: string;
  completeAt?: string;
  cancelAt?: string;
  updateAt?: string;
  orderItems: OrderItemDetailResponse[];
}
