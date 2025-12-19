import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { AdminOrderDetailResponse } from "~/services/order/dto/get-admin-order.response";
import { initialOrderState } from "./order.state";

const orderSlice = createSlice({
  name: "adminOrder",
  initialState: initialOrderState,
  reducers: {
    setOrderDetail: (
      state,
      action: PayloadAction<AdminOrderDetailResponse>,
    ) => {
      state.orderDetails[action.payload.id] = action.payload;
    },
    clearOrderDetail: (state, action: PayloadAction<number>) => {
      delete state.orderDetails[action.payload];
    },
    clearAllOrderDetails: (state) => {
      state.orderDetails = {};
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{
        orderId: number;
        status: string;
        updateAt?: string;
        confirmAt?: string;
        shipAt?: string;
        completeAt?: string;
        cancelAt?: string;
      }>,
    ) => {
      const order = state.orderDetails[action.payload.orderId];
      if (order) {
        order.status = action.payload.status as any;
        order.updateAt = action.payload.updateAt;
        if (action.payload.confirmAt)
          order.confirmAt = action.payload.confirmAt;
        if (action.payload.shipAt) order.shipAt = action.payload.shipAt;
        if (action.payload.completeAt)
          order.completeAt = action.payload.completeAt;
        if (action.payload.cancelAt) order.cancelAt = action.payload.cancelAt;
      }
    },
  },
});

export const {
  setOrderDetail,
  clearOrderDetail,
  clearAllOrderDetails,
  updateOrderStatus,
} = orderSlice.actions;

export default orderSlice.reducer;
