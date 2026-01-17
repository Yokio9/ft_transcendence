import { Router } from 'express';
import { getUserStats, getLeaderboard } from '../controllers/statsController';

const router = Router();

router.get('/:userId', getUserStats);
router.get('/leaderboard', getLeaderboard);

export default router;
