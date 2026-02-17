import { Socket } from 'socket.io';
import { verifyToken } from '../../utils/jwt';
import { env } from '../../config/env';

export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) {
      if (env.NODE_ENV !== 'production') {
        socket.data.userId = socket.id;
        return next();
      }
      return next(new Error('Authentication error'));
    }

    try {
      const payload = verifyToken(token);
      socket.data.userId = payload.userId;
      return next();
    } catch {
      if (env.NODE_ENV !== 'production') {
        socket.data.userId = socket.id;
        return next();
      }
      return next(new Error('Authentication error'));
    }
  } catch (error) {
    next(new Error('Authentication error'));
  }
};