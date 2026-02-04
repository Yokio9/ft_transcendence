import { Server, Socket } from 'socket.io';

export const setupChatHandlers = (_io: Server, socket: Socket) => {
  socket.on('chat:join', (gameId: string) => {
    if (!gameId) return;
    socket.join(`chat:${gameId}`);
  });

  socket.on('chat:message', ({ gameId, message }: { gameId: string; message: string }) => {
    if (!gameId || !message) return;
    socket.to(`chat:${gameId}`).emit('chat:message', {
      from: socket.data.userId,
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