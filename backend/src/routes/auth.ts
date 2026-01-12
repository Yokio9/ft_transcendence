import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { validate, registerSchema, loginSchema } from '../middleware/validate';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', (req, res) => res.json({ message: 'Logged out' }));

export default router;

