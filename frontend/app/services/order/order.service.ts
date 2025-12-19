import api from "~/common/configs/axios.config";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { CreateOrderRequest } from "./dto/create-order.request";
import type { GetOrderRequest } from "./dto/get-order.request";
import type {
  GetOrderDetailResponse,
  GetOrderResponse,
} from "./dto/get-order.response";
import type { GetAdminOrdersRequest } from "./dto/get-admin-order.request";
import type {
  AdminOrderDetailResponse,
  GetAdminOrdersResponse,
} from "./dto/get-admin-order.response";
import type { UpdateOrderStatusRequest } from "./dto/update-order-status.request";

export const orderService = {
  createOrder: async (
    data: CreateOrderRequest,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>("/order", data);
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  getOrders: async (
    data: GetOrderRequest,
  ): Promise<ApiResponse<GetOrderResponse | null>> => {
    try {
      const res = await api.get<ApiResponse<GetOrderResponse>>("/order", {
        params: data,
      });
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  getOrderById: async (id: number) => {
    try {
      const res = await api.get<ApiResponse<GetOrderDetailResponse>>(
        `/order/${id}`,
      );
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  getAdminOrder: async (request: GetAdminOrdersRequest) => {
    try {
      const res = await api.get<ApiResponse<GetAdminOrdersResponse>>(
        "/admin/order",
        {
          params: request,
        },
      );
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  getAdminOrderById: async (id: number) => {
    try {
      const res = await api.get<ApiResponse<AdminOrderDetailResponse>>(
        `/admin/order/${id}`,
      );
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  updateStatusOrder: async (
    id: number,
    data: UpdateOrderStatusRequest,
  ): Promise<ApiResponse<null>> => {
    try {
      const res = await api.patch<ApiResponse<null>>(
        `/admin/order/${id}/status`,
        data,
      );
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },

  cancelOrderByUser: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const res = await api.patch<ApiResponse<null>>(`/order/${id}/cancel`);
      return res.data;
    } catch (error) {
      const err = error as ApiResponseError;

      return {
        success: false,
        message: err.message,
        data: null,
        errors: err.errors,
      };
    }
  },
};
