import { NextFunction, Request, Response, Router } from 'express';
import multer from 'multer';
import path from 'path';
import { getMe, getUserById, updateProfile, uploadAvatar, searchUsers, deleteMe } from '../controllers/usersController';
import { authMiddleware } from '../middleware/auth';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isAllowedType = file.mimetype === 'image/png' || file.mimetype === 'image/jpeg';
    if (!isAllowedType) {
      return cb(new Error('Only .png and .jpg files are allowed'));
    }
    cb(null, true);
  },
});

const uploadAvatarMiddleware = (req: Request, res: Response, next: NextFunction) => {
  upload.single('avatar')(req, res, (err?: unknown) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Avatar too large (max 2MB)' });
    }
    if (err instanceof Error) {
      return res.status(400).json({ error: err.message });
    }
    return res.status(400).json({ error: 'Invalid avatar upload' });
  });
};
const router = Router();

router.get('/me', authMiddleware, getMe);
router.get('/search', authMiddleware, searchUsers);
router.patch('/me', authMiddleware, updateProfile);
router.delete('/me', authMiddleware, deleteMe);
router.post('/me/avatar', authMiddleware, uploadAvatarMiddleware, uploadAvatar);
router.get('/:id', authMiddleware, getUserById);

export default router;

