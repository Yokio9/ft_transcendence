import http from 'http';
import { Server } from 'socket.io';
import { env } from '../config/env';

export const initSocket = (httpServer: http.Server) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true
    }
  });

  console.log('Socket.io initialized');

  return io;
};