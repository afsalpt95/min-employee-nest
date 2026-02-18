// src/utils/api.ts

const BASE_URL = "http://localhost:8000/api";

export interface FetchOptions {
  headers?: Record<string, string>;
}



async function request<T>(
  method: string,
  endpoint: string,
  body?: any,
  options?: FetchOptions
) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      cache: "no-store",
      credentials: "include", //  IMPORTANT for cookies
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 204) return null;

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);
    throw new Error(errorBody?.message || "API request failed");
  }

  return res.json();
}
export const apiFetch = {
  get: (endpoint: string, options?: FetchOptions) =>
    request("GET", endpoint, undefined, options),

  post: (endpoint: string, body: any, options?: FetchOptions) =>
    request("POST", endpoint, body, options),

  put: (endpoint: string, body: any, options?: FetchOptions) =>
    request("PUT", endpoint, body, options),

  delete: (endpoint: string, options?: FetchOptions) =>
    request("DELETE", endpoint, undefined, options),
};
