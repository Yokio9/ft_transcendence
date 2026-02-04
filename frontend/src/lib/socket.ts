import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const getSocket = (token?: string) => {
  const defaultUrl = process.env.NEXT_PUBLIC_SOCKET_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3001');

  if (!socket) {
    socket = io(defaultUrl, {
      transports: ['websocket'],
      withCredentials: true,
      autoConnect: false,
      path: '/socket.io',
      auth: { token: token || 'fake-token-for-testing' },
    });
  } else if (token) {
    // Met a jour le token si on en fournit un nouveau
    socket.auth = { token };
  }
  return socket;
};

export const connectSocket = (token?: string) => {
  const socket = getSocket(token);
  if (!socket.connected) {
    socket.connect();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket?.connected) {
    socket.disconnect();
  }
  socket = null;
};