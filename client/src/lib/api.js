export async function apiRequest(endpoint, options = {}) {
  const url = `/api${endpoint}`;
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const response = await fetch(url, { ...options, headers, credentials: "include" });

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

export function registerUser(formData) {
  return apiRequest("/auth/register", { method: "POST", body: JSON.stringify(formData) });
}

export function loginUser(formData) {
  return apiRequest("/auth/login", { method: "POST", body: JSON.stringify(formData) });
}

export function logoutUser() {
  return apiRequest("/auth/logout", { method: "POST" });
}

export function getCurrentUser(options = {}) {
  return apiRequest("/auth/me", { method: "GET", ...options });
}

export function updateProfile(profileData) {
  return apiRequest("/auth/profile", { method: "PUT", body: JSON.stringify(profileData) });
}

export function updatePassword(passwordData) {
  return apiRequest("/auth/password", { method: "PUT", body: JSON.stringify(passwordData) });
}

export async function getTasks(filters = {}) {
  const params = new URLSearchParams();

  if (filters.search && filters.search.trim()) {
    params.set("search", filters.search.trim());
  }
  if (filters.status && filters.status !== "All") {
    params.set("status", filters.status);
  }
  if (filters.priority && filters.priority !== "All") {
    params.set("priority", filters.priority);
  }

  const query = params.toString();
  const endpoint = query ? `/tasks?${query}` : "/tasks";
  return apiRequest(endpoint, { method: "GET" });
}

export async function createTask(taskData) {
  return apiRequest("/tasks", { method: "POST", body: JSON.stringify(taskData) });
}

export async function updateTask(taskId, taskData) {
  return apiRequest(`/tasks/${taskId}`, { method: "PUT", body: JSON.stringify(taskData) });
}

export async function deleteTask(taskId) {
  return apiRequest(`/tasks/${taskId}`, { method: "DELETE" });
}

export async function getDashboardStats() {
  return apiRequest("/dashboard/stats", { method: "GET" });
}
