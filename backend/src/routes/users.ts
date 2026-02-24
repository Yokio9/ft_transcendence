import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { getMe, getUserById, updateProfile, uploadAvatar, searchUsers, deleteMe } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + Date.now() + ext);
    }
});

const upload = multer({ storage });

const router = Router();

router.get('/me', authMiddleware, getMe);
router.get('/search', authMiddleware, searchUsers);
router.patch('/me', authMiddleware, updateProfile);
router.delete('/me', authMiddleware, deleteMe);
router.post('/me/avatar', authMiddleware, upload.single('avatar'), uploadAvatar);
router.get('/:id', authMiddleware, getUserById);

export default router;

