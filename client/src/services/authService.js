/*
import { apiRequest, TOKEN_KEY } from "@/services/apiClient";

const USER_KEY = "daymark_user";
*/
import { apiRequest } from "@/services/apiClient";

export function registerUser(formData) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}

export function loginUser(formData) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}

export function logoutUser() {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
}

/*
export function getCurrentUser() {
  return apiRequest("/auth/me", {
    method: "GET",
  });
}
*/
export function getCurrentUser(options = {}) {
  return apiRequest("/auth/me", {
    method: "GET",
    ...options,
  });
}

export function updateProfile(profileData) {
  return apiRequest("/auth/profile", {
    method: "PUT",
    body: JSON.stringify(profileData),
  });
}

export function updatePassword(passwordData) {
  return apiRequest("/auth/password", {
    method: "PUT",
    body: JSON.stringify(passwordData),
  });
}

/*
export function saveAuthSession(token, user) {
  if (typeof window === "undefined") return;
  if (token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  }
  if (user) {
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
*/
