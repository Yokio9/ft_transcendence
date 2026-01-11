import { Router } from 'express';
import { getMe, getUserById, updateProfile } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/me', authMiddleware, getMe);
router.patch('/me', authMiddleware, updateProfile);
router.get('/:id', authMiddleware, getUserById);

export default router;

