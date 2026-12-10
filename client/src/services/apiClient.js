export async function apiRequest(endpoint, options = {}) {

  const url = `/api${endpoint}`;

  const headers = { "Content-Type": "application/json", ...(options.headers || {})};

  const response = await fetch(url, { ...options, headers, credentials: "include", });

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
