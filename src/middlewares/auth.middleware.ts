import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { verifyAccessToken } from '../utils/jwt';
import { UnauthorizedError } from '../utils/apiError';

// ── JWT Authentication Middleware ──────────────

export function authenticate(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw UnauthorizedError('Access token is required. Format: Bearer <token>');
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throw UnauthorizedError('Access token is missing');
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;

    next();
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'TokenExpiredError') {
      next(UnauthorizedError('Access token has expired'));
    } else if (error instanceof Error && error.name === 'JsonWebTokenError') {
      next(UnauthorizedError('Invalid access token'));
    } else {
      next(error);
    }
  }
}
