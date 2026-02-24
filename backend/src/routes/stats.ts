import { Router } from 'express';
import { getUserStats, getLeaderboard } from '../controllers/statsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/leaderboard', getLeaderboard);
router.get('/:userId', getUserStats);

export default router;
