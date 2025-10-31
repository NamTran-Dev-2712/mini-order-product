import api from "~/common/configs/axios.config";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { CreateCategoryRequest } from "./dto/create-category.request";
import type { GetCategoryRequest } from "./dto/get-category.request";
import type { GetCategoryResponse } from "./dto/get-category.response";
import type { UpdateCategoryRequest } from "./dto/update-category.request";

export const categoryService = {
  createCategory: async (
    data: CreateCategoryRequest,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>("/category", data);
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

  getCategory: async (
    params: GetCategoryRequest,
  ): Promise<ApiResponse<GetCategoryResponse | null>> => {
    try {
      const res = await api.get<ApiResponse<GetCategoryResponse>>("/category", {
        params,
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

  getParentCategory: async (): Promise<
    ApiResponse<GetCategoryResponse | null>
  > => {
    try {
      const res =
        await api.get<ApiResponse<GetCategoryResponse>>("/category/parent");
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

  deleteCategory: async (id: number): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.delete<ApiResponse<number | null>>(
        `/category/${id}`,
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

  updateCategory: async (
    data: UpdateCategoryRequest,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.put<ApiResponse<number | null>>(
        `/category/${data.id}`,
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
};
