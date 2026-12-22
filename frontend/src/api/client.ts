import type { ApiResponse } from '@saas/shared';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function apiRequest<TResponse, TBody = unknown>(
  endpoint: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: TBody;
  } = {}
): Promise<ApiResponse<TResponse>> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // Sends/receives session cookies automatically
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  return response.json();
}
