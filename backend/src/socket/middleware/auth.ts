import { Socket } from 'socket.io';
import { verifyToken } from '../../utils/jwt';
import { env } from '../../config/env';

export const socketAuthMiddleware = (socket: Socket, next: (err?: Error) => void) => {
  try {
    const token = socket.handshake.auth.token; 
    if (!token) {
      return next(new Error('Authentication error'));
    }

	// MODE DEV: accepte un faux token
	if (token === 'fake-token-for-testing' && env.NODE_ENV !== 'production') {
		socket.data.userId = socket.id;
		return next();
	}

	// MODE PRODUCTION: verifie le vrai token 
    const payload = verifyToken(token);
    socket.data.userId = payload.userId;
    next();
  } catch (error) {
    next(new Error('Authentication error'));
  }
};