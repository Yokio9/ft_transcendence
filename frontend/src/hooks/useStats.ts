'use client';
import { api } from '../lib/api';

export function useStats() {
  const getUserStats = (userId: string) => api.get(`/stats/${userId}`);
  const getLeaderboard = () => api.get('/stats/leaderboard');

  return { getUserStats, getLeaderboard };
}
