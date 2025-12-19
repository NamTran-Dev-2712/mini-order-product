import { useAppDispatch, useAppSelector } from "~/hooks/redux";
import {
  setOrderDetail,
  clearOrderDetail,
  clearAllOrderDetails,
  updateOrderStatus,
} from "./order.slice";
import type { AdminOrderDetailResponse } from "~/services/order/dto/get-admin-order.response";

export const useOrderStore = () => {
  const dispatch = useAppDispatch();
  const orderDetails = useAppSelector((state) => state.adminOrder.orderDetails);

  const getOrderDetail = (orderId: number) => {
    return orderDetails[orderId];
  };

  const saveOrderDetail = (orderDetail: AdminOrderDetailResponse) => {
    dispatch(setOrderDetail(orderDetail));
  };

  const removeOrderDetail = (orderId: number) => {
    dispatch(clearOrderDetail(orderId));
  };

  const clearAllOrders = () => {
    dispatch(clearAllOrderDetails());
  };

  const updateStatus = (
    orderId: number,
    status: string,
    timestamps: {
      updateAt?: string;
      confirmAt?: string;
      shipAt?: string;
      completeAt?: string;
      cancelAt?: string;
    },
  ) => {
    dispatch(updateOrderStatus({ orderId, status, ...timestamps }));
  };

  return {
    orderDetails,
    getOrderDetail,
    saveOrderDetail,
    removeOrderDetail,
    clearAllOrders,
    updateStatus,
  };
};
