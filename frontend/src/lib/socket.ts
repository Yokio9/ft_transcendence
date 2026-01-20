import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const getSocket = (token?: string) => {
  if (!socket) {
    socket = io('http://localhost:3001', {
	  transports: ['websocket'],
  	  withCredentials: true,
      autoConnect: false,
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