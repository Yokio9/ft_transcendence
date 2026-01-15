import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import authRouter from './routes/auth';
import usersRouter from './routes/users';
import friendsRouter from './routes/friends';
import blockRouter from './routes/block';
import gamesRouter from './routes/games';
import statsRouter from './routes/stats';

const app = express();

app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());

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

app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});

