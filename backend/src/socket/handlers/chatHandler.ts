import { Server, Socket } from 'socket.io';
import { prisma } from '../../lib/prisma';

export const setupChatHandlers = (_io: Server, socket: Socket) => {
  socket.on('chat:join', (gameId: string) => {
    if (!gameId) return;
    socket.join(`chat:${gameId}`);
  });

  socket.on('chat:message', async ({ gameId, message }: { gameId: string; message: string }) => {
    if (!gameId || !message) return;
    let username = socket.data.username;
    if (!username) {
      const user = await prisma.user.findUnique({ where: { id: socket.data.userId }, select: { username: true } });
      username = user?.username || socket.data.userId;
      socket.data.username = username;
    }
    socket.to(`chat:${gameId}`).emit('chat:message', {
      from: socket.data.userId,
	  username,
      message
    });
  });

  socket.on('chat:typing', ({ gameId, isTyping }) => {
    socket.to(`chat:${gameId}`).emit('chat:typing', {
      userId: socket.data.userId,
      isTyping: Boolean(isTyping)
    });
  });

  socket.on('chat:leave', (gameId: string) => {
    if (!gameId) return;
    socket.leave(`chat:${gameId}`);
  });
};