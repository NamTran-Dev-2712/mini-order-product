import apiServer, { setServerCookie } from "~/common/configs/axios.server";
import { getCookieFromRequest } from "~/common/helpers/cookie.helper";
import type { AxiosRequestConfig } from "axios";

/**
 * Wrapper for server-side API calls that automatically handles cookie forwarding
 * Use this in loaders and actions to ensure cookies are properly forwarded
 */
export class ServerApiClient {
  private cookie: string;

  constructor(request: Request) {
    this.cookie = getCookieFromRequest(request) || "";

    // Set the cookie for this request context
    if (this.cookie) {
      setServerCookie(this.cookie);
    }
  }

  /**
   * Make a GET request with automatic cookie handling
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig) {
    return apiServer.get<T>(url, {
      ...config,
      headers: {
        ...config?.headers,
        cookie: this.cookie,
      },
    });
  }

  /**
   * Make a POST request with automatic cookie handling
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return apiServer.post<T>(url, data, {
      ...config,
      headers: {
        ...config?.headers,
        cookie: this.cookie,
      },
    });
  }

  /**
   * Make a PUT request with automatic cookie handling
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return apiServer.put<T>(url, data, {
      ...config,
      headers: {
        ...config?.headers,
        cookie: this.cookie,
      },
    });
  }

  /**
   * Make a PATCH request with automatic cookie handling
   */
  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return apiServer.patch<T>(url, data, {
      ...config,
      headers: {
        ...config?.headers,
        cookie: this.cookie,
      },
    });
  }

  /**
   * Make a DELETE request with automatic cookie handling
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return apiServer.delete<T>(url, {
      ...config,
      headers: {
        ...config?.headers,
        cookie: this.cookie,
      },
    });
  }

  /**
   * Get the cookie string for this client
   */
  getCookie(): string {
    return this.cookie;
  }
}

/**
 * Create a server API client from a request
 * Usage in loaders/actions:
 *
 * export const loader = async ({ request }: LoaderFunctionArgs) => {
 *   const apiClient = createServerApiClient(request);
 *   const response = await apiClient.get('/api/data');
 *   return response.data;
 * }
 */
export function createServerApiClient(request: Request): ServerApiClient {
  return new ServerApiClient(request);
}
