import { Router } from 'express';
import multer from 'multer';
import { getMe, getUserById, updateProfile, uploadAvatar, searchUsers } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const upload = multer({ dest: 'uploads/' });
const router = Router();

router.get('/me', authMiddleware, getMe);
router.get('/search', authMiddleware, searchUsers);
router.patch('/me', authMiddleware, updateProfile);
router.post('/me/avatar', authMiddleware, upload.single('avatar'), uploadAvatar);
router.get('/:id', authMiddleware, getUserById);

export default router;

