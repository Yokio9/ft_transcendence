import http from 'http';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import authRouter from './routes/auth';
import usersRouter from './routes/users';
import friendsRouter from './routes/friends';
import blockRouter from './routes/block';
import gamesRouter from './routes/games';
import statsRouter from './routes/stats';
import { initSocket } from './socket';

const app = express();

app.use(cors({ origin: env.FRONTEND_URL, credentials: true}));
app.use(express.json());
app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRouter);
app.use('/users', usersRouter);
app.use('/friends', friendsRouter);
app.use('/block', blockRouter);
app.use('/games', gamesRouter);
app.use('/stats', statsRouter);

app.use(errorHandler);

const server = http.createServer(app);
const io = initSocket(server);
export { io };

server.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});
