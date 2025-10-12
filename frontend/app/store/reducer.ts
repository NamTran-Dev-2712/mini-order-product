import { combineReducers } from "@reduxjs/toolkit";
import AuthReducer from "./auth/auth.slice";
import { persistReducer } from "redux-persist";
import storage from "./storage";

const authPersistConfig = {
  key: "auth",
  storage: storage,
  // whitelist: ["user"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, AuthReducer),
});

export default rootReducer;
