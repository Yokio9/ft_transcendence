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
      window.location.origin;

    socket = io(url, {
      transports: ['websocket'],
      autoConnect: false,
      auth: (cb) => {
        cb({ token: getAuthToken() });
      },
    });
  }

  return socket;
}

export function connectSocket(token?: string): Socket {
  const sock = getSocket();
  if (!sock.connected) {
    sock.connect();
  }
  return sock;
}

export function disconnectSocket(): void {
  if (socket && socket.connected) {
    socket.disconnect();
  }
}