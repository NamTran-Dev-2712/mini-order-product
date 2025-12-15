import api from "~/common/configs/axios.config";
import type { RegisterRequest } from "./dto/register.request";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { LoginResponse } from "./dto/login.response";
import type { LoginRequest } from "./dto/login.request";

export const authSerivce = {
  register: async (
    registerRequest: RegisterRequest,
  ): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>(
        "/auth/register",
        registerRequest,
      );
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

  login: async (
    loginRequest: LoginRequest,
  ): Promise<ApiResponse<LoginResponse | null>> => {
    try {
      // show url in console
      console.log(api.defaults.baseURL + "/auth/login");

      const res = await api.post<ApiResponse<LoginResponse | null>>(
        "/auth/login",
        loginRequest,
      );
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

  getProfile: async (): Promise<ApiResponse<LoginResponse | null>> => {
    try {
      // show url in console
      console.log(api.defaults.baseURL + "/auth/profile");

      const res =
        await api.get<ApiResponse<LoginResponse | null>>("/auth/profile");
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

  logout: async (): Promise<ApiResponse<number | null>> => {
    try {
      const res = await api.post<ApiResponse<number | null>>("/auth/logout");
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

  refreshToken: async (): Promise<ApiResponse<null>> => {
    try {
      const res = await api.post<ApiResponse<null>>("/auth/refresh-token");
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
