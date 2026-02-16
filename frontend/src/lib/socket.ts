import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

function getAuthToken() {
  if (typeof window === 'undefined') return '';

  const jwt = localStorage.getItem('token');
  return jwt || '';
}

export function getSocket(): Socket {
  if (!socket) {
    const url =
      process.env.NEXT_PUBLIC_SOCKET_URL ??
      window.location.origin;

    socket = io(url, {
      transports: ['websocket'],
	  withCredentials: true,
      autoConnect: false,
      auth: (cb) => {
        cb({ token: getAuthToken() });
      },
    });
  }

  return socket;
}