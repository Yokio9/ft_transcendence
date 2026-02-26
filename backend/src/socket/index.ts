import http from 'http';
import { Server } from 'socket.io';
import { env } from '../config/env';
import { socketAuthMiddleware } from './middleware/auth';
import { setupGameHandlers } from './handlers/gameHandler';
import { setupChatHandlers } from './handlers/chatHandler';
import { setupNotificationHandlers } from './handlers/notificationHandler';
import { setupTournamentHandlers } from './handlers/tournamentHandler';
import { setupSpectatorHandlers } from './handlers/spectatorHandler';

export const initSocket = (httpServer: http.Server) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true
    }
  });

  io.use(socketAuthMiddleware);

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.data.userId}`);
    
    setupGameHandlers(io, socket);
	setupTournamentHandlers(io, socket);
	setupChatHandlers(io, socket);
	setupNotificationHandlers(io, socket);
	setupSpectatorHandlers(io, socket);
  });

  console.log('Socket.io initialized');
  return io;
};