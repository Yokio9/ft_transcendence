import { Router } from 'express';
import { getUserStats, getLeaderboard } from '../controllers/statsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/:userId', authMiddleware, getUserStats);
router.get('/leaderboard', authMiddleware, getLeaderboard);

export default router;
