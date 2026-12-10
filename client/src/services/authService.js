import { apiRequest } from "@/services/apiClient";

export function registerUser(formData) {
  return apiRequest("/auth/register", { method: "POST", body: JSON.stringify(formData), });
}

export function loginUser(formData) {
  return apiRequest("/auth/login", { method: "POST", body: JSON.stringify(formData), });
}

export function logoutUser() { return apiRequest("/auth/logout", { method: "POST" }); }

export function getCurrentUser(options = {}) {
  return apiRequest("/auth/me", { method: "GET", ...options, });
}

export function updateProfile(profileData) {
  return apiRequest("/auth/profile", { method: "PUT", body: JSON.stringify(profileData), });
}

export function updatePassword(passwordData) {
  return apiRequest("/auth/password", { method: "PUT", body: JSON.stringify(passwordData), });
}
