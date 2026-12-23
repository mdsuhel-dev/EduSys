import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { UserRole } from '@saas/shared';
import { ApiError } from '../api/handler.js';

export function authorize(...allowedRoles: UserRole[]): RequestHandler {
  return (_req: Request, res: Response, next: NextFunction) => {
    const authUser = res.locals.authUser as
      | { role: UserRole }
      | undefined;

    if (!authUser) {
      throw new ApiError(401, 'Authentication required');
    }

    if (!allowedRoles.includes(authUser.role)) {
      throw new ApiError(403, 'You do not have permission to perform this action');
    }

    next();
  };
}
