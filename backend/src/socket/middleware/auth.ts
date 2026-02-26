import { Socket } from 'socket.io';
import { verifyToken } from '../../utils/jwt';

export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const payload = verifyToken(token);
      socket.data.userId = payload.userId;
      return next();
    } catch {
      return next(new Error('Authentication error'));
    }
  } catch (error) {
    next(new Error('Authentication error'));
  }
};