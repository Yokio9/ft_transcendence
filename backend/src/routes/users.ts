import { Router } from 'express';
import multer from 'multer';
import { getMe, getUserById, updateProfile, uploadAvatar, searchUsers, deleteMe } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const upload = multer({
  dest: 'uploads/',
  fileFilter: (_req, file, cb) => {
    const isAllowedType = file.mimetype === 'image/png' || file.mimetype === 'image/jpeg';
    cb(null, isAllowedType);
  },
});
const router = Router();

router.get('/me', authMiddleware, getMe);
router.get('/search', authMiddleware, searchUsers);
router.patch('/me', authMiddleware, updateProfile);
router.delete('/me', authMiddleware, deleteMe);
router.post('/me/avatar', authMiddleware, upload.single('avatar'), uploadAvatar);
router.get('/:id', authMiddleware, getUserById);

export default router;

