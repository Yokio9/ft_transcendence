'use client';
import { useCallback } from 'react';
import { api } from '../lib/api';

export function useStats() {
  const getToken = () => localStorage.getItem('token') || '';

  const getUserStats = useCallback(
    (userId: string) => api.get(`/stats/${userId}`, getToken()),
    []
  );

  const getLeaderboard = useCallback(
    () => api.get('/stats/leaderboard', getToken()),
    []
  );

  return { getUserStats, getLeaderboard };
}