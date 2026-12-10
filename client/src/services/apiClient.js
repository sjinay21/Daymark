// import { API_BASE_URL } from "@/constants/env";
// const API_URL = process.env.NEXT_PUBLIC_API_URL;

/*
export const TOKEN_KEY = "daymark_token";

export function getAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage.getItem(TOKEN_KEY);
}
*/

export async function apiRequest(endpoint, options = {}) {
  // const url = `${API_BASE_URL}${endpoint}`;
  // const url = `${API_URL}${endpoint}`;
  const url = `/api${endpoint}`;
  // const token = getAuthToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  /*
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(url, {
    ...options,
    headers,
  });
  */

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  if (
    response.status === 401 &&
    !options.skipAuthRedirect &&
    endpoint !== "/auth/password" &&
    typeof window !== "undefined" &&
    window.location.pathname !== "/login" &&
    window.location.pathname !== "/register"
  ) {
    window.location.href = "/login";
  }

  return response;
}
