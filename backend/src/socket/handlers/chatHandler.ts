import { Server, Socket } from 'socket.io';
import { prisma } from '../../lib/prisma';

const MAX_MESSAGE_LENGTH = 500;
const RATE_LIMIT_WINDOW = 5000;
const RATE_LIMIT_MAX = 10;

function sanitize(str: string): string {
  return str.trim().slice(0, MAX_MESSAGE_LENGTH);
}

export const setupChatHandlers = (_io: Server, socket: Socket) => {
  const messageTimestamps: number[] = [];

  socket.on('chat:join', (gameId: string) => {
    if (!gameId || typeof gameId !== 'string') return;
    socket.join(`chat:${gameId}`);
  });

  socket.on('chat:message', async ({ gameId, message }: { gameId: string; message: string }) => {
    if (!gameId || typeof gameId !== 'string') return;
    if (!message || typeof message !== 'string') return;

    const now = Date.now();
    while (messageTimestamps.length && messageTimestamps[0] < now - RATE_LIMIT_WINDOW) {
      messageTimestamps.shift();
    }
    if (messageTimestamps.length >= RATE_LIMIT_MAX) return;
    messageTimestamps.push(now);

    const cleanMessage = sanitize(message);
    if (!cleanMessage) return;

    let username = socket.data.username;
    if (!username) {
      const user = await prisma.user.findUnique({ where: { id: socket.data.userId }, select: { username: true } });
      username = user?.username || socket.data.userId;
      socket.data.username = username;
    }
    socket.to(`chat:${gameId}`).emit('chat:message', {
      from: socket.data.userId,
      username,
      message: cleanMessage
    });
  });

  socket.on('chat:typing', ({ gameId, isTyping }) => {
    if (!gameId || typeof gameId !== 'string') return;
    socket.to(`chat:${gameId}`).emit('chat:typing', {
      userId: socket.data.userId,
      isTyping: Boolean(isTyping)
    });
  });

  socket.on('chat:leave', (gameId: string) => {
    if (!gameId || typeof gameId !== 'string') return;
    socket.leave(`chat:${gameId}`);
  });
};