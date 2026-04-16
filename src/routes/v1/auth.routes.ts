import { Router } from 'express';
import { AuthController } from '../../controllers/auth.controller';
import { validate } from '../../middlewares/validate.middleware';
import { authenticate } from '../../middlewares/auth.middleware';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
} from '../../validations/auth.validation';

// ── Auth Routes ───────────────────────────────

const router = Router();

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  '/register',
  validate({ body: registerSchema }),
  AuthController.register
);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user & return JWT
 * @access  Public
 */
router.post(
  '/login',
  validate({ body: loginSchema }),
  AuthController.login
);

/**
 * @route   POST /api/v1/auth/refresh-token
 * @desc    Refresh access token
 * @access  Public
 */
router.post(
  '/refresh-token',
  validate({ body: refreshTokenSchema }),
  AuthController.refreshToken
);

/**
 * @route   GET /api/v1/auth/profile
 * @desc    Get authenticated user profile
 * @access  Private
 */
router.get(
  '/profile',
  authenticate,
  AuthController.getProfile
);

export default router;
