const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost/api';

const handleResponse = async (r: Response) => {
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Request failed');
  return data;
};

export const api = {
  get: (path: string, token?: string) =>
    fetch(`${API_URL}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then(r => r.json()),

  post: (path: string, data: any, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  patch: (path: string, data: any, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  delete: (path: string, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then(r => r.json()),
};
