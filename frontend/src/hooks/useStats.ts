'use client';
import { useCallback } from 'react';
import { api } from '../lib/api';

export function useStats() {
  const getUserStats = useCallback((userId: string) => api.get(`/stats/${userId}`), []);
  const getLeaderboard = useCallback(() => api.get('/stats/leaderboard'), []);

  return { getUserStats, getLeaderboard };
}
