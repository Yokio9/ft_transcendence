const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const parseJSON = async (r: Response) => {
  const text = await r.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Le serveur a renvoyé une réponse invalide. Veuillez réessayer plus tard.");
  }
};

const handleResponse = async (r: Response) => {
  const data = await parseJSON(r);
  if (!r.ok) throw new Error(data.error || 'La requête a échoué');
  return data;
};

export const api = {
  get: (path: string, token?: string) =>
    fetch(`${API_URL}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then(handleResponse),

  post: (path: string, data: any, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    }).then(handleResponse),

  patch: (path: string, data: any, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    }).then(handleResponse),

  delete: (path: string, token?: string) =>
    fetch(`${API_URL}${path}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then(handleResponse),
};
