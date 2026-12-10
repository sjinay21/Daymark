import { apiRequest } from "@/services/apiClient";

export async function getTasks(filters = {}) {
  const params = new URLSearchParams();

  /*
  if (filters.search) {
    params.set("search", filters.search);
  }
  */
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
  return apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });
}

export async function updateTask(taskId, taskData) {
  return apiRequest(`/tasks/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(taskData),
  });
}

export async function deleteTask(taskId) {
  return apiRequest(`/tasks/${taskId}`, {
    method: "DELETE",
  });
}

export async function getDashboardStats() {
  return apiRequest("/dashboard/stats", { method: "GET" });
}
