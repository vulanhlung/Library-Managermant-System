/* eslint-disable @typescript-eslint/no-misused-promises */
import { Router } from 'express';
import { register, login, profile, logout } from '@/modules/auth/auth.controller';
import { jwtAuthMiddleware as requireAuth } from '@/modules/auth/jwtAuthMiddleware';
import { forgotPassword, resetPassword } from '@/modules/auth/auth.controller';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', requireAuth, profile);
router.post('/logout', requireAuth, logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
