import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { categoryService } from "~/services/category/category.service";
import type { GetCategoryRequest } from "~/services/category/dto/get-category.request";
import type { GetCategoryResponse } from "~/services/category/dto/get-category.response";
import type { ApiResponse } from "~/types/global/api.response";

export const CATEGORY_QUERY_KEY = "categories";

export function useCategories(
  params: GetCategoryRequest,
): UseQueryResult<GetCategoryResponse | null> {
  return useQuery<GetCategoryResponse | null>({
    queryKey: [CATEGORY_QUERY_KEY, params],
    queryFn: async () => {
      const res: ApiResponse<GetCategoryResponse | null> =
        await categoryService.getCategory(params);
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
