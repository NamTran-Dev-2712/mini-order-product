import type { LoginResponse } from "~/services/auth/dto/login.response";

export interface AuthState {
  isLogin: boolean;
  user: LoginResponse | null;
}

export const initialState: AuthState = {
  isLogin: false,
  user: null,
};
