import axios, { AxiosError, type AxiosRequestConfig } from 'axios';
import { toast } from 'sonner';
import type { ApiResponse } from '@saas/shared';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true, // Sends/receives HTTP-only cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface RequestOptions {
  /** Set to true to suppress the automatic toast.error (e.g., for background /me checks) */
  silent?: boolean;
}

/**
 * Type-safe wrapper around apiClient.
 * - Automatically displays a Sonner toast on API/network errors unless `silent: true`.
 * - Always resolves to `ApiResponse<TResponse>` so components never need try/catch blocks.
 */
export async function request<TResponse, TBody = unknown>(
  config: AxiosRequestConfig<TBody>,
  options?: RequestOptions
): Promise<ApiResponse<TResponse>> {
  try {
    const response = await apiClient.request<ApiResponse<TResponse>>(config);
    return response.data;
  } catch (err) {
    const axiosError = err as AxiosError<ApiResponse<TResponse>>;

    const errorMessage =
      axiosError.response?.data?.message ||
      axiosError.message ||
      'Network error. Please try again.';

    // Centralized Sonner error toast
    if (!options?.silent) {
      toast.error(errorMessage);
    }

    if (axiosError.response?.data) {
      return axiosError.response.data;
    }

    return {
      success: false,
      message: errorMessage,
    };
  }
}

