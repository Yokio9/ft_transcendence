import { Router } from 'express';
import { getUserStats, getLeaderboard } from '../controllers/statsController';

const router = Router();

router.get('/leaderboard', getLeaderboard);
router.get('/:userId', getUserStats);

export default router;
