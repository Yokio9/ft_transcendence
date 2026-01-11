import { Router } from 'express';
import { getMe, getUserById } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/me', authMiddleware, getMe);
router.get('/:id', authMiddleware, getUserById);

export default router;

