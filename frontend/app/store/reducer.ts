import { combineReducers } from "@reduxjs/toolkit";
import AuthReducer from "./auth/auth.slice";
import AdminOrderReducer from "./admin/order/order.slice";
import { persistReducer } from "redux-persist";
import storage from "./storage";

const authPersistConfig = {
  key: "auth",
  storage: storage,
  // whitelist: ["user"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, AuthReducer),
  adminOrder: AdminOrderReducer,
});

export default rootReducer;
