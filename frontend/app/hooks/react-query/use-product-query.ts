import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { productService } from "~/services/product/product.service";
import type { GetProductRequest } from "~/services/product/dto/get-product.request";
import type { GetProductResponse } from "~/services/product/dto/get-product.response";
import type { ApiResponse } from "~/types/global/api.response";

export const PRODUCT_QUERY_KEY = "products";

export function useProducts(
  params: GetProductRequest,
): UseQueryResult<GetProductResponse | null> {
  return useQuery<GetProductResponse | null>({
    queryKey: [PRODUCT_QUERY_KEY, params],
    queryFn: async () => {
      const res: ApiResponse<GetProductResponse | null> =
        await productService.getProduct(params);
      return res.data;
    },
    refetchOnWindowFocus: false, // mặc định là true, khi quay lại sẽ tự động refetch
    refetchOnMount: false, // chỉ khi chắc chắn muốn refetch khi vào lại component
    refetchOnReconnect: true, // khi mất mạng và truy cập lại
    enabled: !!params, // chỉ fetch khi có params hợp lệ
    staleTime: 5 * 60 * 1000, // cache trong 5 phút
    retry: 1, // thử lại 1 lần nếu lỗi
  });
}
