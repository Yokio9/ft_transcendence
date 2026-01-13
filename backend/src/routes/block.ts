import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { blockUser, unblockUser, getBlockedUsers } from '../controllers/blockController';

const router = Router();

router.use(authMiddleware);

router.post('/:id', blockUser);
router.delete('/:id', unblockUser);
router.get('/', getBlockedUsers);

export default router;

