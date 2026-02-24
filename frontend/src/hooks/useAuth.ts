'use client';
import { useState, useEffect } from 'react';
import { api } from '../lib/api';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/users/me', token)
        .then(setUser)
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', res.token);
    setUser(res.user);
    return res;
  };

  const logout = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await api.post('/auth/logout', {}, token).catch(() => undefined);
    }
    localStorage.removeItem('token');
    setUser(null);
  };

  const register = async (email: string, username: string, password: string) => {
    const res = await api.post('/auth/register', { email, username, password });
    localStorage.setItem('token', res.token);
    setUser(res.user);
    return res;
  };

  return { user, loading, login, logout, register };
}
