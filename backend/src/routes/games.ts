import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { createGame, getGame } from '../controllers/gamesController';

const router = Router();

router.use(authMiddleware);

router.post('/', createGame);
router.get('/:id', getGame);

export default router;

