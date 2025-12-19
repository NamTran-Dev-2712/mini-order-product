import api from "~/common/configs/axios.config";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { AddToCartRequest } from "./dto/add-to-cart.request";
import type { GetCartRequest } from "./dto/get-cart.request";
import type { GetCartResponse } from "./dto/get-cart.response";

export const cartService = {
  addToCart: async (
    data: AddToCartRequest,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>("/cart", data);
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

  getCart: async (
    data: GetCartRequest,
  ): Promise<ApiResponse<GetCartResponse | null>> => {
    try {
      const res = await api.get<ApiResponse<GetCartResponse>>("/cart", {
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

  removeCartItem: async (
    cartItemId: number,
  ): Promise<ApiResponse<boolean | null>> => {
    try {
      const res = await api.delete<ApiResponse<boolean | null>>(
        `/cart/${cartItemId}/item`,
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

  updateCartItemQuantity: async (
    cartItemId: number,
    quantity: number,
  ): Promise<ApiResponse<boolean | null>> => {
    try {
      const res = await api.put<ApiResponse<boolean | null>>(
        `/cart/${cartItemId}/update-quantity`,
        { quantity },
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
