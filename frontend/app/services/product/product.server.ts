import apiServer from "~/common/configs/axios.server";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { GetProductDetailResponse } from "./dto/get-product.response";

export const productServiceFromServer = {
  getProductBySlug: async (
    slug: string,
    request: Request,
  ): Promise<ApiResponse<GetProductDetailResponse | null>> => {
    const cookie = request.headers.get("cookie") ?? "";

    try {
      const res = await apiServer.get<
        ApiResponse<GetProductDetailResponse | null>
      >(`/product/slug/${slug}`, {
        headers: {
          cookie,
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
