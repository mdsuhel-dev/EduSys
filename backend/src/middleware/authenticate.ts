import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { AuthUser } from '@saas/shared';
import { ApiError } from '../api/handler.js';
import { verifyToken } from '../common/jwt.js';
import config from '../config/config.js';

export const authenticate: RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const cookieToken = req.cookies?.[config.COOKIE_NAME];
  const authorizationToken = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : undefined;
  const token = cookieToken || authorizationToken;

  if (!token) {
    throw new ApiError(401, 'Authentication required');
  }

  try {
    const payload = verifyToken(token);
    res.locals.authUser = {
      id: payload.id,
      email: payload.email,
      role: payload.role,
      status: payload.status,
    } satisfies AuthUser;
    next();
  } catch {
    res.clearCookie(config.COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
    throw new ApiError(401, 'Invalid or expired session');
  }
};
