import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { createGame, getGameById, joinGame, makeMove, matchmakeGame, cancelMatchmaking, endGame, getUserGames } from '../controllers/gamesController';

const router = Router();

router.use(authMiddleware);

router.post('/', createGame);
router.get('/:id', getGameById);
router.post('/:id/join', joinGame);
router.post('/:id/move', makeMove);
router.post('/:id/end', endGame);
router.post('/matchmake', matchmakeGame);
router.delete('/matchmake', cancelMatchmaking);
router.get('/user/:userId', getUserGames);

export default router;
