'use client';
import { api } from '../lib/api';
import { useCallback } from 'react';

export function useStats() {
  const getToken = useCallback(() => localStorage.getItem('token') || '', []);

  const getUserStats = useCallback((userId: string) => api.get(`/stats/${userId}`, getToken()), [getToken]);
  const getLeaderboard = useCallback(() => api.get('/stats/leaderboard', getToken()), [getToken]);

  return { getUserStats, getLeaderboard };
}
