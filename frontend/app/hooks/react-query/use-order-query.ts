import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { orderService } from "~/services/order/order.service";
import type { GetAdminOrdersRequest } from "~/services/order/dto/get-admin-order.request";
import type { UpdateOrderStatusRequest } from "~/services/order/dto/update-order-status.request";

// Query Keys
export const orderQueryKeys = {
  all: ["admin-orders"] as const,
  lists: () => [...orderQueryKeys.all, "list"] as const,
  list: (filters: GetAdminOrdersRequest) =>
    [...orderQueryKeys.lists(), filters] as const,
  details: () => [...orderQueryKeys.all, "detail"] as const,
  detail: (id: number) => [...orderQueryKeys.details(), id] as const,
};

// Fetch admin orders with pagination
export const useAdminOrders = (request: GetAdminOrdersRequest) => {
  return useQuery({
    queryKey: orderQueryKeys.list(request),
    queryFn: async () => {
      const response = await orderService.getAdminOrder(request);
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch orders");
      }
      return response.data!;
    },
    staleTime: 30000, // 30 seconds
  });
};

// Fetch admin order detail
export const useAdminOrderDetail = (
  orderId: number,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: orderQueryKeys.detail(orderId),
    queryFn: async () => {
      const response = await orderService.getAdminOrderById(orderId);
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch order detail");
      }
      return response.data!;
    },
    enabled,
    staleTime: 60000, // 1 minute
  });
};

// Update order status
export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderId,
      data,
    }: {
      orderId: number;
      data: UpdateOrderStatusRequest;
    }) => {
      const response = await orderService.updateStatusOrder(orderId, data);
      if (!response.success) {
        throw new Error(response.message || "Failed to update order status");
      }
      return response;
    },
    onSuccess: (_, variables) => {
      // Invalidate all order lists
      queryClient.invalidateQueries({ queryKey: orderQueryKeys.lists() });
      // Invalidate specific order detail
      queryClient.invalidateQueries({
        queryKey: orderQueryKeys.detail(variables.orderId),
      });
    },
  });
};
