'use client';

import { createContext, useContext, useEffect, useRef, ReactNode } from 'react';
import { Socket } from 'socket.io-client';
import { getSocket } from '@/src/lib/socket';

const SocketContext = createContext<Socket | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const socketRef = useRef<Socket | null>(null);

  // Initialisation unique
  if (!socketRef.current) {
    socketRef.current = getSocket();
  }

  useEffect(() => {
    const socket = socketRef.current!;
    if (!socket.connected) socket.connect();

    return () => {
      // ⚠️ NE PAS disconnect, sinon StrictMode va recréer le socket
      // On se contente juste de cleanup des listeners dans les composants
    };
  }, []);

  return <SocketContext.Provider value={socketRef.current}>{children}</SocketContext.Provider>;
}

// Hook pratique pour accéder au socket
export function useSocket(): Socket {
  const socket = useContext(SocketContext);
  if (!socket) throw new Error('useSocket must be used inside SocketProvider');
  return socket;
}
