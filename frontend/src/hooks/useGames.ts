'use client';
import { api } from '../lib/api';

export function useGames() {
  const getToken = () => localStorage.getItem('token') || '';

  const createGame = () => api.post('/games', {}, getToken());
  
  const joinGame = (gameId: string) => 
    api.post(`/games/${gameId}/join`, {}, getToken());

  const getGame = (gameId: string) => 
    api.get(`/games/${gameId}`, getToken());

  const matchmake = () => api.post('/games/matchmake', {}, getToken());
  
  const cancelMatchmake = () => api.delete('/games/matchmake', getToken());

  const endGame = (gameId: string, winnerId?: string) =>
    api.post(`/games/${gameId}/end`, { winnerId }, getToken());

  return { createGame, joinGame, getGame, matchmake, cancelMatchmake, endGame };
}
