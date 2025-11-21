import api from "~/common/configs/axios.config";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { CreateProductRequest } from "./dto/create-product.request";

export const productService = {
  createProduct: async (
    data: CreateProductRequest | FormData,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>("/product", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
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
};
