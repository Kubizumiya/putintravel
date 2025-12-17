import { Router } from 'express';
import { body } from 'express-validator';
import { login, me, register, forgotPassword, resetPassword } from '../controllers/authController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post(
  '/register',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  register
);

router.post(
  '/login',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  login
);

router.post(
  '/forgot-password',
  body('email').isEmail(),
  forgotPassword
);

router.post(
  '/reset-password',
  body('token').notEmpty(),
  body('password').isLength({ min: 6 }),
  resetPassword
);

router.get('/me', authenticate, me);

export default router;

