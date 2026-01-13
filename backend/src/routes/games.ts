import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { createGame, getGame, joinGame } from '../controllers/gamesController';

const router = Router();

router.use(authMiddleware);

router.post('/', createGame);
router.get('/:id', getGame);
router.post('/:id/join', joinGame);

export default router;

