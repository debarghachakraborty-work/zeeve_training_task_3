import express from 'express';
import {
  signUp,
  login,
  logout,
  verifyOtp,
  resendOtp,
} from '../controllers/auth.controller.js';
import { protectedRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/signup', signUp);
router.post('/login', login);
router.post('/logout', protectedRoute, logout);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.get('/me', protectedRoute, (req, res) => {
  return res.status(200).json({ user: req.user });
});

export default router;
