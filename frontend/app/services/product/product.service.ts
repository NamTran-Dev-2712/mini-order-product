import api from "~/common/configs/axios.config";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { CreateProductRequest } from "./dto/create-product.request";
import type { GetProductRequest } from "./dto/get-product.request";
import type {
  GetProductDetailResponse,
  GetProductResponse,
} from "./dto/get-product.response";
import type { UpdateProductRequest } from "./dto/update-product.request";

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

  getProduct: async (
    data: GetProductRequest,
  ): Promise<ApiResponse<GetProductResponse | null>> => {
    try {
      const res = await api.get<ApiResponse<GetProductResponse>>("/product", {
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

  getProductById: async (id: number) => {
    try {
      const res = await api.get<ApiResponse<GetProductDetailResponse>>(
        `/product/${id}`,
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

  getProductBySlug: async (slug: string) => {
    try {
      const res = await api.get<ApiResponse<GetProductDetailResponse>>(
        `/product/slug/${slug}`,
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

  updateProduct: async (data: UpdateProductRequest | FormData) => {
    try {
      const res = await api.put<ApiResponse<number | null>>(
        `/product/${data instanceof FormData ? data.get("id") : data.id}`,
        data,
        {
          headers: {
            "Content-Type":
              data instanceof FormData
                ? "multipart/form-data"
                : "application/json",
          },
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

  deleteProduct: async (id: number) => {
    try {
      const res = await api.delete<ApiResponse<number | null>>(
        `/product/${id}`,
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
