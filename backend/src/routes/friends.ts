import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { sendFriendRequest, getFriends, acceptRequest, rejectRequest } from '../controllers/friendsController';

const router = Router();

router.use(authMiddleware);

router.get('/', getFriends);
router.post('/request/:userId', sendFriendRequest);
router.post('/accept/:id', acceptRequest);
router.delete('/reject/:id', rejectRequest);

export default router;
