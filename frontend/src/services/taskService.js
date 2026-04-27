const API_BASE_URL = "http://localhost:8080/api/tasks";

const buildHeaders = (authContext) => ({
  "Content-Type": "application/json",
  "X-Role": authContext.role,
  "X-User": authContext.userName
});

async function handleResponse(response) {
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = data?.message || data?.error || "Request failed";
    const details = data?.validationErrors ? Object.values(data.validationErrors).join(" | ") : "";
    throw new Error(details ? `${message}: ${details}` : message);
  }

  return data;
}

export const taskService = {
  getTasks: async ({ page, size, status, priority }, authContext) => {
    const params = new URLSearchParams({ page, size });
    if (status) params.append("status", status);
    if (priority) params.append("priority", priority);

    const response = await fetch(`${API_BASE_URL}?${params.toString()}`, {
      headers: buildHeaders(authContext)
    });
    return handleResponse(response);
  },

  createTask: async (task, authContext) => {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: buildHeaders(authContext),
      body: JSON.stringify(task)
    });
    return handleResponse(response);
  },

  updateTask: async (id, task, authContext) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "PUT",
      headers: buildHeaders(authContext),
      body: JSON.stringify(task)
    });
    return handleResponse(response);
  },

  updateTaskStatus: async (id, status, authContext) => {
    const response = await fetch(`${API_BASE_URL}/${id}/status`, {
      method: "PATCH",
      headers: buildHeaders(authContext),
      body: JSON.stringify({ status })
    });
    return handleResponse(response);
  },

  deleteTask: async (id, authContext) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
      headers: buildHeaders(authContext)
    });

    if (!response.ok) {
      return handleResponse(response);
    }

    return true;
  }
};
