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
};
