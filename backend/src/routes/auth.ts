import { Router } from 'express';
import { register, login, logout, oauth42Start, oauth42Callback } from '../controllers/authController';
import { validate, registerSchema, loginSchema } from '../middleware/validate';
import { authMiddleware } from '../middleware/auth';


const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', authMiddleware, logout);

router.get('/42', oauth42Start);
router.get('/42/callback', oauth42Callback);

export default router;

