'use client';
import { api } from '../lib/api';

export function useStats() {
  const getToken = () => localStorage.getItem('token') || '';
  const getUserStats = (userId: string) => api.get(`/stats/${userId}`, getToken());
  const getLeaderboard = () => api.get('/stats/leaderboard', getToken());

  return { getUserStats, getLeaderboard };
}
