import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosResponse,
} from "axios";
import type { ApiResponseError } from "~/types/global/api.response";

// Remix SSR: luôn dùng process.env thay vì import.meta.env
const baseURL = process.env.API_URL || process.env.VITE_API_URL;

if (!baseURL) {
  console.warn("[api.server] ⚠️ Missing API_URL in environment variables");
}

// Tạo axios instance riêng cho server
const apiServer: AxiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  // Cực kỳ quan trọng: Remix loader chạy trong Node nên vẫn có thể gửi cookie kèm request
  // => bạn phải tự đính kèm cookie từ request nếu muốn xác thực
  timeout: 10000,
  withCredentials: true,
});

// Interceptor xử lý lỗi giống bên client
apiServer.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError): Promise<ApiResponseError> => {
    const apiError: ApiResponseError = {
      success: false,
      message:
        (error.response?.data as any)?.message ||
        error.message ||
        "Something went wrong",
      data: null,
      errors: (error.response?.data as any)?.errors || null,
    };
    return Promise.reject(apiError);
  },
);

export default apiServer;
