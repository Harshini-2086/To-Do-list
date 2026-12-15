const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

async function request(path, workspaceKey, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-Workspace-Key': workspaceKey,
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Could not connect to the case service. Check your connection and try again.');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail;
    throw new Error(typeof detail === 'string' ? detail : `Request failed (${response.status}).`);
  }
  return response.status === 204 ? null : response.json();
}

export const api = {
  listNotes: (workspaceKey) => request('/notes', workspaceKey),
  createNote: (workspaceKey, note) => request('/notes', workspaceKey, {
    method: 'POST', body: JSON.stringify(note),
  }),
  updateNote: (workspaceKey, id, note) => request(`/notes/${id}`, workspaceKey, {
    method: 'PATCH', body: JSON.stringify(note),
  }),
  deleteNote: (workspaceKey, id) => request(`/notes/${id}`, workspaceKey, {
    method: 'DELETE',
  }),
  listMessages: (workspaceKey) => request('/chat/messages', workspaceKey),
  sendMessage: (workspaceKey, message) => request('/chat/messages', workspaceKey, {
    method: 'POST', body: JSON.stringify({ message }),
  }),
  clearMessages: (workspaceKey) => request('/chat/messages', workspaceKey, {
    method: 'DELETE',
  }),
};
