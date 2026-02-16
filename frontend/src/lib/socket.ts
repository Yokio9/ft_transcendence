import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

function getAuthToken() {
  if (typeof window === 'undefined') return 'fake-token-for-testing';

  const jwt = localStorage.getItem('jwt_token');
  if (jwt) return jwt;

  // invité stable si joueur non connecté
  let guestId = localStorage.getItem('guest_id');
  if (!guestId) {
    guestId = Math.random().toString(36).slice(2);
    localStorage.setItem('guest_id', guestId);
  }

  return guestId;
}

export function getSocket(): Socket {
  if (!socket) {
    const url =
      process.env.NEXT_PUBLIC_SOCKET_URL ??
      (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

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