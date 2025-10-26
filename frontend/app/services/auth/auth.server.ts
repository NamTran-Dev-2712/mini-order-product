import api from "~/common/configs/axios.server";
import type {
  ApiResponse,
  ApiResponseError,
} from "~/types/global/api.response";
import type { LoginResponse } from "./dto/login.response";

export const authServiceFromServer = {
  getProfile: async (
    request: Request,
  ): Promise<ApiResponse<LoginResponse | null>> => {
    const cookie = request.headers.get("cookie") ?? "";

    try {
      const res = await api.get<ApiResponse<LoginResponse | null>>(
        "/auth/profile",
        {
          headers: {
            cookie,
          },
        },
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

  logout: async () => {
    await api.post("/auth/logout");
  },
};
