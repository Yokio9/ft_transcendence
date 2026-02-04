import { Server, Socket } from 'socket.io';

type NotificationPayload = {
  targetUserId: string;
  type: 'invite' | 'move' | 'generic';
  message: string;
};

export const setupNotificationHandlers = (io: Server, socket: Socket) => {
  socket.on('notification:subscribe', () => {
    socket.join(`notify:${socket.data.userId}`);
  });

  socket.on('notification:send', (payload: NotificationPayload) => {
	if (!payload || !payload.targetUserId) return;
    io.to(`notify:${payload.targetUserId}`).emit('notification:new', {
      ...payload,
      from: socket.data.userId,
      createdAt: new Date()
    });
  });

  socket.on('notification:read', (notificationId: string) => {
    socket.emit('notification:read:ack', { notificationId });
  });
};