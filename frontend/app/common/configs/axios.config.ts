import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosResponse,
} from "axios";
import type { ApiResponseError } from "~/types/global/api.response";

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
  withCredentials: true,
});

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError): Promise<ApiResponseError> => {
    const apiError: ApiResponseError = {
      success: false,
      message:
        (error.response?.data as any)?.message ||
        (error.response?.data as any)?.Message ||
        error.message ||
        "Something went wrong",
      data: null,
      errors: (error.response?.data as any)?.errors || null,
    };
    return Promise.reject(apiError);
  },
);

export default api;
