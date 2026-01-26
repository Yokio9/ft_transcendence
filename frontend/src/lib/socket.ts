import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const getSocket = (token?: string) => {
  if (!socket) {
    // URL qui fonctionne avec Docker via nginx
    const socketUrl = typeof window !== 'undefined' 
      ? window.location.origin // Utilise l'URL actuelle (https://localhost)
      : 'http://localhost:3000';
    
    socket = io(socketUrl, {
	  transports: ['websocket'],
  	  withCredentials: true,
      autoConnect: false,
      path: '/socket.io',
	  auth: {
        token: token || 'fake-token-for-testing'
      }
    });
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