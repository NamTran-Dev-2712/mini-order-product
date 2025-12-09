import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { cartService } from "~/services/cart/cart.service";
import { CartSortBy } from "~/types/entities/cart.types";
import type { GetCartRequest } from "~/services/cart/dto/get-cart.request";

interface UseCartParams {
  sortBy?: CartSortBy;
  limit?: number;
}

export const useCart = ({
  sortBy = CartSortBy.CREATE_AT_DESC,
  limit = 10,
}: UseCartParams = {}) => {
  return useInfiniteQuery({
    queryKey: ["cart", sortBy, limit],
    queryFn: async ({ pageParam = 1 }) => {
      const params: GetCartRequest = {
        page: pageParam as number,
        limit,
        sortBy,
      };

      const response = await cartService.getCart(params);

      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to fetch cart");
      }

      return response.data;
    },
    getNextPageParam: (lastPage) => {
      const hasMore = lastPage.page * lastPage.limit < lastPage.total;
      return hasMore ? lastPage.page + 1 : undefined;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });
};

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cartItemId: number) => cartService.removeCartItem(cartItemId),
    onSuccess: async () => {
      // Invalidate all cart queries to refetch
      await queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};
