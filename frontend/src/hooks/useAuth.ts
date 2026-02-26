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
    if (res.error) {
      throw new Error(res.error);
    }
    localStorage.setItem('token', res.token);
    setUser(res.user);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const register = async (email: string, username: string, password: string) => {
    const res = await api.post('/auth/register', { email, username, password });
    if (res.error) {
      throw new Error(res.error);
    }
    localStorage.setItem('token', res.token);
    setUser(res.user);
    return res;
  };

  const refreshUser = async () => {
    const token = localStorage.getItem('token');
    if (token) {
        const updated = await api.get('/users/me', token);
        setUser(updated);
    }
  };

  return { user, loading, login, logout, register, refreshUser };
}
