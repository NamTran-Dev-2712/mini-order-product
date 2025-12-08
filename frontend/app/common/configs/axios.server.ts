import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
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

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

// Interceptor xử lý lỗi với refresh token logic
apiServer.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Check if error is 401 (Unauthorized) and token might be expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Prevent refresh token endpoint from triggering refresh
      if (originalRequest.url?.includes("/auth/refresh-token")) {
        const apiError: ApiResponseError = {
          success: false,
          message: "Session expired. Please login again.",
          data: null,
          errors: null,
        };
        return Promise.reject(apiError);
      }

      if (isRefreshing) {
        // If refresh is already in progress, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return apiServer(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Get cookie from original request headers
        const cookieHeader =
          originalRequest.headers?.cookie || originalRequest.headers?.Cookie;

        console.log("[api.server] Attempting to refresh token...");

        // Call refresh token API with cookie
        const refreshResponse = await apiServer.post(
          "/auth/refresh-token",
          {},
          {
            headers: {
              cookie: cookieHeader,
            },
          },
        );

        console.log("[api.server] Token refreshed successfully");

        // Extract new cookies from response if available
        const newCookies = refreshResponse.headers["set-cookie"];
        if (newCookies && originalRequest.headers) {
          // Update the original request with new cookies
          originalRequest.headers.cookie = newCookies.join("; ");
        }

        // Token refreshed successfully, process queued requests
        processQueue();
        isRefreshing = false;

        // Retry the original request
        return apiServer(originalRequest);
      } catch (refreshError) {
        // Refresh token failed, reject all queued requests
        console.error("[api.server] Token refresh failed:", refreshError);
        processQueue(refreshError);
        isRefreshing = false;

        const apiError: ApiResponseError = {
          success: false,
          message: "Session expired. Please login again.",
          data: null,
          errors: null,
        };
        return Promise.reject(apiError);
      }
    }

    // Handle other errors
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
