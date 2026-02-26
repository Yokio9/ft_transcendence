import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { sendFriendRequest, getFriends, acceptRequest, rejectRequest, getPendingRequests, removeFriend } from '../controllers/friendsController';

const router = Router();

router.use(authMiddleware);

router.get('/', getFriends);
router.get('/pending', getPendingRequests);
router.post('/request/:userId', sendFriendRequest);
router.post('/accept/:id', acceptRequest);
router.delete('/reject/:id', rejectRequest);
router.delete('/:id', removeFriend);
router.delete('/remove/:userId', removeFriend);

export default router;
