const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3337';

function getToken() {
  return localStorage.getItem('token');
}

function setToken(token) {
  localStorage.setItem('token', token);
}

function removeToken() {
  localStorage.removeItem('token');
}

async function request(path, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (options.auth !== false && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.message || 'Erro ao comunicar com a API.';
    const error = new Error(message);
    error.status = response.status;
    error.details = data.errors;
    throw error;
  }

  return data;
}

export const api = {
  getToken,
  setToken,
  removeToken,

  health: () => request('/health', { auth: false }),

  register: (payload) => request('/api/users', {
    method: 'POST',
    auth: false,
    body: payload
  }),

  login: (payload) => request('/api/auth/login', {
    method: 'POST',
    auth: false,
    body: payload
  }),

  me: () => request('/api/auth/me'),

  privateMessage: () => request('/api/private/message'),

  listUsers: () => request('/api/users'),

  createUser: (payload) => request('/api/users', {
    method: 'POST',
    auth: false,
    body: payload
  }),

  updateUser: (id, payload) => request(`/api/users/${id}`, {
    method: 'PUT',
    body: payload
  }),

  deleteUser: (id) => request(`/api/users/${id}`, {
    method: 'DELETE'
  })
};
