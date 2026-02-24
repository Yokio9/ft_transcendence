'use client';
import { api } from '../lib/api';

export function useFriends() {
  const getToken = () => localStorage.getItem('token') || '';

  const getFriends = () => api.get('/friends', getToken());
  const getPending = () => api.get('/friends/pending', getToken());
  
  const sendRequest = (userId: string) => 
    api.post(`/friends/request/${userId}`, {}, getToken());

  const accept = (id: string) => 
    api.post(`/friends/accept/${id}`, {}, getToken());

  const reject = (id: string) => 
    api.delete(`/friends/reject/${id}`, getToken());

  return { getFriends, getPending, sendRequest, accept, reject };
}
