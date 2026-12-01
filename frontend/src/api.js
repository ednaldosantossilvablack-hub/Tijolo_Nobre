const configuredApi = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const API = configuredApi.endsWith('/api') ? configuredApi : `${configuredApi}/api`;

export async function request(path, options = {}) {
  const token = localStorage.getItem('tn_token');
  const response = await fetch(`${API}${path.startsWith('/') ? path : `/${path}`}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Erro na solicitação (${response.status}).`);
  return data;
}
