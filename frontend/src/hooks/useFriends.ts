'use client';
import { api } from '../lib/api';

export function useFriends() {
  const getToken = () => localStorage.getItem('token') || '';
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  const getFriends = () => api.get('/friends', getToken());
  const getPending = () => api.get('/friends/pending', getToken());

  const searchUsers = (query: string) =>
    api.get(`/users/search?q=${encodeURIComponent(query)}`, getToken());

  const resolveFriendId = async (value: string) => {
    const raw = value.trim();
    if (uuidPattern.test(raw)) return raw;

    const users = await searchUsers(raw);
    const exact = Array.isArray(users)
      ? users.find((u: { username?: string }) => u.username?.toLowerCase() === raw.toLowerCase())
      : undefined;
    if (!exact?.id) throw new Error('Utilisateur introuvable');
    return exact.id as string;
  };

  const sendRequest = async (value: string) => {
    const userId = await resolveFriendId(value);
    return api.post(`/friends/request/${userId}`, {}, getToken());
  };

  const accept = (id: string) => 
    api.post(`/friends/accept/${id}`, {}, getToken());

  const reject = (id: string) => 
    api.delete(`/friends/reject/${id}`, getToken());

  const removeFriend = (friendId: string) =>
    api.delete(`/friends/${friendId}`, getToken());

  return { getFriends, getPending, searchUsers, sendRequest, accept, reject, removeFriend };
}
