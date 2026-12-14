const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers },
    });
  } catch {
    throw new Error("Could not reach the API. Is FastAPI running?");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail;
    const message = typeof detail === "string"
      ? detail
      : Array.isArray(detail)
        ? detail.map((issue) => issue.msg).join("; ")
        : `Request failed (${response.status}).`;
    throw new Error(message);
  }

  if (response.status === 204) return;
  return response.json();
}

export const api = {
  listNotes: () => request("/notes"),
  createNote: (note) =>
    request("/notes", { method: "POST", body: JSON.stringify(note) }),
  updateNote: (id, note) =>
    request(`/notes/${id}`, { method: "PATCH", body: JSON.stringify(note) }),
  deleteNote: (id) => request(`/notes/${id}`, { method: "DELETE" }),
};
