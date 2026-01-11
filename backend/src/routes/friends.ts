import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { sendFriendRequest, getFriends } from '../controllers/friendsController';

const router = Router();

router.use(authMiddleware);

router.get('/', getFriends);
router.post('/request/:userId', sendFriendRequest);

export default router;
