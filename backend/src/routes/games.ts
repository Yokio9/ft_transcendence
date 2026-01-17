import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { createGame, getGameById, joinGame, makeMove, matchmakeGame, cancelMatchmaking } from '../controllers/gamesController';

const router = Router();

router.use(authMiddleware);

router.post('/', createGame);
router.get('/:id', getGameById);
router.post('/:id/join', joinGame);
router.post('/:id/move', makeMove);
router.post('/matchmake', matchmakeGame);
router.delete('/matchmake', cancelMatchmaking);

export default router;
